import React from 'react';
import './StatsCards.css';

function StatsCards({ wordsMasteredOverall, wordsMasteredThisWeek, keyObservations }) {
  return (
    <div className="stats-cards">
      <div className="stat-card overall-card">
        <div className="card-header">
          <h3>Words Mastered Overall</h3>
        </div>
        <div className="card-content">
          <div className="words-count-large">
            {wordsMasteredOverall}
          </div>
          <div className="words-label">Words</div>
        </div>
      </div>

      <div className="stat-card weekly-card">
        <div className="card-header">
          <h3>Words Mastered This Week</h3>
        </div>
        <div className="card-content">
          <div className="words-count-large">
            {wordsMasteredThisWeek}
          </div>
          <div className="words-label">New Words</div>
        </div>
      </div>

      <div className="stat-card observations-card">
        <div className="card-header">
          <h3>Key Observations</h3>
        </div>
        <div className="card-content">
          <div className="observations-text">
            {keyObservations}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
