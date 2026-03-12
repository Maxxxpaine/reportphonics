import React from 'react';
import './App.css';
import ReportHeader from './components/ReportHeader';
import StatsCards from './components/StatsCards';
import WordBank from './components/WordBank';
import Accomplishments from './components/Accomplishments';

function App() {
  const weeklyWords = [
    { text: 'accept', hasError: false },
    { text: 'action', hasError: false },
    { text: 'address', hasError: false },
    { text: 'advantage', hasError: true },
    { text: 'athlete', hasError: true },
    { text: 'attention', hasError: true },
    { text: 'believe', hasError: true },
    { text: 'chart', hasError: false },
    { text: 'friend', hasError: false },
    { text: 'house', hasError: false },
    { text: 'hungry', hasError: false },
    { text: 'injury', hasError: false },
    { text: 'learn', hasError: false },
    { text: 'letter', hasError: false },
    { text: 'little', hasError: false },
    { text: 'moment', hasError: false },
    { text: 'morning', hasError: false },
    { text: 'narrow', hasError: false },
    { text: 'people', hasError: false },
    { text: 'pretty', hasError: false },
    { text: 'scared', hasError: true },
    { text: 'Share', hasError: true },
    { text: 'snack', hasError: true },
    { text: 'speak', hasError: false },
    { text: 'urgent', hasError: true },
    { text: 'young', hasError: false }
  ];

  return (
    <div className="App">
      <ReportHeader 
        studentName="Arjun Sharma"
        level="Blends & Digraphs"
        classSchedule="Mon - Wed Batch"
        weekStart="Apr 22"
        weekEnd="Apr 28"
        soundsPracticed={['S', 'A', 'T']}
        gender="boy"
      />
      <StatsCards 
        wordsMasteredOverall={45}
        wordsMasteredThisWeek={12}
        keyObservations="Confusion of I sound with E"
      />
      <WordBank words={weeklyWords} gender="boy" />
      <Accomplishments 
        streakDays={7}
        bullseyeCount={1}
        weeklyMastery={12}
      />
    </div>
  );
}

export default App;
