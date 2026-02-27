import { aiInsights, subjectPerformance } from "@/pages/dashboard/data";

const levelClassMap = {
  excellent: "heat-cell--excellent",
  moderate: "heat-cell--moderate",
  critical: "heat-cell--critical",
} as const;

export function PerformanceHeatMapCard() {
  return (
    <section className="smart-card">
      <header className="smart-card__header">
        <h3>Subject Performance Heat Map</h3>
        <div className="smart-tags">
          <span className="smart-tag smart-tag--excellent">Excellent</span>
          <span className="smart-tag smart-tag--moderate">Moderate</span>
          <span className="smart-tag smart-tag--critical">Critical</span>
        </div>
      </header>

      <div className="heat-grid">
        {subjectPerformance.map((item) => (
          <div key={item.subject} className={`heat-cell ${levelClassMap[item.level]}`}>
            {item.subject}
          </div>
        ))}
      </div>

      <div className="insights-panel">
        <h4>AI Insights</h4>
        <ul>
          {aiInsights.map((insight) => (
            <li key={insight}>{insight}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
