//! Composer Atlas backtester engine: the symphony evaluator, compiled to WebAssembly.
//!
//! A port of `src/symphony/evaluator.ts` that must give BIT-IDENTICAL results. Every sum is
//! taken in the same order as the TypeScript, and allocations keep the same key order, so the
//! downstream simulator sees exactly the same numbers. The speed comes from removing waste,
//! not from changing the arithmetic:
//!   - every indicator over an asset is computed once for all days and shared (the TypeScript
//!     recomputes a window on every call, and every condition owns its own copy);
//!   - no allocation per day (holdings live in reused buffers, standard deviations are taken
//!     in place instead of copying the window into a new array);
//!   - tickers are integers and holdings are small vectors, not string-keyed objects.
//!
//! Anything this port is not sure it matches (netting blocks, fractional windows, exotic
//! number formats) returns an error, and the caller falls back to the TypeScript engine.

use serde_json::{Map, Value};
use std::collections::HashMap;
use std::rc::Rc;

type Res<T> = Result<T, String>;
type Alloc = Vec<(u32, f64)>;

const NAN: f64 = f64::NAN;

// ─── JavaScript semantics helpers ────────────────────────────────────────────

/// Math.max: NaN if either side is NaN.
fn js_max(a: f64, b: f64) -> f64 {
    if a.is_nan() || b.is_nan() { NAN } else if a > b { a } else { b }
}
fn js_min(a: f64, b: f64) -> f64 {
    if a.is_nan() || b.is_nan() { NAN } else if a < b { a } else { b }
}

/// s[i] with JavaScript's out-of-range read (undefined, which becomes NaN in arithmetic).
#[inline]
fn get(s: &[f64], i: i64) -> f64 {
    if i < 0 || i as usize >= s.len() { NAN } else { s[i as usize] }
}

/// Number(string), strictly as JavaScript parses it (no "inf", no "nan").
fn js_str_number(raw: &str) -> f64 {
    let s = raw.trim();
    if s.is_empty() { return 0.0 }
    match s {
        "Infinity" | "+Infinity" => return f64::INFINITY,
        "-Infinity" => return f64::NEG_INFINITY,
        _ => {}
    }
    let lower = s.to_ascii_lowercase();
    for (prefix, radix) in [("0x", 16), ("0o", 8), ("0b", 2)] {
        if let Some(rest) = lower.strip_prefix(prefix) {
            return if !rest.is_empty() && rest.chars().all(|c| c.is_digit(radix)) {
                u64::from_str_radix(rest, radix).map(|v| v as f64).unwrap_or(NAN)
            } else { NAN }
        }
    }
    // [+-] digits [. digits] [e [+-] digits], at least one mantissa digit
    let b = s.as_bytes();
    let mut i = 0;
    if i < b.len() && (b[i] == b'+' || b[i] == b'-') { i += 1 }
    let mut digits = 0;
    while i < b.len() && b[i].is_ascii_digit() { i += 1; digits += 1 }
    if i < b.len() && b[i] == b'.' { i += 1; while i < b.len() && b[i].is_ascii_digit() { i += 1; digits += 1 } }
    if digits == 0 { return NAN }
    if i < b.len() && (b[i] == b'e' || b[i] == b'E') {
        i += 1;
        if i < b.len() && (b[i] == b'+' || b[i] == b'-') { i += 1 }
        let mut ed = 0;
        while i < b.len() && b[i].is_ascii_digit() { i += 1; ed += 1 }
        if ed == 0 { return NAN }
    }
    if i != b.len() { return NAN }
    s.parse::<f64>().unwrap_or(NAN)
}

/// Number(v) for a present value; `None` is undefined (NaN).
fn js_number(v: Option<&Value>) -> f64 {
    match v {
        None => NAN,
        Some(Value::Null) => 0.0,
        Some(Value::Bool(b)) => if *b { 1.0 } else { 0.0 },
        Some(Value::Number(n)) => n.as_f64().unwrap_or(NAN),
        Some(Value::String(s)) => js_str_number(s),
        Some(Value::Array(a)) => match a.len() {
            0 => 0.0,
            1 => match &a[0] { Value::String(s) => js_str_number(s), Value::Number(n) => n.as_f64().unwrap_or(NAN), _ => NAN },
            _ => NAN,
        },
        Some(Value::Object(_)) => NAN,
    }
}

/// `a ?? b`: null and undefined both fall through.
fn nn<'a>(a: Option<&'a Value>, b: Option<&'a Value>) -> Option<&'a Value> {
    match a { None | Some(Value::Null) => b, _ => a }
}

fn present(v: Option<&Value>) -> Option<&Value> { match v { None | Some(Value::Null) => None, _ => v } }

/// evaluator.ts num(): default for null, undefined and '', else Number(v) if finite.
fn num(v: Option<&Value>, d: f64) -> f64 {
    match v {
        None | Some(Value::Null) => d,
        Some(Value::String(s)) if s.is_empty() => d,
        _ => { let n = js_number(v); if n.is_finite() { n } else { d } }
    }
}

/// String(v) for a value that is not null or undefined. Errors where JavaScript would print
/// something this port does not reproduce (exponent notation, objects).
fn js_string(v: &Value) -> Res<String> {
    match v {
        Value::String(s) => Ok(s.clone()),
        Value::Bool(b) => Ok(if *b { "true".into() } else { "false".into() }),
        Value::Number(n) => {
            let f = n.as_f64().ok_or("number")?;
            if f == 0.0 { return Ok("0".into()) }
            if f.abs() >= 1e21 || f.abs() < 1e-6 { return Err("number format".into()) }
            Ok(format!("{}", f))
        }
        _ => Err("unsupported value".into()),
    }
}

fn str_or<'a>(v: Option<&'a Value>, d: &str) -> Res<String> {
    match present(v) { None => Ok(d.to_string()), Some(x) => js_string(x) }
}

/// /^-?\d+(\.\d+)?$/
fn plain_number(s: &str) -> bool {
    let b = s.as_bytes();
    let mut i = 0;
    if i < b.len() && b[i] == b'-' { i += 1 }
    let st = i;
    while i < b.len() && b[i].is_ascii_digit() { i += 1 }
    if i == st { return false }
    if i < b.len() && b[i] == b'.' {
        i += 1;
        let fs = i;
        while i < b.len() && b[i].is_ascii_digit() { i += 1 }
        if i == fs { return false }
    }
    i == b.len()
}

