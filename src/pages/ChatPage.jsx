import React from 'react';
import { useAppContext } from '../context/AppContext';
import AIAvatar from '../components/AIAvatar';
import ChatInterface from '../components/ChatInterface';
import './ChatPage.css';

const ChatPage = () => {
  const { userContext, chatSessions, currentSessionId, createNewSession } = useAppContext();
  
  const currentSession = chatSessions.find(s => s.id === currentSessionId);
  const activeAvatar = currentSession ? currentSession.avatar : (userContext.selectedAvatar || 'Saara');

  React.useEffect(() => {
    const specialist = sessionStorage.getItem('companion-specialist');
    const initFlag = sessionStorage.getItem('companion-init');
    
    if (specialist && initFlag) {
      sessionStorage.removeItem('companion-init');
      // Create session immediately ensuring the layout shows Jordan/Michael before camera loads
      createNewSession(specialist);
    }
  }, []);

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <div className="chat-avatar-mini">
          <AIAvatar />
        </div>
        <div>
          <h1 className="chat-page-title">{activeAvatar} AI</h1>
          <p className="chat-page-subtitle">Your empathetic AI wellness companion</p>
        </div>
        <span className="online-badge">● Online</span>
      </div>
      <div className="chat-page-body">
        <ChatInterface />
      </div>
    </div>
  );
};

export default ChatPage;
