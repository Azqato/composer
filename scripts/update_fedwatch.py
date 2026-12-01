"""Market-implied Fed meeting odds into data/fedwatch.js (PRD V2.8).

The Federal Funds Rate page (ticker.html?t=FEDFUNDS) shows, for each upcoming
FOMC meeting, the rate the market expects after it and the odds of each
target range. They are computed here, once a day, from the settlement prices
of the 30-day fed funds futures (CME's ZQ contracts, read from Yahoo's chart
API, which answers from GitHub's runners), with the method CME publishes for
its FedWatch Tool. The page labels them "Implied by fed funds futures"; they
are not CME's own figures.

Method:
1. Each contract settles on the average effective fed funds rate (EFFR) of
   its calendar month, so 100 minus its price is that month's expected
   average.
2. Meetings are worked in date order. The rate going into the first one is
   the latest EFFR (data/yields/FEDFUNDS.js, so this runs after
   update_fedfunds.py). The rate after a meeting is the next month's average
   when that month has no decision meeting (it pins the rate between
   meetings); otherwise it is solved from the meeting month's average: the
   days up to and including the decision day run at the rate going in, the
   rest at the rate after. Each meeting's rate after is the next one's rate
   going in.
3. Odds: each meeting's expected move, in 25 bp steps, splits between the two
   nearest whole steps (+0.3 steps = 30% one hike, 70% hold). Chained over the
   meetings, this gives the odds of every target range after each meeting.

Meetings further out rest on thinly traded contracts; each meeting stores the
smallest 5-day average volume of the contracts it used, and the page shows
only meetings above its threshold.

FOMC_DECISIONS needs the next year's dates once a year, when the Fed
publishes them (see docs/RUNBOOK.md). The file is left untouched when nothing
changed, and nothing is written when the inputs look wrong.

    python scripts/update_fedwatch.py
"""
import calendar
import json
import math
import os
import sys
import time
import urllib.request
from datetime import date, datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'fedwatch.js')
FFR = os.path.join(ROOT, 'data', 'yields', 'FEDFUNDS.js')
PREFIX = 'window.__FEDWATCH__='
YAHOO = 'https://query1.finance.yahoo.com/v8/finance/chart/%s?range=10d&interval=1d'
CODES = 'FGHJKMNQUVXZ'  # futures month codes, January to December
MONTHS_AHEAD = 15

# Decision days (the second day of each meeting), from federalreserve.gov:
# fomccalendars.htm for 2026, and the revised 2027 schedule of Nov 12, 2026
# (pressreleases/monetary20261112a.htm), which also lists Jan 25-26, 2028.
# Oct 26-27, 2027 is a strategy-only meeting with no policy decision, so it
# is not listed.
FOMC_DECISIONS = [
    '2026-01-28', '2026-03-18', '2026-04-29', '2026-06-17', '2026-07-29', '2026-09-16', '2026-10-28', '2026-12-09',
    '2027-01-27', '2027-03-17', '2027-04-28', '2027-06-09', '2027-07-28', '2027-09-15', '2027-11-17',
    '2028-01-26',
]


