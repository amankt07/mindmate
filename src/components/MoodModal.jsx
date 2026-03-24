import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { X, CheckCircle2 } from 'lucide-react';
import './MoodModal.css';

const MoodModal = ({ isOpen, onClose }) => {
  const { addMood } = useAppContext();
  const [selectedMood, setSelectedMood] = useState(null);
  const [stressLevel, setStressLevel] = useState(5);
  const [isSaved, setIsSaved] = useState(false);

  const moods = [
    { label: 'Great', emoji: '😁', color: '#68d391' },
    { label: 'Good', emoji: '🙂', color: '#4fd1c5' },
    { label: 'Okay', emoji: '😐', color: '#a0aec0' },
    { label: 'Bad', emoji: '😔', color: '#f6ad55' },
    { label: 'Terrible', emoji: '😫', color: '#fc8181' }
  ];

  if (!isOpen) return null;

  const handleSave = () => {
    if (selectedMood) {
      addMood(selectedMood.label, stressLevel);
      setIsSaved(true);
      setTimeout(() => {
        setIsSaved(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <div className="mood-modal-overlay">
      <div className="mood-modal-content neu-flat">
        <button className="mood-modal-close" onClick={onClose}><X size={20} /></button>
        
        <div className="mood-modal-header">
          <span className="mood-sparkle">✨</span>
          <h2>How are you today?</h2>
          <p>Quick check-in for your wellness journey</p>
        </div>

        {!isSaved ? (
          <>
            <div className="mood-selection-grid">
              {moods.map((m, i) => (
                <button 
                  key={i} 
                  className={`mood-option-btn ${selectedMood?.label === m.label ? 'active' : ''}`}
                  onClick={() => setSelectedMood(m)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-text">{m.label}</span>
                </button>
              ))}
            </div>

            <div className="stress-slider-container">
              <div className="slider-header">
                <span>Stress Level</span>
                <span className="stress-value-badge" style={{ backgroundColor: selectedMood?.color || 'var(--accent-color)' }}>
                  {stressLevel}
                </span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={stressLevel} 
                onChange={(e) => setStressLevel(e.target.value)}
                className="mood-range-slider"
              />
              <div className="slider-labels">
                <span>Calm</span>
                <span>Anxious</span>
              </div>
            </div>

            <button 
              className="neu-button mood-submit-btn" 
              onClick={handleSave}
              disabled={!selectedMood}
            >
              Log My Mood
            </button>
          </>
        ) : (
          <div className="mood-success-animation">
            <CheckCircle2 size={64} color="#68d391" className="success-icon-bounce" />
            <h3>Mood Logged!</h3>
            <p>Thank you for checking in with yourself.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodModal;
