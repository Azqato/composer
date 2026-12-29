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
    RECORD_LADDER    0.28-0.32 s (75-85% of 250 a minute, random), then 0.5, 0.75, 1, 2 s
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

BLOCKS (owner, 2026-12-29). A firewall block is different from a 429: Cloudflare
answers HTTP 403 (sometimes 503) with an HTML page ("Sorry, you have been
blocked") instead of Composer's JSON. Before this, a block counted as one failed
row and the run went straight on to the next, hitting the block thousands of
times and marking good rows broken. That is how a temporary block becomes a
lasting one (it happened to another community database in December 2026, whose
owner was then blocked from composer.trade and other Cloudflare sites at home).
pacer.call() now handles it: on a block it waits BLOCK_WAITS (65 seconds, 2
minutes, then 5 minutes, the owner's choice), drops to the slowest rung and
retries the SAME row, so a block never
marks a row. Every success resets the run of waits. It raises BlockedStop (a
RateLimitStop, so every caller already saves its progress and exits) when the
call is still blocked after the 5-minute wait (3 blocked retries in a row, the
owner's choice), or after MAX_BLOCKS_PER_RUN blocks in one run. Never work
around a block (VPN, other addresses): stop, and contact Composer with the Ray
ID if it persists.
"""
import random
import time
import urllib.error

# USAGE RULE (owner, 2026-12-29; global CLAUDE.md "API usage"): stay at 75-85% of
# every limit, with a new random gap for each call, start to start. Where the
# documented and the measured limit differ, the stricter one counts.
USAGE_LOW, USAGE_HIGH = 0.75, 0.85
BACKTEST_LIMIT_PER_MIN = 25   # measured (documented: 500 a second)
SCORE_LIMIT_PER_MIN = 60      # documented 1 a second (none reached when measured, at ~91 a minute)
RECORD_LIMIT_PER_MIN = 250    # measured 2026-12-02 (owner, 2026-12-29: use the measured limit, re-test
                              # it often, and change this number if Composer's limit changes)


def usage_band(limit_per_min):
    """(shortest, longest) start-to-start gap in seconds for 75-85% of a limit."""
    return (60.0 / (limit_per_min * USAGE_HIGH), 60.0 / (limit_per_min * USAGE_LOW))


# A rung is a fixed gap or a (low, high) range drawn at random per call. The first
# rung is the usage band; the slower rungs are only reached after a 429 or a block.
BACKTEST_LADDER = (usage_band(BACKTEST_LIMIT_PER_MIN), 3.5, 4.0, 5.0)   # 2.82-3.2 s
SCORE_LADDER = (usage_band(SCORE_LIMIT_PER_MIN), 1.5, 2.0, 3.0)         # 1.18-1.33 s
RECORD_LADDER = (usage_band(RECORD_LIMIT_PER_MIN), 0.5, 0.75, 1.0, 2.0)   # 0.28-0.32 s
RESET_WAIT = 65  # the window resets ~60 s after it opened; 5 s of margin
BLOCK_WAITS = (65, 2 * 60, 5 * 60)
MAX_BLOCKS_PER_RUN = 6
BLOCK_MARKERS = ("you have been blocked", "attention required", "cloudflare ray id", "cf-error", "cf-chl")


def is_block(err):
    """True when an HTTPError is a firewall block page, not Composer's own answer.
    Composer's API errors are JSON; a Cloudflare block is an HTML page or carries
    the cf-mitigated header. Reads the error body, so call it once."""
    if getattr(err, "code", None) not in (403, 503):
        return False
    headers = getattr(err, "headers", None) or {}
    if headers.get("cf-mitigated"):
        return True
    try:
        body = err.read(4096).decode("utf-8", "replace").lower()
    except Exception:  # noqa: BLE001 (an unreadable body is judged by its headers)
        body = ""
    ctype = (headers.get("Content-Type") or "").lower()
    return "text/html" in ctype or any(m in body for m in BLOCK_MARKERS)


class RateLimitStop(Exception):
    """Refused at the slowest rung: stop the run, keep its progress."""


class BlockedStop(RateLimitStop):
    """Blocked by the firewall too often: stop the run, keep its progress."""


class Pacer:
    def __init__(self, name, ladder, after=False, reset_wait=RESET_WAIT, log=print):
        self.name = name
        self.ladder = tuple(ladder)
        self.after = after          # True: pause after a response; False: start to start
        self.reset_wait = reset_wait
        self.log = log
        self.rung = 0
        self.refusals = 0
        self.blocks = 0             # firewall blocks this run
        self._block_run = 0         # consecutive blocks since the last success
        self._last_start = None
        self._last_end = None

    @property
    def pace(self):
        """This call's gap: the rung, or a random draw from a (low, high) rung."""
        r = self.ladder[self.rung]
        return random.uniform(r[0], r[1]) if isinstance(r, tuple) else r

    @staticmethod
    def _fmt(r):
        return "%.2f-%.2fs" % r if isinstance(r, tuple) else "%gs" % r

    @property
    def pace_text(self):
        return self._fmt(self.ladder[self.rung])

    def describe(self):
        kind = "pause after each response" if self.after else "start to start"
        return "%s: %s %s (ladder %s)" % (self.name, self.pace_text, kind, " > ".join(self._fmt(x) for x in self.ladder))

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
            raise RateLimitStop("%s: refused at the slowest pace (%s); stopping so the "
                                "next run can resume" % (self.name, self.pace_text))
        old = self.pace_text
        self.rung += 1
        self.log("\n  [rate limit] %s refused (HTTP 429). Waiting %ds for Composer's window to "
                 "reset, then %s -> %s.\n" % (self.name, self.reset_wait, old, self.pace_text))
        time.sleep(self.reset_wait)
        self._last_start = self._last_end = None
        return True

    def blocked(self):
        """Call after a firewall block. Waits the next BLOCK_WAITS step at the
        slowest rung and returns True so the caller retries the same call.
        Raises BlockedStop when the waits are used up or the run has had
        MAX_BLOCKS_PER_RUN blocks."""
        self.blocks += 1
        self._block_run += 1
        if self._block_run > len(BLOCK_WAITS) or self.blocks > MAX_BLOCKS_PER_RUN:
            raise BlockedStop("%s: blocked by Composer's firewall %d time(s) in a row, %d this run; "
                              "stopping so nothing more is sent. Progress is kept. If it persists, "
                              "contact Composer with the Ray ID from the block page; do not work "
                              "around it." % (self.name, self._block_run, self.blocks))
        wait = BLOCK_WAITS[self._block_run - 1]
        self.rung = len(self.ladder) - 1
        self.log("\n  [blocked] %s: Composer's firewall refused the call (block %d this run). "
                 "Waiting %ds, then retrying the same call at the slowest pace (%s).\n"
                 % (self.name, self.blocks, wait, self.pace_text))
        time.sleep(wait)
        self._last_start = self._last_end = None
        return True

    def call(self, fn):
        """Run fn() at this pace, retrying the same call after a 429 or a block."""
        while True:
            self.wait()
            try:
                result = fn()
                self._block_run = 0
                return result
            except urllib.error.HTTPError as e:
                if e.code == 429 and self.refused():
                    continue
                if is_block(e) and self.blocked():
                    continue
                raise
            finally:
                self.done()
