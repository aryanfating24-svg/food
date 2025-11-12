import React from 'react';
import './StatsCard.css';

function StatsCard({ title, value, icon, color = 'primary' }) {
  return (
    <div className={`stats-card ${color}`}>
      <div className="stats-icon">{icon}</div>
      <div className="stats-content">
        <div className="stats-title">{title}</div>
        <div className="stats-value">{value}</div>
      </div>
    </div>
  );
}

export default StatsCard;
