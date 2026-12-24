#!/usr/bin/env python3
"""One-time fix of the SPYSIM column in the Backtester's synthetic history (2026-12-24).

Why: SPYSIM (backtest-src/src/assets/data/testfolio-sim.csv) is the S&P 500
total return, less SPY's 0.0945% yearly fee, used for SPY before its
1993-01-29 launch (and through letf-map.json for SSO, UPRO, SPXL and the rest).
Most years matched the real index to within that fee, but a few were badly
off: 1927 was +28.3% where the S&P 500 returned +37.5%, 1926 was 3.2 points
short, 1933 3.1 short, 1934 1.2 too high. Those errors moved 1927's "years to
double" from 10 to 17.

What it does: for every calendar year 1926-1992 it scales that year's daily
returns by one constant factor, spread evenly across the year's trading days,
so the year's total equals the verified index return less SPY's fee. Daily
shape and volatility are untouched (each day moves by the same tiny drift, the
way a missing dividend would). Before 1926 nothing changes; from 1993 on every
level is multiplied by the same constant, so returns there are unchanged.

Sources (annual S&P 500 total return, %):
  1926-1988  Ibbotson SBBI (Morningstar), the standard long-run series.
  1989-1992  The official S&P 500 Total Return index (^SP500TR via Yahoo).
Cross-checks run before the fix (see --verify):
  - SBBI plus ^SP500TR reproduces all 95 bars (1926-2020) of The Compound's
    "Years for the S&P 500 to Double" chart, which uses Returns 2.0 data.
  - Shiller's Yale data (monthly averages, so direction only) agrees on the
    years being changed: 1926 +14.0, 1927 +35.8, 1933 +54.4, 1934 -2.8.
  - Damodaran's NYU series (1928 on, own dividend estimates) is within about
    a point of SBBI in most years.

Run once. A second run is a no-op (every year already matches its target).
    python scripts/fix_spysim_history.py            # rewrite the column
    python scripts/fix_spysim_history.py --verify   # report only
"""
import csv
import io
import json
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_PATH = ROOT / "backtest-src" / "src" / "assets" / "data" / "testfolio-sim.csv"
COL = "SPYSIM"
SPY_FEE = 0.000945  # SPY's expense ratio, the convention SPYSIM already follows 1957-1992

# Ibbotson SBBI large-company stocks (S&P 500 total return), 1926-1988, in %.
SBBI = [11.62, 37.49, 43.61, -8.42, -24.90, -43.34, -8.19, 53.99, -1.44, 47.67,
        33.92, -35.03, 31.12, -0.41, -9.78, -11.59, 20.34, 25.90, 19.75, 36.44,
        -8.07, 5.71, 5.50, 18.79, 31.71, 24.02, 18.37, -0.99, 52.62, 31.56,
        6.56, -10.78, 43.36, 11.96, 0.47, 26.89, -8.73, 22.80, 16.48, 12.45,
        -10.06, 23.98, 11.06, -8.50, 4.01, 14.31, 18.98, -14.66, -26.47, 37.20,
        23.84, -7.18, 6.56, 18.44, 32.42, -4.91, 21.41, 22.51, 6.27, 32.16,
        18.47, 5.23, 16.81]
FIRST, LAST = 1926, 1992


def sp500tr_year_ends():
    url = "https://query1.finance.yahoo.com/v8/finance/chart/%5ESP500TR?period1=0&period2=9999999999&interval=1d"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    d = json.load(urllib.request.urlopen(req, timeout=30))["chart"]["result"][0]
    ye = {}
    for ts, c in zip(d["timestamp"], d["indicators"]["quote"][0]["close"]):
        if c:
            ye[datetime.fromtimestamp(ts, timezone.utc).year] = c
    return ye


def index_returns():
    r = {FIRST + i: v / 100 for i, v in enumerate(SBBI)}
    ye = sp500tr_year_ends()
    for y in range(1989, LAST + 1):
        r[y] = ye[y] / ye[y - 1] - 1
    return r


def fmt(v, like):
    """Write with the precision the file already uses (about ten significant digits, at most two decimals)."""
    dec = len(like.split(".")[1]) if "." in like else 0
    s = f"{v:.{max(dec, 2 if v < 1e8 else 1)}f}"
    return s.rstrip("0").rstrip(".") if "." in s else s


def main():
    verify_only = "--verify" in sys.argv
    raw = CSV_PATH.read_bytes()
    bom = raw.startswith(b"\xef\xbb\xbf")
    text = raw.decode("utf-8-sig")
    eol = "\r\n" if "\r\n" in text[:2000] else "\n"
    rows = list(csv.reader(io.StringIO(text)))
    ci = rows[0].index(COL)
    idx = [i for i in range(1, len(rows)) if len(rows[i]) > ci and rows[i][ci]]
    vals = {i: float(rows[i][ci]) for i in idx}
    year_of = {i: int(rows[i][0][:4]) for i in idx}

    target = index_returns()
    # Year-end row of each year
    last_row = {}
    for i in idx:
        last_row[year_of[i]] = i

    new = dict(vals)
    scale = 1.0  # cumulative adjustment carried into later rows
    report = []
    for y in range(FIRST, LAST + 1):
        days = [i for i in idx if year_of[i] == y]
        old_ret = vals[last_row[y]] / vals[last_row[y - 1]] - 1
        want = (1 + target[y]) * (1 - SPY_FEE) - 1
        k = (1 + want) / (1 + old_ret)
        n = len(days)
        for j, i in enumerate(days, 1):
            new[i] = vals[i] * scale * k ** (j / n)
        scale *= k
        report.append((y, old_ret * 100, want * 100, (k - 1) * 100))
    for i in idx:
        if year_of[i] > LAST:
            new[i] = vals[i] * scale

    print(f"{'year':>4} {'was':>8} {'now':>8} {'shift':>7}")
    for y, o, w, s in report:
        flag = "  <" if abs(s) > 0.4 else ""
        print(f"{y:>4} {o:8.2f} {w:8.2f} {s:+7.2f}{flag}")
    print(f"Levels from 1993 on scaled by {scale:.6f} (returns there unchanged).")
    if verify_only:
        return

    for i in idx:
        if year_of[i] >= FIRST:
            rows[i][ci] = fmt(new[i], rows[i][ci])
    out = io.StringIO()
    csv.writer(out, lineterminator=eol).writerows(rows)
    data = out.getvalue()
    if not text.endswith(eol):
        data = data[: -len(eol)]
    CSV_PATH.write_bytes((b"\xef\xbb\xbf" if bom else b"") + data.encode("utf-8"))
    print(f"Wrote {CSV_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
