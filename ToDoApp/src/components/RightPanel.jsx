
import {
  Trophy,
  Target,
  TrendingUp,
  Flame,
  Quote,
  Sparkles,
} from "lucide-react";

import "./RightPanel.css";

const weeklyActivity = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 70 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 80 },
  { day: "Sun", value: 40 },
];

function RightPanel() {
  const completedTasks = 2;
  const totalTasks = 5;

  const progress = (completedTasks / totalTasks) * 100;

  return (
    <aside className="right-panel">

      {/* Daily Progress */}
      <section className="right-panel-card progress-card">

        <div className="right-panel-heading">
          <div className="panel-icon purple-icon">
            <Target size={20} />
          </div>

          <div>
            <h3>Daily Progress</h3>
            <p>Keep moving forward!</p>
          </div>
        </div>

        <div className="progress-stats">
          <h2>{Math.round(progress)}%</h2>
          <span>{completedTasks}/{totalTasks} tasks completed</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="progress-footer">
          <span>Keep it up!</span>
          <TrendingUp size={17} />
        </div>

      </section>

      {/* Weekly Activity */}
      <section className="right-panel-card weekly-card">

        <div className="right-panel-heading">
          <div className="panel-icon blue-icon">
            <Flame size={20} />
          </div>

          <div>
            <h3>Weekly Activity</h3>
            <p>Your productivity overview</p>
          </div>
        </div>

        <div className="weekly-summary">
          <h2>12</h2>
          <span>Tasks completed this week</span>
        </div>

        <div className="weekly-chart">

          {weeklyActivity.map((item) => (
            <div className="chart-column" key={item.day}>

              <div className="chart-bar-area">
                <div
                  className="chart-bar"
                  style={{ height: `${item.value}%` }}
                  title={`${item.value}% activity`}
                />
              </div>

              <span>{item.day}</span>

            </div>
          ))}

        </div>

      </section>

      {/* Achievement */}
      <section className="achievement-card">

        <div className="achievement-top">
          <div className="trophy-icon">
            <Trophy size={30} />
          </div>

          <Sparkles size={20} className="achievement-sparkle" />
        </div>

        <span className="achievement-label">
          YOUR ACHIEVEMENT
        </span>

        <h3>Great Progress!</h3>

        <p>
          Every completed task brings you one step closer
          to your goals. Keep going!
        </p>

        <div className="achievement-footer">
          <span>Productivity Champion</span>
          <Trophy size={16} />
        </div>

      </section>

      {/* Motivational Quote */}
      <section className="quote-card">

        <Quote size={25} />

        <p>
          "Success is the sum of small efforts,
          repeated day in and day out."
        </p>

        <span>— Robert Collier</span>

      </section>

    </aside>
  );
}

export default RightPanel;
