import React from 'react';
import { Heart, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function Header({ onMenuToggle, currentTab, setTab }: HeaderProps) {
  return (
    <header className="fixed top-0 w-full backdrop-blur-[40px] z-50 bg-white/10 border-b border-white/20 shadow-[0_10px_30px_rgba(248,215,232,0.15)]">
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto h-16">
        <button 
          onClick={() => setTab('home')}
          className="flex items-center gap-1.5 text-primary cursor-pointer active:scale-95 transition-transform group"
          id="header-home-btn"
        >
          <Heart 
            className="w-6 h-6 text-primary fill-primary animate-heartbeat group-hover:scale-110 transition-transform" 
          />
        </button>
        
        <h1 
          onClick={() => setTab('home')}
          className="font-display text-2xl font-semibold text-primary tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
          id="header-logo"
        >
          S & P
        </h1>
        
        <button 
          onClick={onMenuToggle}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-primary-container/30 active:scale-95 transition-all text-primary"
          id="header-menu-btn"
          aria-label="Open Sanctuary Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
