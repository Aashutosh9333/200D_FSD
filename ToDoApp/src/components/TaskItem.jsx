
import {
  Circle,
  CircleCheck,
  CalendarDays,
  Pencil,
  Trash2,
  Flag,
} from "lucide-react";

import "./TaskItem.css";

function TaskItem({ task }) {
  return (
    <div className={`task-item ${task.completed ? "task-completed" : ""}`}>

      {/* Completion Icon */}
      <div className="task-status">
        {task.completed ? (
          <CircleCheck className="completed-icon" size={23} />
        ) : (
          <Circle className="pending-icon" size={23} />
        )}
      </div>

      {/* Task Information */}
      <div className="task-details">

        <h3 className="task-title">
          {task.title}
        </h3>

        <div className="task-metadata">

          <span className="task-category">
            {task.category}
          </span>

          <span className="task-date">
            <CalendarDays size={14} />
            {task.dueDate}
          </span>

        </div>

      </div>

      {/* Priority */}
      <div className={`task-priority ${task.priority.toLowerCase()}`}>
        <Flag size={14} />
        {task.priority}
      </div>

      {/* Actions */}
      <div className="task-actions">

        <span title="Edit task">
          <Pencil size={17} />
        </span>

        <span title="Delete task">
          <Trash2 size={17} />
        </span>

      </div>

    </div>
  );
}

export default TaskItem;
