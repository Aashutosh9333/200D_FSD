
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import AddTask from "./components/AddTask";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import RightPanel from "./components/RightPanel";

import "./App.css";

function App() {
  return (
    <div className="app-layout">

      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Dashboard */}
      <main className="main-content">

        {/* Dashboard Header */}
        <Header />

        {/* Statistics */}
        <StatsCards />

        {/* Dashboard Body */}
        <div className="dashboard-content-grid">

          {/* Primary Column */}
          <div className="dashboard-primary-column">

            <AddTask />

            <TaskFilters />

            <TaskList />

          </div>

          {/* Productivity Column */}
          <RightPanel />

        </div>

      </main>

    </div>
  );
}

export default App;
