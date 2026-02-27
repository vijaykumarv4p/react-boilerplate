import { smartActions } from "@/pages/dashboard/data";

const actionTypeClassMap = {
  High: "priority-pill priority-pill--high",
  Medium: "priority-pill priority-pill--medium",
  Low: "priority-pill priority-pill--low",
} as const;

export function SmartActionsCard() {
  return (
    <section className="smart-card">
      <header className="smart-card__header">
        <h3>Smart Actions For You</h3>
      </header>

      <div className="action-list">
        {smartActions.map((action) => (
          <article key={action.title} className="action-item">
            <div className="action-item__top">
              <h4>{action.title}</h4>
              <span className={actionTypeClassMap[action.type]}>{action.type}</span>
            </div>
            <p>{action.detail}</p>
            <button type="button">View</button>
          </article>
        ))}
      </div>
    </section>
  );
}
