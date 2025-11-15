
import React, { useState, useCallback, useMemo } from 'react';
import Login from './pages/Login';
import AvatarCustomizer from './pages/AvatarCustomizer';
import Home from './pages/Home';
import Games from './pages/Games';
import Companion from './pages/Companion';
import Profile from './pages/Profile';
import BottomNav from './components/BottomNav';
import WelcomeModal from './components/WelcomeModal';
import { type AvatarConfig } from './types';
import { AppContext } from './contexts/AppContext';

export type Page = 'home' | 'games' | 'companion' | 'profile';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAvatarSet, setIsAvatarSet] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>({
    shape: 'circle',
    eyes: 'normal',
    mouth: 'smile',
    color: 'bg-blue-400',
  });

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
    setShowWelcome(true);
  }, []);

  const handleAvatarCreation = useCallback((config: AvatarConfig) => {
    setAvatarConfig(config);
    setIsAvatarSet(true);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setIsAvatarSet(false);
    setCurrentPage('home');
  }, []);
  
  const handleEditAvatar = useCallback(() => {
    setIsAvatarSet(false);
  }, []);

  const appContextValue = useMemo(() => ({
    avatarConfig,
    logout: handleLogout,
    editAvatar: handleEditAvatar
  }), [avatarConfig, handleLogout, handleEditAvatar]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'games':
        return <Games />;
      case 'companion':
        return <Companion />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  if (isLoggedIn && showWelcome) {
    return <WelcomeModal onClose={() => setShowWelcome(false)} />;
  }

  if (!isAvatarSet) {
    return <AvatarCustomizer onComplete={handleAvatarCreation} />;
  }

  return (
    <AppContext.Provider value={appContextValue}>
      <div className="h-screen w-screen bg-gray-900 text-white font-sans flex flex-col overflow-hidden max-w-md mx-auto shadow-2xl">
        <main className="flex-grow overflow-y-auto pb-20">
          {renderPage()}
        </main>
        <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </div>
    </AppContext.Provider>
  );
};

export default App;
