"""Walk-forward test of the Leaderboard scoring models (docs/PRD.md, V2.25 area, "OOS/BT ratio in the tier list").

    python scripts/walkforward_scoring.py            # every series in data/daily_series/
    python scripts/walkforward_scoring.py --public   # only the public set

For each cutoff (6, 12 and 18 months before the newest day in the data) every scored metric is
recomputed from the daily values up to the cutoff only, each candidate model scores the pool the way
database.html does (percentile, clamp at 14%, missing = 0, OOS excess ranked inside its duration
group), and the score is compared with what happened after the cutoff: annualised return vs SPY,
Sharpe and max drawdown. The goal is the owner's all-round one (memory: tier-list-goal-all-round),
so the headline is the average of the three rank correlations. Only symphonies whose logic was last
edited before the cutoff count, so the forward period is a true live record of the same logic.

Reads only local files (data/daily_series/, data/database_summary_full.json or the public summary,
backtest/price-cache SPY). Writes nothing but its report (stdout, or --out FILE).
"""
import argparse
import gzip
import json
import sys
from datetime import date, timedelta
from pathlib import Path

import numpy as np

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HERE = Path(__file__).resolve().parent
BASE = HERE.parent
sys.path.insert(0, str(HERE))
import refresh_full_database as rfd  # noqa: E402  (spy_closes, SERIES_DIR)

EPOCH = date(1970, 1, 1)
CLAMP_Q = 0.14


# ---------- helpers ----------
def rank(a):
    a = np.asarray(a, float); o = a.argsort(kind="mergesort"); r = np.empty(len(a)); s = a[o]; i = 0
    while i < len(a):
        j = i
        while j + 1 < len(a) and s[j + 1] == s[i]: j += 1
        r[o[i:j + 1]] = (i + j) / 2; i = j + 1
    return r


def spear(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); m = ~np.isnan(x) & ~np.isnan(y)
    return float(np.corrcoef(rank(x[m]), rank(y[m]))[0, 1]) if m.sum() > 5 else float("nan")


def pts_from_pct(p, cap):
    return np.clip(cap * (p - CLAMP_Q) / (1 - 2 * CLAMP_Q), 0, cap)


def load_series(sid):
    with gzip.open(rfd.SERIES_DIR / f"{sid}.json.gz", "rt", encoding="utf-8") as fh:
        d = json.load(fh)
    return np.array(d["days"], int), np.array(d["values"], float)


def spy_series():
    raw = rfd.spy_closes()  # {iso date: close} or list; normalise to epoch days
    items = raw.items() if isinstance(raw, dict) else raw
    pairs = sorted(((date.fromisoformat(str(k)[:10]) - EPOCH).days, float(v)) for k, v in items)
    return np.array([p[0] for p in pairs]), np.array([p[1] for p in pairs])


def window(days, vals, lo, hi):
    m = (days >= lo) & (days <= hi)
    return days[m], vals[m]


def cagr(vals, n_days_cal):
    if len(vals) < 2 or vals[0] <= 0 or n_days_cal <= 0: return float("nan")
    return (vals[-1] / vals[0]) ** (365.25 / n_days_cal) - 1


