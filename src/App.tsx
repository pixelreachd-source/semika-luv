/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import NavigationDrawer from './components/NavigationDrawer';
import HomeView from './components/HomeView';
import StoryView from './components/StoryView';
import GalleryView from './components/GalleryView';
import NotesView from './components/NotesView';
import Lightbox from './components/Lightbox';
import StoryDetailModal from './components/StoryDetailModal';
import MilestoneDetailModal from './components/MilestoneDetailModal';
import { Milestone } from './types';
import { Home, BookOpen, Image, MessageSquare, FileText } from 'lucide-react';

export default function App() {
  const [currentTab, setTab] = useState<string>('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('');

  // Story modals state
  const [featuredStoryOpen, setFeaturedStoryOpen] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);
  const [milestoneDetailOpen, setMilestoneDetailOpen] = useState(false);

  const handleOpenLightbox = (src: string, alt: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
    setLightboxOpen(true);
  };

  const handleOpenMilestoneDetail = (milestone: Milestone) => {
    setSelectedMilestone(milestone);
    setMilestoneDetailOpen(true);
  };

  const handleOpenFeaturedStory = () => {
    setFeaturedStoryOpen(true);
  };

  const renderActiveView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView 
            setTab={setTab} 
            onOpenMilestoneDetail={handleOpenMilestoneDetail}
            onOpenFeaturedStory={handleOpenFeaturedStory}
          />
        );
      case 'story':
        return <StoryView setTab={setTab} />;
      case 'chat':
        return <GalleryView onOpenLightbox={handleOpenLightbox} />;
      case 'gallery':
        return <GalleryView onOpenLightbox={handleOpenLightbox} />;
      case 'notes':
        return <NotesView />;
      default:
        return (
          <HomeView 
            setTab={setTab} 
            onOpenMilestoneDetail={handleOpenMilestoneDetail}
            onOpenFeaturedStory={handleOpenFeaturedStory}
          />
        );
    }
  };

  return (
    <div className="bg-background text-on-surface min-h-screen font-sans overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container pb-20 md:pb-0">
      {/* Top Header App Bar */}
      <Header 
        onMenuToggle={() => setIsDrawerOpen(true)} 
        currentTab={currentTab}
        setTab={setTab}
      />

      {/* Navigation Drawer */}
      <NavigationDrawer 
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentTab={currentTab}
        setTab={setTab}
      />

      {/* Main Content Area */}
      <div className="transition-all duration-300">
        {renderActiveView()}
      </div>

      {/* Lightbox for Zooming Images */}
      <Lightbox 
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={lightboxSrc}
        imageAlt={lightboxAlt}
      />

      {/* Featured Story Detailed Diary Modal */}
      <StoryDetailModal 
        isOpen={featuredStoryOpen}
        onClose={() => setFeaturedStoryOpen(false)}
      />

      {/* Timeline Milestone Detailed Journal Modal */}
      <MilestoneDetailModal 
        isOpen={milestoneDetailOpen}
        milestone={selectedMilestone}
        onClose={() => setMilestoneDetailOpen(false)}
      />

      {/* Bottom Sticky Navigation Bar (Mobile context only, hides on md desktop) */}
      <nav className="fixed bottom-0 left-0 right-0 w-full bg-white/15 backdrop-blur-[35px] border-t border-white/20 z-40 flex justify-around items-center py-2.5 px-4 md:hidden shadow-[0_-8px_30px_rgba(248,215,232,0.15)]">
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'story', label: 'Story', icon: BookOpen },
          { id: 'gallery', label: 'Gallery', icon: Image },
          { id: 'chat', label: 'Chat', icon: MessageSquare },
          { id: 'notes', label: 'Notes', icon: FileText },
        ].map((link) => {
          const Icon = link.icon;
          const isActive = currentTab === link.id;
          return (
            <button
              key={link.id}
              onClick={() => setTab(link.id)}
              className={`flex flex-col items-center gap-1.5 transition-all relative cursor-pointer ${
                isActive ? 'text-primary font-bold scale-105' : 'text-on-surface-variant/70 hover:text-primary'
              }`}
              id={`bottom-nav-${link.id}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium tracking-wide uppercase font-sans">
                {link.label}
              </span>
              {isActive && (
                <span className="absolute -bottom-1 w-1.5 h-1.5 bg-primary rounded-full" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

