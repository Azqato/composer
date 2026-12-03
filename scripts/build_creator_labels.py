#!/usr/bin/env python3
"""build_creator_labels.py: readable creator labels for the Database page (PRD V2.11).

Composer identifies a creator by a 28-character id (user_sid), stored as creator_id. The page labels
each creator, in the owner's priority order (decided 2026-12-03):

  1. creator_atlas      a name set by hand in data/creator_names.json, e.g. "zoop"
  2. creator_solarwolf  the solarwolf database's short creator number, from the
                     owner's icdb.solarwolf.xyz export (strategy_id,user_id)
  3. creator_composer   Composer's own numeric user_id, from its public record

All three are written onto every database row of that creator; the page picks the
first one present, and the Details dialog shows both numbers. Atlas never invents a
number, so nothing can collide.

Local only (needs data/database.json). Run it after a full refresh, or whenever the
owner drops in a newer solarwolf export:

    python scripts/build_creator_labels.py --solarwolf "C:/Users/<you>/Downloads/<n>-symphonies.csv"
    python scripts/build_creator_labels.py            # names + Composer numbers only

then export_summary.py. Composer numbers missing from the rows are looked up once
per creator through the keyless public record endpoint, paced like
pull_public_records.py; pull_public_records.py keeps them current afterwards.
"""
import csv
import json
import sys
import urllib.error
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import public_database as pdb  # noqa: E402
from composer_pacer import Pacer, RECORD_LADDER, RateLimitStop  # noqa: E402
from pull_public_records import fetch  # noqa: E402

NAMES_JSON = pdb.BASE_DIR / "data" / "creator_names.json"
LABEL_FIELDS = ("creator_atlas", "creator_solarwolf", "creator_composer")


def read_solarwolf(path):
    """{symphony_id: solarwolf creator number} from the owner's export."""
    out = {}
    with open(path, encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            sid, num = (row.get("strategy_id") or "").strip(), (row.get("user_id") or "").strip()
            if sid and num.isdigit():
                out[sid] = int(num)
    return out


def main():
    args = sys.argv[1:]
    sw_path = None
    if "--solarwolf" in args:
        sw_path = args[args.index("--solarwolf") + 1]
    if not pdb.has_full():
        raise SystemExit("data/database.json not found: this script runs on the owner's machine only.")

    entries = pdb.load(pdb.FULL_JSON)
    by_creator = defaultdict(list)
    for e in entries:
        if e.get("creator_id"):
            by_creator[e["creator_id"]].append(e)

    names = json.loads(NAMES_JSON.read_text(encoding="utf-8")).get("names", {})

    # Solarwolf numbers: from a new export if given, otherwise keep what the rows have.
    sw = {}
    if sw_path:
        per_symphony = read_solarwolf(sw_path)
        seen = defaultdict(set)
        for cid, rows in by_creator.items():
            for e in rows:
                if e["symphony_id"] in per_symphony:
                    seen[cid].add(per_symphony[e["symphony_id"]])
        clash = {c: v for c, v in seen.items() if len(v) > 1}
        if clash:
            raise SystemExit(f"FAIL: {len(clash)} creator(s) have more than one solarwolf number: {list(clash.items())[:5]}")
        owners = defaultdict(set)
        for c, v in seen.items():
            owners[next(iter(v))].add(c)
        shared = {n: c for n, c in owners.items() if len(c) > 1}
        if shared:
            raise SystemExit(f"FAIL: {len(shared)} solarwolf number(s) cover more than one creator: {list(shared.items())[:5]}")
        sw = {c: next(iter(v)) for c, v in seen.items()}
    else:
        for cid, rows in by_creator.items():
            v = {e.get("creator_solarwolf") for e in rows} - {None}
            if v:
                sw[cid] = min(v)

    # Composer numbers: reuse any the rows already hold, look up the rest once per creator.
    composer = {}
    for cid, rows in by_creator.items():
        v = {e.get("creator_composer") for e in rows} - {None}
        if v:
            composer[cid] = min(v)
    todo = [c for c in by_creator if c not in composer]
    pacer = Pacer("public record", RECORD_LADDER, after=False)
    print(f"{len(by_creator)} creators; {len(todo)} Composer number(s) to look up. {pacer.describe()}")
    failed = []
    for n, cid in enumerate(todo, 1):
        # Try the creator's symphonies until one answers (deleted ones 404).
        rows = sorted(by_creator[cid], key=lambda e: bool(e.get("error")))
        got = None
        for e in rows[:5]:
            try:
                rec = pacer.call(lambda: fetch(e["symphony_id"]))
            except RateLimitStop as ex:
                raise SystemExit(f"STOPPED: {ex}. Rerun; numbers already written are kept.")
            except urllib.error.HTTPError:
                continue
            if rec.get("user_sid") == cid and isinstance(rec.get("user_id"), int):
                got = rec["user_id"]
                break
        if got is None:
            failed.append(cid)
        else:
            composer[cid] = got
        if n % 50 == 0:
            print(f"  {n}/{len(todo)} looked up", flush=True)

    unknown_names = [c for c in names if c not in by_creator]
    for cid, rows in by_creator.items():
        for e in rows:
            e["creator_atlas"] = names.get(cid)
            e["creator_solarwolf"] = sw.get(cid)
            e["creator_composer"] = composer.get(cid)
    pdb.write_database(pdb.FULL_JSON, entries)

    labelled = sum(1 for c in by_creator if names.get(c) or c in sw or c in composer)
    print(f"Wrote {pdb.FULL_JSON.name}: {len(by_creator)} creators, {sum(1 for c in by_creator if names.get(c))} named, "
          f"{len(sw)} with a solarwolf number, {len(composer)} with a Composer number, "
          f"{len(by_creator) - labelled} with no label.")
    if failed:
        print(f"note: no Composer number for {len(failed)} creator(s) (every symphony tried was gone): {failed[:10]}")
    if unknown_names:
        print(f"note: {len(unknown_names)} named creator id(s) are not in the database: {unknown_names}")
    print("Next: python scripts/export_summary.py")


if __name__ == "__main__":
    main()
