
import { MoreHorizontal, ListChecks } from "lucide-react";

import TaskItem from "./TaskItem";

import "./TaskList.css";

// Sample Task Data
const tasks = [
  {
    id: 1,
    title: "Complete React learning",
    category: "Learning",
    dueDate: "Today, 6:00 PM",
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Build TodoPro dashboard",
    category: "Work",
    dueDate: "Today, 8:00 PM",
    priority: "Normal",
    completed: false,
  },
  {
    id: 3,
    title: "Setup React project",
    category: "Learning",
    dueDate: "Completed",
    priority: "Low",
    completed: true,
  },
  {
    id: 4,
    title: "Practice JavaScript DSA",
    category: "Learning",
    dueDate: "Tomorrow, 10:00 AM",
    priority: "Medium",
    completed: false,
  },
  {
    id: 5,
    title: "Read 10 pages of a book",
    category: "Personal",
    dueDate: "Completed",
    priority: "Low",
    completed: true,
  },
];

function TaskList() {
  return (
    <section className="task-list-section">

      {/* Task List Header */}
      <div className="task-list-header">

        <div className="task-list-title">
          <div className="task-list-heading-icon">
            <ListChecks size={21} />
          </div>

          <div>
            <h2>Recent Tasks</h2>
            <p>You have 5 tasks in your list.</p>
          </div>
        </div>

        <button
          className="task-more-button"
          type="button"
          aria-label="More task options"
        >
          <MoreHorizontal size={22} />
        </button>

      </div>

      {/* Task Items */}
      <div className="task-items-container">

        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
          />
        ))}

      </div>

    </section>
  );
}

export default TaskList;