def metrics_upto(days, vals, cut):
    """The scored metrics, from daily values up to and including `cut` (epoch day)."""
    d, v = window(days, vals, days[0], cut)
    if len(v) < 253: return None
    r = v[1:] / v[:-1] - 1
    lr = np.log1p(r)
    sd = r.std(ddof=1)
    peak = np.maximum.accumulate(v); dd = float((v / peak - 1).min())
    arr = cagr(v, d[-1] - d[0])
    neg = r[r < 0]
    total = lr.sum()
    srt = np.sort(lr)[::-1]
    def top_share(k):
        return float(srt[:max(1, k)].sum() / total) if total > 0 else float("nan")
    def trail(n):
        return float(v[-1] / v[-1 - n] - 1) if len(v) > n else float("nan")
    p5, p95 = np.percentile(r, 5), np.percentile(r, 95)
    m3 = ((r - r.mean()) ** 3).mean() / r.std() ** 3 if r.std() > 0 else float("nan")
    m4 = ((r - r.mean()) ** 4).mean() / r.std() ** 4 - 3 if r.std() > 0 else float("nan")
    return {
        "arr": arr, "max_dd": dd, "backtest": float(len(v)), "calmar": arr / abs(dd) if dd < 0 else float("nan"),
        "sharpe": r.mean() / sd * np.sqrt(252) if sd > 0 else float("nan"),
        # downside = root mean square of the losing days over ALL days (matches Composer to 0.1%)
        "sortino": r.mean() / np.sqrt(np.mean(np.minimum(r, 0) ** 2)) * np.sqrt(252) if len(neg) else float("nan"),
        "t1y": trail(252), "median": float(np.median(r)), "win_rate": float((r > 0).mean()),
        "top1day": top_share(1), "skew": float(m3), "t3m": trail(63), "top5pct": top_share(int(0.05 * len(r))),
        "tail_ratio": abs(p95 / p5) if p5 != 0 else float("nan"), "std_dev": sd * np.sqrt(252),
        "top10pct": top_share(int(0.10 * len(r))), "t1m": trail(21), "t2w": trail(10), "kurtosis": float(m4),
    }


def forward(days, vals, cut, spy):
    d, v = window(days, vals, cut, days[-1])
    if len(v) < 60: return None
    r = v[1:] / v[:-1] - 1
    sd, sv = window(spy[0], spy[1], cut, d[-1])
    yrs = (d[-1] - d[0]) / 365.25
    f_cagr = (v[-1] / v[0]) ** (1 / yrs) - 1
    s_cagr = (sv[-1] / sv[0]) ** (1 / yrs) - 1 if len(sv) > 1 else float("nan")
    peak = np.maximum.accumulate(v)
    return {"vs_spy": (1 + f_cagr) / (1 + s_cagr) - 1, "sharpe": r.mean() / r.std(ddof=1) * np.sqrt(252) if r.std() > 0 else float("nan"),
            "max_dd": float((v / peak - 1).min())}


# ---------- OOS/BT ratio grades: step versions are a reference only (owner chose the smooth line) ----------
LOW = [(0.95, 100), (0.85, 80), (0.75, 60), (0.65, 40), (0.55, 20)]  # ratio >= bound -> points (below 1); F below 0.55
TOPS = {
    "owner top (1.25/1.5/2, B above 2)": [(1.25, 100), (1.5, 80), (2.0, 60), (float("inf"), 40)],
    "capped top (1.25/1.5/2/3/4, F above 4)": [(1.25, 100), (1.5, 80), (2.0, 60), (3.0, 40), (4.0, 20), (float("inf"), 0)],
    "mirrored top (1.05/1.18/1.33/1.54/1.82)": [(1.05, 100), (1.18, 80), (1.33, 60), (1.54, 40), (1.82, 20), (float("inf"), 0)],
    "original top (1.05/1.15/1.25/1.35/1.5)": [(1.05, 100), (1.15, 80), (1.25, 60), (1.35, 40), (1.5, 20), (float("inf"), 0)],
}


def ratio_grade_points(ratio, top):
    """0-100 points for an OOS/BT ratio under one grade scheme."""
    if ratio < 1:
        for bound, p in LOW:
            if ratio >= bound: return p
        return 0
    for bound, p in TOPS[top]:
        if ratio <= bound: return p
    return 0


def ratio_line_points(ratio):
    return max(0.0, 100 - 200 * abs(ratio - 1))


# The ADOPTED shape (owner, 2026-12-30: gradual, no drop-offs; grades are display labels only).
# Smooth line through the middle of the owner's grades: 20 points per 0.1 below 1,
# gentle above 1 (S 1.25-1.5, A 1.5-2), then flat at B (40) past 2: no ceiling.
OWNER_LINE = ([0.5, 1.0, 1.375, 1.75, 2.5], [0, 100, 80, 60, 40])


