import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AIAvatar from '../components/AIAvatar';
import './Screening.css';

const phq9Questions = [
  "Over the last 2 weeks, how often have you had little interest or pleasure in doing things?",
  "How often have you been feeling down, depressed, or hopeless?",
  "How often have you had trouble falling asleep, staying asleep, or sleeping too much?",
  "How often have you been feeling tired or having little energy?",
  "How often have you had poor appetite or been overeating?",
  "How often have you felt bad about yourself — that you are a failure or let yourself down?",
  "How often have you had trouble concentrating on things like reading or watching TV?",
];

const options = [
  { label: "Not at all", score: 0 },
  { label: "Several days", score: 1 },
  { label: "More than half the days", score: 2 },
  { label: "Nearly every day", score: 3 },
];

const Screening = () => {
  const { userContext, setUserContext } = useAppContext();
  const selectedAvatar = userContext.selectedAvatar || 'Saara';

  const getSeverity = (score) => {
    if (score <= 4) return { text: "Minimal", color: "var(--success-color)", advice: "You're doing well! Keep maintaining healthy habits." };
    if (score <= 9) return { text: "Mild", color: "var(--warning-color)", advice: `Some mild symptoms detected. Consider journaling or talking to ${selectedAvatar}.` };
    if (score <= 14) return { text: "Moderate", color: "#f6ad55", advice: "Moderate symptoms. We recommend trying Calm Tools and speaking with a counselor." };
    return { text: "Severe", color: "var(--danger-color)", advice: "Your score indicates significant difficulty. Please reach out to a professional or use our Emergency resources." };
  };
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (score) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    if (currentStep < phq9Questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const totalScore = newAnswers.reduce((a, b) => a + b, 0);
      setUserContext({ ...userContext, scorePHQ9: totalScore });
      setIsCompleted(true);
    }
  };

  const restart = () => { setCurrentStep(0); setAnswers([]); setIsCompleted(false); };
  const currentScore = userContext.scorePHQ9;
  const severity = currentScore !== null ? getSeverity(currentScore) : null;

  return (
    <div className="screening-container page-container fade-in">
      <div className="hero-section">
        <AIAvatar hero={true} breathing={true} />
        <div className="welcome-text">
          <h1 className="welcome-title">Mental Wellness Check</h1>
          <p className="welcome-sub">Understanding how you feel helps us support you better. This PHQ-9 assessment is a standard tool used by professionals.</p>
        </div>
      </div>

      {!isCompleted ? (
        <div className="question-card glass-card">
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill" style={{ width: `${((currentStep + 1) / phq9Questions.length) * 100}%` }}></div>
          </div>
          <div className="progress-indicator">Question {currentStep + 1} of {phq9Questions.length}</div>
          <h2 className="question-text">{phq9Questions[currentStep]}</h2>
          <div className="options-grid">
            {options.map((opt, i) => (
              <button key={i} className="neu-button option-btn" onClick={() => handleSelect(opt.score)}>{opt.label}</button>
            ))}
          </div>
        </div>
      ) : (
        <div className="result-card glass-card">
          <h2>Assessment Complete</h2>
          <div className="score-display">
            <div className="score-circle glass-card">
              <span className="score-number">{currentScore}</span>
              <span className="score-max">/ {phq9Questions.length * 3}</span>
            </div>
            <div className="severity-badge" style={{ backgroundColor: severity.color }}>{severity.text}</div>
          </div>
          <p className="result-description">{severity.advice}</p>
          <div className="result-actions">
            <button className="neu-button" onClick={restart}>Retake Screening</button>
            <button className="neu-button cta-btn" onClick={() => navigate('/chat')}>Talk to {selectedAvatar} <ChevronRight size={18} /></button>
            <button className="neu-button" onClick={() => navigate('/')}>Back to Home <ChevronRight size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Screening;
