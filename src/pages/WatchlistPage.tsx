
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Plus, Trash2 } from "lucide-react";

export default function WatchlistPage() {
  const [instruments, setInstruments] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [stocks, saved] = await Promise.all([
        api.getInstruments(),
        api.getWatchlist(),
      ]);
      setInstruments(Array.isArray(stocks) ? stocks : []);
      setWatchlist(Array.isArray(saved) ? saved : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addStock() {
    if (!symbol) return;
    try {
      await api.addToWatchlist(symbol);
      setMessage(`${symbol} added to watchlist.`);
      setError("");
      setSymbol("");
      await loadData();
    } catch (err: any) {
      setError(err.message);
      setMessage("");
    }
  }

  async function removeStock(stockSymbol: string) {
    try {
      await api.removeFromWatchlist(stockSymbol);
      setMessage(`${stockSymbol} removed from watchlist.`);
      setError("");
      await loadData();
    } catch (err: any) {
      setError(err.message);
      setMessage("");
    }
  }

  const available = instruments.filter(
    (stock) =>
      !watchlist.some(
        (saved) => saved.symbol === stock.symbol
      )
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>My Watchlist</h1>
          <p>Manage the stocks you want to track.</p>
        </div>
      </div>

      <section className="content-panel">
        <h2>Add a stock</h2>
        <div className="add-stock-row">
          <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
            <option value="">Select a stock</option>
            {available.map((stock) => (
              <option key={stock.symbol} value={stock.symbol}>
                {stock.symbol} - {stock.name}
              </option>
            ))}
          </select>
          <button className="primary-btn" onClick={addStock} disabled={!symbol}>
            <Plus size={17} /> Add Stock
          </button>
        </div>
        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </section>

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <h2>Watchlist Stocks</h2>
            <p>{watchlist.length} stocks added</p>
          </div>
        </div>

        {loading ? (
          <p>Loading stocks...</p>
        ) : watchlist.length === 0 ? (
          <p className="empty-state">Your watchlist is empty.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Company</th>
                  <th>Sector</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((stock) => (
                  <tr key={stock.symbol}>
                    <td><strong>{stock.symbol}</strong></td>
                    <td>{stock.name}</td>
                    <td>{stock.sector || "—"}</td>
                    <td>
                      <button
                        className="icon-btn danger"
                        onClick={() => removeStock(stock.symbol)}
                        title="Remove stock"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
