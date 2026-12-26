import {
  AlertCircle,
  AlertTriangle,
  Info,
  TrendingDown,
  TrendingUp,
  Minus,
} from "lucide-react";

import type { BriefCardData } from "../services/api";

interface Props {
  stock: BriefCardData;
}

export default function BriefCard({ stock }: Props) {
  const change = stock.dayChangePercent;

  const isPositive = change !== null && change > 0;
  const isNegative = change !== null && change < 0;

  const ChangeIcon = isPositive
    ? TrendingUp
    : isNegative
    ? TrendingDown
    : Minus;

  return (
    <article className="brief-card">
      <div className="brief-top">
        <div>
          <div className="symbol-row">
            <h3>{stock.symbol}</h3>
            <span className="sector-tag">{stock.sector}</span>
          </div>

          <p className="company-name">{stock.name}</p>
        </div>

        <div
          className={`change-box ${
            isPositive ? "positive" : isNegative ? "negative" : ""
          }`}
        >
          <ChangeIcon size={16} />
          {change === null ? "N/A" : `${change > 0 ? "+" : ""}${change}%`}
        </div>
      </div>

      {stock.insufficientHistory ? (
        <div className="history-warning">
          <AlertCircle size={18} />
          Not enough history to calculate this brief.
        </div>
      ) : (
        <>
          <div className="metrics-grid">
            <div className="metric">
              <span>Closing Price</span>
              <strong>
                {stock.close?.toFixed(2) ?? "N/A"}
              </strong>
            </div>

            <div className="metric">
              <span>Volume Ratio</span>
              <strong>
                {stock.volumeRatio?.toFixed(2) ?? "N/A"}x
              </strong>
            </div>

            <div className="metric">
              <span>Previous 20D High</span>
              <strong>
                {stock.previous20DayHigh?.toFixed(2) ?? "N/A"}
              </strong>
            </div>

            <div className="metric">
              <span>Previous 20D Low</span>
              <strong>
                {stock.previous20DayLow?.toFixed(2) ?? "N/A"}
              </strong>
            </div>
          </div>

          <div className="summary">
            {stock.summary}
          </div>

          <div className="flags">
            {stock.flags.length === 0 ? (
              <span className="no-flags">No significant flags</span>
            ) : (
              stock.flags.map((flag, index) => {
                const Icon =
                  flag.level === "Critical"
                    ? AlertCircle
                    : flag.level === "Caution"
                    ? AlertTriangle
                    : Info;

                return (
                  <div
                    className={`flag ${flag.level.toLowerCase()}`}
                    key={`${flag.type}-${index}`}
                  >
                    <div className="flag-heading">
                      <Icon size={16} />
                      <strong>{flag.level}: {flag.type}</strong>
                    </div>

                    <p>{flag.message}</p>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </article>
  );
}