fn as_obj(v: Option<&Value>) -> Option<&Map<String, Value>> { match v { Some(Value::Object(m)) => Some(m), _ => None } }
fn children(j: &Map<String, Value>) -> &[Value] {
    match j.get("children") { Some(Value::Array(a)) => a, _ => &[] }
}

/// An index offset that must be a whole number to match the TypeScript's array reads.
fn whole(x: f64, what: &str) -> Res<i64> {
    if x.fract() != 0.0 || !x.is_finite() { return Err(format!("non-integer {}", what)) }
    Ok(x as i64)
}

// ─── Indicators ─────────────────────────────────────────────────────────────

#[derive(Clone, Debug, PartialEq, Eq, Hash)]
struct SpecKey { f: String, window: u64, short: Option<u64>, long: Option<u64>, signal: Option<u64> }

#[derive(Clone, Debug)]
struct Spec { f: String, window: f64, short: Option<f64>, long: Option<f64>, signal: Option<f64> }

impl Spec {
    fn key(&self) -> SpecKey {
        SpecKey { f: self.f.clone(), window: self.window.to_bits(), short: self.short.map(f64::to_bits),
            long: self.long.map(f64::to_bits), signal: self.signal.map(f64::to_bits) }
    }
    fn recursive(&self) -> bool {
        matches!(self.f.as_str(), "exponential-moving-average-price" | "rsi" | "percentage-price-oscillator" | "percentage-price-oscillator-signal")
    }
    fn check(&self) -> Res<()> {
        let direct = matches!(self.f.as_str(), "current-price" | "moving-average-price" | "stdev-price" | "upper-bollinger"
            | "lower-bollinger" | "cumulative-return" | "moving-average-return" | "stdev-return" | "max-drawdown");
        if !direct && !self.recursive() { return Err(format!("Indicator \"{}\" is not supported", self.f)) }
        if direct && self.f != "current-price" && (self.window.fract() != 0.0 || self.window < 1.0) {
            return Err("unusual indicator window".into())
        }
        Ok(())
    }
}

/// One indicator over one series. `at(t, s)` is called with non-decreasing t once s[0..=t] is final.
struct Indicator {
    spec: Spec,
    cache: Vec<f64>,
    done: i64,
    a: f64, b: f64, c: f64, d: f64,
    start: i64,
    count: i64,
    sig_sum: f64,
    sig_ema: f64,
}

impl Indicator {
    fn new(spec: Spec, n: usize) -> Self {
        Indicator { spec, cache: vec![NAN; n], done: -1, a: NAN, b: NAN, c: NAN, d: NAN, start: -1, count: 0, sig_sum: 0.0, sig_ema: NAN }
    }

    fn at(&mut self, t: i64, s: &[f64]) -> f64 {
        if t < 0 { return NAN }
        if self.spec.recursive() {
            while self.done < t { self.done += 1; let k = self.done; self.advance(k, s) }
            return get(&self.cache, t)
        }
        direct(&self.spec, t, s)
    }

    fn reset(&mut self) {
        self.start = -1; self.count = 0; self.sig_sum = 0.0; self.sig_ema = NAN;
        self.a = NAN; self.b = NAN; self.c = NAN; self.d = NAN;
    }

    // EMA seeded with the SMA of its first n values (state in a/b or c/d)
    fn ema_step(sum: &mut f64, ema: &mut f64, v: f64, k: i64, n: f64) -> f64 {
        if k == 0 { *sum = 0.0; *ema = NAN }
        if (k as f64) < n {
            *sum += v;
            if (k as f64) == n - 1.0 { *ema = *sum / n }
            return *ema
        }
        let alpha = 2.0 / (n + 1.0);
        *ema = alpha * v + (1.0 - alpha) * *ema;
        *ema
    }

    fn advance(&mut self, t: i64, s: &[f64]) {
        let v = get(s, t);
        if v.is_nan() { if self.start >= 0 { self.reset() } return }
        if self.start < 0 { self.start = t }
        let k = t - self.start;
        let tu = t as usize;
        match self.spec.f.as_str() {
            "exponential-moving-average-price" => {
                let n = self.spec.window;
                let (mut a, mut b) = (self.a, self.b);
                let r = Self::ema_step(&mut a, &mut b, v, k, n);
                self.a = a; self.b = b;
                self.cache[tu] = r;
            }
            "rsi" => {
                let n = self.spec.window;
                if k == 0 { self.a = 0.0; self.b = 0.0; return }
                let diff = v - get(s, t - 1);
                let gain = if diff > 0.0 { diff } else { 0.0 };
                let loss = if diff < 0.0 { -diff } else { 0.0 };
                if (k as f64) <= n {
                    self.a += gain; self.b += loss;
                    if (k as f64) == n { self.a /= n; self.b /= n }
                    return
                }
                self.a = (self.a * (n - 1.0) + gain) / n;
                self.b = (self.b * (n - 1.0) + loss) / n;
                self.cache[tu] = if self.b == 0.0 { 100.0 } else { 100.0 - 100.0 / (1.0 + self.a / self.b) };
            }
            "percentage-price-oscillator" | "percentage-price-oscillator-signal" => {
                let short = self.spec.short.filter(|x| *x != 0.0).unwrap_or(if self.spec.window != 0.0 { self.spec.window } else { 12.0 });
                let long = self.spec.long.filter(|x| *x != 0.0).unwrap_or(26.0);
                if short >= long { return }
                let (mut a, mut b, mut c, mut d) = (self.a, self.b, self.c, self.d);
                let es = Self::ema_step(&mut a, &mut b, v, k, short);
                let el = Self::ema_step(&mut c, &mut d, v, k, long);
                self.a = a; self.b = b; self.c = c; self.d = d;
                let ppo = if el == 0.0 || el.is_nan() { NAN } else { ((es - el) / el) * 100.0 };
                if self.spec.f == "percentage-price-oscillator" { self.cache[tu] = ppo; return }
                if ppo.is_nan() { return }
                let sig = self.spec.signal.filter(|x| *x != 0.0).unwrap_or(9.0);
                self.count += 1;
                let j = (self.count - 1) as f64;
                if j < sig - 1.0 { self.sig_sum += ppo; return }
                if j == sig - 1.0 { self.sig_sum += ppo; self.sig_ema = self.sig_sum / sig }
                else { self.sig_ema = (2.0 / (sig + 1.0)) * ppo + (1.0 - 2.0 / (sig + 1.0)) * self.sig_ema }
                self.cache[tu] = self.sig_ema;
            }
            _ => {}
        }
    }
}

