"""Write the Composer referral code into each page's static HTML.

Why: js/app.js fills the code in at runtime, and most AI crawlers and many
search fetchers do not run JavaScript, so until 2026-12-27 the code appeared
nowhere in the HTML a crawler reads. This script copies it into the HTML.

js/app.js (REFERRAL_CODE) is still the only place the code is defined. The
copies here are generated from it, never typed by hand. If the code ever
changes, edit app.js and run this script. `--check` (run in CI before deploy)
fails if any page is out of date, so a stale copy cannot ship.

What it writes, all visible to people and crawlers alike (no hidden text):
  1. In every page with <footer id="footer-root">: a short referral line with
     the code and the disclosure, between referral:start/end markers.
     renderFooter() in app.js keeps that line when it draws the footer.
  2. In every <code data-referral-code> element: the code as its text, where
     it used to be a blank placeholder filled in by JavaScript.

Usage: python scripts/sync_referral.py [--check]
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "js" / "app.js"
START, END = "<!-- referral:start -->", "<!-- referral:end -->"

# One template, here only. Plain facts, the same text for every reader.
LINE = (
    '<p class="footer-referral" data-referral-static>'
    "New to Composer? If you haven't opened an account yet, sign up with referral code "
    '<code class="ref-code-inline">{code}</code> and Composer adds $50 to your new account once it '
    "is funded with at least $50. The code can't be added after signup. It has been confirmed "
    "working, and there is no limit on how many people can use it. Disclosure: it is the site "
    'author\'s own code, and the author earns a referral bonus. <a href="{href}">How it works</a>'
    "</p>"
)


def referral_code():
    m = re.search(r"const REFERRAL_CODE = '([^']+)';", APP.read_text(encoding="utf-8"))
    if not m:
        sys.exit("sync_referral: REFERRAL_CODE not found in js/app.js")
    return m.group(1)


def pages():
    """Tracked site pages only: ignored local files and private folders are left alone."""
    skip = ("creations/", "backtest-src/", "backtest/", "brand/")
    out = subprocess.run(["git", "ls-files", "*.html"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    for rel in sorted(out.split()):
        if not rel.startswith(skip):
            yield ROOT / rel, rel


def _read(path):
    with open(path, encoding="utf-8", newline="") as f:   # keep CRLF or LF as found
        return f.read()


def _write(path, text):
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)


def render(text, rel, code):
    """Return the page with the static referral copies brought up to date."""
    href = "../" * rel.count("/") + "referral.html"
    block = START + LINE.format(code=code, href=href) + END
    # 1. the footer line: replace an existing block, or fill an empty footer root
    if START in text:
        text = re.sub(re.escape(START) + ".*?" + re.escape(END), lambda _: block, text, flags=re.S)
    else:
        text = re.sub(r'(<footer id="footer-root">)\s*(</footer>)',
                      lambda m: m.group(1) + block + m.group(2), text)
    # 2. the code boxes: <code ... data-referral-code ...>anything</code>
    text = re.sub(r"(<code\b[^>]*\bdata-referral-code\b[^>]*>)(.*?)(</code>)",
                  lambda m: m.group(1) + code + m.group(3), text, flags=re.S)
    return text


def apply_to(path, code=None):
    """Update one file in place (used by page builders such as build_research.py)."""
    path = Path(path)
    rel = path.resolve().relative_to(ROOT).as_posix()
    old = _read(path)
    new = render(old, rel, code or referral_code())
    if new != old:
        _write(path, new)
    return new != old


def main():
    check = "--check" in sys.argv
    code = referral_code()
    stale, changed, covered = [], [], 0
    for p, rel in pages():
        old = _read(p)
        if 'id="footer-root"' not in old and "data-referral-code" not in old:
            continue
        covered += 1
        new = render(old, rel, code)
        if new == old:
            continue
        if check:
            stale.append(rel)
        else:
            _write(p, new)
            changed.append(rel)
    if check:
        if stale:
            print("Referral code copies are out of date in: " + ", ".join(stale))
            print("Run: python scripts/sync_referral.py")
            sys.exit(1)
        print(f"Referral code copies up to date in {covered} pages.")
    else:
        print(f"Updated {len(changed)} of {covered} pages." + (" " + ", ".join(changed) if changed else ""))


if __name__ == "__main__":
    main()
