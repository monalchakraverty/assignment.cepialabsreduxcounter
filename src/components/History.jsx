import { useDispatch, useSelector } from "react-redux";
import { clearHistory } from "../features/counterSlice";

function History() {
  const history = useSelector((state) => state.counter.history);
  const dispatch = useDispatch();

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">History</h3>
      {history.length === 0 ? (
        <p className="text-gray-500">No history yet — interactions will be recorded here.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {history.map((val, idx) => (
            <li key={idx} className="text-sm">{val}</li>
          ))}
        </ul>
      )}
      <button className="mt-2 px-3 py-2 bg-red-500 text-white rounded" onClick={() => dispatch(clearHistory())}>
        Clear
      </button>
    </div>
  );
}

export default History;
