// ─── Symphony Explainer: which branch a symphony's holdings come from ─────────
// Runs the TypeScript evaluator (the reference engine; the Rust engine reproduces it bit for bit)
// with a hook that records the active path every day: which side of each IF was taken, what each
// filter picked, how each weighting split. A "switch" is a day the path changed; comparing it
// with the day before names the condition that flipped. For the last day it also gives, for each
// condition on the path, how far it is from flipping and what the symphony would hold if it did.
// Used by /symphony-explainer (bundled into js/explainer-engine.js by scripts/build_explainer.py).
import {
  evaluateWithHook, symphonyTickers, AssetNode, WeightNode, PassNode, IfNode, FilterNode,
  SwitchNode, MixedNode, EnterExitNode, BinaryCond, CompoundCond,
  type Cond, type DayHook,
} from './evaluator'

type Json = Record<string, unknown>
type Alloc = Record<string, number>
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyNode = any

/** One binary test on one day. */
export interface BinTrace {
  k: 'bin'; text: string; lhs: string; rhs: string; op: string
  l: number; r: number; value: boolean; valid: boolean; pathing: boolean; forDays: number
  unit: 'rsi' | 'pct' | 'price' | 'num'; gap: number; nearTie: boolean
}
export interface CompTrace { k: 'all' | 'any'; value: boolean; valid: boolean; parts: CondTrace[] }
export type CondTrace = BinTrace | CompTrace

export interface PathNode {
  id: number
  kind: 'asset' | 'group' | 'weight' | 'filter' | 'if' | 'switch' | 'mixed' | 'enter-exit' | 'other'
  label: string
  share: number                      // of the whole portfolio, along this path
  ticker?: string
  // if
  cond?: CondTrace; took?: 'then' | 'else'; otherAlloc?: Alloc; otherValid?: boolean
  // filter
  ranked?: { label: string; v: number; picked: boolean }[]; filterText?: string
  // weight
  method?: string; weights?: number[]
  // switch / mixed / enter-exit
  pick?: number; blend?: number; entered?: boolean
  kids: PathNode[]
}

export interface DayTrace { t: number; date: string; alloc: Alloc; valid: boolean; path: PathNode; sig: string }

export interface Cause { node: PathNode; before: PathNode; summary: string }

export interface Switch { date: string; prevDate: string; from: Alloc; to: Alloc; causes: Cause[]; before: DayTrace; after: DayTrace }

export interface Explanation {
  name: string
  dates: [string, string]
  tracedFrom: string                 // switches are searched from this day on
  firstValid: string | null
  last: DayTrace                     // the last day in the data (today's partial bar when the market is open)
  prev: DayTrace | null              // the day before it
  switches: Switch[]                 // most recent first
  rebalance: string; corridor: number
  pathingUsed: boolean
}

const fmtPct = (x: number) => `${Math.round(x * 1000) / 10}%`

// ─── Words for indicators and conditions ─────────────────────────────────────

const FN_WORDS: Record<string, string> = {
  'relative-strength-index': 'RSI', rsi: 'RSI',
  'moving-average-price': 'moving average', 'exponential-moving-average-price': 'EMA',
  'cumulative-return': 'cumulative return', 'moving-average-return': 'average daily return',
  'standard-deviation-return': 'volatility of returns', 'stdev-return': 'volatility of returns',
  'standard-deviation-price': 'price standard deviation', 'stdev-price': 'price standard deviation',
  'max-drawdown': 'max drawdown', 'current-price': 'price',
  'percentage-price-oscillator': 'PPO', 'percentage-price-oscillator-signal': 'PPO signal',
  'upper-bollinger': 'upper Bollinger band', 'lower-bollinger': 'lower Bollinger band',
}
const PCT_FNS = new Set(['cumulative-return', 'moving-average-return', 'standard-deviation-return', 'stdev-return',
  'max-drawdown', 'percentage-price-oscillator', 'percentage-price-oscillator-signal'])
const PRICE_FNS = new Set(['current-price', 'moving-average-price', 'exponential-moving-average-price',
  'upper-bollinger', 'lower-bollinger', 'standard-deviation-price', 'stdev-price'])

function windowOf(params: unknown, flat: unknown): number | undefined {
  const p = (params && typeof params === 'object' ? params : {}) as Json
  const w = p.window ?? p['long-window'] ?? p['short-window'] ?? flat
  const n = Number(w)
  return Number.isFinite(n) && n > 0 ? n : undefined
}

function indicatorWords(fn: unknown, ticker: unknown, window: number | undefined): string {
  const f = String(fn ?? '')
  const name = FN_WORDS[f] ?? f
  if (f === 'current-price') return `${ticker} price`
  if (f === 'relative-strength-index' || f === 'rsi') return `RSI(${window ?? '?'}) of ${ticker}`
  return `${window ? window + '-day ' : ''}${name} of ${ticker}`
}

