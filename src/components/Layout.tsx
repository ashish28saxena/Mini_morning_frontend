
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Newspaper,
  BookOpen,
  TrendingUp,
} from "lucide-react";

const menuItems = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "My Watchlist", path: "/watchlist", icon: BriefcaseBusiness },
  { title: "Morning Brief", path: "/brief", icon: Newspaper },
  { title: "Methodology", path: "/methodology", icon: BookOpen },
];

export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><TrendingUp size={22} /></div>
          <div>
            <h2>Morning Brief</h2>
            <small>Market intelligence</small>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot" />
          Market data connected
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <span>Mini Morning Brief</span>
          <span className="topbar-tag">Stock Market Overview</span>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
