import { classHighlights } from "@/pages/dashboard/data";

const priorityClassMap = {
  High: "priority-pill priority-pill--high",
  Medium: "priority-pill priority-pill--medium",
  Low: "priority-pill priority-pill--low",
} as const;

export function ClassHighlightsCard() {
  return (
    <section className="smart-card">
      <header className="smart-card__header">
        <h3>Emma's Classroom Insights</h3>
        <button type="button" className="smart-filter-btn">
          Filter
        </button>
      </header>

      <div className="highlight-list">
        {classHighlights.map((item) => (
          <article key={item.title} className="highlight-item">
            <div className="highlight-item__head">
              <h4>{item.title}</h4>
              <span className={priorityClassMap[item.priority]}>{item.priority}</span>
            </div>
            <p className="highlight-item__topic">{item.topic}</p>
            <p className="highlight-item__note">{item.note}</p>
            <p className="highlight-item__due">{item.due}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
