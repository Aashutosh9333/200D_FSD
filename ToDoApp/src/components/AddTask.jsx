
import {
  Plus,
  CalendarDays,
  Flag,
  Tag,
  Sparkles,
} from "lucide-react";

import "./AddTask.css";

function AddTask() {
  return (
    <section className="add-task-section">

      {/* Section Header */}
      <div className="add-task-heading">
        <div>
          <h2>Create a New Task</h2>
          <p>Turn your ideas into action.</p>
        </div>

        <div className="task-heading-icon">
          <Sparkles size={22} />
        </div>
      </div>

      {/* Task Form */}
      <form className="add-task-form">

        {/* Task Input */}
        <div className="task-input-wrapper">
          <Plus size={21} className="input-plus-icon" />

          <input
            type="text"
            placeholder="What needs to be done?"
          />
        </div>

        {/* Task Options */}
        <div className="task-options">

          {/* Category */}
          <div className="task-option">
            <Tag size={18} />

            <select defaultValue="Personal">
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Learning">Learning</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Priority */}
          <div className="task-option">
            <Flag size={18} />

            <select defaultValue="Normal">
              <option value="Low">Low Priority</option>
              <option value="Normal">Normal Priority</option>
              <option value="High">High Priority</option>
              <option value="Important">Important</option>
            </select>
          </div>

          {/* Due Date */}
          <div className="task-option date-option">
            <CalendarDays size={18} />

            <input type="date" />
          </div>

          {/* Add Button */}
          <button
            type="button"
            className="add-task-button"
          >
            <Plus size={19} />
            <span>Add Task</span>
          </button>

        </div>
      </form>

    </section>
  );
}

export default AddTask;
