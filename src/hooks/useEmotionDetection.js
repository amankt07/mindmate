import { useState, useEffect, useRef } from 'react';
import { Human } from '@vladmandic/human';

const humanConfig = {
  modelBasePath: 'https://cdn.jsdelivr.net/npm/@vladmandic/human/models',
  filter: { enabled: true, equalization: false },
  face: { enabled: true, detector: { enabled: true, rotation: false }, emotion: { enabled: true } },
  body: { enabled: false },
  hand: { enabled: false },
  object: { enabled: false },
  gesture: { enabled: false },
};

export const useEmotionDetection = (videoRef) => {
  const [emotion, setEmotion] = useState('neutral');
  const [status, setStatus] = useState('initializing'); // initializing, no_permission, no_face, multiple_faces, active, error
  const humanRef = useRef(null);
  const requestRef = useRef(null);
  const emotionHistory = useRef([]); // for debouncing

  useEffect(() => {
    const initHuman = async () => {
      try {
        humanRef.current = new Human(humanConfig);
        await humanRef.current.load();
        setStatus('starting_camera');
      } catch (err) {
        console.error("Human init error:", err);
        setStatus('error');
      }
    };
    initHuman();
    
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    if (status === 'initializing' || status === 'error' || status === 'no_permission') return;

    const detectFrame = async () => {
      if (!humanRef.current || !videoRef.current || !videoRef.current.video || videoRef.current.video.readyState !== 4) {
        requestRef.current = requestAnimationFrame(detectFrame);
        return;
      }
      
      try {
        const result = await humanRef.current.detect(videoRef.current.video);
        
        if (!result || !result.face || result.face.length === 0) {
          setStatus('no_face');
          setEmotion('neutral');
        } else if (result.face.length > 1) {
          setStatus('multiple_faces');
          setEmotion('neutral');
        } else {
          setStatus('active');
          const face = result.face[0];
          if (face.emotion && face.emotion.length > 0) {
            // Find dominant emotion
            const dominantOriginal = face.emotion.reduce((max, obj) => obj.score > max.score ? obj : max, face.emotion[0]).emotion;
            
            // Map strictly to user categories: neutral, happy, sad, stressed, anxious, tired
            let mapped = 'neutral';
            switch (dominantOriginal) {
                case 'happy': mapped = 'happy'; break;
                case 'sad': mapped = 'sad'; break;
                case 'fear': mapped = 'anxious'; break;
                case 'angry': 
                case 'disgust': mapped = 'stressed'; break;
                case 'neutral': 
                case 'surprise': mapped = 'neutral'; break;
                default: mapped = 'neutral';
            }
            
            // Debounce
            emotionHistory.current.push(mapped);
            if (emotionHistory.current.length > 15) emotionHistory.current.shift(); // 15 frames rolling window
            
            // Find most frequent in history
            const counts = emotionHistory.current.reduce((acc, val) => {
              acc[val] = (acc[val] || 0) + 1;
              return acc;
            }, {});
            const stableEmotion = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
            
            setEmotion(stableEmotion);
          }
        }
      } catch (e) {
        console.error("Detection error:", e);
      }
      
      requestRef.current = requestAnimationFrame(detectFrame);
    };

    requestRef.current = requestAnimationFrame(detectFrame);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [status, videoRef]);

  return { emotion, status, setStatus };
};