def get_json(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (composer-atlas rates update)'})
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as e:
            print(f'  attempt {i + 1} failed: {e}')
            if i + 1 == tries:
                return None
            time.sleep(5 * (i + 1))


def read_js(path, marker):
    try:
        with open(path, encoding='utf-8') as f:
            body = f.read().strip()
        return json.loads(body[body.index(marker) + len(marker):].rstrip(';'))
    except (OSError, ValueError):
        return None


def add_months(y, m, k):
    t = y * 12 + (m - 1) + k
    return t // 12, t % 12 + 1


def contract(y, m):
    """Yahoo symbol, e.g. ZQZ26.CBT for December 2026."""
    return 'ZQ%s%02d.CBT' % (CODES[m - 1], y % 100)


def bars(sym):
    """[(iso date, settle, volume)] for the last few sessions, oldest first."""
    j = get_json(YAHOO % sym)
    try:
        r = j['chart']['result'][0]
        q = r['indicators']['quote'][0]
    except (TypeError, KeyError, IndexError):
        return []
    out = []
    for t, c, v in zip(r.get('timestamp') or [], q.get('close') or [], q.get('volume') or []):
        if c is not None:
            out.append((datetime.fromtimestamp(t, timezone.utc).date().isoformat(), float(c), int(v or 0)))
    return out


def main():
    F = read_js(FFR, 'window.__YIELDS__["FEDFUNDS"]=')
    if not F or not F.get('dates') or not F.get('target'):
        sys.exit('No fed funds data (data/yields/FEDFUNDS.js); run update_fedfunds.py first.')
    effr, effr_date, target = F['values'][-1], F['dates'][-1], F['target']

    today = date.today()
    prices = {}  # (y, m) -> (settle, 5-day average volume)
    as_of = None
    for k in range(MONTHS_AHEAD):
        y, m = add_months(today.year, today.month, k)
        b = bars(contract(y, m))
        if not b:
            print(f'  {contract(y, m)}: no data')
            continue
        if as_of is None:
            as_of = b[-1][0]  # the front month sets the as-of session
        row = [x for x in b if x[0] == as_of]
        if not row:
            print(f'  {contract(y, m)}: no settlement on {as_of}')
            continue
        vols = [x[2] for x in b[-5:]]
        prices[(y, m)] = (row[0][1], round(sum(vols) / len(vols)))
    if as_of is None or len(prices) < 6:
        sys.exit(f'Only {len(prices)} contracts priced; keeping the last file.')
    bad = [k for k, (p, _) in prices.items() if not 80 < p <= 100]
    if bad:
        sys.exit(f'Prices out of range for {bad}; keeping the last file.')

    def avg(y, m):
        return 100 - prices[(y, m)][0] if (y, m) in prices else None

    decision_months = {(int(d[:4]), int(d[5:7])) for d in FOMC_DECISIONS}
    upcoming = [d for d in FOMC_DECISIONS if d > as_of]
    # A meeting between the latest EFFR and the futures session would leave
    # the starting rate stale (the EFFR is published the next morning).
    if any(effr_date <= d <= as_of for d in FOMC_DECISIONS):
        sys.exit('A meeting has passed since the latest EFFR; waiting for the new rate.')

    start, dist, meetings = effr, {0: 1.0}, []
    lo0 = target[0]
    for d in upcoming:
        y, m, day = int(d[:4]), int(d[5:7]), int(d[8:10])
        n = calendar.monthrange(y, m)[1]
        ny, nm = add_months(y, m, 1)
        if (ny, nm) not in decision_months and avg(ny, nm) is not None:
            end, used = avg(ny, nm), [(ny, nm)]
        elif avg(y, m) is not None and day < n:
            end, used = (n * avg(y, m) - day * start) / (n - day), [(y, m)]
        else:
            break  # no contract to price it: stop the chain here
        steps = (end - start) / 0.25
        f = math.floor(steps)
        p = steps - f
        nd = {}
        for x, q in dist.items():
            nd[x + f] = nd.get(x + f, 0) + q * (1 - p)
            nd[x + f + 1] = nd.get(x + f + 1, 0) + q * p
        dist = {x: q for x, q in nd.items() if q > 1e-9}
        meetings.append({
            'date': d,
            'rate': round(end, 3),
            'probs': [[round(lo0 + 0.25 * x, 2), round(q, 4)] for x, q in sorted(dist.items()) if q >= 0.0005],
            # This meeting's own move: f steps of 25 bp with 1 - p, f + 1 with p.
            'move': [[f * 25, round(1 - p, 4)], [(f + 1) * 25, round(p, 4)]],
            'vol': min(prices[u][1] for u in used),
        })
        start = end
    if len(meetings) < 3:
        sys.exit(f'Only {len(meetings)} meetings priced; keeping the last file.')

    data = {
        'asOf': as_of,
        'effr': effr, 'effrDate': effr_date, 'target': target,
        'source': '30-day fed funds futures (CME ZQ) settlement prices via Yahoo Finance; CME FedWatch method',
        'meetings': meetings,
        'contracts': [[contract(y, m), '%d-%02d' % (y, m), prices[(y, m)][0], prices[(y, m)][1]] for (y, m) in sorted(prices)],
    }
    body = PREFIX + json.dumps(data, separators=(',', ':')) + ';\n'
    try:
        with open(OUT, encoding='utf-8') as f:
            if f.read() == body:
                print('fedwatch.js unchanged.')
                return
    except OSError:
        pass
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(body)
    nxt = meetings[0]
    print(f'Wrote {OUT}: {len(meetings)} meetings as of {as_of}; next {nxt["date"]} expected {nxt["rate"]:.3f}%, {nxt["probs"]}')


if __name__ == '__main__':
    main()
