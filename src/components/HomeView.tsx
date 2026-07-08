import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, MessageSquare, ChevronRight, ArrowRight } from 'lucide-react';
import WebGLBackground from './WebGLBackground';
import FloatingHearts from './FloatingHearts';
import { INITIAL_MILESTONES, HERO_PORTRAIT, FEATURED_STORY_IMAGE } from '../data';
import { Milestone } from '../types';

interface HomeViewProps {
  setTab: (tab: string) => void;
  onOpenMilestoneDetail: (milestone: Milestone) => void;
  onOpenFeaturedStory: () => void;
}

export default function HomeView({ setTab, onOpenMilestoneDetail, onOpenFeaturedStory }: HomeViewProps) {
  const welcomeRef = useRef<HTMLDivElement>(null);

  const scrollToWelcome = () => {
    welcomeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Calculate dynamic days from anniversary.
  // "Since 2023" & "428 days" was the original.
  // Let's set a realistic start date, say, May 1, 2025 to keep it close to 428 days in July 2026, or let's calculate days since May 6, 2025.
  // July 8, 2026 - May 6, 2025 is exactly 428 days! Oh my gosh, that's incredibly precise math!
  const anniversaryDate = new Date('2025-05-06T00:00:00');
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - anniversaryDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Animated WebGL Shader Background */}
        <WebGLBackground />

        {/* Floating Heart Particles */}
        <FloatingHearts />

        {/* Content Overlay */}
        <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-lg">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 1, type: 'spring' }}
            className="mb-8 floating"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute w-28 h-28 rounded-full bg-primary/10 blur-xl animate-pulse" />
              <Heart className="w-20 h-20 text-primary fill-primary animate-heartbeat text-glow relative" />
            </div>
          </motion.div>

          <motion.h2 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-display text-5xl md:text-6xl text-primary font-bold mb-4 tracking-tight leading-tight"
          >
            Semika <span className="inline-block px-1 text-primary-fixed-dim select-none">❤️</span> Pratik
          </motion.h2>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-display italic text-xl text-on-surface-variant/80 mb-10"
          >
            Our little corner of the internet.
          </motion.p>

          <motion.button 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            onClick={scrollToWelcome}
            className="glass-panel px-8 py-4 rounded-full font-sans font-medium text-xs text-primary uppercase tracking-widest shadow-[0_15px_35px_rgba(248,215,232,0.4)] active:scale-95 hover:bg-white/90 hover:border-white/50 border border-white/30 transition-all duration-300 cursor-pointer"
          >
            Explore Our Memories
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 z-20">
          <span className="font-sans text-[10px] uppercase tracking-widest text-primary font-semibold">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* Welcome Section (Bento Grid) */}
      <main ref={welcomeRef} className="max-w-5xl mx-auto px-6 py-20" id="welcome">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Featured Card */}
          <div 
            onClick={onOpenFeaturedStory}
            className="md:col-span-8 group relative overflow-hidden rounded-[30px] h-[400px] shadow-[0_15px_35px_rgba(248,215,232,0.15)] cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${FEATURED_STORY_IMAGE})` }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-10">
              <span className="font-sans text-[10px] text-white/80 font-semibold mb-1.5 uppercase tracking-widest">Featured Story</span>
              <h3 className="font-display text-3xl md:text-4xl text-white font-semibold leading-snug">The Day We Said Yes</h3>
              <p className="text-white/80 font-sans text-sm mt-2 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                A warm sunset walk on the misty shore that changed our lives forever. Tap to read the full journal entry.
              </p>
            </div>
          </div>

          {/* Side Bento Items */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Our Journey counter */}
            <div className="glass-panel p-8 rounded-[30px] flex-1 flex flex-col justify-center items-center text-center group hover:shadow-[0_15px_30px_rgba(248,215,232,0.25)] transition-all duration-300">
              <div className="bg-primary-container/40 p-4 rounded-full text-primary mb-3 group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7" />
              </div>
              <h4 className="font-display text-2xl text-primary font-semibold mb-1">Our Journey</h4>
              <p className="font-sans text-base text-on-surface-variant font-medium">
                {diffDays} days and counting
              </p>
              <span className="text-[11px] text-on-surface-variant/60 font-sans mt-1">Since May 6, 2025</span>
            </div>

            {/* Chat Logs Card */}
            <div 
              onClick={() => setTab('chat')}
              className="bg-primary p-8 rounded-[30px] flex-1 flex flex-col justify-center items-center text-center text-white shadow-[0_15px_35px_rgba(112,87,101,0.25)] cursor-pointer group hover:bg-primary/95 transition-all duration-300"
            >
              <div className="bg-white/10 p-4 rounded-full text-white mb-3 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h4 className="font-display text-2xl font-semibold mb-1">Chat Logs</h4>
              <p className="font-sans text-base text-white/80">Revisit the first "Hi"</p>
              <span className="flex items-center gap-1 text-[11px] text-white/60 font-sans mt-2 group-hover:translate-x-1 transition-transform">
                Browse logs <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Timeline Snippet */}
        <section className="mt-20">
          <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <h2 className="font-display text-3xl text-primary font-semibold">The Milestones</h2>
              <p className="text-on-surface-variant/60 font-sans text-sm">Key chapters in our love story</p>
            </div>
            <button 
              onClick={() => setTab('story')}
              className="text-primary font-sans font-semibold text-xs tracking-wider uppercase flex items-center gap-1 hover:opacity-80 cursor-pointer"
            >
              See Full Story <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex overflow-x-auto pb-8 snap-x no-scrollbar space-x-6 px-2">
            {INITIAL_MILESTONES.map((item) => (
              <div 
                key={item.id} 
                onClick={() => onOpenMilestoneDetail(item)}
                className="flex-shrink-0 w-72 snap-center glass-panel p-6 rounded-3xl relative cursor-pointer group hover:shadow-[0_15px_30px_rgba(248,215,232,0.25)] transition-all duration-300"
              >
                <div className="absolute -top-3 left-8 w-6 h-6 bg-primary rounded-full shadow-[0_0_15px_rgba(112,87,101,0.4)] flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                </div>
                
                {item.image && (
                  <div className="w-full h-32 rounded-2xl overflow-hidden mb-4">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={item.image} 
                      alt={item.title} 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                
                <span className="font-sans text-[10px] text-primary/60 font-semibold uppercase tracking-wider">{item.date}</span>
                <h5 className="font-display text-xl text-primary font-semibold mt-1.5">{item.title}</h5>
                <p className="font-sans text-sm text-on-surface-variant/80 mt-2 leading-relaxed">
                  {item.description}
                </p>
                <span className="text-[11px] text-primary/50 font-sans mt-3 inline-block group-hover:underline">Read journal entry</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sticky Little Notes Preview */}
        <section className="mt-20">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl text-secondary font-semibold">Little Notes</h2>
            <p className="text-on-surface-variant/60 font-sans text-sm italic mt-1">Scribbled bits of love left in the sanctuary</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {/* Note 1 */}
            <div 
              onClick={() => setTab('notes')}
              className="note-card p-6 shadow-xl w-64 h-64 -rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-500 rounded-sm relative cursor-pointer"
            >
              <div className="w-full h-8 mb-2 border-b border-black/5 opacity-20" />
              <p className="font-display text-lg italic text-primary leading-relaxed">
                "Thank you for making every day feel like a Sunday morning. I love you."
              </p>
              <div className="absolute bottom-6 right-6 font-sans font-semibold text-primary/50 text-sm">- S</div>
            </div>

            {/* Note 2 */}
            <div 
              onClick={() => setTab('notes')}
              className="note-card p-6 shadow-xl w-64 h-64 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 rounded-sm relative cursor-pointer"
            >
              <div className="w-full h-8 mb-2 border-b border-black/5 opacity-20" />
              <p className="font-display text-lg italic text-primary leading-relaxed">
                "Can't wait for our next adventure. The world is better with you by my side."
              </p>
              <div className="absolute bottom-6 right-6 font-sans font-semibold text-primary/50 text-sm">- P</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-16 flex flex-col items-center justify-center space-y-4 bg-transparent border-t border-primary/5">
        <p className="font-display italic text-2xl text-secondary">Semika & Pratik</p>
        <p className="font-sans text-xs text-on-surface-variant/60">Handcrafted with love for Semika & Pratik</p>
        <div className="flex space-x-6 mt-2">
          <button onClick={() => alert('Privacy is fully guaranteed in your personal sanctuary.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Privacy Policy</button>
          <span className="text-on-surface-variant/20">•</span>
          <button onClick={() => alert('Our promise: to love, laugh, and celebrate every digital heartbeat.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Our Promise</button>
        </div>
      </footer>
    </div>
  );
}
