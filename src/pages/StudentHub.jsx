import React, { useState } from 'react';
import { BookOpen, Briefcase, BatteryLow, Home as HomeIcon, HeartCrack, Moon, Bot, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import AIAvatar from '../components/AIAvatar';
import './StudentHub.css';

const StudentHub = () => {
  const { userContext } = useAppContext();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);

  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  const categories = [
    { id: 0, name: 'Exam Stress', icon: <BookOpen size={28} />, color: '#7f9cf5', specialist: 'Jordan', chatPrompt: "I'm really stressed about my upcoming exams",
      tips: ["Break study sessions into 25-min Pomodoro blocks.", "Remind yourself: one exam doesn't define your worth.", "Take 5-minute breaks to stretch and hydrate.", "Make a study schedule to reduce last-minute panic."],
      activity: "Try the Exam Stress Reset exercise in Calm Tools." },
    { id: 1, name: 'Placement Anxiety', icon: <Briefcase size={28} />, color: '#f6ad55', specialist: 'Michael', chatPrompt: "I have placement anxiety and feeling very nervous about interviews",
      tips: ["Prepare one mock interview per week to build confidence.", "Rejection is redirection, not failure.", "Focus on learning skills, not just landing offers.", "Network with seniors who've been through it."],
      activity: "Practice the 4-7-8 breathing before your next interview." },
    { id: 2, name: 'Low Motivation', icon: <BatteryLow size={28} />, color: '#fc8181', specialist: 'Natasha', chatPrompt: "I have no motivation to study or do anything",
      tips: ["Set one tiny daily goal and celebrate completing it.", "Change your study environment for a fresh perspective.", "Talk to a friend or mentor who inspires you.", "Remember your 'why' — what got you started?"],
      activity: "Journal about what excites you in life." },
    { id: 3, name: 'Homesickness', icon: <HomeIcon size={28} />, color: '#68d391', specialist: 'Steve', chatPrompt: "I'm feeling very homesick and missing my family",
      tips: ["Schedule regular video calls with family.", "Create a comfort corner in your room with familiar items.", "Join a campus club or community group.", "Cook a meal that reminds you of home."],
      activity: "Write a letter to your family in the AI Journal." },
    { id: 4, name: 'Relationship Stress', icon: <HeartCrack size={28} />, color: '#ed64a6', specialist: 'Jenny', chatPrompt: "I'm going through relationship stress and it's affecting my studies",
      tips: ["Communicate openly and without blame.", "It's okay to set healthy boundaries.", "Seek support from trusted friends or counselors.", "Don't let anyone else define your self-worth."],
      activity: "Try the 5-4-3-2-1 grounding to find calm." },
    { id: 5, name: 'Sleep Issues', icon: <Moon size={28} />, color: '#4fd1c5', specialist: 'Marry', chatPrompt: "I can't sleep properly and it's affecting everything",
      tips: ["Avoid screens 30 minutes before bed.", "Try the 4-7-8 breathing technique.", "Keep a consistent sleep schedule, even on weekends.", "No caffeine after 4 PM."],
      activity: "Try the Progressive Muscle Relaxation in Calm Tools." },
  ];

  const talkToCompanion = (prompt, specialist) => {
    sessionStorage.setItem('companion-prefill', prompt);
    sessionStorage.setItem('companion-specialist', specialist);
    sessionStorage.setItem('companion-init', 'true');
    navigate('/chat');
  };

  return (
    <div className="hub-page page-container fade-in">
      <div className="hero-section">
        <AIAvatar hero={true} breathing={true} />
        <div className="welcome-text">
          <h1 className="welcome-title">Student Support Hub</h1>
          <p className="welcome-sub">Specialized guidance for student life. Our experts are here to help you navigate your journey.</p>
        </div>
      </div>

      <div className="hub-grid">
        {categories.map((cat) => (
          <div key={cat.id} className={`hub-card glass-card ${expanded === cat.id ? 'hub-expanded' : ''}`} style={{ borderTop: `4px solid ${cat.color}` }}>
            <div className="hub-card-header" onClick={() => setExpanded(expanded === cat.id ? null : cat.id)}>
              <div className="cat-icon" style={{ background: `${cat.color}20`, color: cat.color }}>{cat.icon}</div>
              <h3>{cat.name}</h3>
              {expanded === cat.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            {expanded === cat.id && (
              <div className="hub-card-body">
                <ul className="hub-tips">
                  {cat.tips.map((tip, j) => <li key={j}>{tip}</li>)}
                </ul>
                <p className="hub-activity">{cat.activity}</p>
                <button className="neu-button hub-talk-btn" onClick={() => talkToCompanion(cat.chatPrompt, cat.specialist)}>
                  <Bot size={16} /> Talk to {cat.specialist}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentHub;
