// Bundled by explain.py for Node: the explainer next to both engines.
import { symphonyTickers, runSymphony, evaluateWithHook } from '../../src/symphony/evaluator'
import { setWasmEnabled, engineReady } from '../../src/symphony/wasmEngine'
import { explain } from '../../src/symphony/explain'
;(globalThis as any).EX = { symphonyTickers, runSymphony, evaluateWithHook, setWasmEnabled, engineReady, explain }
