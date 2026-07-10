import React from "react";
import "../styles/StatsCard.css";

function StatsCard({
  title,
  value,
  icon,
}) {
  return (
    <div className="stats-card">

      <div className="icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>
        <h1>{value}</h1>
      </div>

    </div>
  );
}

export default StatsCard;