fn window_mean(s: &[f64], from: i64, to: i64) -> f64 {
    if from < 0 { return NAN }
    let mut sum = 0.0;
    let mut i = from;
    while i <= to { sum += get(s, i); i += 1 }
    sum / ((to - from + 1) as f64)
}

/// Crescendo's UtilMath.stdDev (sample, n − 1) over s[from..=to], in place.
fn window_stdev(s: &[f64], from: i64, to: i64) -> f64 {
    if from < 0 { return NAN }
    let n = to - from + 1;
    if n <= 0 { return NAN }
    let mut mean = 0.0;
    for i in from..=to { mean += get(s, i) }
    mean /= n as f64;
    let mut ss = 0.0;
    for i in from..=to { let d = get(s, i) - mean; ss += d * d }
    (ss / js_max(1.0, (n - 1) as f64)).sqrt()
}

/// Sample stdev of the n daily returns s[a+i+1]/s[a+i] − 1, i = 0..n, in place.
fn return_stdev(s: &[f64], a: i64, n: i64) -> f64 {
    if n <= 0 { return NAN }
    let r = |i: i64| get(s, a + i + 1) / get(s, a + i) - 1.0;
    let mut mean = 0.0;
    for i in 0..n { mean += r(i) }
    mean /= n as f64;
    let mut ss = 0.0;
    for i in 0..n { let d = r(i) - mean; ss += d * d }
    (ss / js_max(1.0, (n - 1) as f64)).sqrt()
}

fn direct(spec: &Spec, t: i64, s: &[f64]) -> f64 {
    let n = spec.window as i64;
    match spec.f.as_str() {
        "current-price" => get(s, t),
        "moving-average-price" => window_mean(s, t - n + 1, t),
        "stdev-price" => window_stdev(s, t - n + 1, t),
        "upper-bollinger" | "lower-bollinger" => {
            let m = window_mean(s, t - n + 1, t);
            let sd = window_stdev(s, t - n + 1, t);
            if spec.f == "upper-bollinger" { m + 2.0 * sd } else { m - 2.0 * sd }
        }
        "cumulative-return" => {
            if t - n < 0 { return NAN }
            (get(s, t) / get(s, t - n) - 1.0) * 100.0
        }
        "moving-average-return" => {
            if t - n < 0 { return NAN }
            let mut sum = 0.0;
            for i in (t - n + 1)..=t { sum += get(s, i) / get(s, i - 1) - 1.0 }
            (sum / n as f64) * 100.0
        }
        "stdev-return" => {
            if t - n < 0 { return NAN }
            return_stdev(s, t - n, n) * 100.0
        }
        "max-drawdown" => {
            if t - n < 0 { return NAN }
            let mut peak = get(s, t - n + 1);
            let mut dd = 0.0;
            for i in (t - n + 2)..=t {
                let p = get(s, i);
                if p > peak { peak = p }
                dd = js_max(dd, (peak - p) / peak);
            }
            dd * 100.0
        }
        _ => NAN,
    }
}

// ─── Expressions and conditions ─────────────────────────────────────────────

#[derive(Clone)]
enum Expr { Fixed(f64), Arr(Rc<Vec<f64>>) }

impl Expr {
    #[inline]
    fn at(&self, t: i64) -> f64 { match self { Expr::Fixed(v) => *v, Expr::Arr(a) => get(a, t) } }
}

#[derive(Clone, Copy)]
enum Cmp { Gt, Gte, Lt, Lte }

impl Cmp {
    fn parse(v: Option<&Value>) -> Res<Cmp> {
        let s = match present(v) { None => String::new(), Some(x) => js_string(x).unwrap_or_default() };
        Ok(match s.as_str() {
            "gt" | ">" => Cmp::Gt, "gte" | ">=" => Cmp::Gte, "lt" | "<" => Cmp::Lt, "lte" | "<=" => Cmp::Lte,
            _ => return Err(format!("Unknown comparator: {}", s)),
        })
    }
    #[inline]
    fn test(self, a: f64, b: f64) -> bool {
        match self { Cmp::Gt => a > b, Cmp::Gte => a >= b, Cmp::Lt => a < b, Cmp::Lte => a <= b }
    }
}

enum Cond {
    Binary { lhs: Expr, cmp: Cmp, rhs: Expr, for_days: f64, lhs_ago: i64, rhs_ago: i64, w: f64, bias: f64, reg: usize },
    Compound { all: bool, parts: Vec<usize> },
}

// ─── Nodes ──────────────────────────────────────────────────────────────────

/// A filter's score for one child: shared over an asset, or live over a node's equity curve.
enum Score { Arr(Rc<Vec<f64>>), Live(usize) }

enum Kind {
    Asset { ticker: u32 },
    Weight { kids: Vec<usize>, weights: Option<Vec<f64>>, inv: i64 },
    Pass { kids: Vec<usize> },
    If { cond: usize, yes: usize, no: usize },
    Filter { kids: Vec<usize>, scores: Vec<Score>, top: bool, count: f64 },
    Switch { conds: Vec<usize>, kids: Vec<usize> },
    Mixed { operand: Expr, from: f64, to: f64, a: usize, b: usize },
    EnterExit { enter: usize, exit: usize, inside: usize, outside: usize },
}

struct Graph {
    n: usize,
    kinds: Vec<Kind>,
    alloc: Vec<Alloc>,
    alias: Vec<usize>,                       // whose buffer holds this node's holdings today
    valid: Vec<bool>,
    equity: Vec<Option<Vec<f64>>>,          // only for nodes a filter or inverse-vol reads
    node_inds: Vec<HashMap<SpecKey, usize>>, // per node: spec -> live indicator
    live: Vec<(usize, Indicator)>,           // (node, indicator over its equity)
    conds: Vec<Cond>,
    n_binary: usize,
    entered: Vec<bool>,
}