/** The two sides of a binary condition, in words, from its JSON (flat or nested form). */
function sides(src: Json): { lhs: string; rhs: string; fn: string; rhsFixed: boolean } {
  if (src.lhs && typeof src.lhs === 'object') {           // nested form
    const l = src.lhs as Json, r = (src.rhs ?? {}) as Json
    const lt = l.ticker === '%' ? src.ticker : l.ticker
    const rt = r.ticker === '%' ? src.ticker : r.ticker
    const fixed = r.constant != null
    return {
      fn: String(l.fn ?? ''),
      lhs: indicatorWords(l.fn, lt, windowOf(l.params, undefined)),
      rhs: fixed ? String(r.constant) : indicatorWords(r.fn, rt, windowOf(r.params, undefined)),
      rhsFixed: fixed,
    }
  }
  const fixed = src['rhs-fixed-value?'] === true
  return {
    fn: String(src['lhs-fn'] ?? ''),
    lhs: indicatorWords(src['lhs-fn'], src['lhs-val'], windowOf(src['lhs-fn-params'], src['lhs-window-days'])),
    rhs: fixed ? String(src['rhs-val']) : indicatorWords(src['rhs-fn'], src['rhs-val'], windowOf(src['rhs-fn-params'], src['rhs-window-days'])),
    rhsFixed: fixed,
  }
}

function unitOf(fn: string): BinTrace['unit'] {
  if (fn === 'relative-strength-index' || fn === 'rsi') return 'rsi'
  if (PCT_FNS.has(fn)) return 'pct'
  if (PRICE_FNS.has(fn)) return 'price'
  return 'num'
}

/** Near-tie bands, where our prices and Composer's could read the condition differently. */
function isNearTie(unit: BinTrace['unit'], l: number, r: number): boolean {
  const d = Math.abs(l - r)
  if (unit === 'rsi') return d < 0.5                     // 0.5 RSI points
  if (unit === 'pct') return d < 0.1                     // 0.1 percentage points
  return d < Math.abs(r) * 0.0025                        // 0.25% of the level
}

function traceCond(c: Cond, t: number): CondTrace {
  if (c instanceof CompoundCond) {
    const parts = c.parts.map(p => traceCond(p, t))
    const r = c.test(t)
    return { k: c.all ? 'all' : 'any', value: r.value, valid: r.valid, parts }
  }
  const b = c as BinaryCond
  const r = b.test(t)
  const src = (b.src ?? {}) as Json
  const s = sides(src)
  const l = b.lhs.at(t - b.lhsAgo)
  const rv = b.rhsWeight * b.rhs.at(t - b.rhsAgo) + b.rhsBias
  const op = b.cmp.op ?? '?'
  const unit = unitOf(s.fn)
  const pathing = !!(b.pathing && t < b.pathing.start)
  return {
    k: 'bin', lhs: s.lhs, rhs: s.rhs, op, text: `${s.lhs} ${op} ${s.rhs}`,
    l, r: rv, value: r.value, valid: r.valid, pathing, forDays: b.forDays,
    unit, gap: l - rv, nearTie: Number.isFinite(l) && Number.isFinite(rv) && isNearTie(unit, l, rv),
  }
}

function labelOf(n: AnyNode): string {
  const src = (n.src ?? {}) as Json
  if (n instanceof AssetNode) return String((n as AnyNode).ticker)
  if (typeof src.name === 'string' && src.name.trim()) return src.name.trim()
  const step = String(src.step ?? '')
  if (n instanceof FilterNode) return 'Filter'
  if (step === 'wt-cash-equal') return 'Weight equally'
  if (step === 'wt-cash-specified') return 'Weight as specified'
  if (step === 'wt-inverse-vol') return `Inverse volatility (${src['window-days']}d)`
  if (step === 'if-child') return src['is-else-condition?'] === true ? 'Else' : 'Then'
  if (step === 'group') return 'Group'
  return step || 'Block'
}

function filterWords(f: FilterNode): string {
  const src = (f.src ?? {}) as Json
  const w = windowOf(src['sort-by-fn-params'], src['sort-by-window-days'])
  const name = FN_WORDS[String(src['sort-by-fn'] ?? '')] ?? String(src['sort-by-fn'] ?? '')
  return `${f.top ? 'Top' : 'Bottom'} ${f.count} by ${w ? w + '-day ' : ''}${name}`
}

// ─── The active path on one day ──────────────────────────────────────────────

