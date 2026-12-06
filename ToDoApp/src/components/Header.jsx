
import {
  Search,
  Bell,
  Sun,
  Command,
} from "lucide-react";

import "./Header.css";

function Header() {
  return (
    <header className="dashboard-header">

      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-greeting">
          Good Morning! <span>👋</span>
        </div>

        <h1>
          Let's get things done
          <span className="highlight-text"> today!</span>
        </h1>

        <p className="welcome-quote">
          "Dream it. Plan it. Do it."
        </p>
      </div>

      {/* Header Actions */}
      <div className="header-actions">

        {/* Search Bar */}
        <div className="search-box">
          <Search size={21} />

          <input
            type="text"
            placeholder="Search tasks..."
          />

          <span className="search-shortcut">
            <Command size={13} /> K
          </span>
        </div>

        {/* Notifications */}
        <button
          className="header-icon-button notification-button"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={22} />
          <span className="notification-badge">2</span>
        </button>

        {/* Theme Button */}
        <button
          className="header-icon-button theme-button"
          type="button"
          aria-label="Change theme"
        >
          <Sun size={23} />
        </button>

      </div>

    </header>
  );
}

export default Header;
