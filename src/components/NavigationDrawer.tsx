import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, MessageSquare, Image, FileText, X } from 'lucide-react';
import { DRAWER_PROFILE } from '../data';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function NavigationDrawer({ isOpen, onClose, currentTab, setTab }: NavigationDrawerProps) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'story', label: 'Our Story', icon: BookOpen },
    { id: 'chat', label: 'Chat Memories', icon: MessageSquare },
    { id: 'gallery', label: 'Our Gallery', icon: Image },
    { id: 'notes', label: 'Little Notes', icon: FileText },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            id="drawer-overlay"
          />

          {/* Drawer content sliding in from right */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 h-screen bg-surface-container-low/95 backdrop-blur-xl rounded-l-2xl shadow-[0_20px_50px_rgba(248,215,232,0.4)] flex flex-col py-8 z-[70] border-l border-white/20"
            id="nav-drawer"
          >
            {/* Profile Section */}
            <div className="flex flex-col items-center mb-8 px-6 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-primary-container shadow-md">
                <img 
                  className="w-full h-full object-cover" 
                  src={DRAWER_PROFILE} 
                  alt="Semika & Pratik" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary">Semika & Pratik</h3>
              <span className="font-sans text-xs text-on-surface-variant/70 tracking-wider uppercase mt-1">Since 2023</span>
            </div>

            {/* Navigation links */}
            <nav className="flex-grow flex flex-col gap-1.5 px-4">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setTab(item.id);
                      onClose();
                    }}
                    className={`flex items-center gap-4 px-6 py-3.5 rounded-full text-left font-sans text-base transition-all cursor-pointer ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container font-semibold shadow-[0_4px_12px_rgba(248,215,232,0.4)]'
                        : 'text-on-surface-variant hover:bg-white/40 hover:translate-x-1'
                    }`}
                    id={`drawer-link-${item.id}`}
                  >
                    <IconComponent className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-on-surface-variant/75'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Footer Close Button */}
            <div className="px-6 pt-4 border-t border-primary/10 flex flex-col items-center gap-3">
              <button
                onClick={onClose}
                className="flex items-center gap-2 justify-center w-full py-2.5 rounded-full border border-primary/20 text-primary font-sans font-medium text-sm tracking-wider uppercase hover:bg-primary/5 active:scale-95 transition-all cursor-pointer"
                id="close-drawer-btn"
              >
                <X className="w-4 h-4" />
                <span>Close Sanctuary</span>
              </button>
              <span className="text-[10px] text-on-surface-variant/50">Handcrafted with love</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
