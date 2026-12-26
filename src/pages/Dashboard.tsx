
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { TrendingUp, AlertTriangle, Info, ShieldAlert } from "lucide-react";

export default function Dashboard() {
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [brief, setBrief] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [watchData, briefData] = await Promise.all([
          api.getWatchlist(),
          api.getBrief(),
        ]);

        setWatchlist(Array.isArray(watchData) ? watchData : []);
        setBrief(
          Array.isArray(briefData) ? briefData : briefData?.cards || []
        );
      } catch (err: any) {
        setError(err.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const critical = brief.filter((x) =>
    x.flags?.some((f: any) => f.severity === "Critical")
  ).length;

  const caution = brief.filter((x) =>
    x.flags?.some((f: any) => f.severity === "Caution")
  ).length;

  const info = brief.filter((x) =>
    x.flags?.some((f: any) => f.severity === "Info")
  ).length;

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Your daily stock market overview.</p>
        </div>
        <Link to="/brief" className="primary-btn">View Morning Brief</Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <BriefcaseBusinessIcon />
          <span>Watchlist Stocks</span>
          <h2>{watchlist.length}</h2>
        </div>
        <div className="stat-card">
          <ShieldAlert color="#dc4444" />
          <span>Critical Alerts</span>
          <h2>{critical}</h2>
        </div>
        <div className="stat-card">
          <AlertTriangle color="#d58b20" />
          <span>Caution Alerts</span>
          <h2>{caution}</h2>
        </div>
        <div className="stat-card">
          <Info color="#3985d5" />
          <span>Information Alerts</span>
          <h2>{info}</h2>
        </div>
      </div>

      <section className="content-panel">
        <div className="section-heading">
          <div>
            <h2>Latest Market Brief</h2>
            <p>Latest available trading data for your watchlist.</p>
          </div>
          <Link to="/brief">See all →</Link>
        </div>

        {brief.length === 0 ? (
          <p className="empty-state">
            No brief data available. Add stocks to your watchlist.
          </p>
        ) : (
          <div className="brief-list">
            {brief.slice(0, 5).map((item, index) => (
              <div className="brief-row" key={item.symbol || index}>
                <div>
                  <strong>{item.symbol}</strong>
                  <small>{item.name || item.sector || "Stock"}</small>
                </div>
                <div className="brief-number">
                  ₹{Number(item.close || 0).toFixed(2)}
                </div>
                <div className={
                  Number(item.dayChangePercent || item.dayChange || 0) >= 0
                    ? "positive"
                    : "negative"
                }>
                  {Number(item.dayChangePercent || item.dayChange || 0).toFixed(2)}%
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="quick-links">
        <Link to="/watchlist">Manage Watchlist →</Link>
        <Link to="/methodology">Understand Calculations →</Link>
      </section>
    </>
  );
}

function BriefcaseBusinessIcon() {
  return <TrendingUp color="#3985d5" />;
}
