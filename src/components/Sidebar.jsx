import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Bot, Activity, Smile, BookOpen, Wind, ShieldAlert, Globe, GraduationCap, X, Plus, MessageSquare, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Sidebar.css';

const Sidebar = ({ onOpenMood, isOpen, onClose }) => {
  const navigate = useNavigate();
  const { 
    userContext, setUserContext, setAvatar, i18n,
    chatSessions, currentSessionId, setCurrentSessionId, createNewSession, deleteSession
  } = useAppContext();

  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  const toggleLanguage = () => {
    const langs = ['EN', 'HI', 'PA'];
    const nextIdx = (langs.indexOf(userContext.language) + 1) % langs.length;
    setUserContext({ ...userContext, language: langs[nextIdx] });
  };

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  const handleMainChatClick = (targetAvatar) => {
    handleLinkClick();
    const avatarToUse = targetAvatar || selectedAvatar;
    if (targetAvatar) setAvatar(targetAvatar);

    // Find the most recent session with Saara or Alex (main companions)
    const companionSession = chatSessions.find(s => s.avatar === avatarToUse);
    if (companionSession) {
      setCurrentSessionId(companionSession.id);
    } else {
      createNewSession(avatarToUse);
    }
  };

  const getAvatarEmoji = (name) => {
    switch(name?.toLowerCase()) {
      case 'alex': return '👨';
      case 'jordan': return '🧑‍🏫';
      case 'michael': return '💼';
      case 'natasha': return '⚡';
      case 'steve': return '🏠';
      case 'jenny': return '❤️';
      case 'marry': return '🌙';
      default: return '👩';
    }
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">🧠</div>
          <h2 className="brand-name">MindMate<span>AI</span></h2>
          <button className="sidebar-close-btn mobile-only" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="sidebar-section-label">Main</div>
        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <LayoutDashboard size={20} />
            <span>{i18n.dashboard}</span>
          </NavLink>
          <NavLink to="/chat" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={() => handleMainChatClick()}>
            <Bot size={20} />
            <span>{selectedAvatar} AI</span>
          </NavLink>
          <div className="avatar-switch-row">
            <button 
              className={`av-btn ${selectedAvatar === 'Saara' ? 'active' : ''}`}
              onClick={() => handleMainChatClick('Saara')}
              title="Switch to Saara"
            >
              👩
            </button>
            <button 
              className={`av-btn ${selectedAvatar === 'Alex' ? 'active' : ''}`}
              onClick={() => handleMainChatClick('Alex')}
              title="Switch to Alex"
            >
              👨
            </button>
          </div>
        </nav>

        <div className="sidebar-section-label">Chat History</div>
        <div className="sidebar-chat-history">
          <button className="new-chat-btn neu-button" onClick={() => { createNewSession(selectedAvatar); handleLinkClick(); }}>
            <Plus size={18} /> New Chat
          </button>
          <div className="history-list">
            {chatSessions.map(session => (
              <div 
                key={session.id} 
                className={`history-item ${currentSessionId === session.id ? 'active' : ''}`}
                onClick={() => { setCurrentSessionId(session.id); navigate('/chat'); handleLinkClick(); }}
              >
                <div className="history-icon">{getAvatarEmoji(session.avatar)}</div>
                <div className="history-details">
                  <span className="history-title">{session.title}</span>
                  <span className="history-bot">{session.avatar} AI</span>
                </div>
                <button 
                  className="delete-history-btn" 
                  onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }}
                  title="Delete chat"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-section-label">Wellness</div>
        <nav className="sidebar-nav">
          <NavLink to="/screening" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <Activity size={20} />
            <span>{i18n.screening}</span>
          </NavLink>
          <button className="sidebar-link" onClick={() => { onOpenMood(); handleLinkClick(); }} style={{ border: 'none', background: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
            <Smile size={20} />
            <span>{i18n.mood}</span>
          </button>
          <NavLink to="/journal" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <BookOpen size={20} />
            <span>{i18n.journal}</span>
          </NavLink>
          <NavLink to="/tools" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <Wind size={20} />
            <span>{i18n.tools}</span>
          </NavLink>
          <NavLink to="/student-hub" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <GraduationCap size={20} />
            <span>Student Hub</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/emergency" className={({ isActive }) => `sidebar-link emergency-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
            <ShieldAlert size={20} />
            <span>{i18n.emergency}</span>
          </NavLink>
          <button className="sidebar-link lang-toggle" onClick={toggleLanguage}>
            <Globe size={20} />
            <span>{userContext.language === 'EN' ? 'English' : userContext.language === 'HI' ? 'हिन्दी' : 'ਪੰਜਾਬੀ'}</span>
          </button>
        </div>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
    </>
  );
};

export default Sidebar;
