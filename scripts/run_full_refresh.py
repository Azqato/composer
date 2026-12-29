#!/usr/bin/env python3
"""run_full_refresh.py: the owner's whole local full-database refresh, in order.
Local only (needs data/database.json), manual, never in CI. Does not commit.

The order is forced by what each step reads:

  1. refresh_full_database.py --priority   database.json (in-sample backtests)
  2. pull_public_records.py                Composer's public record for every row:
                                           watchers, remixes, nodes, creator, AI
                                           summary, deleted/private, and Composer's
                                           out-of-sample stats (V2.9)
  3. export_summary.py                     summaries <- database.json; merges CI rows back
  4. build_oos.py                          oos.json / oos_full.json from Composer's stats;
                                           follows step 3 (the public cut). Replaced
                                           refresh_oos.py on 2026-12-02 (owner's decision)
  5. stamp_leaderboard_scores.py           the page's score gives 35 of 100 points to
                                           out-of-sample, so it must follow step 4
  6. build_strategy_extras.py              reads database.json
  7. build_overfit.py                      reads the summary and oos_full
  8. check_database_keys.py                the deploy gate; must PASS before committing

The GitHub workflows refresh the public set on their own days (docs/PRD.md
Section 11). Every API step paces itself with composer_pacer.py: on a refusal
it waits out Composer's window, slows one rung and retries the same symphony
(PRD Section 13, Rate Limits). Expect about 5 hours for step 1 and about 30
minutes for step 2 (6,800 records at 250 a minute).

    python scripts/run_full_refresh.py                 # everything
    python scripts/run_full_refresh.py --from export   # resume after a finished step 1
    python scripts/run_full_refresh.py --from stamp    # e.g. after a manual OOS run

A step that exits non-zero stops the routine; rerun with --from that step. The
API steps checkpoint, so a resumed step picks up where it stopped.
"""
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
SCRIPTS = BASE_DIR / "scripts"

# Checkpoints of the two long API steps go here, outside the OneDrive-synced
# repo, so OneDrive uploads each repo file once at the end of its step instead
# of a 20 MB database.json every 30 seconds for hours. Downloads is not synced.
# An interrupted step leaves its checkpoint here and the rerun resumes from it.
SCRATCH = str(Path.home() / "Downloads" / "composer-refresh-work")

STEPS = [
    # --gentle: the slow ladders (composer_pacer.py), well under Composer's limits (owner, 2026-12-29)
    ("refresh", ["refresh_full_database.py", "--priority", "--gentle", "--scratch", SCRATCH]),
    ("records", ["pull_public_records.py", "--gentle", "--scratch", SCRATCH]),
    ("export", ["export_summary.py"]),
    ("oos", ["build_oos.py"]),
    ("stamp", ["stamp_leaderboard_scores.py"]),
    ("extras", ["build_strategy_extras.py"]),
    ("overfit", ["build_overfit.py"]),
    ("check", ["check_database_keys.py"]),
]

PUBLIC_FILES = (
    "data/database_public.json data/database_public.js "
    "data/database_summary.json data/database_summary.js "
    "data/oos.json data/oos.js "
    "data/strategy_extras.json data/strategy_extras.js "
    "data/overfit.json data/overfit.js"
)


def stamp():
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def main():
    if not (BASE_DIR / "data" / "database.json").exists():
        raise SystemExit("data/database.json not found: this routine is for the owner's machine only.")
    names = [n for n, _ in STEPS]
    start = names[0]
    if "--from" in sys.argv:
        start = sys.argv[sys.argv.index("--from") + 1]
        if start not in names:
            raise SystemExit(f"--from must be one of: {', '.join(names)}")

    began = time.time()
    for name, argv in STEPS[names.index(start):]:
        print(f"\n===== [{stamp()}] step '{name}': {' '.join(argv)} =====", flush=True)
        t = time.time()
        code = subprocess.run([sys.executable, "-u", str(SCRIPTS / argv[0])] + argv[1:],
                              cwd=BASE_DIR).returncode
        print(f"===== [{stamp()}] step '{name}' exited {code} after {(time.time() - t) / 60:.1f} min =====",
              flush=True)
        if code != 0:
            raise SystemExit(f"Stopped at '{name}'. Fix it, then: python scripts/run_full_refresh.py --from {name}")

    print(f"\nAll steps done in {(time.time() - began) / 3600:.1f} h. Nothing was committed. To publish:")
    print(f"  git add {PUBLIC_FILES}")
    print('  git commit -m "data: local full database refresh - YYYY-MM-DD" && git push origin main')


if __name__ == "__main__":
    main()
