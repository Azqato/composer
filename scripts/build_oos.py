#!/usr/bin/env python3
"""build_oos.py: out-of-sample statistics from Composer's own numbers (PRD V2.9).

The owner's decision (2026-12-02): drop our out-of-sample re-runs and use the
stats Composer publishes in each symphony's public record. They cover the same
window as ours (the first trading day after the last logic change, to the
latest close) but with lighter trading costs: on 2026-12-02 they ran 4 to 24
points a year above our with-costs re-run, most for fast-trading symphonies.
pull_public_records.py stores them on each row as `composer_oos`; this script
writes them into data/oos_full.json (local) and data/oos.json (public rows), in
the same row format refresh_oos.py wrote, so the Leaderboard, the Overfit Check
and the Database page read them unchanged. Each row carries "source":
"composer". Rows without a public record yet keep their stored re-run.

Run after export_summary.py (oos.json keeps the rows in the public summary).
refresh_oos.py is retired from the pipeline; it stays in the repo for reference.

    python scripts/build_oos.py
"""
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import public_database as pdb  # noqa: E402
from refresh_oos import MIN_OOS_DAYS, load_spy, load_store, spy_return, write_out  # noqa: E402

FIELDS = ("annualized_rate_of_return", "cumulative_return", "max_drawdown", "standard_deviation",
          "sharpe_ratio", "sortino_ratio", "calmar_ratio", "win_rate", "size")


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass
    entries = pdb.load(pdb.database_path())
    store = load_store()
    dates, closes = load_spy()
    added = short = dropped = kept = 0
    for e in entries:
        sid = e.get("symphony_id")
        if not sid:
            continue
        if e.get("error") and str(e.get("error")).startswith("Deleted or private on Composer"):
            if store.pop(sid, None) is not None:
                dropped += 1
            continue
        c = e.get("composer_oos")
        if not c:
            if sid in store:
                kept += 1
            continue
        days = (date.fromisoformat(c["end"]) - date.fromisoformat(c["start"])).days
        if days < MIN_OOS_DAYS:
            # Too short to judge, the same floor refresh_oos.py applied.
            if store.pop(sid, None) is not None:
                dropped += 1
            short += 1
            continue
        row = {"requested_start": c["requested_start"], "requested_end": c["end"],
               "start": c["start"], "end": c["end"], "oos_calendar_days": days}
        for f in FIELDS:
            row[f] = c.get(f)
        row["spy_return"] = spy_return(dates, closes, row["start"], row["end"])
        row["excess_return"] = (row["cumulative_return"] - row["spy_return"]
                                if row["spy_return"] is not None and row["cumulative_return"] is not None else None)
        row["source"] = "composer"
        store[sid] = row
        added += 1
    write_out(store)
    print("oos: %d rows from Composer, %d under %d days left out, %d older re-runs kept "
          "(no public record yet), %d removed; %d rows in the store."
          % (added, short, MIN_OOS_DAYS, kept, dropped, len(store)))


if __name__ == "__main__":
    main()
