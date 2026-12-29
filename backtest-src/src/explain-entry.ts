// Bundle entry for /symphony-explainer, built by scripts/build_explainer.py into js/explainer-engine.js.
// On the page it sets window.AtlasExplain. Loaded as a Web Worker it answers
// {json, dates, prices, keep} messages with {ok, result} or {ok: false, error}, so a large symphony
// does not freeze the page.
import { explain, tickers, words } from './symphony/explain'

const g = globalThis as unknown as Record<string, unknown>
g.AtlasExplain = { explain, tickers, words }

if (typeof (g as { document?: unknown }).document === 'undefined' && typeof g.postMessage === 'function') {
  const post = g.postMessage as (m: unknown) => void
  g.onmessage = (ev: MessageEvent) => {
    const m = ev.data as { json: unknown; dates: string[]; prices: Record<string, (number | null)[]>; keep?: number }
    try { post({ ok: true, result: explain(m.json, m.dates, m.prices, m.keep ?? 8) }) }
    catch (e) { post({ ok: false, error: e instanceof Error ? e.message : String(e) }) }
  }
}
