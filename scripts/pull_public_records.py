#!/usr/bin/env python3
"""pull_public_records.py: Composer's public record for every symphony (PRD V2.9).

    GET https://backtest-api.composer.trade/api/v1/public/symphonies/{id}

No key. 250 calls per minute (docs/PRD.md Section 13, Rate Limits), paced by
composer_pacer.RECORD_LADDER. Writes onto each database row:

    watchers, remixes      Composer's watcher_count / remix_count
    node_count             size in Composer nodes
    created_date           when the symphony was created (YYYY-MM-DD)
    logic_changed          last change to its logic (last_semantic_update_at)
    remixed_from           the symphony it was copied from, or null
    creator_id             Composer's 28-character creator id (user_sid); no name is published
    creator_composer       Composer's numeric creator id (user_id), a display label; see build_creator_labels.py
    review_status          Composer's community review: ACTIVE, REJECTED or null
    ai_summary             Composer's AI-written description, or null
    composer_oos           Composer's stats since the last logic change (light
                           costs), which build_oos.py turns into data/oos*.json
    record_date            the day this record was read

A 404 (deleted or made private on Composer) moves the row to Broken
(flag "excluded") with the reason below; a later successful read clears it.
When `logic_changed` differs from the row's `oos_date`, the logic was edited
since our last read: `oos_date` follows it (counted in the log).

Local (database.json exists) it reads every row of the full database; in CI,
the committed public slice. The owner's decision (2026-12-02): the full pull
runs only as part of a full refresh (run_full_refresh.py), not on its own.

    python scripts/pull_public_records.py                 # every row
    python scripts/pull_public_records.py --public        # only the public set
    python scripts/pull_public_records.py 50              # first 50, a smoke run
    python scripts/pull_public_records.py --scratch DIR   # resumable progress in DIR
"""
import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import public_database as pdb  # noqa: E402
from composer_pacer import Pacer, RECORD_LADDER, RateLimitStop  # noqa: E402

URL = "https://backtest-api.composer.trade/api/v1/public/symphonies/%s"
UA = "Mozilla/5.0 (composer-atlas public record refresh)"
GONE = "Deleted or private on Composer (public record 404)"
CHECKPOINT_EVERY = 100

# Composer's stats_* (their window: first trading day after the last logic
# change, to the latest close) mapped onto the oos.json row fields.
OOS_MAP = {
    "annualized_rate_of_return": "stats_annualized_rate_of_return",
    "cumulative_return": "stats_cumulative_return",
    "max_drawdown": "stats_max_drawdown",          # positive from Composer; stored negative
    "standard_deviation": "stats_standard_deviation",
    "sharpe_ratio": "stats_sharpe_ratio",
    "sortino_ratio": "stats_oos_sortino_ratio",
    "calmar_ratio": "stats_calmar_ratio",
    "win_rate": "stats_oos_win_rate",
    "size": "stats_size",
    # 2026-12-29 (V2.25, owner): already in this response, now kept
    "spy_beta": "stats_oos_spy_beta",
    "spy_alpha": "stats_oos_spy_alpha",
    "spy_pearson_r": "stats_oos_spy_pearson_r",
}


