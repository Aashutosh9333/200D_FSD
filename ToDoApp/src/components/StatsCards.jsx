
import {
  ListChecks,
  Clock3,
  CircleCheck,
  Star,
} from "lucide-react";

import "./StatsCards.css";

const stats = [
  {
    id: 1,
    title: "Total Tasks",
    count: 5,
    icon: ListChecks,
    color: "blue",
  },
  {
    id: 2,
    title: "Pending",
    count: 3,
    icon: Clock3,
    color: "orange",
  },
  {
    id: 3,
    title: "Completed",
    count: 2,
    icon: CircleCheck,
    color: "green",
  },
  {
    id: 4,
    title: "Important",
    count: 1,
    icon: Star,
    color: "purple",
  },
];

function StatsCards() {
  return (
    <section className="stats-container">

      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            className={`stats-card ${stat.color}`}
            key={stat.id}
          >
            <div className="stats-card-content">

              <div className="stats-icon">
                <Icon size={25} />
              </div>

              <div className="stats-info">
                <h2>{stat.count}</h2>
                <p>{stat.title}</p>
              </div>

            </div>

            <div className="stats-decoration"></div>

          </div>
        );
      })}

    </section>
  );
}

export default StatsCards;
