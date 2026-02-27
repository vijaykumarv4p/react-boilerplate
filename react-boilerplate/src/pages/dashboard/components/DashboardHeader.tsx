export function DashboardHeader() {
  return (
    <header className="smart-header">
      <label className="smart-search">
        <span className="smart-search__icon">Search</span>
        <input type="text" placeholder="Search" />
      </label>

      <div className="smart-header__profile">
        <button type="button" className="smart-chip">
          Emma
        </button>
        <button type="button" className="smart-chip">
          Alerts 3
        </button>
        <div className="smart-profile">
          <span className="smart-profile__avatar">MW</span>
          <span className="smart-profile__name">Ms Wilson</span>
        </div>
      </div>
    </header>
  );
}
