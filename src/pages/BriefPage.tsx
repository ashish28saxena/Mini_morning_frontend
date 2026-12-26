
import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function BriefPage() {
  const [date, setDate] = useState("");
  const [brief, setBrief] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadBrief(selectedDate?: string) {
    setLoading(true);
    setError("");

    try {
      const result = await api.getBrief(selectedDate);
      setBrief(Array.isArray(result) ? result : result?.cards || []);
    } catch (err: any) {
      setError(err.message || "Unable to load brief");
      setBrief([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBrief();
  }, []);

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Morning Brief</h1>
          <p>Daily factual insights from your stock watchlist.</p>
        </div>
        <div className="date-filter">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <button className="primary-btn" onClick={() => loadBrief(date || undefined)}>
            Apply Date
          </button>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading market brief...</p>
      ) : brief.length === 0 ? (
        <div className="content-panel empty-state">
          No brief data available for this date.
        </div>
      ) : (
        <div className="brief-grid">
          {brief.map((stock, index) => (
            <article className="stock-card" key={stock.symbol || index}>
              <div className="stock-card-top">
                <div>
                  <h2>{stock.symbol}</h2>
                  <p>{stock.name || stock.sector || "Stock"}</p>
                </div>
                <span className="stock-date">
                  {String(stock.date || "").slice(0, 10)}
                </span>
              </div>

              <div className="price-block">
                <small>Closing Price</small>
                <h2>₹{Number(stock.close || 0).toFixed(2)}</h2>
              </div>

              <div className="metric-grid">
                <div>
                  <small>Day Change</small>
                  <strong className={
                    Number(stock.dayChangePercent || stock.dayChange || 0) >= 0
                      ? "positive" : "negative"
                  }>
                    {Number(stock.dayChangePercent || stock.dayChange || 0).toFixed(2)}%
                  </strong>
                </div>
                <div>
                  <small>Volume Ratio</small>
                  <strong>{Number(stock.volumeRatio || 0).toFixed(2)}x</strong>
                </div>
                <div>
                  <small>Previous 20-Day High</small>
                  <strong>₹{Number(stock.previous20DayHigh || stock.high20 || 0).toFixed(2)}</strong>
                </div>
                <div>
                  <small>Previous 20-Day Low</small>
                  <strong>₹{Number(stock.previous20DayLow || stock.low20 || 0).toFixed(2)}</strong>
                </div>
              </div>

              <div className="flags-area">
                <h3>Market Flags</h3>
                {stock.flags?.length ? (
                  stock.flags.map((flag: any, i: number) => (
                    <div
                      className={`flag ${String(flag.severity).toLowerCase()}`}
                      key={i}
                    >
                      <strong>{flag.severity}</strong>
                      <span>{flag.label || flag.message || flag.name}</span>
                    </div>
                  ))
                ) : (
                  <p className="no-flags">No significant flags.</p>
                )}
              </div>

              {stock.summary && <p className="stock-summary">{stock.summary}</p>}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
