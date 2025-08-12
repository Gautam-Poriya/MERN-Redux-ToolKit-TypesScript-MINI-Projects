import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../../store'
import { increment, decrement, setValue, clearHistory } from './counterSlice'

export default function Counter() {
  const value = useSelector((s: RootState) => s.counter.value)
  const history = useSelector((s: RootState) => s.counter.history)
  const dispatch = useDispatch()
  const [manual, setManual] = useState('')

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-12">
      <h1 className="text-2xl font-semibold mb-4">Counter with History</h1>

      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => dispatch(decrement())} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">-</button>
        <div className="text-xl font-mono w-20 text-center">{value}</div>
        <button onClick={() => dispatch(increment())} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">+</button>

        <div className="ml-auto flex items-center gap-2">
          <input type="text" value={manual} onChange={e => setManual(e.target.value)} placeholder="set value"
            className="border px-3 py-1 rounded w-28 text-sm" />
          <button onClick={() => { const n = Number(manual); if (!Number.isNaN(n)) { dispatch(setValue(n)); setManual('') } }} className="px-3 py-1 rounded bg-indigo-600 text-white text-sm">Set</button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-medium">History (most recent first)</h2>
        <button onClick={() => dispatch(clearHistory())} className="text-sm text-red-600 hover:underline">Clear</button>
      </div>

      <div className="max-h-64 overflow-auto border rounded p-2 bg-gray-50">
        {history.length === 0 ? (
          <div className="text-sm text-gray-500">No changes yet — click + or -</div>
        ) : (
          <ul className="space-y-2">
            {history.map(h => (
              <li key={h.id} className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-semibold">{h.action}</span> → <span className="font-mono">{h.value}</span>
                </div>
                <div className="text-gray-400 text-xs">{new Date(h.timestamp).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}