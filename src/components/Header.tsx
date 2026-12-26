import { Activity } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <Activity size={23} />
        </div>

        <div>
          <h2>Morning Brief</h2>
          <span>Market intelligence dashboard</span>
        </div>
      </div>

      <div className="live-status">
        <span className="live-dot"></span>
        Market Dashboard
      </div>
    </header>
  );
}