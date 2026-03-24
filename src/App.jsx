import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MobileHeader from './components/MobileHeader';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import Screening from './pages/Screening';
import Journal from './pages/Journal';
import CalmTools from './pages/CalmTools';
import StudentHub from './pages/StudentHub';
import Emergency from './pages/Emergency';
import MoodModal from './components/MoodModal';
import './App.css';

function App() {
  const [isMoodModalOpen, setIsMoodModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Show modal on initial load after a short delay for effect
    const timer = setTimeout(() => {
      setIsMoodModalOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <MobileHeader onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar 
        onOpenMood={() => setIsMoodModalOpen(true)} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      <div className="main-content">
        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/screening" element={<Screening />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/tools" element={<CalmTools />} />
            <Route path="/student-hub" element={<StudentHub />} />
            <Route path="/emergency" element={<Emergency />} />
          </Routes>
        </div>
      </div>
      <MoodModal isOpen={isMoodModalOpen} onClose={() => setIsMoodModalOpen(false)} />
    </div>
  );
}

export default App;
