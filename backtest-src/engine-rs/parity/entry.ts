// Bundled by run.py for Node: both engines behind one switch.
import { runBacktest } from '../../src/engine/backtest'
import { symphonyTickers, runSymphony } from '../../src/symphony/evaluator'
import { setWasmEnabled, engineReady, lastWasmFallback } from '../../src/symphony/wasmEngine'
;(globalThis as any).BENCH = { runBacktest, symphonyTickers, runSymphony, setWasmEnabled, engineReady, fb: () => lastWasmFallback }