struct Compiler<'p> {
    prices: &'p Prices,
    shared: &'p mut HashMap<(u32, SpecKey), Rc<Vec<f64>>>,
    g: Graph,
}

pub struct Prices { n: usize, names: HashMap<String, u32>, series: Vec<Vec<f64>> }

impl Prices {
    fn id(&self, t: &str) -> Res<u32> { self.names.get(t).copied().ok_or_else(|| format!("No price data for {}", t)) }
    fn s(&self, id: u32) -> &[f64] { &self.series[id as usize] }
}

fn window_from(params: Option<&Value>) -> Option<&Value> {
    let p = as_obj(params)?;
    present(nn(nn(p.get("window"), p.get("long-window")), p.get("short-window")))
}

impl<'p> Compiler<'p> {
    fn push(&mut self, k: Kind) -> usize {
        let g = &mut self.g;
        g.kinds.push(k);
        g.alloc.push(Vec::new());
        g.alias.push(g.kinds.len() - 1);
        g.valid.push(false);
        g.equity.push(None);
        g.node_inds.push(HashMap::new());
        g.entered.push(false);
        g.kinds.len() - 1
    }

    /// Node.series(): a node's equity curve is created the first time something reads it.
    fn want_equity(&mut self, id: usize) {
        if matches!(self.g.kinds[id], Kind::Asset { .. }) { return }
        if self.g.equity[id].is_none() { self.g.equity[id] = Some(vec![NAN; self.g.n]) }
    }

    fn shared_ind(&mut self, ticker: u32, spec: &Spec) -> Res<Rc<Vec<f64>>> {
        spec.check()?;
        let key = (ticker, spec.key());
        if let Some(a) = self.shared.get(&key) { return Ok(a.clone()) }
        let s = self.prices.s(ticker);
        let mut ind = Indicator::new(spec.clone(), self.prices.n);
        let arr: Vec<f64> = (0..self.prices.n as i64).map(|t| ind.at(t, s)).collect();
        let rc = Rc::new(arr);
        self.shared.insert(key, rc.clone());
        Ok(rc)
    }

    fn spec(&self, f: Option<&Value>, window: Option<&Value>, params: Option<&Value>) -> Res<Spec> {
        let name = str_or(f, "")?;
        let name = match name.as_str() {
            "relative-strength-index" => "rsi".to_string(),
            "standard-deviation-return" => "stdev-return".to_string(),
            "standard-deviation-price" => "stdev-price".to_string(),
            _ => name,
        };
        let p = as_obj(params);
        let opt = |k: &str| { let v = num(p.and_then(|m| m.get(k)), 0.0); if v != 0.0 { Some(v) } else { None } };
        Ok(Spec { f: name, window: num(window, 0.0), short: opt("short-window"), long: opt("long-window"), signal: opt("signal-window") })
    }

    fn flat_expr(&mut self, f: Option<&Value>, val: Option<&Value>, window: Option<&Value>, params: Option<&Value>) -> Res<Expr> {
        let s = match present(val) { None => String::new(), Some(v) => js_string(v)? };
        if present(f).is_none() || plain_number(&s) { return Ok(Expr::Fixed(js_str_number(&s))) }
        if s.is_empty() { return Err("Indicator has no ticker".into()) }
        let spec = self.spec(f, window, params)?;
        if spec.f == "fixed-value" { return Ok(Expr::Fixed(js_str_number(&s))) }
        let id = self.prices.id(&s)?;
        Ok(Expr::Arr(self.shared_ind(id, &spec)?))
    }

    fn obj_expr(&mut self, e: Option<&Map<String, Value>>, wildcard: Option<&str>) -> Res<Expr> {
        let mut ticker = e.and_then(|m| m.get("ticker")).cloned();
        if let (Some(Value::String(t)), Some(w)) = (&ticker, wildcard) { if t == "%" { ticker = Some(Value::String(w.to_string())) } }
        let params = e.and_then(|m| m.get("params"));
        self.flat_expr(e.and_then(|m| m.get("fn")), ticker.as_ref(), window_from(params), params)
    }

    fn binary(&mut self, lhs: Expr, cmp: Cmp, rhs: Expr, m: [f64; 5]) -> Res<usize> {
        let reg = self.g.n_binary;
        self.g.n_binary += 1;
        let (lhs_ago, rhs_ago) = (whole(m[1], "days-ago")?, whole(m[2], "days-ago")?);
        if lhs_ago < 0 || rhs_ago < 0 { return Err("negative days-ago".into()) }
        self.g.conds.push(Cond::Binary { lhs, cmp, rhs, for_days: m[0], lhs_ago, rhs_ago, w: m[3], bias: m[4], reg });
        Ok(self.g.conds.len() - 1)
    }

    fn mods_c(c: &Map<String, Value>) -> [f64; 5] {
        [js_max(1.0, num(c.get("for-days"), 1.0)), num(c.get("lhs-days-ago"), 0.0), num(c.get("rhs-days-ago"), 0.0),
         num(c.get("rhs-weight"), 1.0), num(c.get("rhs-bias"), 0.0)]
    }

    fn mods_cb(c: &Map<String, Value>, b: &Map<String, Value>) -> [f64; 5] {
        let f = |k: &str| nn(c.get(k), b.get(k));
        [js_max(1.0, num(f("for-days"), 1.0)), num(f("lhs-days-ago"), 0.0), num(f("rhs-days-ago"), 0.0),
         num(f("rhs-weight"), 1.0), num(f("rhs-bias"), 0.0)]
    }

