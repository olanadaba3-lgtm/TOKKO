
import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState('TEACH ME');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const subjects = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'English',
    'Aptitude'
  ];

  async function askAI() {
    if (!topic.trim()) {
      setError('Please enter a topic first.');
      return;
    }

    setLoading(true);
    setAnswer('');
    setError('');

    try {
      const response = await fetch('/api/teach', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          topic,
          mode
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI request failed.');
      }

      setAnswer(data.answer || 'No answer received.');

    } catch (err) {
      setError(err.message || 'Unable to connect to TOKKO AI.');
    } finally {
      setLoading(false);
    }
  }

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
              <button
                key={subject}
                onClick={() => setTopic(subject)}
              >
                {subject}
              </button>
            ))}
          </div>
        </section>

        <section className="learning">
          <h2>AI Learning Modes</h2>

          <button
            className="mode-button"
            onClick={() => setMode('TEACH ME')}
          >
            Teach Me
          </button>

          <button
            className="mode-button"
            onClick={() => setMode('REMIND ME')}
          >
            Remind Me
          </button>

          <p>Selected mode: {mode}</p>

          <input
            type="text"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder="Enter your topic..."
            style={{
              width: '100%',
              padding: '15px',
              marginTop: '15px',
              borderRadius: '10px',
              border: '1px solid #ccc'
            }}
          />

          <button
            className="mode-button"
            onClick={askAI}
            disabled={loading}
          >
            {loading ? 'TOKKO is thinking...' : 'Ask TOKKO AI'}
          </button>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          {answer && (
            <div style={{
              background: 'white',
              padding: '18px',
              borderRadius: '12px',
              marginTop: '15px',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.7'
            }}>
              {answer}
            </div>
          )}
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