/** Each child's share of `share`, by the evaluator's merge(): weight x the child's total holdings,
 *  normalised, so an empty branch (no holdings) gives its weight to the others. */
function split(share: number, kids: AnyNode[], ws: number[]): number[] {
  const mass = kids.map((k, i) => ws[i] * Object.values(k.h.alloc as Alloc).reduce((a, b) => a + b, 0))
  const total = mass.reduce((a, b) => a + b, 0)
  return mass.map(m => (total > 0 ? share * m / total : 0))
}

function trace(n: AnyNode, t: number, share: number, ids: Map<object, number>, sig: string[]): PathNode {
  const id = ids.get(n) ?? -1
  const base = { id, label: labelOf(n), share, kids: [] as PathNode[] }
  if (n instanceof AssetNode) return { ...base, kind: 'asset', ticker: (n as AnyNode).ticker }
  if (n instanceof IfNode) {
    const cond = traceCond(n.cond, t)
    const took = cond.value ? 'then' : 'else'
    sig.push(`${id}${took[0]}`)
    const branch = cond.value ? n.yes : n.no, other = cond.value ? n.no : n.yes
    return { ...base, kind: 'if', cond, took, otherAlloc: { ...other.h.alloc }, otherValid: other.h.valid,
      kids: [trace(branch, t, share, ids, sig)] }
  }
  if (n instanceof FilterNode) {
    const picked = new Set(n.lastPool.slice(0, n.lastPicked).map(x => x.k))
    const ranked = n.lastPool.map(x => ({ label: labelOf(x.k), v: x.v, picked: picked.has(x.k) }))
    // Walk the picks in tree order, not rank order, so a reshuffle among the same picks is no switch
    const chosen = n.lastPool.slice(0, n.lastPicked).map(x => x.k).sort((a, b) => ids.get(a)! - ids.get(b)!)
    sig.push(`${id}f${chosen.map(k => ids.get(k)!).join('.')}`)
    const sh = split(share, chosen, chosen.map(() => 1))
    return { ...base, kind: 'filter', ranked, filterText: filterWords(n),
      kids: chosen.map((k, i) => trace(k, t, sh[i], ids, sig)) }
  }
  if (n instanceof WeightNode) {
    const ws = n.lastWs.length ? n.lastWs : n.kids.map(() => 1)
    const sum = ws.reduce((a, b) => a + b, 0) || 1
    const method = n.invWindow > 0 ? 'inverse-vol' : n.weights ? 'specified' : 'equal'
    const sh = split(share, n.kids, ws)
    const kids: PathNode[] = []
    n.kids.forEach((k, i) => { if (ws[i] > 0) kids.push(trace(k, t, sh[i], ids, sig)) })
    return { ...base, kind: 'weight', method, weights: ws.map(w => w / sum), kids }
  }
  if (n instanceof SwitchNode) {
    sig.push(`${id}s${n.lastPick}`)
    return { ...base, kind: 'switch', pick: n.lastPick, kids: [trace(n.kids[n.lastPick], t, share, ids, sig)] }
  }
  if (n instanceof MixedNode) {
    const w = n.lastW
    sig.push(`${id}m${w === 0 ? 0 : w === 1 ? 1 : 'b'}`)
    const kids: PathNode[] = []
    const sh = w === 0 ? [share, 0] : w === 1 ? [0, share] : split(share, [n.a, n.b], [1 - w, w])
    if (w < 1) kids.push(trace(n.a, t, sh[0], ids, sig))
    if (w > 0) kids.push(trace(n.b, t, sh[1], ids, sig))
    return { ...base, kind: 'mixed', blend: w, kids }
  }
  if (n instanceof EnterExitNode) {
    sig.push(`${id}e${n.entered ? 1 : 0}`)
    return { ...base, kind: 'enter-exit', entered: n.entered,
      kids: [trace(n.entered ? n.inside : n.outside, t, share, ids, sig)] }
  }
  if (n instanceof PassNode) {
    const k = n.kids
    const sh = k.length === 1 ? [share] : split(share, k, k.map(() => 1))
    const kids: PathNode[] = []
    k.forEach((c: AnyNode, i: number) => kids.push(trace(c, t, sh[i], ids, sig)))
    return { ...base, kind: 'group', kids }
  }
  return { ...base, kind: 'other' }
}

// ─── What changed between two days ──────────────────────────────────────────

function allocWords(a: Alloc | undefined): string {
  if (!a) return 'nothing'
  const e = Object.entries(a).filter(([, w]) => w > 1e-9).sort((x, y) => y[1] - x[1])
  if (!e.length) return 'cash'
  if (e.length === 1) return e[0][0]
  return e.map(([k, w]) => `${k} ${fmtPct(w)}`).join(', ')
}

