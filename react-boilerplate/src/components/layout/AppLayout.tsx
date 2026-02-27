import { NavLink, Outlet } from "react-router-dom";

const getLinkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-link nav-link-active" : "nav-link";

export function AppLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>React Boilerplate</h1>
        <nav className="nav">
          <NavLink to="/" end className={getLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/users" className={getLinkClassName}>
            Users(API)
          </NavLink>
          <NavLink to="/about" className={getLinkClassName}>
            About
          </NavLink>
          <NavLink to="/smart-dashboard" className={getLinkClassName}>
            Dashboard Design
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
