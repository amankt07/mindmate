import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import './AIAvatar.css';
import saaraImg from '../assets/saara.png';
import alexImg from '../assets/alex.png';
import jordanImg from '../assets/jordan.png';
import michaelImg from '../assets/michael.png';
import natashaImg from '../assets/natasha.png';
import steveImg from '../assets/steve.png';
import jennyImg from '../assets/jenny.png';
import marryImg from '../assets/marry.png';

const AIAvatar = ({ hero = false, breathing = false }) => {
  const { userContext, chatSessions, currentSessionId } = useAppContext();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const currentSession = chatSessions.find(s => s.id === currentSessionId);
  const activeName = currentSession ? currentSession.avatar : (userContext.selectedAvatar || 'Saara');

  const getAvatarImg = (name) => {
    switch(name?.toLowerCase()) {
      case 'alex': return alexImg;
      case 'jordan': return jordanImg;
      case 'michael': return michaelImg;
      case 'natasha': return natashaImg;
      case 'steve': return steveImg;
      case 'jenny': return jennyImg;
      case 'marry': return marryImg;
      default: return saaraImg;
    }
  };

  const avatarImg = getAvatarImg(activeName);

  useEffect(() => {
    const handleSpeak = (e) => setIsSpeaking(e.detail);
    const handleListen = (e) => setIsListening(e.detail);
    
    const eventPrefix = activeName.toLowerCase();
    
    window.addEventListener(`${eventPrefix}-speak`, handleSpeak);
    window.addEventListener(`${eventPrefix}-listen`, handleListen);
    
    // Global fallback for Saara/Alex
    window.addEventListener('saara-speak', handleSpeak);
    window.addEventListener('saara-listen', handleListen);
    window.addEventListener('alex-speak', handleSpeak);
    window.addEventListener('alex-listen', handleListen);
    
    return () => {
      window.removeEventListener(`${eventPrefix}-speak`, handleSpeak);
      window.removeEventListener(`${eventPrefix}-listen`, handleListen);
      window.removeEventListener('saara-speak', handleSpeak);
      window.removeEventListener('saara-listen', handleListen);
      window.removeEventListener('alex-speak', handleSpeak);
      window.removeEventListener('alex-listen', handleListen);
    };
  }, [activeName]);

  const animationClass = isSpeaking 
    ? 'speaking-pulse' 
    : (isListening ? 'listening-nod' : (breathing ? 'breathing-animate' : 'idle-float'));

  return (
    <div className={`avatar-composition ${hero ? 'avatar-hero' : ''}`}>
      <div className={`head-wrapper ${animationClass}`}>
        <div className="head-container glass-card">
          <img src={avatarImg} className="avatar-photo" alt={activeName} />
        </div>
      </div>
      {hero && <div className="avatar-glow"></div>}
    </div>
  );
};

export default AIAvatar;
