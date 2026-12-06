
import {
  Infinity,
  House,
  Clock3,
  CircleCheck,
  Star,
  Settings,
  Info,
  Zap,
  LogOut,
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  { label: "All Tasks", icon: House, count: 5, active: true },
  { label: "Pending", icon: Clock3, count: 3 },
  { label: "Completed", icon: CircleCheck, count: 2 },
  { label: "Important", icon: Star, count: 1 },
  { label: "Settings", icon: Settings },
  { label: "About", icon: Info },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <Infinity size={55} className="brand-icon" />
        <h1>TodoPro</h1>
        <p>Plan • Focus • Achieve</p>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`sidebar-link ${
                item.active ? "active" : ""
              }`}
              type="button"
            >
              <Icon size={21} />

              <span>{item.label}</span>

              {item.count !== undefined && (
                <span className="nav-count">{item.count}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Productivity card */}
      <div className="sidebar-promo">
        <Zap size={25} className="promo-icon" />

        <h3>Stay Productive!</h3>

        <p>
          Small steps make big changes.
        </p>

        <span className="promo-flag">⚑</span>
      </div>

      {/* User profile */}
      <div className="sidebar-user">
        <div className="user-avatar">A</div>

        <div className="user-info">
          <h4>Aashutosh</h4>
          <p>Developer</p>
        </div>
      </div>

      {/* Logout */}
      <button className="logout-button" type="button">
        <LogOut size={20} />
        <span>Logout</span>
      </button>

    </aside>
  );
}

export default Sidebar;
