"""Symphony Explainer check: the explainer against the engine, on real and generated symphonies.

    python backtest-src/engine-rs/parity/explain.py [symphony dirs...]

Same inputs as run.py (the Backtester repo's saved symphonies plus 150 generated ones covering
every block and indicator). Checks that the explainer's hook leaves every day's holdings
bit-identical to the Rust engine, that each traced path's shares add up to that day's holdings,
and that every switch names a cause. Run after any change to src/symphony/.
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
    bundle = tmp / "explain.cjs"
    esbuild = SRC / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
    subprocess.run([str(esbuild), str(HERE / "explain-entry.ts"), "--bundle", "--platform=node", "--format=cjs",
                    "--outfile=" + str(bundle), "--define:import.meta.env.DEV=false", "--external:*?raw",
                    "--log-level=warning"], check=True)
    fuzz = tmp / "fuzz"
    fuzz.mkdir()
    subprocess.run(["node", str(HERE / "gen.cjs"), str(fuzz), "150"], check=True)
    dirs = sys.argv[1:] or [str(p) for p in [ATLAS.parent / "Backtester" / "price-cache" / "symphonies"] if p.exists()]
    env = dict(os.environ, EXPLAIN_BUNDLE=str(bundle))
    subprocess.run(["node", str(HERE / "explain.cjs"), str(ATLAS), *dirs, str(fuzz)], check=True, env=env)


if __name__ == "__main__":
    main()
