import React from 'react';
import { BookOpen, Briefcase, BatteryLow, Home, HeartHandshake } from 'lucide-react';
import './StudentTools.css'; 

const StudentTools = () => {
  return (
    <div className="tools-container">
      <h3 className="section-title mb-16" style={{ width: '100%', color: 'var(--text-secondary)'}}>Student Support Hub</h3>
      <div className="hub-grid">
        <button className="neu-button tool-btn" title="Exam Stress">
          <BookOpen size={20} className="tool-icon" />
          <span>Exams</span>
        </button>
        <button className="neu-button tool-btn" title="Placement Anxiety">
          <Briefcase size={20} className="tool-icon" />
          <span>Placement</span>
        </button>
        <button className="neu-button tool-btn" title="Low Motivation">
          <BatteryLow size={20} className="tool-icon" />
          <span>Motivation</span>
        </button>
        <button className="neu-button tool-btn" title="Homesickness">
          <Home size={20} className="tool-icon" />
          <span>Homesick</span>
        </button>
      </div>
    </div>
  );
};

export default StudentTools;