    fn nested(&mut self, c: &Map<String, Value>, b: Option<&Map<String, Value>>) -> Res<usize> {
        let ty = str_or(c.get("condition-type"), "binary")?;
        let all = str_or(c.get("operator"), "any")? == "all";
        if ty == "compound" {
            let mut parts = Vec::new();
            if let Some(Value::Array(xs)) = c.get("conditions") {
                for x in xs { parts.push(self.nested(as_obj(Some(x)).ok_or("condition is not an object")?, b)?) }
            }
            self.g.conds.push(Cond::Compound { all, parts });
            return Ok(self.g.conds.len() - 1)
        }
        let cmp = Cmp::parse(c.get("comparator"))?;
        let empty = Map::new();
        let lhs_j = as_obj(nn(c.get("lhs"), None)).unwrap_or(&empty);
        let rhs_j = as_obj(nn(c.get("rhs"), None)).unwrap_or(&empty);
        let constant = present(rhs_j.get("constant"));
        let tickers: Vec<String> = match c.get("tickers") {
            Some(Value::Array(a)) => a.iter().map(|x| js_string(x)).collect::<Res<_>>()?,
            _ => Vec::new(),
        };
        if ty == "binary-compound" && !tickers.is_empty() {
            let mut parts = Vec::new();
            for tk in &tickers {
                let lhs = self.obj_expr(Some(lhs_j), Some(tk))?;
                let rhs = match constant { Some(k) => Expr::Fixed(js_number(Some(k))), None => self.obj_expr(Some(rhs_j), Some(tk))? };
                parts.push(self.binary(lhs, cmp, rhs, [1.0, 0.0, 0.0, 1.0, 0.0])?);
            }
            if parts.len() == 1 { return Ok(parts[0]) }
            self.g.conds.push(Cond::Compound { all, parts });
            return Ok(self.g.conds.len() - 1)
        }
        let rhs = match constant { Some(k) => Expr::Fixed(js_number(Some(k))), None => self.obj_expr(Some(rhs_j), None)? };
        let lhs = self.obj_expr(Some(lhs_j), None)?;
        let m = match b { Some(b) => Self::mods_cb(c, b), None => Self::mods_c(c) };
        self.binary(lhs, cmp, rhs, m)
    }

    fn condition(&mut self, b: &Map<String, Value>) -> Res<usize> {
        if let Some(Value::Object(nested)) = b.get("condition") { return self.nested(nested, Some(b)) }
        let cmp = Cmp::parse(b.get("comparator"))?;
        let lp = b.get("lhs-fn-params");
        let lhs = self.flat_expr(b.get("lhs-fn"), b.get("lhs-val"), nn(window_from(lp), b.get("lhs-window-days")), lp)?;
        let rhs = if b.get("rhs-fixed-value?") == Some(&Value::Bool(true)) {
            Expr::Fixed(js_number(b.get("rhs-val")))
        } else {
            let rp = b.get("rhs-fn-params");
            self.flat_expr(b.get("rhs-fn"), b.get("rhs-val"), nn(window_from(rp), b.get("rhs-window-days")), rp)?
        };
        self.binary(lhs, cmp, rhs, Self::mods_cb(b, b))
    }

    fn kids(&mut self, j: &Map<String, Value>) -> Res<Vec<usize>> {
        let mut out = Vec::new();
        for c in children(j) { out.push(self.node(c)?) }
        Ok(out)
    }

    fn node(&mut self, v: &Value) -> Res<usize> {
        let j = as_obj(Some(v)).ok_or("node is not an object")?;
        let step = str_or(j.get("step"), "")?;
        let name = || str_or(j.get("name"), "").unwrap_or_default();
        match step.as_str() {
            "root" => {
                let c = children(j);
                if c.is_empty() { return Err("empty root".into()) }
                self.node(&c[0])
            }
            "asset" => {
                let t = str_or(nn(j.get("ticker"), j.get("symbol")), "")?;
                if t.is_empty() { return Err("An asset node has no ticker".into()) }
                let id = self.prices.id(&t)?;
                Ok(self.push(Kind::Asset { ticker: id }))
            }
            "group" => {
                let k = self.kids(j)?;
                if k.is_empty() { return Err(format!("Group \"{}\" is empty", name())) }
                Ok(self.push(Kind::Pass { kids: k }))
            }
            "wt-cash-equal" => { let k = self.kids(j)?; Ok(self.push(Kind::Weight { kids: k, weights: None, inv: 0 })) }
            "wt-cash-specified" => {
                let cs = children(j);
                let mut ks = Vec::new();
                for c in cs { ks.push(self.node(c)?) }
                let ws: Vec<f64> = cs.iter().map(|c| {
                    let w = c.get("weight");
                    let falsy = match w { None | Some(Value::Null) => true, Some(Value::Bool(b)) => !b,
                        Some(Value::Number(n)) => n.as_f64() == Some(0.0), Some(Value::String(s)) => s.is_empty(), _ => false };
                    if falsy { return 0.0 }
                    let w = w.unwrap();
                    js_number(w.get("num")) / js_number(w.get("den"))
                }).collect();
                let mut sum = 0.0;
                for w in &ws { sum += *w }
                let len = ws.len() as f64;
                let ws = ws.iter().map(|w| if sum > 0.0 { w / sum } else { 1.0 / len }).collect();
                Ok(self.push(Kind::Weight { kids: ks, weights: Some(ws), inv: 0 }))
            }
            "wt-inverse-vol" => {
                let w = js_number(j.get("window-days"));
                if !(w > 0.0) { return Err("An inverse-volatility weighting has no \"window-days\"".into()) }
                let w = whole(w, "inverse-vol window")?;
                let k = self.kids(j)?;
                for &c in &k { self.want_equity(c) }
                Ok(self.push(Kind::Weight { kids: k, weights: None, inv: w }))
            }
            "filter" => {
                let fp = j.get("sort-by-fn-params");
                let spec = self.spec(j.get("sort-by-fn"), nn(window_from(fp), j.get("sort-by-window-days")), fp)?;
                spec.check()?;
                let top = str_or(j.get("select-fn"), "top")? != "bottom";
                let count = js_max(1.0, js_number(Some(nn(j.get("select-n"), None).unwrap_or(&Value::from(1)))));
                let k = self.kids(j)?;
                let id = self.push(Kind::Pass { kids: Vec::new() }); // placeholder, filled below
                let mut scores = Vec::new();
                for &c in &k {
                    if let Kind::Asset { ticker } = self.g.kinds[c] {
                        scores.push(Score::Arr(self.shared_ind(ticker, &spec)?));
                    } else {
                        self.want_equity(c);
                        let key = spec.key();
                        let li = match self.g.node_inds[c].get(&key) {
                            Some(&li) => li,
                            None => {
                                self.g.live.push((c, Indicator::new(spec.clone(), self.g.n)));
                                let li = self.g.live.len() - 1;
                                self.g.node_inds[c].insert(key, li);
                                li
                            }
                        };
                        scores.push(Score::Live(li));
                    }
                }
                self.g.kinds[id] = Kind::Filter { kids: k, scores, top, count };
                Ok(id)
            }
            "if" | "if-child" => {
                let mut cond = None;
                let (mut yes, mut no) = (Vec::new(), Vec::new());
                for b in children(j) {
                    let bo = as_obj(Some(b)).ok_or("branch is not an object")?;
                    let k = self.kids(bo)?;
                    if bo.get("is-else-condition?") == Some(&Value::Bool(true)) { no = k }
                    else { cond = Some(self.condition(bo)?); yes = k }
                }
                let cond = cond.ok_or("An \"if\" block has no condition")?;
                let y = self.push(Kind::Pass { kids: yes });
                let n = self.push(Kind::Pass { kids: no });
                Ok(self.push(Kind::If { cond, yes: y, no: n }))
            }
            "switch" => {
                let mut conds = Vec::new();
                if let Some(Value::Array(cs)) = j.get("conditions") {
                    for c in cs { conds.push(self.nested(as_obj(Some(c)).ok_or("condition is not an object")?, None)?) }
                }
                let k = self.kids(j)?;
                if conds.is_empty() || k.len() != conds.len() + 1 { return Err(format!("Switch \"{}\" needs one more branch than conditions", name())) }
                Ok(self.push(Kind::Switch { conds, kids: k }))
            }
            "mixed" => {
                let k = self.kids(j)?;
                if k.len() != 2 { return Err(format!("Mixed \"{}\" needs two branches", name())) }
                let empty = Map::new();
                let op = self.obj_expr(Some(as_obj(nn(j.get("operand"), None)).unwrap_or(&empty)), None)?;
                Ok(self.push(Kind::Mixed { operand: op, from: num(j.get("from"), 0.0), to: num(j.get("to"), 1.0), a: k[0], b: k[1] }))
            }
            "enter-exit" => {
                let k = self.kids(j)?;
                if k.len() != 2 { return Err(format!("Enter/Exit \"{}\" needs two branches", name())) }
                let empty = Map::new();
                let enter = self.nested(as_obj(nn(j.get("enter"), None)).unwrap_or(&empty), None)?;
                let exit = self.nested(as_obj(nn(j.get("exit"), None)).unwrap_or(&empty), None)?;
                Ok(self.push(Kind::EnterExit { enter, exit, inside: k[0], outside: k[1] }))
            }
            "expand" | "collapse" => Err("netting blocks run in the TypeScript engine".into()),
            _ => Err(format!("Unknown symphony step: {}", if step.is_empty() { "(none)" } else { &step })),
        }
    }
}