function condSummary(c: CondTrace): string {
  if (c.k === 'bin') return `${c.lhs} ${c.op} ${c.rhs}`
  return (c.k === 'all' ? 'all of: ' : 'any of: ') + c.parts.map(condSummary).join('; ')
}

/** Walk two days' paths together; report every node whose decision differs. */
function diff(a: PathNode, b: PathNode, out: Cause[]) {
  if (a.id !== b.id) return
  if (b.kind === 'if' && a.took !== b.took) {
    out.push({ node: b, before: a, summary: `${condSummary(b.cond!)} became ${b.took === 'then' ? 'true' : 'false'}` })
    return
  }
  if (b.kind === 'filter') {
    const set = (p: PathNode) => p.kids.map(k => k.id).sort((x, y) => x - y).join('.')
    if (set(a) !== set(b)) {
      const pa = a.ranked!.filter(x => x.picked).map(x => x.label).join(', ')
      const pb = b.ranked!.filter(x => x.picked).map(x => x.label).join(', ')
      out.push({ node: b, before: a, summary: `${b.filterText}: picked ${pb} instead of ${pa}` }); return
    }
  }
  if ((b.kind === 'switch' && a.pick !== b.pick) || (b.kind === 'enter-exit' && a.entered !== b.entered)) {
    out.push({ node: b, before: a, summary: `${b.label}: took a different branch` }); return
  }
  const bucket = (x?: number) => (x === 0 ? 0 : x === 1 ? 1 : 2)
  if (b.kind === 'mixed' && bucket(a.blend) !== bucket(b.blend)) {
    out.push({ node: b, before: a, summary: `${b.label}: blend moved` }); return
  }
  const byId = new Map(a.kids.map(k => [k.id, k]))
  for (const k of b.kids) { const m = byId.get(k.id); if (m) diff(m, k, out) }
}

// ─── Entry points ────────────────────────────────────────────────────────────

export function tickers(json: unknown): string[] { return symphonyTickers(json) }

/**
 * @param dates  market days, ascending (the last may be today's unfinished session)
 * @param prices ticker → close per day (null before its history starts), forward-filled
 * @param keep   how many recent switches to return
 * @param traceDays how many recent days to trace (the whole history is still evaluated, so every
 *                  indicator is the same; only the per-day path record is limited, for speed)
 */
export function explain(json: unknown, dates: string[], prices: Record<string, (number | null)[]>, keep = 8, traceDays = 504): Explanation {
  const n = dates.length
  const traceFrom = Math.max(0, n - 1 - traceDays)
  let ids = new Map<object, number>()
  let prevDay: DayTrace | null = null, lastDay: DayTrace | null = null, beforeLast: DayTrace | null = null
  let switches: Switch[] = []
  let started = false
  const hook = (): DayHook => {
    // A fresh run (Default Pathing may run the tree twice): reset everything
    ids = new Map(); prevDay = lastDay = beforeLast = null; switches = []; started = false
    let counter = 0
    return (t, root, valid) => {
      if (!ids.size) {
        const walk = (x: AnyNode) => {
          if (!x || typeof x !== 'object' || ids.has(x)) return
          ids.set(x, counter++)
          for (const k of [x.kids, x.yes, x.no, x.a, x.b, x.inside, x.outside].flat()) if (k && typeof k === 'object' && 'h' in k) walk(k)
        }
        walk(root)
      }
      if (t < traceFrom || (!valid && !started)) return
      started = true
      const sig: string[] = []
      const path = trace(root, t, 1, ids, sig)
      const day: DayTrace = { t, date: dates[t], alloc: { ...(root as AnyNode).h.alloc }, valid, path, sig: sig.join('|') }
      if (prevDay && day.sig !== prevDay.sig) {
        const causes: Cause[] = []
        diff(prevDay.path, day.path, causes)
        switches.push({ date: day.date, prevDate: prevDay.date, from: prevDay.alloc, to: day.alloc, causes, before: prevDay, after: day })
        if (switches.length > keep) switches.shift()
      }
      beforeLast = prevDay; prevDay = day; lastDay = day
    }
  }
  const run = evaluateWithHook(json, n, prices, hook)
  if (!lastDay) throw new Error('Not enough price history to evaluate this symphony yet')
  return {
    name: run.name, dates: [dates[0], dates[n - 1]], tracedFrom: dates[traceFrom],
    firstValid: run.firstValid >= 0 ? dates[run.firstValid] : null,
    last: lastDay, prev: beforeLast, switches: [...switches].reverse(),
    rebalance: run.rebalance, corridor: run.corridor, pathingUsed: run.pathingUsed,
  }
}

export const words = { allocWords, condSummary }
