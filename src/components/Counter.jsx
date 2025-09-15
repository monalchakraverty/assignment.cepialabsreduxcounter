import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset, clearHistory } from "../features/counterSlice";

export default function Counter() {
  const dispatch = useDispatch();
  const value = useSelector((s) => s.counter.value);
  const history = useSelector((s) => s.counter.history);
  const [step, setStep] = useState("");

  const parsedStep = Number(step);

  return (
    <div className="text-center">
      <h2 className="text-lg font-semibold mb-2">Counter</h2>

      <div className="text-6xl font-extrabold mb-6">{value}</div>

      <div className="flex items-center justify-center gap-3 mb-4">
        <button
          onClick={() => dispatch(decrement(1))}
          className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white shadow"
        >
          −
        </button>

        <button
          onClick={() => dispatch(increment(1))}
          className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white shadow"
        >
          +
        </button>

        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white shadow"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 mb-6">
        <button
          onClick={() => dispatch(increment(5))}
          className="px-3 py-1 rounded-md bg-indigo-500 hover:bg-indigo-600 text-white"
        >
          +5
        </button>

        <button
          onClick={() => dispatch(increment(10))}
          className="px-3 py-1 rounded-md bg-indigo-500 hover:bg-indigo-600 text-white"
        >
          +10
        </button>

        <input
          type="number"
          value={step}
          onChange={(e) => setStep(e.target.value)}
          placeholder="Step"
          className="w-20 text-center rounded border px-2 py-1 bg-white/90 dark:bg-slate-700"
        />

        <button
          onClick={() => {
            if (!Number.isNaN(parsedStep) && parsedStep !== 0) {
              dispatch(increment(parsedStep));
              setStep("");
            }
          }}
          className={`px-3 py-1 rounded-md text-white ${
            parsedStep ? "bg-green-500 hover:bg-green-600" : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
          disabled={!parsedStep}
        >
          +Step
        </button>
      </div>

      <div className="mt-6 text-left">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg">History</h3>
          <button
            onClick={() => dispatch(clearHistory())}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
          >
            Clear
          </button>
        </div>

        <div className="max-h-36 overflow-y-auto rounded-md border border-gray-100 dark:border-slate-700 p-3 bg-white/60 dark:bg-slate-800/60">
          {history.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">No history yet — interactions will be recorded here.</p>
          ) : (
            <ul className="space-y-1">
              {history.slice().reverse().map((h, i) => (
                <li key={i} className="text-sm">
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
