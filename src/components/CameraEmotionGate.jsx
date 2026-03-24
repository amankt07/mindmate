import React, { useRef } from 'react';
import Webcam from 'react-webcam';
import { useEmotionDetection } from '../hooks/useEmotionDetection';
import { Camera, AlertCircle, Loader } from 'lucide-react';
import './CameraEmotionGate.css';

const CameraEmotionGate = ({ children, onEmotionChange }) => {
  const webcamRef = useRef(null);
  const { emotion, status } = useEmotionDetection(webcamRef);

  // Notify parent of stable emotion changes
  React.useEffect(() => {
    if (onEmotionChange && status === 'active') {
      onEmotionChange(emotion);
    }
  }, [emotion, status, onEmotionChange]);

  const renderContent = () => {
    if (status === 'initializing' || status === 'starting_camera') {
      return (
        <div className="camera-overlay glass-card">
          <Loader className="spin" size={32} />
          <p>Initializing emotion AI and requesting camera...</p>
        </div>
      );
    }
    if (status === 'error' || status === 'no_permission') {
      return (
        <div className="camera-overlay glass-card error-state">
          <Camera size={48} />
          <h2>Camera Required</h2>
          <p>Please turn on your camera to continue. MindMate needs your camera to read your facial expressions and provide empathetic support.</p>
        </div>
      );
    }
    if (status === 'no_face') {
      return (
        <div className="camera-overlay glass-card error-state">
          <AlertCircle size={48} />
          <h2>Face Not Detected</h2>
          <p>No face detected. Please position your face clearly in the frame.</p>
        </div>
      );
    }
    if (status === 'multiple_faces') {
      return (
        <div className="camera-overlay glass-card error-state">
          <AlertCircle size={48} />
          <h2>Multiple Faces</h2>
          <p>Multiple faces detected. Please ensure only one person is visible for accurate support.</p>
        </div>
      );
    }
    
    return children;
  };

  const isCameraAvailable = status !== 'initializing' && status !== 'error' && status !== 'no_permission';

  return (
    <div className="camera-gate-container">
      <div className={`camera-preview-wrapper ${!isCameraAvailable ? 'hidden' : ''}`}>
        <Webcam 
          ref={webcamRef} 
          audio={false} 
          className="webcam-video" 
          videoConstraints={{ facingMode: "user" }}
        />
        {status === 'active' && (
          <div className="emotion-badge glass-card">
            Detected mood: <strong>{emotion}</strong>
          </div>
        )}
      </div>
      
      <div style={{ display: status !== 'active' ? 'none' : 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        {children}
      </div>
      {status !== 'active' && renderContent()}
    </div>
  );
};

export default CameraEmotionGate;
