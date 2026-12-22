"""Parity check: the Rust engine against the TypeScript evaluator, bit for bit.

    python backtest-src/engine-rs/parity/run.py [symphony dirs...]

Runs every symphony through both engines over the shipped price cache and compares every
day's holdings (keys, key order, weights by Object.is) and the full backtest result. Also
generates 150 random symphonies that use every block and indicator. Any line other than
'identical' (or 'same error' from both engines) is a failure. Run after any change to
engine-rs/ or src/symphony/evaluator.ts, after `python scripts/build_backtest.py`.
Default symphony dir: the Backtester repo's saved symphonies (../Backtester/price-cache/symphonies).
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SRC = HERE.parent.parent
ATLAS = SRC.parent


def main():
    tmp = Path(tempfile.mkdtemp())
    bundle = tmp / "engines.cjs"
    esbuild = SRC / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
    subprocess.run([str(esbuild), str(HERE / "entry.ts"), "--bundle", "--platform=node", "--format=cjs",
                    "--outfile=" + str(bundle), "--define:import.meta.env.DEV=false", "--external:*?raw",
                    "--log-level=warning"], check=True)
    fuzz = tmp / "fuzz"
    fuzz.mkdir()
    subprocess.run(["node", str(HERE / "gen.cjs"), str(fuzz), "150"], check=True)
    dirs = sys.argv[1:] or [str(p) for p in [ATLAS.parent / "Backtester" / "price-cache" / "symphonies"] if p.exists()]
    env = dict(os.environ, PARITY_BUNDLE=str(bundle))
    subprocess.run(["node", str(HERE / "parity.cjs"), str(ATLAS), *dirs, str(fuzz)], check=True, env=env)


if __name__ == "__main__":
    main()
