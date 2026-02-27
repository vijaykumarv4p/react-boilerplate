import { sidebarItems } from "@/pages/dashboard/data";

export function DashboardSidebar() {
  return (
    <aside className="smart-sidebar">
      <div className="smart-sidebar__brand">
        <span className="smart-sidebar__logo">TS</span>
        <div>
          <p className="smart-sidebar__title">The Valley School</p>
          <p className="smart-sidebar__subtitle">Teacher Console</p>
        </div>
      </div>

      <ul className="smart-sidebar__menu">
        {sidebarItems.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              className={item.active ? "smart-menu-btn smart-menu-btn--active" : "smart-menu-btn"}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="smart-sidebar__assistant">
        <p className="smart-sidebar__assistant-title">AI Nova</p>
        <p className="smart-sidebar__assistant-copy">Instant insights and task-ready recommendations.</p>
      </div>
    </aside>
  );
}
