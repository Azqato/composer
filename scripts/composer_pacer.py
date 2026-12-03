"""composer_pacer.py: the rate-limit check every Composer API script shares.

Composer's limits, measured 2026-12-02 (docs/PRD.md Section 13, Rate Limits):
    backtest        about 25 calls per one-minute window (api.composer.trade)
    score           none reached at ~91 a minute
    public record   250 calls per one-minute window (backtest-api.composer.trade)
A refusal is HTTP 429 with no Retry-After header, and every call is refused
until the window resets, about 60 seconds after it opened.

So each endpoint gets a ladder of paces, the owner's choice (2026-12-02):
    BACKTEST_LADDER  2, 2.25, 2.5, 2.75, 3, 3.5, 4 s, a pause AFTER each response
    SCORE_LADDER     0.5 s, then the backtest ladder
    RECORD_LADDER    0.25, 0.5, 0.75, 1, 2 s, start to start
On a 429 the pacer waits RESET_WAIT seconds for the window to clear, steps down
one rung and the caller retries the SAME symphony, so a refusal never costs a
row. Refused again at the slowest rung, it raises RateLimitStop: the caller
saves its progress and exits, and the next run resumes. The ladder starts at
the top rung on every run (it is per run, never remembered).

    pacer = Pacer("backtest", BACKTEST_LADDER, after=True)
    for row in rows:
        while True:
            pacer.wait()
            try:
                result = call(row)
            except urllib.error.HTTPError as e:
                if e.code == 429 and pacer.refused():   # waited, stepped down
                    continue                             # retry the same row
                raise
            finally:
                pacer.done()
            break
or simply  result = pacer.call(lambda: call(row)).
"""
import time
import urllib.error

BACKTEST_LADDER = (2.0, 2.25, 2.5, 2.75, 3.0, 3.5, 4.0)
SCORE_LADDER = (0.5,) + BACKTEST_LADDER
RECORD_LADDER = (0.25, 0.5, 0.75, 1.0, 2.0)
RESET_WAIT = 65  # the window resets ~60 s after it opened; 5 s of margin


class RateLimitStop(Exception):
    """Refused at the slowest rung: stop the run, keep its progress."""


class Pacer:
    def __init__(self, name, ladder, after=False, reset_wait=RESET_WAIT, log=print):
        self.name = name
        self.ladder = tuple(ladder)
        self.after = after          # True: pause after a response; False: start to start
        self.reset_wait = reset_wait
        self.log = log
        self.rung = 0
        self.refusals = 0
        self._last_start = None
        self._last_end = None

    @property
    def pace(self):
        return self.ladder[self.rung]

    def describe(self):
        kind = "pause after each response" if self.after else "start to start"
        return "%s: %gs %s (ladder %s)" % (self.name, self.pace, kind, " > ".join("%g" % x for x in self.ladder))

    def wait(self):
        """Sleep until the next call may start."""
        now = time.time()
        ref = self._last_end if self.after else self._last_start
        if ref is not None:
            time.sleep(max(0.0, self.pace - (now - ref)))
        self._last_start = time.time()

    def done(self):
        self._last_end = time.time()

    def refused(self):
        """Call after an HTTP 429. Waits for the window to reset and steps down
        one rung; returns True so the caller retries the same call. Raises
        RateLimitStop when already at the slowest rung."""
        self.refusals += 1
        if self.rung >= len(self.ladder) - 1:
            raise RateLimitStop("%s: refused at the slowest pace (%gs); stopping so the "
                                "next run can resume" % (self.name, self.pace))
        old = self.pace
        self.rung += 1
        self.log("\n  [rate limit] %s refused (HTTP 429). Waiting %ds for Composer's window to "
                 "reset, then %gs -> %gs.\n" % (self.name, self.reset_wait, old, self.pace))
        time.sleep(self.reset_wait)
        self._last_start = self._last_end = None
        return True

    def call(self, fn):
        """Run fn() at this pace, retrying the same call after a 429."""
        while True:
            self.wait()
            try:
                return fn()
            except urllib.error.HTTPError as e:
                if e.code == 429 and self.refused():
                    continue
                raise
            finally:
                self.done()
