
import {
  ListTodo,
  Clock3,
  CircleCheck,
  Star,
  ArrowDownUp,
} from "lucide-react";

import "./TaskFilters.css";

const filters = [
  {
    id: "all",
    label: "All Tasks",
    count: 5,
    icon: ListTodo,
    color: "blue",
    active: true,
  },
  {
    id: "pending",
    label: "Pending",
    count: 3,
    icon: Clock3,
    color: "orange",
  },
  {
    id: "completed",
    label: "Completed",
    count: 2,
    icon: CircleCheck,
    color: "green",
  },
  {
    id: "important",
    label: "Important",
    count: 1,
    icon: Star,
    color: "purple",
  },
];

function TaskFilters() {
  return (
    <section className="task-filters-section">

      {/* Section Heading */}
      <div className="task-filters-header">
        <div>
          <h2>My Tasks</h2>
          <p>Manage and organize your daily activities.</p>
        </div>

        {/* Sorting */}
        <div className="task-sort">

          <ArrowDownUp size={17} />

          <select defaultValue="newest">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority</option>
            <option value="alphabetical">Alphabetical</option>
          </select>

        </div>
      </div>

      {/* Filter Buttons */}
      <div className="task-filter-tabs">

        {filters.map((filter) => {
          const Icon = filter.icon;

          return (
            <button
              type="button"
              key={filter.id}
              className={`filter-tab ${filter.color} ${
                filter.active ? "selected" : ""
              }`}
            >

              <Icon size={19} />

              <span>{filter.label}</span>

              <span className="filter-count">
                {filter.count}
              </span>

            </button>
          );
        })}

      </div>

    </section>
  );
}

export default TaskFilters;
