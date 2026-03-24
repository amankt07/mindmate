import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import CameraEmotionGate from './CameraEmotionGate';
import './ChatInterface.css';

const ChatInterfaceInner = ({ currentEmotion }) => {
  const { userContext, chatSessions, currentSessionId, setCurrentSessionId, createNewSession, addMessageToSession } = useAppContext();
  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const currentSession = chatSessions.find(s => s.id === currentSessionId);
  const messages = currentSession ? currentSession.messages : [];
  const activeAvatar = currentSession ? currentSession.avatar : selectedAvatar;

  // If no session is active, create one or show initial greeting
  useEffect(() => {
    if (!currentSessionId && chatSessions.length === 0) {
      createNewSession(selectedAvatar);
    } else if (!currentSessionId && chatSessions.length > 0) {
      setCurrentSessionId(chatSessions[0].id);
    }
  }, [currentSessionId, chatSessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Check for pre-filled message from Student Hub
  useEffect(() => {
    const prefill = sessionStorage.getItem('companion-prefill');
    const specialist = sessionStorage.getItem('companion-specialist');
    
    if (prefill) {
      sessionStorage.removeItem('companion-prefill');
      sessionStorage.removeItem('companion-specialist');
      
      const avatarName = specialist || selectedAvatar;
      
      // Always create a new session for specialist handoffs to ensure the right avatar
      const sessionId = createNewSession(avatarName);
      setTimeout(() => sendMessage(prefill, 'text', sessionId), 500);
    }
  }, [currentSessionId]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      
      // Determine voice gender based on avatar name
      const maleAvatars = ['Alex', 'Jordan', 'Michael', 'Steve'];
      const isMale = maleAvatars.includes(activeAvatar);
      
      utterance.pitch = isMale ? 0.9 : 1.1;
      const voices = window.speechSynthesis.getVoices();
      
      const targetVoice = isMale
        ? voices.find(v => v.name.includes('Male') || v.name.includes('David') || v.name.includes('Standard-B'))
        : voices.find(v => v.name.includes('Female') || v.name.includes('Google US English') || v.name.includes('Zira'));
        
      if (targetVoice) utterance.voice = targetVoice;
      
      const eventPrefix = activeAvatar.toLowerCase();
      utterance.onstart = () => window.dispatchEvent(new CustomEvent(`${eventPrefix}-speak`, { detail: true }));
      utterance.onend = () => window.dispatchEvent(new CustomEvent(`${eventPrefix}-speak`, { detail: false }));
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMicToggle = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser doesn't support speech recognition.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    const eventPrefix = activeAvatar.toLowerCase();
    if (!isListening) {
      recognition.start();
      setIsListening(true);
      window.dispatchEvent(new CustomEvent(`${eventPrefix}-listen`, { detail: true }));
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        window.dispatchEvent(new CustomEvent(`${eventPrefix}-listen`, { detail: false }));
        sendMessage(transcript, 'voice');
      };
      recognition.onerror = () => { setIsListening(false); window.dispatchEvent(new CustomEvent(`${eventPrefix}-listen`, { detail: false })); };
      recognition.onend = () => { setIsListening(false); window.dispatchEvent(new CustomEvent(`${eventPrefix}-listen`, { detail: false })); };
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input, 'text');
  };

  const sendMessage = async (text, source = 'text', targetSessionId = null) => {
    const sid = targetSessionId || currentSessionId;
    if (!sid) return;

    const newMsg = { id: Date.now(), text, sender: 'user' };
    addMessageToSession(sid, newMsg);
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, facial_emotion: currentEmotion })
      });
      const data = await response.json();
      setIsTyping(false);
      if (data.response) {
        const botMsg = { id: Date.now() + 1, text: data.response, sender: 'bot', emotion: data.emotion_detected };
        addMessageToSession(sid, botMsg);
        if (source === 'voice') {
          speakText(data.response);
        }
      }
    } catch (error) {
      setIsTyping(false);
      addMessageToSession(sid, { id: Date.now() + 1, text: "I'm having a little trouble connecting right now, but I'm still here for you.", sender: 'bot', emotion: 'neutral' });
    }
  };

  return (
    <div className="chat-container neu-pressed">
      <div className="messages-area">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-bubble ${msg.sender === 'bot' ? 'saara-msg' : 'user-msg'}`}>
            {msg.sender === 'bot' && <span className="msg-sender">{activeAvatar}</span>}
            {msg.text}
          </div>
        ))}
        {isTyping && <div className="typing-indicator"><span></span><span></span><span></span></div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-area">
        <button className={`neu-button neu-button-icon mic-btn ${isListening ? 'listening' : ''}`} title="Voice Input" onClick={handleMicToggle}>
          {isListening ? <MicOff size={18} color="#fc8181" /> : <Mic size={18} />}
        </button>
        <input type="text" className="neu-input" placeholder="Type how you feel..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} />
        <button className="neu-button neu-button-icon send-btn" onClick={handleSend}><Send size={18} /></button>
      </div>
    </div>
  );
};

export default function ChatInterface() {
  const [currentEmotion, setCurrentEmotion] = useState('neutral');
  
  return (
    <CameraEmotionGate onEmotionChange={setCurrentEmotion}>
      <ChatInterfaceInner currentEmotion={currentEmotion} />
    </CameraEmotionGate>
  );
}