// ─── Evaluation ─────────────────────────────────────────────────────────────

type Pathing = Vec<Option<(i64, bool)>>;

fn test(conds: &[Cond], pathing: &Pathing, c: usize, t: i64) -> (bool, bool) {
    match &conds[c] {
        Cond::Binary { lhs, cmp, rhs, for_days, lhs_ago, rhs_ago, w, bias, reg } => {
            if let Some((start, value)) = pathing[*reg] { if t < start { return (value, true) } }
            let mut i = 0.0;
            while i < *for_days {
                let ii = i as i64;
                let l = lhs.at(t - ii - lhs_ago);
                let r = w * rhs.at(t - ii - rhs_ago) + bias;
                if l.is_nan() || r.is_nan() { return (false, false) }
                if !cmp.test(l, r) { return (false, true) }
                i += 1.0;
            }
            (true, true)
        }
        Cond::Compound { all, parts } => {
            let mut valid = true;
            for &p in parts {
                let (v, ok) = test(conds, pathing, p, t);
                valid = valid && ok;
                if *all && !v { return (false, valid) }
                if !*all && v { return (true, valid) }
            }
            (*all, valid)
        }
    }
}

/// merge(): each child's holdings scaled by its weight, normalized to 1, keys in first-seen order.
fn merge_into<'a, I: IntoIterator<Item = (&'a Alloc, f64)>>(out: &mut Alloc, parts: I) {
    out.clear();
    let mut total = 0.0;
    for (a, wt) in parts {
        for &(tk, x) in a.iter() {
            let v = x * wt;
            match out.iter_mut().find(|e| e.0 == tk) {
                Some(e) => e.1 += v,
                None => out.push((tk, 0.0 + v)),
            }
            total += v;
        }
    }
    if total > 0.0 { for e in out.iter_mut() { e.1 /= total } }
}

pub struct Output { offsets: Vec<u32>, ids: Vec<u32>, weights: Vec<f64>, valid: Vec<u8>, first_valid: i32 }

