import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Try to load state from localStorage
  const loadState = (key, defaultValue) => {
    const saved = localStorage.getItem(key);
    if (!saved) return defaultValue;
    try {
      const parsed = JSON.parse(saved);
      // Re-convert date strings back to Date objects if they look like ISO dates
      if (Array.isArray(parsed)) {
        return parsed.map(item => ({
          ...item,
          date: item.date ? new Date(item.date) : null
        }));
      }
      return parsed;
    } catch (e) {
      console.error("Failed to parse state from localStorage", e);
      return defaultValue;
    }
  };

  const [userContext, setUserContext] = useState(() => loadState('mindmate_user', {
    name: "Student",
    language: "EN",
    scorePHQ9: null,
    scoreGAD7: null,
    selectedAvatar: 'Saara'
  }));

  const [moodHistory, setMoodHistory] = useState(() => loadState('mindmate_moods', []));
  const [journalEntries, setJournalEntries] = useState(() => loadState('mindmate_journal', []));
  const [chatSessions, setChatSessions] = useState(() => loadState('mindmate_chats', []));
  const [currentSessionId, setCurrentSessionId] = useState(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('mindmate_user', JSON.stringify(userContext));
  }, [userContext]);

  useEffect(() => {
    localStorage.setItem('mindmate_moods', JSON.stringify(moodHistory));
  }, [moodHistory]);

  useEffect(() => {
    localStorage.setItem('mindmate_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  useEffect(() => {
    localStorage.setItem('mindmate_chats', JSON.stringify(chatSessions));
  }, [chatSessions]);

  // Simple localization dictionary with warmer tone
  const t = {
    EN: {
      dashboard: "Home", screening: "Wellness Check", mood: "Mood Tracker",
      journal: "AI Journal", tools: "Calm Tools", emergency: "Get Help",
      safeMode: "Your privacy is our priority. All your data stays locally on this device.",
      subtitle: "Your Empathetic Wellness Companion"
    },
    HI: {
      dashboard: "घर", screening: "स्वास्थ्य जाँच", mood: "मूड ट्रैकर",
      journal: "एआई जर्नल", tools: "शांत उपकरण", emergency: "मदद लें",
      safeMode: "आपकी गोपनीयता हमारी प्राथमिकता है। आपका सारा डेटा इस डिवाइस पर रहता है।",
      subtitle: "आपका सहानुभूतिपूर्ण वेलनेस साथी"
    },
    PA: {
      dashboard: "ਘਰ", screening: "ਵੈਲਨੈਸ ਚੈੱਕ", mood: "ਮੂਡ ਟਰੈਕਰ",
      journal: "ਏਆਈ ਜਰਨਲ", tools: "ਸ਼ਾਂਤ ਟੂਲ", emergency: "ਮਦਦ ਲਓ",
      safeMode: "ਤੁਹਾਡੀ ਨਿੱਜਤਾ ਸਾਡੀ ਤਰਜੀਹ ਹੈ। ਤੁਹਾਡਾ ਸਾਰਾ ਡੇਟਾ ਇਸ ਡਿਵਾਈਸ ਤੇ ਰਹਿੰਦਾ ਹੈ।",
      subtitle: "ਤੁਹਾਡਾ ਹਮਦਰਦ ਵੈਲਨੈਸ ਸਾਥੀ"
    }
  };

  const affirmations = [
    "You are capable of handling whatever this day brings.",
    "Small progress is still progress. Be proud of yourself.",
    "You deserve peace, happiness, and all good things.",
    "Your worth is not defined by your productivity.",
    "It's okay to take a break and breathe.",
    "You are stronger than you think.",
    "One day at a time. You've got this."
  ];

  const currentLang = userContext.language || 'EN';
  const i18n = t[currentLang];

  // Methods to update state
  const addMood = (mood, stress) => {
    setMoodHistory([...moodHistory, { id: Date.now(), date: new Date(), mood, stress }]);
  };

  const deleteMood = (id) => {
    setMoodHistory(moodHistory.filter(m => m.id !== id));
  };

  const addJournalEntry = (text, reflection) => {
    setJournalEntries([...journalEntries, { id: Date.now(), date: new Date(), text, reflection }]);
  };

  const deleteJournalEntry = (id) => {
    setJournalEntries(journalEntries.filter(e => e.id !== id));
  };

  const setAvatar = (name) => {
    setUserContext(prev => ({ ...prev, selectedAvatar: name }));
  };

  const createNewSession = (avatar) => {
    const id = Date.now().toString();
    const newSession = {
      id,
      title: "New Conversation",
      avatar: avatar || userContext.selectedAvatar,
      messages: [],
      date: new Date(),
      lastModified: new Date()
    };
    setChatSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(id);
    return id;
  };

  const addMessageToSession = (sessionId, message) => {
    setChatSessions(prev => prev.map(session => {
      if (session.id === sessionId) {
        const newMessages = [...session.messages, message];
        // If it's the first user message, update the title
        let newTitle = session.title;
        if (session.title === "New Conversation" && message.sender === 'user') {
          newTitle = message.text.length > 30 ? message.text.substring(0, 30) + '...' : message.text;
        }
        return {
          ...session,
          messages: newMessages,
          title: newTitle,
          lastModified: new Date()
        };
      }
      return session;
    }));
  };

  const deleteSession = (id) => {
    setChatSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) setCurrentSessionId(null);
  };

  return (
    <AppContext.Provider value={{
      userContext, setUserContext,
      moodHistory, addMood, deleteMood,
      journalEntries, addJournalEntry, deleteJournalEntry,
      chatSessions, currentSessionId, setCurrentSessionId, createNewSession, addMessageToSession, deleteSession,
      setAvatar,
      i18n,
      affirmations
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
