import React from 'react';
import './WordBank.css';

function WordBank({ words, gender }) {
  return (
    <div className="word-bank-section">
      <div className="word-bank-header">
        <h2 className="word-bank-title">WORD BANK (WEEKLY FOCUS)</h2>
      </div>
      <div className="word-bank-content">
        <div className="words-grid">
          {words.map((word, index) => (
            <div 
              key={index} 
              className={`word-item ${word.hasError ? 'word-error' : ''}`}
            >
              {word.text}
            </div>
          ))}
        </div>
      </div>
      <div className="word-bank-footer">
        <p className="error-note">Marked in red : Incorrect answers on the 1st attempt</p>
      </div>
    </div>
  );
}

export default WordBank;
