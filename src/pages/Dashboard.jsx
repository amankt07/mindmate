import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Bot, Activity, BookOpen, Wind, Smile, GraduationCap, Lock, ArrowRight, TrendingUp } from 'lucide-react';
import AIAvatar from '../components/AIAvatar';
import './Dashboard.css';

const Dashboard = () => {
  const { i18n, moodHistory, userContext } = useAppContext();
  const navigate = useNavigate();
  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const recentMoods = moodHistory.slice(-5);

  return (
    <div className="dashboard">

      {/* Safe Mode Banner */}
      <div className="safe-banner">
        <Lock size={14} />
        <span>{i18n.safeMode}</span>
      </div>

      {/* Hero Avatar Section */}
      <div className="hero-section fade-in">
        <AIAvatar hero={true} breathing={true} />
        <div className="welcome-text">
          <h1 className="welcome-title">{getGreeting()}, {userContext.name}</h1>
          <p className="welcome-sub">I'm here to support you. How are you feeling today?</p>
        </div>
        <button className="neu-button cta-btn hero-chat-btn" onClick={() => navigate('/chat')}>
          <Bot size={20} /> Start a Conversation
        </button>
      </div>

      {/* Daily Affirmation */}
      <div className="affirmation-card glass-card fade-in" style={{ animationDelay: '0.2s' }}>
        <p className="affirmation-text">"You are capable of handling whatever this day brings."</p>
        <span className="affirmation-tag">Daily Affirmation</span>
      </div>

      <div className="dashboard-grid">
        {/* Mood Overview */}
        <div className="dashboard-section mood-section fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="section-header">
            <h2><Smile size={20} /> Recent Moods</h2>
          </div>
          <div className="mood-strip glass-card">
            {recentMoods.length === 0 ? (
              <div className="mood-empty">
                <p>No mood entries yet. Your daily check-in will appear here.</p>
              </div>
            ) : (
              recentMoods.map((m, i) => (
                <div key={i} className="mood-chip-v2">
                  <span className="chip-mood">{m.mood}</span>
                  <div className="chip-details">
                    <span className="chip-stress">Stress: {m.stress}</span>
                    <span className="chip-date">{m.date.toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Access */}
        <div className="dashboard-section access-section fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="section-header">
            <h2><ArrowRight size={20} /> Quick Access</h2>
          </div>
          <div className="card-grid">
            <div className="dash-card glass-card" onClick={() => navigate('/screening')}>
              <div className="card-icon-wrap icon-purple"><Activity size={24} /></div>
              <h3>Wellness Check</h3>
              <p>PHQ-9 & GAD-7 assessments.</p>
            </div>
            <div className="dash-card glass-card" onClick={() => navigate('/journal')}>
              <div className="card-icon-wrap icon-green"><BookOpen size={24} /></div>
              <h3>AI Journal</h3>
              <p>Reflect and get insights.</p>
            </div>
            <div className="dash-card glass-card" onClick={() => navigate('/tools')}>
              <div className="card-icon-wrap icon-orange"><Wind size={24} /></div>
              <h3>Calm Tools</h3>
              <p>Breathe & relax.</p>
            </div>
            <div className="dash-card glass-card" onClick={() => navigate('/student-hub')}>
              <div className="card-icon-wrap icon-blue"><GraduationCap size={24} /></div>
              <h3>Student Hub</h3>
              <p>Specialized support.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mood Overview Strip */}
      <div className="section-header">
        <h2>Mood Overview</h2>
      </div>
      <div className="mood-strip">
        {recentMoods.length === 0 ? (
          <div className="mood-empty">
            <Smile size={28} />
            <p>No mood entries yet. Your daily check-in will appear here.</p>
          </div>
        ) : (
          recentMoods.map((m, i) => (
            <div key={i} className="mood-chip">
              <span className="chip-mood">{m.mood}</span>
              <span className="chip-stress">Stress: {m.stress}/10</span>
              <span className="chip-date">{m.date.toLocaleDateString()}</span>
            </div>
          ))
        )}
      </div>

      {/* Quick Access Cards */}
      <div className="section-header">
        <h2>Quick Access</h2>
      </div>
      <div className="card-grid">
        <div className="dash-card" onClick={() => navigate('/screening')}>
          <Activity size={28} className="card-icon icon-purple" />
          <h3>{i18n.screening}</h3>
          <p>PHQ-9 & GAD-7 self-assessment tools.</p>
        </div>
        <div className="dash-card" onClick={() => navigate('/journal')}>
          <BookOpen size={28} className="card-icon icon-green" />
          <h3>{i18n.journal}</h3>
          <p>Write reflections and get AI insights.</p>
        </div>
        <div className="dash-card" onClick={() => navigate('/tools')}>
          <Wind size={28} className="card-icon icon-orange" />
          <h3>{i18n.tools}</h3>
          <p>Breathing, grounding & relaxation exercises.</p>
        </div>
        <div className="dash-card" onClick={() => navigate('/student-hub')}>
          <GraduationCap size={28} className="card-icon icon-blue" />
          <h3>Student Hub</h3>
          <p>Exam stress, placement anxiety & more.</p>
        </div>
      </div>

      {/* Screening Summary */}
      {userContext.scorePHQ9 !== null && (
        <>
          <div className="section-header">
            <h2>Your Last Screening</h2>
          </div>
          <div className="screening-summary">
            <TrendingUp size={24} />
            <span>PHQ-9 Score: <strong>{userContext.scorePHQ9}</strong></span>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
