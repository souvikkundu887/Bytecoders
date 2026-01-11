import React, { useState } from 'react';
import LoginForm from './components/auth/LoginForm';
import Hub from './components/hub/Hub';
import Dashboard from './components/dashboard/Dashboard';
import Notes from './components/notes/Notes';
import Notification from './components/common/Notification';
import { useAuth } from './hooks/useAuth';
import { useNotification } from './hooks/useNotification';
import { useStats } from './hooks/useStats';

const App = () => {
  const { currentUser, login, logout } = useAuth();
  const { notification, showNotification } = useNotification();
  const { userStats, updateStats } = useStats();
  const [currentView, setCurrentView] = useState('login');

  const handleLogin = (username, password, mode) => {
    if (!username.trim() || !password.trim()) {
      showNotification('Please fill all fields', 'error');
      return;
    }
    login(username, mode === 'login' ? 'student' : 'student');
    setCurrentView('hub');
    showNotification(`Welcome ${username}`, 'success');
  };

  const handleQuickLogin = (username) => {
    const role = username === 'admin' ? 'admin' : 'student';
    login(username, role);
    setCurrentView('hub');
    showNotification(`Welcome ${username}`, 'success');
  };

  const handleLogout = () => {
    logout();
    setCurrentView('login');
    showNotification('Logged out', 'info');
  };

  if (!currentUser || currentView === 'login') {
    return (
      <>
        <LoginForm 
          onLogin={handleLogin}
          onQuickLogin={handleQuickLogin}
        />
        {notification && <Notification {...notification} />}
      </>
    );
  }

  const commonProps = {
    currentUser,
    userStats,
    onLogout: handleLogout,
    onNavigate: setCurrentView,
    currentView,
    showNotification
  };

  return (
    <>
      {currentView === 'hub' && <Hub {...commonProps} />}
      {currentView === 'dashboard' && <Dashboard {...commonProps} updateStats={updateStats} />}
      {currentView === 'notes' && <Notes {...commonProps} />}
      {notification && <Notification {...notification} />}
    </>
  );
};

export default App;