import { Plus, Trash2, TrendingUp } from "lucide-react";
import type { Instrument } from "../services/api";

interface Props {
  instruments: Instrument[];
  watchlist: Instrument[];
  onAdd: (symbol: string) => void;
  onRemove: (symbol: string) => void;
  loading: boolean;
}

export default function Watchlist({
  instruments,
  watchlist,
  onAdd,
  onRemove,
  loading,
}: Props) {
  const availableStocks = instruments.filter(
    (stock) =>
      !watchlist.some((item) => item.symbol === stock.symbol)
  );

  return (
    <section className="panel watchlist-panel">
      <div className="section-heading">
        <div>
          <h3>My Watchlist</h3>
          <p>Manage your tracked stocks</p>
        </div>

        <span className="count-badge">{watchlist.length} Stocks</span>
      </div>

      <div className="add-stock">
        <select id="stock-select" defaultValue="">
          <option value="" disabled>
            Select a stock
          </option>

          {availableStocks.map((stock) => (
            <option key={stock.id} value={stock.symbol}>
              {stock.symbol} - {stock.name}
            </option>
          ))}
        </select>

        <button
          className="primary-btn"
          disabled={loading || availableStocks.length === 0}
          onClick={() => {
            const select = document.getElementById(
              "stock-select"
            ) as HTMLSelectElement;

            if (select.value) {
              onAdd(select.value);
              select.value = "";
            }
          }}
        >
          <Plus size={17} />
          Add
        </button>
      </div>

      <div className="watchlist-items">
        {watchlist.length === 0 ? (
          <div className="empty-state">
            <TrendingUp size={30} />
            <p>Your watchlist is empty.</p>
            <span>Add a stock to get started.</span>
          </div>
        ) : (
          watchlist.map((stock) => (
            <div className="watchlist-item" key={stock.symbol}>
              <div className="stock-avatar">
                {stock.symbol.substring(0, 2)}
              </div>

              <div className="stock-info">
                <strong>{stock.symbol}</strong>
                <span>{stock.name}</span>
              </div>

              <button
                className="icon-btn delete-btn"
                title="Remove stock"
                onClick={() => onRemove(stock.symbol)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}