"""Pull daily backtest values for the scoring walk-forward test, without touching the database.

    python scripts/pull_daily_series.py              # the public set (data/database_public.json)
    python scripts/pull_daily_series.py --full       # every row in data/database.json (local only)
    python scripts/pull_daily_series.py --dry-run    # list what would be fetched, no API calls
    python scripts/pull_daily_series.py --limit 5    # first N due rows only (a quick test)

Each symphony's backtest is fetched from Composer exactly as scripts/refresh_full_database.py does
(same endpoint, same BODY) and its daily values are saved by that script's save_daily_series() to
data/daily_series/<id>.json.gz (gitignored and .assetsignore'd: local only, PRD Section 12).
Rows already saved within the last --fresh-days days (default 7) are skipped, so a stopped run
resumes where it left off. database.json and every other data file are never written.

Pacing: the approved backtest ladder (composer_pacer.BACKTEST_LADDER, PRD Section 13: 75-85% of the
measured limit with a new random gap per call, start to start). A 429 waits for the window and steps
down a rung; refused at the slowest rung, or blocked by a firewall page, the run stops and keeps what
it has. Never work around a block.
"""
import argparse
import gzip
import json
import sys
import time
import urllib.error
from datetime import date, timedelta
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from composer_pacer import BACKTEST_LADDER, Pacer, RateLimitStop  # noqa: E402
import public_database as pdb  # noqa: E402
import refresh_full_database as rfd  # noqa: E402  (post, BODY, API_BASE, save_daily_series, SERIES_DIR)


def saved_on(symphony_id):
    """Date the series was saved, or None."""
    f = rfd.SERIES_DIR / f"{symphony_id}.json.gz"
    if not f.exists():
        return None
    try:
        with gzip.open(f, "rt", encoding="utf-8") as fh:
            return date.fromisoformat(json.load(fh).get("saved", "1970-01-01"))
    except (OSError, ValueError):
        return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--full", action="store_true", help="every row of data/database.json instead of the public set")
    ap.add_argument("--dry-run", action="store_true", help="list what would be fetched; no API calls")
    ap.add_argument("--limit", type=int, default=0, help="fetch at most N rows")
    ap.add_argument("--fresh-days", type=int, default=7, help="skip series saved within this many days")
    a = ap.parse_args()

    if a.full:
        if not pdb.has_full():
            sys.exit("data/database.json is not here (local only); run without --full for the public set")
        rows = pdb.load(pdb.FULL_JSON)
    else:
        rows = pdb.load(pdb.PUBLIC_JSON)
    ids, seen = [], set()
    for r in rows:
        sid = r.get("symphony_id")
        if sid and sid not in seen and r.get("flag") not in ("excluded", "duplicate"):
            seen.add(sid); ids.append((sid, r.get("name") or sid))
    cutoff = date.today() - timedelta(days=a.fresh_days)
    due = [(s, n) for s, n in ids if not ((d := saved_on(s)) and d >= cutoff)]
    if a.limit:
        due = due[:a.limit]
    print(f"{len(ids)} symphonies in the {'full' if a.full else 'public'} set; {len(ids) - len(due) if not a.limit else '-'} "
          f"already saved within {a.fresh_days} days; {len(due)} to fetch.")
    if a.dry_run:
        for s, n in due[:5] + (due[-5:] if len(due) > 10 else []):
            print(f"  {s}  {n}")
        print("Dry run: no API calls made.")
        return

    pacer = Pacer("backtest", BACKTEST_LADDER, after=False)
    print(pacer.describe())
    ok = fail = 0
    started = time.time()
    try:
        for i, (sid, name) in enumerate(due):
            print(f"[{i + 1}/{len(due)}] {name} ({sid}) ... ", end="", flush=True)
            try:
                url = f"{rfd.API_BASE}/api/v0.1/symphonies/{sid}/backtest"
                result = pacer.call(lambda: rfd.post(url, rfd.BODY))
                if rfd.save_daily_series(result, sid):
                    ok += 1; print("saved")
                else:
                    fail += 1; print("no daily values in the response")
            except RateLimitStop as e:
                print(f"\nStopping: {e}. Saved series are kept; run again later to continue.")
                break
            except urllib.error.HTTPError as e:
                fail += 1; print(f"FAILED: HTTPError {e.code}: {e.reason}")
            except Exception as e:  # one bad row never stops the run
                fail += 1; print(f"FAILED: {type(e).__name__}: {e}")
    finally:
        mins = (time.time() - started) / 60
        print(f"\nDone. saved={ok} failed={fail} in {mins:.1f} min, {pacer.refusals} rate-limit refusal(s)")


if __name__ == "__main__":
    main()
