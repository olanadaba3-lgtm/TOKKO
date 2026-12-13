
import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'Aptitude'
  ];

  return (
    <div className="app">
      <header className="header">
        <h1>🏆 TOKKO</h1>
        <p>Your Personal AI Teacher</p>
      </header>

      <main>
        <section className="welcome">
          <h2>Welcome to TOKKO</h2>
          <h1>550/600 🏆</h1>
          <p>Your Goal. Your Discipline. Your Future.</p>
        </section>

        <section className="subjects">
          <h2>My Subjects</h2>
          <div className="subject-grid">
            {subjects.map(subject => (
              <button key={subject}>
                {subject}
              </button>
            ))}
          </div>
        </section>

        <section className="learning">
          <h2>AI Learning Modes</h2>
          {['Teach Me', 'Remind Me', 'Exam Practice'].map(mode => (
            <button key={mode} className="mode-button">
              {mode}
            </button>
          ))}
        </section>
      </main>

      <nav className="bottom-nav">
        {['Home', 'Learn', 'Practice', 'Progress'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={activeTab === tab ? 'active' : ''}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
}
