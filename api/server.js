const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Enhanced Emotion & Crisis Engine
const analyzeInput = (text) => {
  const lowerText = text.toLowerCase();
  
  // 1. Crisis Detection (Highest Priority)
  if (lowerText.match(/suicide|kill myself|end it all|don't want to live|harm myself|cut myself|die|self.harm/)) {
    return { type: 'crisis', severity: 'severe' };
  }

  // 2. Detailed Emotion Detection
  if (lowerText.match(/overwhelm|too much|can't handle|drowning|pressure|burnout/)) return { type: 'overwhelm', severity: 'high' };
  if (lowerText.match(/anxious|worry|scared|nervous|panic|racing|interview|placement/)) return { type: 'anxiety', severity: 'medium' };
  if (lowerText.match(/stress|exam|deadline|marks|test|assignment|submit/)) return { type: 'stress', severity: 'medium' };
  if (lowerText.match(/sad|depressed|down|crying|hopeless|lonely|miss|homesick/)) return { type: 'sadness', severity: 'medium' };
  if (lowerText.match(/can't sleep|insomnia|tired|exhausted|sleep/)) return { type: 'sleep', severity: 'medium' };
  if (lowerText.match(/no motivation|lazy|don't feel like|unmotivated|bored|pointless/)) return { type: 'low_motivation', severity: 'medium' };
  if (lowerText.match(/motivated|excited|ready|good|great|happy|amazing|wonderful/)) return { type: 'motivation', severity: 'low' };
  if (lowerText.match(/relationship|breakup|fight|argument|partner|friend/)) return { type: 'relationship', severity: 'medium' };
  if (lowerText.match(/thank|thanks|okay|fine|alright/)) return { type: 'acknowledgment', severity: 'low' };
  if (lowerText.match(/hello|hi|hey|what's up|how are you/)) return { type: 'greeting', severity: 'low' };
  
  return { type: 'neutral', severity: 'low' };
};

// Rich Response Engine
const responses = {
  crisis: [
    "I'm really concerned about what you've shared. You matter, and I want you to be safe. Please reach out to a trusted person or call 988 (Suicide Prevention Lifeline) right now. You are not alone in this.",
  ],
  overwhelm: [
    "I can hear how overwhelmed you are. Take a single, deep breath right now. You don't have to solve everything at once. Would you like to try a breathing exercise from the Calm Tools?",
    "Feeling overwhelmed is your mind telling you to slow down. You're carrying a lot — let's take it one step at a time. Try listing just 3 things you need to do today.",
  ],
  anxiety: [
    "Anxiety can feel like a storm, but remember — storms pass. Try to ground yourself: name 3 things you can see right now. Would you like to try the 5-4-3-2-1 grounding exercise?",
    "It's completely normal to feel anxious, especially about placements or interviews. Your anxiety shows you care. Let's channel that energy — would a mock preparation exercise help?",
  ],
  stress: [
    "Academic stress is incredibly tough, and you're not alone in feeling it. Remember: your worth isn't defined by grades. Would you like to try the Exam Stress Reset exercise?",
    "Stress about deadlines is very common among students. Let's break things down. What's the most urgent thing on your plate? We can tackle it together.",
  ],
  sadness: [
    "I hear the sadness in your words, and I'm truly sorry you're feeling this way. It's okay to not be okay. Would writing in the AI Journal help you process these feelings?",
    "Missing home or loved ones can be really painful. Your feelings are valid. Try connecting with someone you trust today — even a short call can make a big difference.",
  ],
  sleep: [
    "Sleep troubles can affect everything. Try avoiding screens 30 minutes before bed, and consider the Progressive Muscle Relaxation exercise in Calm Tools. Your body deserves rest.",
    "Not sleeping well? Your mind might be racing. Try writing down your thoughts in the Journal before bed to clear your mind.",
  ],
  low_motivation: [
    "Low motivation is often a sign that you need rest, not that you're lazy. Be gentle with yourself. Can you set just one tiny goal for today? Even getting out of bed counts.",
    "Sometimes motivation follows action, not the other way around. Start with something small — 5 minutes of studying, a short walk, or even organizing your desk.",
  ],
  motivation: [
    "That's wonderful energy! 🌱 Keep that momentum going! You're doing amazing. Channel this feeling into something productive — you've got this!",
    "Love the positive vibes! This is the perfect time to tackle something you've been putting off. Ride this wave! 🚀",
  ],
  relationship: [
    "Relationship stress can be incredibly draining, especially on top of academics. Remember: healthy relationships involve open communication and mutual respect. Would you like to talk more about what's going on?",
    "I hear you. Conflicts with people we care about are painful. Take some time for yourself today. You deserve peace.",
  ],
  greeting: [
    "Hey there! 👋 I'm so glad you're here. How are you feeling today? I'm all ears.",
    "Hi! Welcome back to MindMate. What's on your mind today? I'm here to listen and support you.",
  ],
  acknowledgment: [
    "You're welcome! I'm always here whenever you need to talk. Take care of yourself today. 💚",
    "Glad I could help! Remember — taking care of your mental health is not a luxury, it's a necessity. See you around! 🌱",
  ],
  neutral: [
    "I'm listening. Tell me more about how you're feeling — there's no rush, and no judgment here.",
    "I appreciate you sharing. Sometimes just talking helps. What else is on your mind?",
    "I'm here for you. Would you like to try one of our tools — like the Mood Tracker, Journal, or a Calm Exercise?",
  ]
};

const facialAcknowledgments = {
  stressed: [
    "I notice you seem a bit stressed. ",
    "You look like you're carrying a lot of tension right now. ",
    "I can see this is weighing on you. "
  ],
  sad: [
    "You look a bit low at the moment. ",
    "I'm sensing some sadness in your expression. ",
    "You seem a little down right now. "
  ],
  anxious: [
    "You seem a little anxious right now. ",
    "I notice you look a bit uneasy. "
  ],
  happy: [
    "It's great to see you smiling! ",
    "You look like you're feeling good today! "
  ],
  tired: [
    "You look quite exhausted. ",
    "It seems like you could really use some rest. "
  ]
};

const getRandomResponse = (type) => {
  const pool = responses[type] || responses.neutral;
  return pool[Math.floor(Math.random() * pool.length)];
};

app.post('/api/chat', (req, res) => {
  const { message, facial_emotion } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  const analysis = analyzeInput(message);
  let response = getRandomResponse(analysis.type);

  // Combine typed input analysis with live facial expression recognition result
  if (facial_emotion && facial_emotion !== 'neutral') {
    // Add acknowledgment if we have a mapped emotion and it's not neutral
    const acks = facialAcknowledgments[facial_emotion];
    if (acks) {
      // 70% chance to address the face to avoid being too robotic/repetitive every single time
      if (Math.random() > 0.3) {
        const ack = acks[Math.floor(Math.random() * acks.length)];
        
        // If crisis, prioritize crisis text first, else prepend
        if (analysis.type === 'crisis') {
          response = response + " " + ack + "Please reach out for help.";
        } else {
          response = ack + response;
        }
      }
    }
  }

  setTimeout(() => {
    res.json({
      response,
      emotion_detected: analysis.type,
      facial_emotion: facial_emotion || 'neutral',
      isCrisis: analysis.type === 'crisis'
    });
  }, 800);
});

app.listen(PORT, () => {
  console.log(`MindMate AI Backend running on http://localhost:${PORT}`);
});
