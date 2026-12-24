#!/usr/bin/env python3
"""Build the Research section: research/index.html and its data pages.

Pages are written as complete static HTML (chart drawn as inline SVG, every
number in a real <table>), so a crawler that does not run JavaScript still sees
all of it. The small script on each page only adds the hover tooltip.

Page: research/sp500-years-to-double.html
  How many whole calendar years the S&P 500 took to double (a 100% total
  return, dividends reinvested) from the start of each year since 1926.
  Data, "ours + SPY":
    - before SPY's 1993-01-29 launch: SPYSIM from the Backtester's bundled
      history (backtest-src/src/assets/data/testfolio-sim.csv), the S&P 500
      total return less SPY's 0.0945% fee, corrected 2026-12-24 by
      scripts/fix_spysim_history.py against SBBI, Shiller, Damodaran and the
      official S&P 500 Total Return index;
    - from 1993-01-29: SPY's dividend-adjusted daily closes from Yahoo.
  Only finished calendar years count. A start year that has not reached 2x is
  shown as "not yet" with its growth so far.

Yearly update: .github/workflows/refresh-research.yml runs this in early
January. If the page already covers the latest finished year it exits without
writing (pass --force to rebuild anyway), so a run never produces a commit
from Yahoo's small re-adjustments alone.

    python scripts/build_research.py [--force]
"""
import csv
import html
import json
import re
import statistics
import sys
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SIM_CSV = ROOT / "backtest-src" / "src" / "assets" / "data" / "testfolio-sim.csv"
OUT_DIR = ROOT / "research"
PAGE = OUT_DIR / "sp500-years-to-double.html"
DATA_CSV = OUT_DIR / "data" / "sp500-years-to-double.csv"
HUB = OUT_DIR / "index.html"
SITE = "https://composeratlas.com"
SPY_START = "1993-01-29"
FIRST_YEAR = 1926
MARK_RE = re.compile(r'data-through-year="(\d{4})"')

MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def short_date(iso):
    y, m, d = iso.split("-")
    return f"{MONTHS[int(m) - 1]} {int(d)}, {y}"


# ---------------------------------------------------------------- data

def load_sim():
    with SIM_CSV.open(encoding="utf-8-sig", newline="") as fh:
        rows = csv.reader(fh)
        head = next(rows)
        ci = head.index("SPYSIM")
        return {r[0]: float(r[ci]) for r in rows if len(r) > ci and r[ci]}


def load_spy():
    url = ("https://query1.finance.yahoo.com/v8/finance/chart/SPY"
           "?period1=727660800&period2=9999999999&interval=1d&events=div%2Csplit")
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    res = json.load(urllib.request.urlopen(req, timeout=60))["chart"]["result"][0]
    adj = res["indicators"]["adjclose"][0]["adjclose"]
    out = {}
    for ts, px in zip(res["timestamp"], adj):
        if px:
            d = datetime.fromtimestamp(ts, timezone.utc).date().isoformat()
            out[d] = px
    if SPY_START not in out:
        raise SystemExit(f"SPY download has no {SPY_START} close; refusing to splice")
    return out


def daily_series():
    sim, spy = load_sim(), load_spy()
    if SPY_START not in sim:
        raise SystemExit(f"SPYSIM has no {SPY_START} row; refusing to splice")
    k = sim[SPY_START] / spy[SPY_START]
    series = {d: v for d, v in sim.items() if d < SPY_START}
    series.update({d: v * k for d, v in spy.items() if d >= SPY_START})
    return dict(sorted(series.items()))


def build_data():
    s = daily_series()
    dates = list(s)
    year_end, year_end_date = {}, {}
    for d in dates:
        year_end[int(d[:4])] = s[d]
        year_end_date[int(d[:4])] = d
    # A year is finished once a trading day of the next year is in the data
    last = max(y for y in year_end if y + 1 in year_end)
    ret = {y: year_end[y] / year_end[y - 1] - 1 for y in range(FIRST_YEAR, last + 1)}
    first_next = min(d for d in dates if d.startswith(str(last + 1)))
    rows = []
    for y in range(FIRST_YEAR, last + 1):
        g, n, done = 1.0, 0, False
        for z in range(y, last + 1):
            g *= 1 + ret[z]
            n += 1
            if g >= 2:
                done = True
                break
        rows.append({"start": y, "years": n, "done": done, "growth": g,
                     "doubled_in": y + n - 1 if done else None, "ret": ret[y]})
    return {"rows": rows, "last": last, "through": year_end_date[last], "modified": first_next}


