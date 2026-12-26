
import { BookOpen, AlertTriangle, ShieldAlert, Info } from "lucide-react";

export default function Methodology() {
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Methodology</h1>
          <p>How Mini Morning Brief calculates market signals.</p>
        </div>
      </div>

      <section className="content-panel">
        <h2>Calculation Rules</h2>

        <div className="method-item">
          <BookOpen />
          <div>
            <h3>Day Change (%)</h3>
            <p>(Current Close − Previous Trading Day Close) / Previous Trading Day Close × 100</p>
          </div>
        </div>

        <div className="method-item">
          <BookOpen />
          <div>
            <h3>Volume Ratio</h3>
            <p>Current trading volume / Average volume of previous 20 trading days.</p>
          </div>
        </div>

        <div className="method-item">
          <BookOpen />
          <div>
            <h3>20-Day High and Low</h3>
            <p>Compares the current closing price with the highest and lowest closing prices from the previous 20 trading days. Current day is excluded.</p>
          </div>
        </div>
      </section>

      <section className="content-panel">
        <h2>Alert Rules</h2>

        <div className="method-item">
          <ShieldAlert color="#dc4444" />
          <div>
            <h3>Critical – Large Move</h3>
            <p>Absolute day change is greater than or equal to 5%.</p>
          </div>
        </div>

        <div className="method-item">
          <AlertTriangle color="#d58b20" />
          <div>
            <h3>Caution – Notable Move</h3>
            <p>Absolute day change is greater than or equal to 2% and below 5%.</p>
          </div>
        </div>

        <div className="method-item">
          <AlertTriangle color="#d58b20" />
          <div>
            <h3>Caution – Volume Spike</h3>
            <p>Volume ratio is greater than or equal to 2x.</p>
          </div>
        </div>

        <div className="method-item">
          <Info color="#3985d5" />
          <div>
            <h3>Info – New 20-Day High / Low</h3>
            <p>Current close is above the previous 20-day high or below the previous 20-day low.</p>
          </div>
        </div>
      </section>

      <section className="content-panel">
        <h2>Data Limitations</h2>
        <ul className="limitations-list">
          <li>At least 21 trading-day records are required for a complete brief.</li>
          <li>Missing or invalid data may cause a row to be skipped during import.</li>
          <li>When history is insufficient, the application should show "Not enough history" instead of generating flags.</li>
          <li>All brief statements are generated from fixed factual rules, not AI predictions.</li>
        </ul>
      </section>
    </>
  );
}
