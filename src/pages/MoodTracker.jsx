import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SaaraAvatar from '../components/SaaraAvatar';
import './Wellness.css';

const MoodTracker = () => {
  const { moodHistory, addMood } = useAppContext();
  const [selectedMood, setSelectedMood] = useState(null);
  const [stressLevel, setStressLevel] = useState(5);
  const [saved, setSaved] = useState(false);

  const moods = [
    { label: 'Great', emoji: '😁', color: 'var(--success-color)' },
    { label: 'Good', emoji: '🙂', color: '#4fd1c5' },
    { label: 'Okay', emoji: '😐', color: 'var(--text-secondary)' },
    { label: 'Bad', emoji: '😔', color: 'var(--warning-color)' },
    { label: 'Terrible', emoji: '😫', color: 'var(--danger-color)' }
  ];

  const handleSave = () => {
    if (selectedMood) {
      addMood(selectedMood.label, stressLevel);
      setSelectedMood(null);
      setStressLevel(5);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div className="page-avatar"><SaaraAvatar /></div>
        <div>
          <h1 className="title">Mood Tracker</h1>
          <p className="subtitle">Track how you feel every day. Small insights lead to big changes.</p>
        </div>
      </div>

      <div className="card neu-flat mt-24">
        <h2 className="card-title">How are you feeling right now?</h2>
        <div className="mood-grid">
          {moods.map((m, i) => (
            <button key={i} className={`neu-button mood-btn ${selectedMood?.label === m.label ? 'selected' : ''}`} onClick={() => setSelectedMood(m)}>
              <span className="emoji">{m.emoji}</span>
              <span className="mood-label">{m.label}</span>
            </button>
          ))}
        </div>

        <h2 className="card-title mt-24">Stress Level</h2>
        <input type="range" min="1" max="10" value={stressLevel} onChange={(e) => setStressLevel(e.target.value)} className="slider neu-pressed" />
        <div className="slider-labels">
          <span>1 (Low)</span>
          <span className="stress-value">{stressLevel}</span>
          <span>10 (High)</span>
        </div>

        <button className="neu-button save-btn mt-24" onClick={handleSave} disabled={!selectedMood}>
          {saved ? '✓ Saved!' : 'Save Daily Entry'}
        </button>
      </div>

      {moodHistory.length > 0 && (
        <div className="history-section mt-32">
          <h2 className="card-title">📊 Recent History</h2>
          <div className="history-list">
            {moodHistory.slice().reverse().map((item, i) => (
              <div key={i} className="history-item neu-pressed">
                <span className="date">{item.date.toLocaleDateString()}</span>
                <span className="history-mood">{moods.find(m => m.label === item.mood)?.emoji} {item.mood}</span>
                <span className="history-stress">Stress: {item.stress}/10</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodTracker;
