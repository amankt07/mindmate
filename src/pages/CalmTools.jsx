import React, { useState, useEffect, useRef } from 'react';
import AIAvatar from '../components/AIAvatar';
import { Wind, Moon, BrainCircuit, HeartHandshake, Play, Pause, RotateCcw, X, Check, Volume2, VolumeX } from 'lucide-react';
import { playInhaleSound, playHoldSound, playExhaleSound, playChime, startSleepAmbient, stopSleepAmbient, playGong } from '../utils/sounds';
import './CalmTools.css';

/* ─── 4-7-8 BREATHING ─── */
const BreathingExercise = ({ onClose }) => {
  const [phase, setPhase] = useState('idle');
  const [count, setCount] = useState(0);
  const [round, setRound] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const timerRef = useRef(null);
  const totalRounds = 3;

  const start = () => { setIsRunning(true); setRound(1); setPhase('inhale'); setCount(4); if (soundOn) playInhaleSound(); };

  useEffect(() => {
    if (!isRunning || phase === 'idle' || phase === 'done') return;
    timerRef.current = setInterval(() => {
      setCount(prev => {
        if (prev <= 1) {
          if (phase === 'inhale') { setPhase('hold'); if (soundOn) playHoldSound(); return 7; }
          if (phase === 'hold') { setPhase('exhale'); if (soundOn) playExhaleSound(); return 8; }
          if (phase === 'exhale') {
            if (round >= totalRounds) { setPhase('done'); setIsRunning(false); if (soundOn) playChime(); clearInterval(timerRef.current); return 0; }
            setRound(r => r + 1); setPhase('inhale'); if (soundOn) playInhaleSound(); return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase, isRunning, round, soundOn]);

  const reset = () => { clearInterval(timerRef.current); setIsRunning(false); setPhase('idle'); setCount(0); setRound(0); };

  const phaseColors = { inhale: 'var(--accent-color)', hold: 'var(--warning-color)', exhale: 'var(--success-color)' };
  const phaseLabels = { inhale: 'Breathe In...', hold: 'Hold...', exhale: 'Breathe Out...' };
  const phaseScale = { inhale: 1.25, hold: 1.25, exhale: 0.9 };

  return (
    <div className="exercise-modal">
      <div className="modal-top-bar">
        <button className="icon-btn" onClick={() => setSoundOn(!soundOn)} title={soundOn ? 'Mute' : 'Unmute'}>
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        <button className="icon-btn" onClick={onClose}><X size={20} /></button>
      </div>
      <h2>4-7-8 Breathing</h2>
      <p className="exercise-desc">A calming breathing technique to reduce anxiety.</p>

      <div className="breathing-orb-wrap">
        <div className="breathing-orb" style={{ 
          transform: `scale(${phase !== 'idle' && phase !== 'done' ? phaseScale[phase] : 1})`,
          borderColor: phaseColors[phase] || 'var(--shadow-dark)',
          boxShadow: phase !== 'idle' && phase !== 'done' ? `0 0 60px ${phaseColors[phase]}40` : 'none'
        }}>
          {phase === 'idle' && <span className="orb-text">Press Start</span>}
          {phase === 'done' && <span className="orb-text orb-done"><Check size={40} /> Done!</span>}
          {phase !== 'idle' && phase !== 'done' && (
            <>
              <span className="orb-count">{count}</span>
              <span className="orb-label" style={{color: phaseColors[phase]}}>{phaseLabels[phase]}</span>
            </>
          )}
        </div>
      </div>

      {isRunning && <div className="round-indicator">Round {round} / {totalRounds}</div>}
      <div className="exercise-controls">
        {!isRunning && phase === 'idle' && <button className="neu-button cta-btn" onClick={start}><Play size={20} /> Start Breathing</button>}
        {(isRunning || phase === 'done') && <button className="neu-button" onClick={reset}><RotateCcw size={20} /> Reset</button>}
      </div>
    </div>
  );
};

/* ─── 5-4-3-2-1 GROUNDING ─── */
const GroundingExercise = ({ onClose }) => {
  const senses = ['SEE 👀', 'TOUCH ✋', 'HEAR 👂', 'SMELL 👃', 'TASTE 👅'];
  const counts = [5, 4, 3, 2, 1];
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isDone, setIsDone] = useState(false);

  const handleAdd = () => {
    if (!currentInput.trim()) return;
    const newInputs = [...inputs, currentInput.trim()];
    setInputs(newInputs);
    setCurrentInput('');
    if (newInputs.length >= counts[step]) {
      if (step < 4) { setTimeout(() => { setStep(step + 1); setInputs([]); }, 400); }
      else { setIsDone(true); playChime(); }
    }
  };

  return (
    <div className="exercise-modal">
      <div className="modal-top-bar"><div></div><button className="icon-btn" onClick={onClose}><X size={20} /></button></div>
      <h2>5-4-3-2-1 Grounding</h2>
      {!isDone ? (
        <>
          <div className="grounding-step-badge" style={{ background: `hsl(${step * 60}, 70%, 55%)` }}>Step {step + 1}/5</div>
          <p className="grounding-prompt">Name <strong>{counts[step]}</strong> things you can <strong>{senses[step]}</strong></p>
          <div className="grounding-dots">
            {Array.from({ length: counts[step] }).map((_, i) => (
              <span key={i} className={`g-dot ${i < inputs.length ? 'filled' : ''}`}></span>
            ))}
          </div>
          <div className="grounding-input-row">
            <input className="neu-input" placeholder={`I can ${senses[step].split(' ')[0].toLowerCase()}...`} value={currentInput} onChange={e => setCurrentInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAdd()} autoFocus />
            <button className="neu-button" onClick={handleAdd}>Add</button>
          </div>
        </>
      ) : (
        <div className="completion-card">
          <Check size={56} color="var(--success-color)" />
          <h3>You're grounded! 🌿</h3>
          <p>Great job reconnecting with the present moment.</p>
          <button className="neu-button" onClick={onClose}>Close</button>
        </div>
      )}
    </div>
  );
};

/* ─── SLEEP RELAXATION ─── */
const SleepRelax = ({ onClose }) => {
  const bodyParts = ['Feet','Calves','Thighs','Stomach','Chest','Hands','Arms','Shoulders','Neck','Face'];
  const [step, setStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [tensing, setTensing] = useState(true);

  const begin = () => { setIsRunning(true); setStep(0); setTensing(true); if (soundOn) startSleepAmbient(); };

  useEffect(() => {
    if (!isRunning || step < 0 || step >= bodyParts.length) return;
    // Tense for 5s, then release for 5s
    const timer = setTimeout(() => {
      if (tensing) {
        setTensing(false);
        if (soundOn) playGong();
      } else {
        if (step + 1 >= bodyParts.length) {
          setIsRunning(false);
          if (soundOn) { stopSleepAmbient(); playChime(); }
        } else {
          setStep(s => s + 1);
          setTensing(true);
        }
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [step, isRunning, tensing, soundOn]);

  const handleClose = () => { stopSleepAmbient(); onClose(); };

  return (
    <div className="exercise-modal sleep-modal">
      <div className="modal-top-bar">
        <button className="icon-btn" onClick={() => setSoundOn(!soundOn)}>{soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}</button>
        <button className="icon-btn" onClick={handleClose}><X size={20} /></button>
      </div>
      <h2>🌙 Progressive Muscle Relaxation</h2>

      {step < 0 && (
        <>
          <p className="exercise-desc">Lie down comfortably. We'll guide you through tensing and releasing each body part with soothing ambient sounds.</p>
          <button className="neu-button cta-btn" onClick={begin}><Play size={20} /> Begin Session</button>
        </>
      )}

      {isRunning && step < bodyParts.length && (
        <div className="sleep-step">
          <div className="sleep-progress-ring">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" className="ring-bg" />
              <circle cx="50" cy="50" r="45" className={`ring-fill ${tensing ? 'ring-tense' : 'ring-release'}`} />
            </svg>
            <span className="sleep-part-label">{bodyParts[step]}</span>
          </div>
          <p className="sleep-instruction">
            {tensing
              ? <><strong>Tense</strong> your <strong>{bodyParts[step].toLowerCase()}</strong> tightly...</>
              : <><strong>Release</strong> and relax your <strong>{bodyParts[step].toLowerCase()}</strong>...</>
            }
          </p>
          <span className="sleep-step-count">{step + 1} / {bodyParts.length}</span>
        </div>
      )}

      {!isRunning && step >= bodyParts.length && (
        <div className="completion-card">
          <span style={{fontSize: '3rem'}}>🌙</span>
          <h3>Session Complete</h3>
          <p>Your muscles are relaxed and your mind is calm. Sweet dreams!</p>
          <button className="neu-button" onClick={handleClose}>Close</button>
        </div>
      )}
    </div>
  );
};

/* ─── EXAM STRESS RESET ─── */
const ExamReset = ({ onClose }) => {
  const steps = [
    { text: "Close your eyes and take 3 slow, deep breaths.", emoji: '🧘' },
    { text: "Visualize a place that makes you feel calm and safe.", emoji: '🏞️' },
    { text: "Imagine the exam paper in front of you. You know more than you think.", emoji: '📝' },
    { text: "Tell yourself: 'I am prepared. I will do my best.'", emoji: '💪' },
    { text: "Open your eyes. You are ready.", emoji: '🌟' },
  ];
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < steps.length - 1) setCurrent(c => c + 1);
    else playChime();
  };

  return (
    <div className="exercise-modal">
      <div className="modal-top-bar"><div></div><button className="icon-btn" onClick={onClose}><X size={20} /></button></div>
      <h2>Exam Stress Reset</h2>
      <div className="exam-step-card">
        <span className="exam-emoji">{steps[current].emoji}</span>
        <p className="exam-step-text">{steps[current].text}</p>
      </div>
      <div className="grounding-dots">
        {steps.map((_, i) => <span key={i} className={`g-dot ${i <= current ? 'filled' : ''}`}></span>)}
      </div>
      {current < steps.length - 1 ? (
        <button className="neu-button cta-btn" onClick={next}>Next Step →</button>
      ) : (
        <div className="completion-card">
          <Check size={40} color="var(--success-color)" />
          <p style={{fontSize:'1.1rem', fontWeight:600}}>You've got this! 💪</p>
          <button className="neu-button" onClick={onClose}>Close</button>
        </div>
      )}
    </div>
  );
};

const CalmTools = () => {
  const [activeExercise, setActiveExercise] = useState(null);

  const tools = [
    { id: 'breathing', name: "4-7-8 Breathing", description: "Inhale for 4s, hold for 7s, exhale for 8s. Complete with soothing sounds.", icon: <Wind size={36} color="#818cf8" />, color: '#818cf8' },
    { id: 'grounding', name: "5-4-3-2-1 Grounding", description: "Engage all five senses to reconnect with the present moment.", icon: <HeartHandshake size={36} color="#10b981" />, color: '#10b981' },
    { id: 'exam', name: "Exam Stress Reset", description: "Quick guided visualization to release exam tension.", icon: <BrainCircuit size={36} color="#f59e0b" />, color: '#f59e0b' },
    { id: 'sleep', name: "Sleep Relaxation", description: "Progressive muscle relaxation with ambient textures.", icon: <Moon size={36} color="#6366f1" />, color: '#6366f1' },
  ];

  return (
    <div className="calm-page page-container">
      {!activeExercise && (
        <div className="calm-hero fade-in">
          <AIAvatar hero={true} breathing={true} />
          <div className="calm-hero-text">
            <h1 className="calm-title">Calm Tools</h1>
            <p className="calm-subtitle">Interactive exercises designed to ground your mind and soothe your soul.</p>
          </div>
        </div>
      )}

      {activeExercise === 'breathing' && <BreathingExercise onClose={() => setActiveExercise(null)} />}
      {activeExercise === 'grounding' && <GroundingExercise onClose={() => setActiveExercise(null)} />}
      {activeExercise === 'exam' && <ExamReset onClose={() => setActiveExercise(null)} />}
      {activeExercise === 'sleep' && <SleepRelax onClose={() => setActiveExercise(null)} />}

      {!activeExercise && (
        <div className="tools-grid fade-in" style={{ animationDelay: '0.3s' }}>
          {tools.map((tool) => (
            <div key={tool.id} className="tool-card glass-card" onClick={() => setActiveExercise(tool.id)}>
              <div className="tool-card-icon-wrap" style={{background: `${tool.color}15`}}>{tool.icon}</div>
              <h2>{tool.name}</h2>
              <p>{tool.description}</p>
              <button className="neu-button tool-start-btn"><Play size={16} /> Start Exercise</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CalmTools;
