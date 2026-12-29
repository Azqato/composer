"""Build js/explainer-engine.js, the engine behind /symphony-explainer.

Usage: python scripts/build_explainer.py

Bundles backtest-src/src/explain-entry.ts (the Backtester's own evaluator plus the explainer,
backtest-src/src/symphony/explain.ts) with esbuild into one minified script that sets
window.AtlasExplain. Rebuild after any change to backtest-src/src/symphony/. See PRD
"Symphony Explainer".
"""
import os
import subprocess
import sys
from pathlib import Path

ATLAS = Path(__file__).resolve().parent.parent
SRC = ATLAS / "backtest-src"
ESBUILD = SRC / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
OUT = ATLAS / "js" / "explainer-engine.js"


def main():
    if not ESBUILD.exists():
        sys.exit("esbuild not found: run `npm install` in backtest-src/ first")
    subprocess.run([str(ESBUILD), str(SRC / "src" / "explain-entry.ts"), "--bundle", "--minify",
                    "--format=iife", "--target=es2020", "--outfile=" + str(OUT),
                    "--define:import.meta.env.DEV=false", "--external:*?raw", "--legal-comments=none", "--log-level=warning"],
                   check=True)
    text = OUT.read_text(encoding="utf-8")
    OUT.write_text("/* Built from backtest-src/src/explain-entry.ts by scripts/build_explainer.py. Do not edit. */\n"
                   + text, encoding="utf-8", newline="\n")
    print("Built js/explainer-engine.js (%.0f KB)" % (OUT.stat().st_size / 1024))


if __name__ == "__main__":
    main()