# ---------------------------------------------------------------- chart

def svg_chart(rows):
    W, H = 1000, 440
    L, R, T, B = 44, 8, 34, 40
    pw, ph = W - L - R, H - T - B
    top = max(5, -(-max(r["years"] for r in rows) // 5) * 5)
    band = pw / len(rows)
    bw = max(1.0, band - 2)  # 2px surface gap between bars
    y_of = lambda v: T + ph - v / top * ph
    out = [f'<svg class="rs-chart" viewBox="0 0 {W} {H}" role="img" aria-labelledby="rs-chart-title rs-chart-desc" preserveAspectRatio="xMidYMid meet">',
           '<title id="rs-chart-title">Years for the S&amp;P 500 to double, by starting year</title>',
           f'<desc id="rs-chart-desc">Bar chart of whole calendar years needed to reach a 100% total return from the start of each year, {rows[0]["start"]} to {rows[-1]["start"]}. The full numbers are in the table below.</desc>']
    for v in range(0, top + 1, 5):
        y = y_of(v)
        cls = "rs-axis" if v == 0 else "rs-grid"
        out.append(f'<line class="{cls}" x1="{L}" x2="{W - R}" y1="{y:.1f}" y2="{y:.1f}"/>')
        out.append(f'<text class="rs-tick" x="{L - 8}" y="{y + 4:.1f}" text-anchor="end">{v}</text>')
    out.append(f'<text class="rs-tick" x="{L - 8}" y="{T - 16}" text-anchor="end">Years</text>')
    first_open = None
    for i, r in enumerate(rows):
        x = L + i * band + (band - bw) / 2
        y0, y1 = y_of(0), y_of(r["years"])
        rad = min(4, bw / 2, (y0 - y1) / 2)
        d = (f"M{x:.2f},{y0:.2f}V{y1 + rad:.2f}Q{x:.2f},{y1:.2f} {x + rad:.2f},{y1:.2f}"
             f"H{x + bw - rad:.2f}Q{x + bw:.2f},{y1:.2f} {x + bw:.2f},{y1 + rad:.2f}V{y0:.2f}Z")
        cls = "rs-bar" if r["done"] else "rs-bar rs-open"
        if not r["done"] and first_open is None:
            first_open = (x, y1)
        out.append(f'<path class="{cls}" d="{d}"/>')
        if r["start"] % 10 == 0:
            out.append(f'<text class="rs-tick" x="{x + bw / 2:.1f}" y="{H - B + 20}" text-anchor="middle">{r["start"]}</text>')
    if first_open:
        # Above the tallest bar under the label's width, so it never sits on a bar
        n_open = sum(1 for r in rows if not r["done"])
        under = rows[-(n_open + 9):]
        y = y_of(max(r["years"] for r in under)) - 10
        out.append(f'<text class="rs-note" x="{W - R}" y="{y:.1f}" text-anchor="end">Not yet doubled &#8600;</text>')
    # Hit targets: full-height columns, wider than the bars
    for i, r in enumerate(rows):
        x = L + i * band
        tip = tooltip(r)
        out.append(f'<rect class="rs-hit" x="{x:.2f}" y="{T}" width="{band:.2f}" height="{ph}" data-tip="{html.escape(tip)}"><title>{html.escape(tip.replace("|", ": "))}</title></rect>')
    out.append("</svg>")
    return "\n".join(out)


def tooltip(r):
    if r["done"]:
        yrs = "1 year" if r["years"] == 1 else f'{r["years"]} years'
        return f'{r["start"]}|{yrs}, doubled by the end of {r["doubled_in"]} ({r["growth"]:.2f}x)'
    return f'{r["start"]}|Not yet doubled: {r["growth"]:.2f}x after {r["years"]} year{"s" if r["years"] != 1 else ""}'


# ---------------------------------------------------------------- page

def pct(v):
    return f'{"+" if v >= 0 else "−"}{abs(v) * 100:.1f}%'


def head(title, desc, canonical, depth, extra_ld):
    up = "../" * depth
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- GENERATED by scripts/build_research.py. Edit the script, not this file. -->
  <script>
    (function () {{
      try {{
        var t = localStorage.getItem('ca-theme');
        if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
      }} catch (e) {{}}
    }})();
  </script>
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Composer Atlas">
  <meta property="og:url" content="{canonical}">
  <link rel="canonical" href="{canonical}">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(desc)}">
  <meta name="twitter:card" content="summary">
  <meta name="description" content="{html.escape(desc)}">
  <title>{html.escape(title)}: Composer Atlas</title>
  <link rel="icon" href="{up}favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{up}css/main.css">
  <script type="application/ld+json">{json.dumps(extra_ld, ensure_ascii=False)}</script>
  <style>
    .rs-wrap {{ max-width: 920px; }}
    .rs-wrap .prose a, .rs-caption a {{ color: var(--color-green); }}
    .rs-lede {{ color: var(--color-secondary); font-size: 1.0625rem; margin: 0 0 28px; max-width: 70ch; }}
    .rs-meta {{ color: var(--color-secondary); font-size: .875rem; margin: 0 0 24px; }}
    .rs-tiles {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin: 0 0 28px; }}
    .rs-tile {{ background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 14px 16px; }}
    .rs-tile .k {{ color: var(--color-secondary); font-size: .8125rem; }}
    .rs-tile .v {{ color: var(--color-primary); font-size: 1.5rem; font-weight: 600; font-variant-numeric: tabular-nums; margin-top: 2px; }}
    .rs-tile .s {{ color: var(--color-secondary); font-size: .8125rem; margin-top: 2px; }}
    .rs-figure {{ position: relative; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 16px 12px 8px; margin: 0 0 8px; overflow-x: auto; }}
    .rs-chart {{ display: block; width: 100%; min-width: 640px; height: auto; font-family: var(--font-sans); }}
    .rs-grid {{ stroke: var(--color-border); stroke-width: 1; stroke-dasharray: 3 4; }}
    .rs-axis {{ stroke: var(--color-border-strong); stroke-width: 1; }}
    .rs-tick {{ fill: var(--color-secondary); font-size: 12px; font-variant-numeric: tabular-nums; }}
    .rs-note {{ fill: var(--color-secondary); font-size: 12px; }}
    .rs-bar {{ fill: var(--color-green); }}
    .rs-open {{ fill: none; stroke: var(--color-green); stroke-width: 1.5; stroke-dasharray: 3 2; }}
    .rs-hit {{ fill: transparent; cursor: default; }}
    .rs-hit:hover + .rs-hit, .rs-hit:hover {{ fill: rgba(var(--rgb-slate), .10); }}
    .rs-caption {{ color: var(--color-secondary); font-size: .8125rem; margin: 0 0 32px; }}
    .rs-tip {{ position: absolute; pointer-events: none; background: var(--color-surface-raised); border: 1px solid var(--color-border-strong); border-radius: var(--radius-sm); padding: 6px 10px; font-size: .8125rem; color: var(--color-primary); white-space: nowrap; box-shadow: 0 4px 14px rgba(var(--rgb-shadow), .25); }}
    .rs-tip b {{ font-weight: 600; margin-right: 6px; }}
    .rs-table-wrap {{ overflow-x: auto; }}
    .rs-table {{ width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; font-size: .9375rem; }}
    .rs-table th, .rs-table td {{ padding: 7px 12px; border-bottom: 1px solid var(--color-border); text-align: right; }}
    .rs-table th:first-child, .rs-table td:first-child {{ text-align: left; }}
    .rs-table th {{ color: var(--color-secondary); font-weight: 600; font-size: .8125rem; }}
    .rs-table td.pending {{ color: var(--color-secondary); }}
    .rs-card {{ display: block; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 18px 20px; text-decoration: none; margin-bottom: 14px; }}
    .rs-card:hover {{ border-color: var(--color-border-hover); }}
    .rs-card h2 {{ color: var(--color-primary); font-size: 1.125rem; margin: 0 0 6px; }}
    .rs-card p {{ color: var(--color-secondary); margin: 0; }}
    @media print {{ .rs-figure {{ overflow: visible; }} .rs-tip {{ display: none; }} }}
  </style>