def owner_line_points(ratio):
    return float(np.interp(ratio, *OWNER_LINE))


# ---------- the models ----------
SIMPLIFIED = {"oos_excess": 35, "arr": 25, "backtest": 15, "max_dd": 15, "std_dev": 10}
ADVANCED = {"arr": 99, "max_dd": 98, "backtest": 97, "calmar": 96, "sharpe": 85, "sortino": 75, "t1y": 64, "median": 59,
            "win_rate": 48, "top1day": 43, "skew": 37, "t3m": 32, "top5pct": 32, "tail_ratio": 27, "oos": 25, "std_dev": 25,
            "top10pct": 21, "t1m": 16, "t2w": 11, "kurtosis": 10}
LOWER_BETTER = {"top1day", "top5pct", "top10pct", "std_dev", "kurtosis"}


def candidates():
    c = {"Simplified today": (SIMPLIFIED, None, 0), "Advanced today": (ADVANCED, None, 0)}
    for scheme in list(TOPS) + ["line", "owner line"]:
        c[f"Simplified, ratio 10 from Backtest Days, {scheme}"] = (dict(SIMPLIFIED, backtest=5), scheme, 10)
    for scheme in ("owner top (1.25/1.5/2, B above 2)", "owner line", "capped top (1.25/1.5/2/3/4, F above 4)", "line"):
        c[f"Advanced, Longevity 37/25/60, {scheme}"] = (dict(ADVANCED, backtest=37), scheme, 60)
    c["Advanced without trailing returns"] = ({k: v for k, v in ADVANCED.items() if k not in ("t1y", "t3m", "t1m", "t2w")}, None, 0)
    return c


def score_pool(pool, weights, scheme, ratio_cap):
    n = len(pool); s = np.zeros(n)
    for key, cap in weights.items():
        vals = np.array([p["m"].get(key, np.nan) for p in pool], float)
        groups = np.array([p["group"] if key == "oos_excess" else "" for p in pool], object)
        for g in set(groups):
            if g is None: continue
            idx = np.where((groups == g) & ~np.isnan(vals))[0]
            if len(idx) == 0: continue
            pr = rank(vals[idx]) / max(1, len(idx) - 1) if len(idx) > 1 else np.full(len(idx), 0.5)
            if key in LOWER_BETTER: pr = 1 - pr
            s[idx] += pts_from_pct(pr, cap)
    if scheme:
        for i, p in enumerate(pool):
            r, w = p["ratio"], p["ratio_weight"]
            if r is None or w == 0: continue
            pts = ratio_line_points(r) if scheme == "line" else owner_line_points(r) if scheme == "owner line" else ratio_grade_points(r, scheme)
            s[i] += ratio_cap * w * pts / 100
    return s


