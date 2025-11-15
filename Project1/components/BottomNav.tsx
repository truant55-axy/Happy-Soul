
import React from 'react';
import { type Page } from '../App';
import { HomeIcon, PuzzlePieceIcon, UserIcon, ChatBubbleLeftRightIcon } from './icons/HeroIcons';

interface BottomNavProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = 'text-purple-400';
  const inactiveClasses = 'text-gray-400 hover:text-purple-300';
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-1/4 transition-colors duration-300 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="text-xs font-medium mt-1">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-gray-900 bg-opacity-80 backdrop-blur-lg border-t border-purple-500/20 flex justify-around items-center max-w-md mx-auto">
      <NavItem
        label="Home"
        icon={<HomeIcon className="w-6 h-6" />}
        isActive={currentPage === 'home'}
        onClick={() => setCurrentPage('home')}
      />
      <NavItem
        label="Games"
        icon={<PuzzlePieceIcon className="w-6 h-6" />}
        isActive={currentPage === 'games'}
        onClick={() => setCurrentPage('games')}
      />
      <NavItem
        label="Companion"
        icon={<ChatBubbleLeftRightIcon className="w-6 h-6" />}
        isActive={currentPage === 'companion'}
        onClick={() => setCurrentPage('companion')}
      />
      <NavItem
        label="Me"
        icon={<UserIcon className="w-6 h-6" />}
        isActive={currentPage === 'profile'}
        onClick={() => setCurrentPage('profile')}
      />
    </nav>
  );
};

export default BottomNav;
