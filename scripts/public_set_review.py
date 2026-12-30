#!/usr/bin/env python3
"""
public_set_review.py: apply the public-set rule (owner, 2026-12-30) to data/Public Database.xlsx.

    python scripts/public_set_review.py            # report only, changes nothing
    python scripts/public_set_review.py --apply    # back up the xlsx, then add and remove rows

The rule (docs/PRD.md Section 12, "Public set rule"):

ADD a symphony that is not yet public when it is not excluded or a duplicate and either
  1. it has proven itself live:
     - at least 365 days live since its last edit (OOS);
     - live and backtest CAGR both above 0;
     - OOS/BT ratio (live CAGR / backtest CAGR) of 0.70 or more, no upper limit;
     - 20+ watchers or 20+ remixes;
     - max drawdown better than -80%, unless watchers + remixes is 500 or more;
  2. or it is popular: 100+ watchers or 100+ remixes, unless rule REMOVE applies.

REMOVE a listed symphony when its max drawdown is worse than -95% and watchers + remixes is under 500.
A removed symphony comes back by itself once watchers + remixes reaches 500.

Visible curated strategies (data/strategies.json) are always public and are never touched here.
Rows that were added by rule 1 and no longer meet it are only reported, not removed (owner has not
ruled on that). Run monthly (owner, 2026-12-30); a run reads only local files.

Data freshness: watchers, remixes and stats come from data/database.json and OOS figures from
data/oos_full.json. For symphonies outside the public set these are as fresh as the last full refresh.
"""
import argparse
import json
import shutil
import sys
from datetime import date
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.path.insert(0, str(Path(__file__).resolve().parent))
import public_database as pdb  # noqa: E402

OOS_FULL = pdb.DATA / "oos_full.json"
BACKUP_DIR = Path.home() / "Documents" / "composer-refresh-logs"

MIN_LIVE_DAYS = 365
MIN_RATIO = 0.70
MIN_FOLLOWING = 20          # watchers or remixes, either one
POPULAR = 100               # watchers or remixes, either one
NEW_DD_FLOOR = -0.80        # new additions must be better than this ...
DD_EXCEPTION_SUM = 500      # ... unless watchers + remixes reaches this
REMOVE_DD = -0.95           # listed rows worse than this leave, unless watchers + remixes >= 500


def n(x):
    return x if isinstance(x, (int, float)) else 0


def following(e):
    return n(e.get("watchers")), n(e.get("remixes"))


def classify(e, oos):
    """('proven' | 'popular' | None, reason) for a candidate; reason explains a miss."""
    if e.get("flag") in ("excluded", "duplicate"):
        return None, "excluded or duplicate"
    w, r = following(e)
    dd = e.get("max_drawdown")
    big = w + r >= DD_EXCEPTION_SUM
    if isinstance(dd, (int, float)) and dd < REMOVE_DD and not big:
        return None, "drawdown worse than -95%"
    if max(w, r) >= POPULAR:
        return "popular", ""
    o = oos.get(e["symphony_id"]) or {}
    live, bt, days = o.get("annualized_rate_of_return"), e.get("annualized_rate_of_return"), o.get("oos_calendar_days")
    if not all(isinstance(x, (int, float)) for x in (live, bt, days)):
        return None, "no OOS record"
    if days < MIN_LIVE_DAYS:
        return None, "under a year live"
    if live <= 0 or bt <= 0:
        return None, "a CAGR at or below 0"
    if live / bt < MIN_RATIO:
        return None, "OOS/BT ratio under 0.70"
    if max(w, r) < MIN_FOLLOWING:
        return None, "under 20 watchers and remixes"
    if isinstance(dd, (int, float)) and dd <= NEW_DD_FLOOR and not big:
        return None, "drawdown -80% or worse"
    return "proven", ""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--apply", action="store_true", help="back up the xlsx, then write the changes")
    a = ap.parse_args()
    if not pdb.has_full() or not pdb.PUBLIC_XLSX.exists():
        sys.exit("Needs data/database.json and data/Public Database.xlsx (owner's machine only).")

    db = pdb.load(pdb.FULL_JSON)
    rows = {e["symphony_id"]: e for e in db if e.get("symphony_id")}
    oos = pdb.load(OOS_FULL).get("series", {})
    listed = pdb.read_xlsx_ids()
    listed_set = set(listed)
    curated = set(pdb.visible_curated_ids())

    adds, removes, lapsed = [], [], []
    for sid, e in rows.items():
        if sid in listed_set or sid in curated:
            continue
        kind, _ = classify(e, oos)
        if kind:
            adds.append((kind, e))
    for sid in listed:
        e = rows.get(sid)
        if not e or sid in curated:
            continue
        w, r = following(e)
        dd = e.get("max_drawdown")
        if isinstance(dd, (int, float)) and dd < REMOVE_DD and w + r < DD_EXCEPTION_SUM:
            removes.append(e)
        elif classify(e, oos)[0] is None:
            lapsed.append((e, classify(e, oos)[1]))

    total = len(set(listed) | curated) + len(adds) - len(removes)
    print(f"Public Database.xlsx lists {len(listed)} ids; {len(curated)} visible curated strategies are always public.")
    print(f"Add {len(adds)} ({sum(k == 'proven' for k, _ in adds)} proven live, {sum(k == 'popular' for k, _ in adds)} popular); "
          f"remove {len(removes)}; public set after: {total}.")
    if removes:
        print("\nRemove (drawdown worse than -95%, watchers + remixes under 500):")
        for e in removes:
            w, r = following(e)
            print(f"  {e['symphony_id']}  DD {e['max_drawdown']:.1%}  {w}+{r}={w + r}  {e.get('name', '')[:70]}")
    if lapsed:
        print(f"\nListed but no longer meeting the add rule ({len(lapsed)}, reported only, kept):")
        for e, why in lapsed[:40]:
            print(f"  {e['symphony_id']}  {why}  {e.get('name', '')[:60]}")
        if len(lapsed) > 40:
            print(f"  ... and {len(lapsed) - 40} more")

    if not a.apply:
        print("\nReport only. Re-run with --apply to write the changes.")
        return
    import openpyxl
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)
    backup = BACKUP_DIR / f"Public Database.backup-{date.today().isoformat()}.xlsx"
    shutil.copy2(pdb.PUBLIC_XLSX, backup)
    print(f"\nBackup: {backup}")
    wb = openpyxl.load_workbook(pdb.PUBLIC_XLSX)
    ws = wb.worksheets[0]
    header = [c.value for c in ws[1]]
    id_col = header.index("symphony_id") + 1
    drop = {e["symphony_id"] for e in removes}
    for r in range(ws.max_row, 1, -1):
        if str(ws.cell(row=r, column=id_col).value or "").strip() in drop:
            ws.delete_rows(r)
    for _, e in adds:
        row = []
        for h in header:
            v = pdb.creator_label(e) if h == "creator" else e.get(h)
            if isinstance(v, (dict, list)):
                v = json.dumps(v, ensure_ascii=False)
            row.append(v)
        ws.append(row)
    wb.save(pdb.PUBLIC_XLSX)
    print(f"Wrote {pdb.PUBLIC_XLSX.name}: +{len(adds)} rows, -{len(removes)} rows. "
          "Next: python scripts/export_summary.py, build_oos.py, build_overfit.py, build_strategy_extras.py, "
          "then check_database_keys.py and check_strategy_extras.py must PASS.")


if __name__ == "__main__":
    main()
