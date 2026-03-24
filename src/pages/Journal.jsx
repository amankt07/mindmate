import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Save, BookOpen, Trash2 } from 'lucide-react';
import AIAvatar from '../components/AIAvatar';
import './Wellness.css';

const Journal = () => {
  const { journalEntries, addJournalEntry, deleteJournalEntry } = useAppContext();
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addJournalEntry(text, null);
    setText('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-container fade-in">
      <div className="hero-section">
        <AIAvatar hero={true} breathing={true} />
        <div className="welcome-text">
          <h1 className="welcome-title">Reflective Journal</h1>
          <p className="welcome-sub">A safe, private space to release your thoughts. Your entries are stored only on this device.</p>
        </div>
      </div>

      <div className="journal-entry-area glass-card mt-32 p-32">
        <textarea 
          className="neu-input journal-textarea" 
          placeholder="What's floating in your mind? Let it out here..." 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
        />
        <div className="action-row mt-16">
          <span className="char-count">{text.length} characters</span>
          <button className="neu-button cta-btn" onClick={handleSubmit} disabled={!text.trim()}>
            {saved ? "✓ Saved" : "Save Reflection"} <Save size={18} />
          </button>
        </div>
      </div>

      {journalEntries.length > 0 && (
        <div className="history-section mt-40">
          <h2 className="section-title"><BookOpen size={20} /> Previous Reflections</h2>
          <div className="journal-list">
            {journalEntries.slice().reverse().map((entry) => (
              <div key={entry.id} className="journal-entry-card glass-card mt-16 p-24">
                <div className="entry-header">
                  <span className="entry-date">{entry.date.toLocaleDateString()} • {entry.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  <button className="delete-btn" onClick={() => deleteJournalEntry(entry.id)} title="Delete reflection">
                    <Trash2 size={16} />
                  </button>
                </div>
                <p className="journal-text">"{entry.text}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Journal;
