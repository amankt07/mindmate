import React from 'react';
import { Menu } from 'lucide-react';
import './MobileHeader.css';

const MobileHeader = ({ onMenuClick }) => {
  return (
    <div className="mobile-header">
      <button className="menu-btn" onClick={onMenuClick}>
        <Menu size={24} />
      </button>
      <div className="mobile-brand">
        <span className="emoji">🧠</span>
        <span className="text">MindMate<span>AI</span></span>
      </div>
    </div>
  );
};

export default MobileHeader;