def fetch(sid):
    req = urllib.request.Request(URL % sid, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def day(ts):
    return str(ts)[:10] if ts else None


def compact(rec):
    """The fields we keep, from one public record."""
    num = lambda v: v if isinstance(v, (int, float)) else None  # noqa: E731
    logic = day(rec.get("last_semantic_update_at"))
    out = {
        "watchers": num(rec.get("watcher_count")),
        "remixes": num(rec.get("remix_count")),
        "node_count": num(rec.get("node_count")),
        "created_date": day(rec.get("created_at")),
        "logic_changed": logic,
        "remixed_from": rec.get("copied_from_symphony_sid") or None,
        "creator_id": rec.get("user_sid") or None,
        "creator_composer": num(rec.get("user_id")),
        "review_status": rec.get("community_review_status") or None,
        # 2026-12-29 (owner): ICDB parity, read from this same call
        "rebalance_frequency": rec.get("rebalance_frequency") or None,
        "rebalance_corridor": num(rec.get("rebalance_corridor_width")),
        "ai_summary": None,
        "composer_oos": None,
    }
    ai = rec.get("ai_description")
    if isinstance(ai, dict) and any(ai.get(k) for k in ("summary", "how_it_works", "value_proposition")):
        out["ai_summary"] = {k: ai.get(k) or None for k in ("summary", "how_it_works", "value_proposition", "categories")}
    start, end = day(rec.get("last_backtest_first_market_day")), day(rec.get("last_backtest_last_market_day"))
    # Guard, like refresh_oos.py's check_window(): Composer's window must start
    # on or after the last logic change, or these are not out-of-sample numbers.
    if start and end and logic and start >= logic:
        oos = {"requested_start": logic, "start": start, "end": end}
        for ours, theirs in OOS_MAP.items():
            oos[ours] = num(rec.get(theirs))
        if oos["max_drawdown"] is not None:
            oos["max_drawdown"] = -abs(oos["max_drawdown"])
        out["composer_oos"] = oos
    return out


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass
    args = sys.argv[1:]
    public_only = "--public" in args
    args = [a for a in args if a != "--public"]
    work = None
    if "--scratch" in args:
        i = args.index("--scratch")
        work = Path(args[i + 1]) / "public_records.json"
        del args[i:i + 2]
        work.parent.mkdir(parents=True, exist_ok=True)
    limit = int(args[0]) if args else None

    path = pdb.database_path()
    entries = pdb.load(path)
    ids = [e["symphony_id"] for e in entries if e.get("symphony_id")]
    if public_only and path != pdb.PUBLIC_JSON:
        keep = {e["symphony_id"] for e in pdb.load(pdb.PUBLIC_JSON)}
        ids = [i for i in ids if i in keep]
    ids = list(dict.fromkeys(ids))
    if limit:
        ids = ids[:limit]

    today = date.today().isoformat()
    store = {}
    if work and work.exists():
        saved = json.loads(work.read_text(encoding="utf-8"))
        if saved.get("_run") == today:
            store = saved.get("records", {})
            print("Resuming today's pull from %s (%d already read)." % (work, len(store)))
    todo = [i for i in ids if i not in store]

    pacer = Pacer("public record", RECORD_LADDER, after=False)
    print("%s: %d symphonies, %d to read. %s" % (path.name, len(ids), len(todo), pacer.describe()))

    def checkpoint():
        if work:
            tmp = Path(str(work) + ".tmp")
            tmp.write_text(json.dumps({"_run": today, "records": store}), encoding="utf-8")
            os.replace(tmp, work)

    stopped = None
    started = time.time()
    try:
        for n, sid in enumerate(todo, 1):
            try:
                store[sid] = compact(pacer.call(lambda: fetch(sid)))
            except RateLimitStop as e:
                stopped = str(e)
                break
            except urllib.error.HTTPError as e:
                store[sid] = {"_error": e.code}
            except Exception as e:  # noqa: BLE001 (a transient failure: leave the row as it was)
                print("  %s: %s: %s" % (sid, type(e).__name__, e))
            if n % CHECKPOINT_EVERY == 0:
                checkpoint()
                rate = n / max(1e-9, time.time() - started) * 60
                print("  %d/%d read (%.0f a minute)" % (n, len(todo), rate), flush=True)
    finally:
        checkpoint()

    # Apply to the rows.
    read = gone = moved = cleared = 0
    for e in entries:
        r = store.get(e.get("symphony_id"))
        if r is None:
            continue
        if r.get("_error") == 404:
            gone += 1
            e["flag"], e["error"] = "excluded", GONE
            e["record_date"] = today
            continue
        if "_error" in r:
            continue  # transient: keep what the row had
        read += 1
        if e.get("error") == GONE:
            e["flag"], e["error"] = None, None
            cleared += 1
        if r["logic_changed"] and str(e.get("oos_date") or "")[:10] != r["logic_changed"]:
            if e.get("oos_date"):
                moved += 1
            e["oos_date"] = r["logic_changed"]
        e.update(r)
        e["record_date"] = today

    pdb.write_database(path, entries)
    errs = sum(1 for v in store.values() if "_error" in v and v["_error"] != 404)
    print("Wrote %s: %d read, %d deleted/private (-> Broken), %d back from Broken, "
          "%d with a newer logic edit (OOS start moved), %d other errors, %d refusals."
          % (path.name, read, gone, cleared, moved, errs, pacer.refusals))
    if stopped:
        print("STOPPED: %s. Rerun with the same --scratch to resume." % stopped)
        sys.exit(2)
    if work and work.exists() and len(store) >= len(ids):
        work.unlink()


if __name__ == "__main__":
    main()
