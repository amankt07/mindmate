import React from 'react';
import { ShieldAlert, Phone, MessageCircle, HeartHandshake } from 'lucide-react';
import AIAvatar from '../components/AIAvatar';
import './Wellness.css';

const Emergency = () => {
  return (
    <div className="page-container fade-in">
      <div className="hero-section">
        <AIAvatar hero={true} breathing={true} />
        <div className="welcome-text">
          <h1 className="welcome-title text-danger">You Are Not Alone</h1>
          <p className="welcome-sub">If you or someone you know is in crisis, please reach out immediately. Help is always available.</p>
        </div>
      </div>

      <div className="emergency-grid mt-32">
        <div className="emergency-card glass-card">
          <Phone size={32} className="danger-icon" />
          <h2>Suicide Prevention Lifeline</h2>
          <p>Available 24/7. Free and confidential support for people in distress.</p>
          <a href="tel:988" className="neu-button cta-btn call-btn"><Phone size={20} /> Call 988</a>
        </div>

        <div className="emergency-card glass-card">
          <MessageCircle size={32} className="danger-icon" />
          <h2>Crisis Text Line</h2>
          <p>Text HOME to <strong>741741</strong> to connect with a Crisis Counselor.</p>
          <button className="neu-button cta-btn sms-btn">Text 741741</button>
        </div>

        <div className="emergency-card glass-card">
          <HeartHandshake size={32} style={{color: 'var(--accent-color)'}} />
          <h2>iCall (India)</h2>
          <p>Psychosocial helpline for students. Call <strong>9152987821</strong>.</p>
          <a href="tel:9152987821" className="neu-button"><Phone size={20} /> Call iCall</a>
        </div>

        <div className="emergency-card glass-card">
          <Phone size={32} style={{color: 'var(--success-color)'}} />
          <h2>Vandrevala Foundation</h2>
          <p>24/7 mental health helpline. Call <strong>9999 666 555</strong>.</p>
          <a href="tel:9999666555" className="neu-button"><Phone size={20} /> Call Now</a>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