fn evaluate(g: &mut Graph, root: usize, prices: &Prices, pathing: &Pathing, out: &mut Output) {
    let n = g.n;
    out.offsets.clear(); out.ids.clear(); out.weights.clear(); out.valid.clear();
    out.offsets.push(0);
    out.first_valid = -1;
    let mut scored: Vec<(usize, f64)> = Vec::new();
    let mut recips: Vec<f64> = Vec::new();
    for t in 0..n {
        let ti = t as i64;
        for id in 0..g.kinds.len() {
            let mut a = std::mem::take(&mut g.alloc[id]);
            let mut alias = id; // a block that passes a child's holdings through points at them
            let valid: bool;
            match &g.kinds[id] {
                Kind::Asset { ticker } => {
                    a.clear(); a.push((*ticker, 1.0));
                    valid = !prices.s(*ticker)[t].is_nan();
                }
                Kind::Pass { kids } => {
                    if kids.len() == 1 { alias = g.alias[kids[0]] }
                    else { merge_into(&mut a, kids.iter().map(|&k| (&g.alloc[g.alias[k]], 1.0))) }
                    valid = kids.iter().all(|&k| g.valid[k]);
                }
                Kind::Weight { kids, weights, inv } => {
                    let mut v = kids.iter().all(|&k| g.valid[k]);
                    if let Some(ws) = weights {
                        merge_into(&mut a, kids.iter().zip(ws).map(|(&k, &w)| (&g.alloc[g.alias[k]], w)));
                    } else if *inv > 0 {
                        let nw = *inv;
                        recips.clear();
                        for &k in kids {
                            let s: &[f64] = match &g.kinds[k] { Kind::Asset { ticker } => prices.s(*ticker), _ => g.equity[k].as_deref().unwrap() };
                            recips.push(if ti - nw < 0 { NAN } else { 1.0 / return_stdev(s, ti - nw, nw) });
                        }
                        // weights, in place in `recips`
                        if recips.iter().any(|x| x.is_nan()) {
                            v = false; for x in recips.iter_mut() { *x = 1.0 }
                        } else {
                            let inf = recips.iter().filter(|x| !x.is_finite()).count();
                            if inf > 0 { for x in recips.iter_mut() { *x = if x.is_finite() { 0.0 } else { 1.0 / inf as f64 } } }
                            else {
                                let mut sum = 0.0;
                                for x in recips.iter() { sum += *x }
                                for x in recips.iter_mut() { *x = if sum > 0.0 { *x / sum } else { 1.0 } }
                            }
                        }
                        merge_into(&mut a, kids.iter().zip(recips.iter()).map(|(&k, &w)| (&g.alloc[g.alias[k]], w)));
                    } else {
                        merge_into(&mut a, kids.iter().map(|&k| (&g.alloc[g.alias[k]], 1.0)));
                    }
                    valid = v;
                }
                Kind::If { cond, yes, no } => {
                    let (value, ok) = test(&g.conds, pathing, *cond, ti);
                    alias = g.alias[if value { *yes } else { *no }];
                    valid = ok && g.valid[*yes] && g.valid[*no];
                }
                Kind::Filter { kids, scores, top, count } => {
                    scored.clear();
                    for (i, &k) in kids.iter().enumerate() {
                        let v = match &scores[i] {
                            Score::Arr(arr) => get(arr, ti),
                            Score::Live(li) => {
                                let (node, ind) = &mut g.live[*li];
                                ind.at(ti, g.equity[*node].as_deref().unwrap())
                            }
                        };
                        scored.push((k, v));
                    }
                    let n_finite = scored.iter().filter(|x| x.1.is_finite()).count();
                    let mut v_ok = n_finite == scored.len();
                    let droppable = scored.iter().all(|x| x.1.is_finite() || matches!(g.kinds[x.0], Kind::Asset { .. }));
                    if !v_ok && droppable && (n_finite as f64) >= *count {
                        scored.retain(|x| x.1.is_finite());
                        v_ok = true;
                    }
                    let dir = if *top { -1.0 } else { 1.0 };
                    let key = |v: f64| if v.is_nan() { f64::INFINITY } else { v * dir };
                    scored.sort_by(|x, y| {
                        let d = key(x.1) - key(y.1);
                        if d < 0.0 { std::cmp::Ordering::Less } else if d > 0.0 { std::cmp::Ordering::Greater } else { std::cmp::Ordering::Equal }
                    });
                    let take = js_min(*count, scored.len() as f64);
                    let take = if take.is_nan() { 0 } else { take.trunc().max(0.0) as usize };
                    merge_into(&mut a, scored[..take].iter().map(|x| (&g.alloc[g.alias[x.0]], 1.0)));
                    valid = v_ok && scored.iter().all(|x| g.valid[x.0]);
                }
                Kind::Switch { conds, kids } => {
                    let (mut trues, mut ok) = (0usize, true);
                    for &c in conds { let (v, o) = test(&g.conds, pathing, c, ti); ok = ok && o; if v { trues += 1 } }
                    let pick = kids[conds.len() - trues];
                    alias = g.alias[pick];
                    valid = ok && kids.iter().all(|&k| g.valid[k]);
                }
                Kind::Mixed { operand, from, to, a: ka, b: kb } => {
                    let v = operand.at(ti);
                    let w = if v.is_nan() { 0.0 } else { js_max(0.0, js_min(1.0, (v - from) / (to - from))) };
                    if w == 0.0 { alias = g.alias[*ka] }
                    else if w == 1.0 { alias = g.alias[*kb] }
                    else { merge_into(&mut a, [(&g.alloc[g.alias[*ka]], 1.0 - w), (&g.alloc[g.alias[*kb]], w)]) }
                    valid = !v.is_nan() && g.valid[*ka] && g.valid[*kb];
                }
                Kind::EnterExit { enter, exit, inside, outside } => {
                    let mut entered = g.entered[id];
                    let r = test(&g.conds, pathing, if entered { *exit } else { *enter }, ti);
                    if r.1 && r.0 { entered = !entered }
                    let other = test(&g.conds, pathing, if entered { *exit } else { *enter }, ti);
                    g.entered[id] = entered;
                    let pick = if entered { *inside } else { *outside };
                    alias = g.alias[pick];
                    valid = r.1 && other.1 && g.valid[*inside] && g.valid[*outside];
                }
            }
            g.alloc[id] = a;
            g.alias[id] = alias;
            g.valid[id] = valid;
        }
        // root output
        let ra = &g.alloc[g.alias[root]];
        for &(tk, w) in ra { out.ids.push(tk); out.weights.push(w) }
        out.offsets.push(out.ids.len() as u32);
        out.valid.push(g.valid[root] as u8);
        if g.valid[root] && out.first_valid < 0 { out.first_valid = t as i32 }
        // grow equity curves to t+1
        if t + 1 < n {
            for id in 0..g.kinds.len() {
                if g.equity[id].is_none() { continue }
                let mut r = 0.0;
                let mut finite = g.valid[id];
                for &(tk, w) in &g.alloc[g.alias[id]] {
                    let s = prices.s(tk);
                    let ret = s[t + 1] / s[t] - 1.0;
                    if ret.is_finite() { r += w * ret } else { finite = false }
                }
                let eq = g.equity[id].as_mut().unwrap();
                eq[t + 1] = if eq[t].is_nan() { if finite { 1.0 } else { NAN } } else { eq[t] * (1.0 + r) };
            }
        }
    }
}

