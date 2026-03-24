import React from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import AIAvatar from './AIAvatar';
import './AvatarPanel.css';

const AvatarPanel = ({ isExpanded, togglePanel, children }) => {
  const { userContext } = useAppContext();
  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  return (
    <div className={`avatar-panel neu-flat ${isExpanded ? 'expanded' : 'minimized'}`}>
      <div className="panel-header" onClick={togglePanel}>
        <div className="avatar-wrapper">
          <AIAvatar />
        </div>
        {isExpanded && (
          <div className="header-info">
            <h2>{selectedAvatar}</h2>
            <span className="status">Online</span>
          </div>
        )}
        <button className="neu-button neu-button-icon toggle-btn" onClick={(e) => { e.stopPropagation(); togglePanel(); }}>
          {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>
      </div>
      {children}
    </div>
  );
};

export default AvatarPanel;