</head>
<body>
  <nav class="nav" id="nav-root"></nav>
  <div class="page">
    <div class="ref-banner" id="referral-banner" hidden></div>
    <div class="container py-12">
"""


def foot(depth, script=""):
    up = "../" * depth
    return f"""    </div>
  </div>
  <footer id="footer-root"></footer>
  <script src="{up}js/app.js"></script>{script}
</body>
</html>
"""


def crumbs(items):
    parts = []
    for label, href in items:
        parts.append(f'<a href="{href}">{label}</a>' if href else f'<span class="current">{label}</span>')
    return '      <nav class="breadcrumb" aria-label="Breadcrumb">' + '<span class="breadcrumb-sep">/</span>'.join(parts) + "</nav>\n"


TIP_JS = """
  <script>
    (function () {
      var fig = document.querySelector('.rs-figure');
      if (!fig) return;
      var tip = document.createElement('div');
      tip.className = 'rs-tip'; tip.hidden = true; fig.appendChild(tip);
      fig.addEventListener('pointermove', function (e) {
        var t = e.target.closest && e.target.closest('.rs-hit');
        if (!t) { tip.hidden = true; return; }
        var p = t.getAttribute('data-tip').split('|');
        tip.innerHTML = '<b>' + p[0] + '</b>' + p[1];
        tip.hidden = false;
        var r = fig.getBoundingClientRect();
        var x = e.clientX - r.left + fig.scrollLeft, y = e.clientY - r.top;
        var w = tip.offsetWidth;
        tip.style.left = Math.max(4, Math.min(x - w / 2, fig.scrollWidth - w - 4)) + 'px';
        tip.style.top = Math.max(4, y - 44) + 'px';
      });
      fig.addEventListener('pointerleave', function () { tip.hidden = true; });
    })();
  </script>"""


def build_page(data):
    rows, last = data["rows"], data["last"]
    done = [r for r in rows if r["done"]]
    open_ = [r for r in rows if not r["done"]]
    yrs = [r["years"] for r in done]
    med = statistics.median(yrs)
    fastest, slowest = min(yrs), max(yrs)
    fast_years = [r["start"] for r in done if r["years"] == fastest]
    slow_years = [r["start"] for r in done if r["years"] == slowest]
    within10 = sum(1 for v in yrs if v <= 10) / len(yrs)
    within5 = sum(1 for v in yrs if v <= 5) / len(yrs)
    over15 = [r["start"] for r in done if r["years"] > 15]
    med_txt = f"{med:g}"
    join = lambda ys: ", ".join(map(str, ys[:-1])) + (" and " if len(ys) > 1 else "") + str(ys[-1])

    title = f"How Long the S&P 500 Takes to Double ({FIRST_YEAR}-{last})"
    desc = (f"How many years the S&P 500 took to double with dividends reinvested, from every starting year since {FIRST_YEAR}. "
            "Chart, full table and CSV.")
    canonical = f"{SITE}/research/sp500-years-to-double"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "Article", "headline": title, "description": desc, "url": canonical,
         "dateModified": data["modified"], "author": {"@type": "Organization", "name": "Composer Atlas", "url": SITE},
         "publisher": {"@type": "Organization", "name": "Composer Atlas", "url": SITE},
         "mainEntityOfPage": canonical},
        {"@type": "Dataset", "name": "Years for the S&P 500 to double, by starting year",
         "description": f"Whole calendar years needed for a 100% total return (dividends reinvested, after SPY's fee) from the start of each year, {FIRST_YEAR}-{last}.",
         "url": canonical, "temporalCoverage": f"{FIRST_YEAR}/{last}", "isAccessibleForFree": True,
         "creator": {"@type": "Organization", "name": "Composer Atlas", "url": SITE},
         "variableMeasured": ["Years to double", "Growth multiple", "Annual total return"],
         "distribution": [{"@type": "DataDownload", "encodingFormat": "text/csv",
                           "contentUrl": f"{SITE}/research/data/sp500-years-to-double.csv"}]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Research", "item": SITE + "/research/"},
            {"@type": "ListItem", "position": 3, "name": "S&P 500 Years to Double", "item": canonical}]}]}

    t = [head(title, desc, canonical, 1, ld).replace("<body>", f'<body data-through-year="{last}">', 1)]
    t.append(crumbs([("Home", "../"), ("Research", "./"), ("S&amp;P 500 Years to Double", None)]))
    t.append('      <article class="rs-wrap">\n')
    t.append(f'        <h1 style="color:var(--color-primary);margin-bottom:8px">Years for the S&amp;P 500 to Double, by Starting Year</h1>\n')
    t.append(f'        <p class="rs-meta">Data through {short_date(data["through"])} &middot; Updated every January</p>\n')
    t.append(f'        <p class="rs-lede">If you put money into the S&amp;P 500 at the start of a given year and reinvested every dividend, how long until it doubled? '
             f'The answer has ranged from {fastest} to {slowest} years, and the typical wait was about {med_txt}.</p>\n')
    t.append('        <div class="rs-tiles">\n')
    for k, v, s in [("Median Wait", f"{med_txt} years", f"{len(done)} start years that doubled"),
                    ("Fastest", f"{fastest} years", f"Starting {join(fast_years)}"),
                    ("Slowest", f"{slowest} years", f"Starting {join(slow_years)}"),
                    ("Doubled Within 10 Years", f"{within10 * 100:.0f}%", "of start years")]:
        t.append(f'          <div class="rs-tile"><div class="k">{k}</div><div class="v">{v}</div><div class="s">{s}</div></div>\n')
    t.append('        </div>\n')
    t.append('        <figure class="rs-figure" style="margin-left:0;margin-right:0">\n' + svg_chart(rows) + '\n        </figure>\n')
    t.append(f'        <p class="rs-caption">Each bar is a starting year: the whole calendar years until a 100% total return. '
             f'Dashed bars have not doubled yet and show the years so far. Dotted lines mark 5, 10, 15 and 20 years.</p>\n')

    p = []
    p.append("<h2>What the Chart Shows</h2>")
    p.append(f"<p>Of the {len(done)} starting years from {FIRST_YEAR} to {done[-1]['start']} that have reached 2x, "
             f"{within5 * 100:.0f}% did it within five years and {within10 * 100:.0f}% within ten. "
             f"The median was {med_txt} years, close to what the rule of 72 predicts for a market that has compounded at roughly 10% a year.</p>")
    p.append(f"<p>The long waits cluster around the worst starts in history. Money put in at the start of {join(slow_years)} needed {slowest} years, "
             f"because the 1929-1932 crash took more than 80% off the market, dividends included, before it recovered. "
             f"Only {len(over15)} start years waited longer than 15 years ({join(over15)}): the three before the Great Depression bottomed, "
             f"and the three at the top of the dot-com bubble, which then sat through both the 2000-2002 and 2008 bear markets. "
             f"The other slow stretch is 1965 to 1969, when starts needed 12 to 15 years to get through the inflation and bear markets of the 1970s.</p>")
    if open_:
        p.append(f"<p>The {len(open_)} most recent starting years ({open_[0]['start']}-{open_[-1]['start']}) have not doubled yet. "
                 f"That is not a forecast: most of them simply have not had enough time. {open_[0]['start']} is at "
                 f"{open_[0]['growth']:.2f}x after {open_[0]['years']} years.</p>")
    p.append("<h2>How It Is Calculated</h2>")
    p.append("<ul>"
             "<li><strong>Whole calendar years.</strong> Each start year begins on January 1 and is checked at each December 31. "
             "The count is the first year-end where the total return reaches 100% (2x). A start year that crosses 2x mid-year is counted at the end of that year.</li>"
             "<li><strong>Total return.</strong> Dividends are reinvested. Price-only charts make every wait look longer.</li>"
             "<li><strong>After fees.</strong> The figures track SPY, the S&amp;P 500 fund most people would actually hold, after its 0.0945% yearly fee. "
             "A start year that clears 2x by a hair on the raw index can miss here, so a few bars run longer than on an index-only chart: "
             "1930, 1939, 1955 and 1966 by one year, and 2019 by two (SPY ended 2021 at 1.998x, then fell in 2022).</li>"
             "<li><strong>No inflation adjustment.</strong> These are nominal dollars. In real terms every wait would be longer.</li>"
             "</ul>")
    p.append("<h2>Data Sources</h2>")
    p.append(f"<p>From January 29, 1993 the figures are SPY's own dividend-adjusted daily prices. Before that they come from the simulated SPY history in the "
             f"<a href=\"../backtest/\">Composer Atlas Backtester</a>: the S&amp;P 500's daily total return less SPY's fee, with every year from 1926 to 1992 "
             f"checked against four independent records: the Ibbotson SBBI annual returns, the official S&amp;P 500 Total Return index (from 1988), "
             f"Robert Shiller's Yale dataset, and Aswath Damodaran's NYU series. "
             f"The chart idea comes from <em>The Compound</em>; the data, method and chart here are our own.</p>")
    p.append(f"<p>The page is rebuilt every January once the year is complete. "
             f"<a href=\"data/sp500-years-to-double.csv\" download>Download the data as CSV</a>.</p>")
    p.append("<h2>Every Starting Year</h2>")
    t.append('        <div class="prose" style="max-width:70ch">\n          ' + "\n          ".join(p) + "\n        </div>\n")

    tr = ['        <div class="rs-table-wrap"><table class="rs-table">',
          '          <thead><tr><th scope="col">Start Year</th><th scope="col">Years to Double</th><th scope="col">Doubled By</th>'
          '<th scope="col">Growth</th><th scope="col">Return in Start Year</th></tr></thead>', '          <tbody>']
    for r in rows:
        if r["done"]:
            tr.append(f'            <tr><td>{r["start"]}</td><td>{r["years"]}</td><td>{r["doubled_in"]}</td><td>{r["growth"]:.2f}x</td><td>{pct(r["ret"])}</td></tr>')
        else:
            tr.append(f'            <tr><td>{r["start"]}</td><td class="pending">Not yet</td><td class="pending">&ndash;</td><td class="pending">{r["growth"]:.2f}x so far</td><td>{pct(r["ret"])}</td></tr>')
    tr += ["          </tbody>", "        </table></div>"]
    t.append("\n".join(tr) + "\n")
    t.append('        <p class="rs-caption" style="margin-top:16px">Growth is the multiple of the starting amount at the year-end it doubled, or at the latest year-end for start years that have not. '
             'Past returns do not predict future returns. Not investment advice.</p>\n')
    t.append("      </article>\n")
    t.append(foot(1, TIP_JS))
    return "".join(t), desc


RESEARCH = [
    # (slug, title, summary) ; the summary for generated pages is filled in at build time
    ("sp500-years-to-double", "Years for the S&amp;P 500 to Double, by Starting Year", None),
]


def build_hub(summaries):
    title = "Research: Market History and Data Studies"
    desc = "Original data studies on market history: long-run S&P 500 returns, how long recoveries take, and what the numbers say about holding on."
    canonical = f"{SITE}/research/"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "CollectionPage", "name": "Research", "description": desc, "url": canonical,
         "hasPart": [{"@type": "Article", "headline": html.unescape(t), "url": f"{SITE}/research/{s}"} for s, t, _ in RESEARCH]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Research", "item": canonical}]}]}
    t = [head(title, desc, canonical, 1, ld)]
    t.append(crumbs([("Home", "../"), ("Research", None)]))
    t.append('      <div class="rs-wrap">\n')
    t.append('        <h1 style="color:var(--color-primary);margin-bottom:8px">Research</h1>\n')
    t.append('        <p class="rs-lede">Data studies on market history, built from the same price data as the Backtester and updated as new years complete. '
             'Every chart comes with its full table and a CSV.</p>\n')
    for slug, ttl, _ in RESEARCH:
        t.append(f'        <a class="rs-card" href="{slug}"><h2>{ttl}</h2><p>{html.escape(summaries[slug])}</p></a>\n')
    t.append("      </div>\n")
    t.append(foot(1))
    return "".join(t)


def write_csv(data):
    DATA_CSV.parent.mkdir(parents=True, exist_ok=True)
    lines = ["start_year,years_to_double,doubled_by_year_end,growth_multiple,start_year_total_return,doubled"]
    for r in data["rows"]:
        lines.append(f'{r["start"]},{r["years"]},{r["doubled_in"] or ""},{r["growth"]:.4f},{r["ret"]:.6f},{"yes" if r["done"] else "no"}')
    DATA_CSV.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


def main():
    force = "--force" in sys.argv
    data = build_data()
    if PAGE.exists() and not force:
        m = MARK_RE.search(PAGE.read_text(encoding="utf-8"))
        if m and int(m.group(1)) >= data["last"]:
            print(f"Up to date: the page already covers {m.group(1)} (latest finished year {data['last']}). Use --force to rebuild.")
            return
    OUT_DIR.mkdir(exist_ok=True)
    page, desc = build_page(data)
    PAGE.write_text(page, encoding="utf-8", newline="\n")
    write_csv(data)
    HUB.write_text(build_hub({"sp500-years-to-double": desc}), encoding="utf-8", newline="\n")
    print(f"Wrote research/ through {data['last']} ({len(data['rows'])} start years)")


if __name__ == "__main__":
    main()
