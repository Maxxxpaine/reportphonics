import React from 'react';
import './Accomplishments.css';

function Accomplishments({ streakDays, bullseyeCount, weeklyMastery }) {
  return (
    <div className="accomplishments-section">
      <div className="accomplishments-header">
        <h2 className="accomplishments-title">ACCOMPLISHMENTS</h2>
      </div>
      <div className="accomplishments-content">
        <div className="achievement-item">
          <div className="achievement-icon-badge">
            <img src="/images/fire.svg" alt="Fire" className="fire-icon" />
            <span className="achievement-number">{streakDays}</span>
          </div>
          <p className="achievement-description">
            {streakDays} days - unstoppable<br />consistency!
          </p>
        </div>

        <div className="achievement-item">
          <div className="achievement-icon-badge">
            <img src="/images/bullseye.svg" alt="Bullseye" className="target-icon" />
            <span className="achievement-number">{bullseyeCount}</span>
          </div>
          <p className="achievement-description">
            A bullseye means your child<br />
            completed the day's tasks<br />
            with zero mistakes.
          </p>
        </div>

        <div className="achievement-item">
          <div className="achievement-icon-badge">
            <img src="/images/greenbadge.svg" alt="Word Mastery Badge" className="badge-icon" />
          </div>
          <p className="achievement-description">
            Word mastery over the<br />
            {weeklyMastery} new words<br />
            introduced this week
          </p>
        </div>
      </div>
    </div>
  );
}

export default Accomplishments;
