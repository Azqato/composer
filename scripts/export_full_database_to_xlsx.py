#!/usr/bin/env python3
"""
export_full_database_to_xlsx.py: Regenerate data/Full Database.xlsx from
data/database.json (the canonical JSON source).

Local-only maintenance script, not part of the site's data pipeline or
deploy (composeratlas.com and all import/refresh tooling read from the
JSON, not the xlsx). Run this occasionally (e.g. monthly) if you want an
up-to-date spreadsheet snapshot for offline review.

Overwrites data/Full Database.xlsx completely, including its column
layout. Any manual edits made directly in the spreadsheet will be lost;
the JSON is the source of truth, not the other way around.

Fields holding nested objects (last_market_days_holdings,
active_asset_nodes) are serialized to a compact JSON string per cell,
since spreadsheet cells can't hold nested structures. `error` is mixed
type (a plain string for script errors, or an object for Composer's
data_warnings on a "caution"-flagged row) and is only JSON-serialized
when its value is actually a dict/list.

Usage:
    python scripts/export_full_database_to_xlsx.py
    python scripts/export_full_database_to_xlsx.py --public-creators

--public-creators (v1.104.1) fills only the creator column of the hand-edited
data/Public Database.xlsx (inserted after symphony_id if missing) and leaves every
other cell alone. Both files carry `creator`: the Atlas name, else the solarwolf
number, else Composer's number (docs/PRD.md V2.11).
    python scripts/export_full_database_to_xlsx.py --seed-public

--seed-public (v1.84.0) creates data/Public Database.xlsx instead: the same
columns, holding only the visible curated strategies. That file is the owner's
list of which symphonies the live site shows (docs/PRD.md Section 12); only its
symphony_id column is read, by scripts/export_summary.py. It refuses to run if
the file already exists, because unlike Full Database.xlsx it is hand-edited
and must never be regenerated over the owner's additions.
"""

import json
from datetime import date
from pathlib import Path

import sys

import openpyxl

sys.path.insert(0, str(Path(__file__).resolve().parent))
import public_database as pdb  # noqa: E402  (path set above)

BASE_DIR = Path(__file__).resolve().parent.parent
JSON_PATH = BASE_DIR / "data" / "database.json"
XLSX_PATH = BASE_DIR / "data" / "Full Database.xlsx"

JSON_FIELDS = {"last_market_days_holdings", "active_asset_nodes"}
SHEET_NAMES = {"creator_label": "creator"}
# The raw creator id and the three label ingredients stay in the JSON only; the
# sheet shows just the combined `creator` label (owner, 2026-12-03, v1.104.3).
JSON_ONLY = {"creator_id", "creator_atlas", "creator_solarwolf", "creator_composer"}


def main():
    entries = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    if not entries:
        print("No entries in database.json, nothing to export.")
        return

    # Every field any row has, in first-seen order (rows gain fields over time,
    # so the first row alone is not enough), plus the creator label (V2.11) right
    # after symphony_id: the Atlas name, else solarwolf number, else Composer's.
    headers = [k for k in dict.fromkeys(k for e in entries for k in e) if k not in JSON_ONLY]
    headers.insert(headers.index("symphony_id") + 1, "creator_label")
    if "--public-creators" in sys.argv[1:]:
        return update_public_creators(entries)
    out_path = XLSX_PATH
    if "--seed-public" in sys.argv[1:]:
        out_path = pdb.PUBLIC_XLSX
        if out_path.exists():
            raise SystemExit(f"{out_path.name} already exists; it is hand-edited, so it is never overwritten.")
        visible = set(pdb.visible_curated_ids())
        entries = [e for e in entries if e.get("symphony_id") in visible]

    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Sheet1"
    # The sheet's `creator` column is the readable label (V2.11).
    ws.append([SHEET_NAMES.get(h, h) for h in headers])

    for entry in entries:
        row = []
        for key in headers:
            val = pdb.creator_label(entry) if key == "creator_label" else entry.get(key)
            if key in JSON_FIELDS and val is not None:
                val = json.dumps(val, ensure_ascii=False)
            elif isinstance(val, (dict, list)):  # error, composer_oos, ai_summary, ...
                val = json.dumps(val, ensure_ascii=False)
            elif key == "refresh_date" and val:
                val = date.fromisoformat(val)
            row.append(val)
        ws.append(row)

    wb.save(out_path)
    print(f"Wrote {len(entries)} rows ({len(headers)} columns) to {out_path.name}")


def update_public_creators(entries):
    """Fill the creator column of the hand-edited Public Database.xlsx,
    inserting it after symphony_id if absent. Touches nothing else in the sheet."""
    path = pdb.PUBLIC_XLSX
    if not path.exists():
        raise SystemExit(f"{path.name} not found.")
    labels = {e.get("symphony_id"): pdb.creator_label(e) for e in entries}
    wb = openpyxl.load_workbook(path)
    ws = wb.worksheets[0]
    header = [c.value for c in ws[1]]
    if "creator_label" in header:  # renamed in v1.104.2
        ws.cell(row=1, column=header.index("creator_label") + 1, value="creator")
        header = [c.value for c in ws[1]]
    if "creator" in header:
        col = header.index("creator") + 1
    else:
        col = header.index("symphony_id") + 2
        ws.insert_cols(col)
        ws.cell(row=1, column=col, value="creator")
    id_col = [c.value for c in ws[1]].index("symphony_id") + 1
    filled = blank = 0
    for r in range(2, ws.max_row + 1):
        sid = ws.cell(row=r, column=id_col).value
        if not sid:
            continue
        val = labels.get(str(sid).strip())
        ws.cell(row=r, column=col, value=val)
        filled += val is not None
        blank += val is None
    wb.save(path)
    print(f"{path.name}: creator filled on {filled} rows, blank on {blank} (no creator: Composer's own symphonies)")


if __name__ == "__main__":
    main()