def build_pool(ids, info, cut, spy):
    pool = []
    for sid in ids:
        oos_day = info.get(sid)
        if oos_day is None or oos_day >= cut: continue          # logic must predate the cutoff
        days, vals = load_series(sid)
        if days[0] > cut - 400: continue
        m = metrics_upto(days, vals, cut)
        f = forward(days, vals, cut, spy)
        if not m or not f: continue
        oos_cal = cut - oos_day
        m["oos"] = float(oos_cal)
        group, ratio, weight = None, None, 0.0
        if oos_cal >= 90:
            od, ov = window(days, vals, oos_day, cut)
            sd, sv = window(spy[0], spy[1], oos_day, cut)
            if len(ov) > 1 and len(sv) > 1:
                m["oos_excess"] = (ov[-1] / ov[0] - 1) - (sv[-1] / sv[0] - 1)
                group = "730+" if oos_cal >= 730 else ("365-729" if oos_cal >= 365 else "90-364")
            bd, bv = window(days, vals, days[0], oos_day)
            o_c, b_c = cagr(ov, od[-1] - od[0]) if len(ov) > 1 else float("nan"), cagr(bv, bd[-1] - bd[0]) if len(bv) > 1 else float("nan")
            weight = 1.0 if oos_cal >= 365 else 0.5
            ratio = 0.0 if not (o_c > 0 and b_c > 0) else o_c / b_c
            if ratio == 0.0: weight = 0.0                       # owner: zero if either CAGR <= 0
        pool.append({"id": sid, "m": m, "f": f, "group": group, "ratio": ratio, "ratio_weight": weight})
    return pool


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--public", action="store_true")
    ap.add_argument("--boot", type=int, default=300)
    ap.add_argument("--out")
    ap.add_argument("--min-pool", type=int, default=30)
    a = ap.parse_args()
    out = []
    def P(*x):
        s = " ".join(str(y) for y in x); print(s); out.append(s)

    summ = BASE / "data" / ("database_summary.json" if a.public else "database_summary_full.json")
    d = json.load(open(summ, encoding="utf-8")); rows = [dict(zip(d["fields"], r)) for r in d["rows"]]
    info = {}
    for e in rows:
        if e.get("flag") in ("caution", "excluded", "duplicate") or not e.get("oos_date"): continue
        try: info[e["symphony_id"]] = (date.fromisoformat(str(e["oos_date"]).split("[")[0][:10]) - EPOCH).days
        except ValueError: pass
    ids = [p.name.split(".")[0] for p in rfd.SERIES_DIR.glob("*.json.gz") if p.name.split(".")[0] in info]
    spy = spy_series()
    if not ids: sys.exit("no usable daily series in data/daily_series/ (run scripts/pull_daily_series.py first)")
    last = max(load_series(s)[0][-1] for s in ids)
    P(f"{len(ids)} symphonies with daily values and an edit date; newest day {EPOCH + timedelta(days=int(last))}")
    C = candidates(); rng = np.random.default_rng(7)
    for months in (6, 12, 18):
        cut = int(last - round(months * 30.44))
        pool = build_pool(ids, info, cut, spy)
        P(f"\n## Cutoff {EPOCH + timedelta(days=cut)} ({months} months back): {len(pool)} symphonies")
        if len(pool) < a.min_pool:
            P("Too few for a meaningful test."); continue
        fy = {k: np.array([p["f"][k] for p in pool]) for k in ("vs_spy", "sharpe", "max_dd")}
        boots = [rng.integers(0, len(pool), len(pool)) for _ in range(a.boot)]
        def allround(s, ix=None):
            ix = np.arange(len(pool)) if ix is None else ix
            return np.nanmean([spear(s[ix], fy[k][ix]) for k in fy])
        base = score_pool(pool, *C["Simplified today"])
        P("| Model | All-round (avg corr) | vs Simplified today, 95% range | Corr: return vs SPY | Sharpe | Max DD | Top 10%: median vs SPY | median Sharpe | median DD |")
        P("|---|---|---|---|---|---|---|---|---|")
        for name, (w, scheme, cap) in C.items():
            s = score_pool(pool, w, scheme, cap)
            diffs = sorted(allround(s, ix) - allround(base, ix) for ix in boots)
            t = s >= np.quantile(s, 0.9)
            P(f"| {name} | {allround(s):+.3f} | {diffs[int(.025 * len(diffs))]:+.3f} to {diffs[int(.975 * len(diffs))]:+.3f} | "
              f"{spear(s, fy['vs_spy']):+.2f} | {spear(s, fy['sharpe']):+.2f} | {spear(s, fy['max_dd']):+.2f} | "
              f"{np.median(fy['vs_spy'][t]):+.1%} | {np.median(fy['sharpe'][t]):.2f} | {np.median(fy['max_dd'][t]):.0%} |")
    if a.out: Path(a.out).write_text("\n".join(out) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
