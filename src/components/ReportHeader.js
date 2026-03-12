import React from 'react';
import './ReportHeader.css';

function ReportHeader({ studentName, studentImage, level, classSchedule, weekStart, weekEnd, soundsPracticed, gender }) {
  const avatarImage = gender === 'girl' ? '/images/girl.svg' : '/images/boy.svg';
  
  return (
    <div className="report-header">
      <div className="academy-section">
        <div className="academy-logo">
          <img src="/images/star.svg" alt="Academy Logo" className="logo-icon" />
        </div>
        <div className="academy-info">
          <h1>Priya Phonics Academy</h1>
          <p className="subtitle">Phonics Practice & Progress</p>
        </div>
        <div className="week-badge">
          <span className="week-label">Week of</span>
          <div className="week-dates">
            <span className="calendar-icon">📅</span>
            {weekStart} - {weekEnd}
          </div>
        </div>
      </div>

      <div className="student-section">
        <div className="student-card">
          <div className="student-avatar">
            <img src={avatarImage} alt={studentName} />
          </div>
          <div className="student-details">
            <h2 className="student-name">{studentName}</h2>
            <div className="student-meta">
              <div className="meta-item">
                <span className="meta-label">Level:</span> {level}
              </div>
              <div className="meta-item">
                <span className="meta-label">Class:</span> {classSchedule}
              </div>
            </div>
          </div>
        </div>

        <div className="sounds-practiced-card">
          <h3 className="sounds-title">Sounds practiced</h3>
          <div className="letter-tiles">
            {soundsPracticed && soundsPracticed.map((letter, index) => (
              <div key={index} className={`letter-tile tile-color-${index % 3}`}>
                {letter}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportHeader;