fn compile(root: &Value, prices: &Prices, shared: &mut HashMap<(u32, SpecKey), Rc<Vec<f64>>>) -> Res<(Graph, usize)> {
    let r = as_obj(Some(root)).ok_or("A symphony must be a JSON object")?;
    let first = children(r).first().ok_or("This JSON has no symphony tree")?;
    let g = Graph { n: prices.n, kinds: Vec::new(), alloc: Vec::new(), alias: Vec::new(), valid: Vec::new(), equity: Vec::new(),
        node_inds: Vec::new(), live: Vec::new(), conds: Vec::new(), n_binary: 0, entered: Vec::new() };
    let mut c = Compiler { prices, shared, g };
    let top = c.node(first)?;
    Ok((c.g, top))
}

/// runSymphony(): pass 1, then Default Pathing and pass 2 when a condition starts late.
pub fn run(root_json: &str, prices: &Prices) -> Res<Output> {
    let root: Value = serde_json::from_str(root_json).map_err(|e| e.to_string())?;
    let mut shared = HashMap::new();
    let (mut g, top) = compile(&root, prices, &mut shared)?;
    let n = prices.n;
    let none: Pathing = vec![None; g.n_binary];
    let mut out = Output { offsets: Vec::new(), ids: Vec::new(), weights: Vec::new(), valid: Vec::new(), first_valid: -1 };
    evaluate(&mut g, top, prices, &none, &mut out);

    // Each registered binary condition's majority value from its own first valid day
    let mut defaults: Pathing = vec![None; g.n_binary];
    for (ci, c) in g.conds.iter().enumerate() {
        if let Cond::Binary { reg, .. } = c {
            let (mut start, mut trues) = (-1i64, 0i64);
            for t in 0..n as i64 {
                let (v, ok) = test(&g.conds, &none, ci, t);
                if start < 0 && ok { start = t }
                if start >= 0 && ok && v { trues += 1 }
            }
            defaults[*reg] = if start < 0 { None } else { Some((start, trues >= (n as i64 - start) / 2)) };
        }
    }
    let fv = out.first_valid as i64;
    if defaults.iter().any(|d| matches!(d, Some((s, _)) if fv < 0 || *s > fv)) {
        let (mut g2, top2) = compile(&root, prices, &mut shared)?;
        evaluate(&mut g2, top2, prices, &defaults, &mut out);
    }
    Ok(out)
}

// ─── WebAssembly interface ──────────────────────────────────────────────────
// The page allocates input buffers here, calls `run_symphony`, then reads the output
// buffers through the accessors below before the next call.

struct State { out: Option<Output>, err: String }
static mut STATE: State = State { out: None, err: String::new() };

#[allow(static_mut_refs)]
fn state() -> &'static mut State { unsafe { &mut STATE } }

#[no_mangle]
pub extern "C" fn buf_alloc(len: usize) -> *mut u8 {
    let mut v: Vec<u8> = Vec::with_capacity(len.max(8));
    let p = v.as_mut_ptr();
    std::mem::forget(v);
    p
}

/// An 8-byte-aligned buffer for `count` f64 values (prices).
#[no_mangle]
pub extern "C" fn buf_alloc_f64(count: usize) -> *mut f64 {
    let mut v: Vec<f64> = Vec::with_capacity(count.max(1));
    let p = v.as_mut_ptr();
    std::mem::forget(v);
    p
}

/// # Safety
/// `p` must come from `buf_alloc_f64(count)`.
#[no_mangle]
pub unsafe extern "C" fn buf_free_f64(p: *mut f64, count: usize) { drop(Vec::from_raw_parts(p, 0, count.max(1))) }

/// # Safety
/// `p` must come from `buf_alloc(len)`.
#[no_mangle]
pub unsafe extern "C" fn buf_free(p: *mut u8, len: usize) { drop(Vec::from_raw_parts(p, 0, len.max(8))) }

/// Runs the symphony. Prices are `n_tickers` rows of `n_days` f64 (NaN where missing); names are
/// newline-separated in the same order. Returns 0 on success, 1 on error (see err_ptr/err_len).
///
/// # Safety
/// Pointers must reference buffers of the stated lengths.
#[no_mangle]
pub unsafe extern "C" fn run_symphony(json: *const u8, json_len: usize, names: *const u8, names_len: usize,
    prices: *const f64, n_tickers: usize, n_days: usize) -> i32 {
    let st = state();
    st.out = None;
    st.err.clear();
    let json = std::str::from_utf8(std::slice::from_raw_parts(json, json_len)).unwrap_or("");
    let names = std::str::from_utf8(std::slice::from_raw_parts(names, names_len)).unwrap_or("");
    let flat = std::slice::from_raw_parts(prices, n_tickers * n_days);
    let mut map = HashMap::new();
    let mut series = Vec::with_capacity(n_tickers);
    for (i, name) in names.split('\n').enumerate().take(n_tickers) {
        map.insert(name.to_string(), i as u32);
        series.push(flat[i * n_days..(i + 1) * n_days].to_vec());
    }
    let p = Prices { n: n_days, names: map, series };
    match run(json, &p) {
        Ok(o) => { st.out = Some(o); 0 }
        Err(e) => { st.err = e; 1 }
    }
}

#[no_mangle] pub extern "C" fn out_offsets() -> *const u32 { state().out.as_ref().map_or(std::ptr::null(), |o| o.offsets.as_ptr()) }
#[no_mangle] pub extern "C" fn out_ids() -> *const u32 { state().out.as_ref().map_or(std::ptr::null(), |o| o.ids.as_ptr()) }
#[no_mangle] pub extern "C" fn out_weights() -> *const f64 { state().out.as_ref().map_or(std::ptr::null(), |o| o.weights.as_ptr()) }
#[no_mangle] pub extern "C" fn out_valid() -> *const u8 { state().out.as_ref().map_or(std::ptr::null(), |o| o.valid.as_ptr()) }
#[no_mangle] pub extern "C" fn out_entries() -> usize { state().out.as_ref().map_or(0, |o| o.ids.len()) }
#[no_mangle] pub extern "C" fn out_first_valid() -> i32 { state().out.as_ref().map_or(-1, |o| o.first_valid) }
#[no_mangle] pub extern "C" fn err_ptr() -> *const u8 { state().err.as_ptr() }
#[no_mangle] pub extern "C" fn err_len() -> usize { state().err.len() }
