
import { useDispatch, useSelector } from "react-redux";
import { fetchQuote } from "./QuoteSlice";
import { type RootState, type AppDispatch } from "../../store";

function Quote() {
  const dispatch = useDispatch<AppDispatch>();
  const { current, history, loading } = useSelector(
    (state: RootState) => state.quote
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-4">Quote Generator</h1>

      <button
        onClick={() => dispatch(fetchQuote())}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
      >
        {loading ? "Loading..." : "Get Random Quote"}
      </button>

      {current && (
        <div className="mt-6 p-4 bg-white rounded-lg shadow-md w-full max-w-xl">
          <p className="text-lg italic">"{current}"</p>
        </div>
      )}

      <div className="mt-8 w-full max-w-xl">
        <h2 className="text-xl font-semibold mb-2">Last 10 Quotes</h2>
        <ul className="space-y-2">
          {history.map((quote, idx) => (
            <li
              key={idx}
              className="bg-gray-200 p-3 rounded-md text-sm italic"
            >
              "{quote}"
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Quote;
