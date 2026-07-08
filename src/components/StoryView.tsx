import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Star, Smile, Calendar, CloudMoon, ChevronDown, ChevronUp } from 'lucide-react';
import { CHAPTERS, STORY_TIMELINE } from '../data';

interface StoryViewProps {
  setTab: (tab: string) => void;
}

export default function StoryView({ setTab }: StoryViewProps) {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);

  const toggleMilestone = (id: string) => {
    if (expandedMilestone === id) {
      setExpandedMilestone(null);
    } else {
      setExpandedMilestone(id);
    }
  };

  const getChapterIcon = (iconName: string) => {
    switch (iconName) {
      case 'chat_bubble':
        return <MessageSquare className="w-6 h-6 text-primary" />;
      case 'star':
        return <Star className="w-6 h-6 text-primary" />;
      case 'sentiment_very_satisfied':
        return <Smile className="w-6 h-6 text-primary" />;
      case 'event':
        return <Calendar className="w-6 h-6 text-primary" />;
      case 'nightlight':
        return <CloudMoon className="w-6 h-6 text-primary" />;
      default:
        return <Star className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
      {/* Intro section */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h2 className="font-display text-4xl text-primary font-bold mb-3">Our Journey</h2>
        <p className="text-on-surface-variant/80 font-display italic text-lg max-w-xl mx-auto">
          "A digital sanctuary for every laugh, every word, and every dream we've shared."
        </p>
      </motion.section>

      {/* Chapters */}
      <section className="mb-20">
        <h3 className="font-display text-2xl text-primary font-semibold mb-8 border-b border-primary/10 pb-2">
          The Chapters
        </h3>
        
        <div className="space-y-6">
          {CHAPTERS.map((chapter, index) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-[24px] shadow-[0_15px_35px_rgba(248,215,232,0.15)] hover:shadow-[0_20px_40px_rgba(248,215,232,0.25)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary-container p-3 rounded-full text-primary">
                  {getChapterIcon(chapter.icon)}
                </div>
                <h4 className="font-display text-xl md:text-2xl text-primary font-semibold">
                  {chapter.title}
                </h4>
              </div>
              
              <p className="text-on-surface-variant font-sans text-base leading-relaxed">
                {chapter.description}
              </p>
              
              {chapter.image && (
                <div className="mt-6 w-full h-44 rounded-2xl overflow-hidden shadow-sm">
                  <img 
                    className="w-full h-full object-cover" 
                    src={chapter.image} 
                    alt={chapter.title} 
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Accordion Milestones */}
      <section className="py-12 relative">
        <h3 className="font-display text-3xl text-primary font-semibold mb-12 text-center">
          The Milestones
        </h3>
        
        <div className="relative max-w-xl mx-auto">
          {/* Vertical central lavender line */}
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary/10 via-primary/50 to-primary/10" />
          
          <div className="space-y-6">
            {STORY_TIMELINE.map((milestone) => {
              const isExpanded = expandedMilestone === milestone.id;
              return (
                <div key={milestone.id} className="relative pl-14 md:pl-16 group">
                  {/* Glowing dot on the timeline */}
                  <div className="absolute left-[21px] top-5 w-3 h-3 bg-primary rounded-full shadow-[0_0_12px_rgba(112,87,101,0.6)] z-10 group-hover:scale-125 transition-transform" />
                  
                  <div 
                    onClick={() => toggleMilestone(milestone.id)}
                    className="glass-card p-5 rounded-2xl cursor-pointer hover:shadow-[0_8px_25px_rgba(248,215,232,0.2)] transition-all border border-white/40"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-sans text-[11px] text-primary/60 font-semibold uppercase tracking-wider block">
                          {milestone.date}
                        </span>
                        <span className="font-display text-lg font-semibold text-primary mt-1 inline-block">
                          {milestone.title}
                        </span>
                      </div>
                      <div className="text-primary hover:bg-primary-container/30 p-1.5 rounded-full transition-colors">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                    
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="text-on-surface-variant font-sans text-sm border-t border-primary/10 pt-4 mt-4 leading-relaxed">
                            {milestone.summary}
                          </p>
                          {milestone.image && (
                            <div className="mt-4 h-48 rounded-xl overflow-hidden shadow-sm">
                              <img 
                                className="w-full h-full object-cover" 
                                src={milestone.image} 
                                alt={milestone.title} 
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Decorative Sticky Notes Preview */}
      <section className="py-12 mt-12 border-t border-primary/5">
        <h3 className="font-display italic text-2xl text-secondary text-center mb-8">
          Little Notes
        </h3>
        
        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
          <div 
            onClick={() => setTab('notes')}
            className="bg-[#F5F5DC] p-5 shadow-lg -rotate-2 rounded-sm cursor-pointer hover:rotate-0 hover:scale-105 transition-all duration-300 text-center"
          >
            <p className="font-display text-sm italic text-primary leading-relaxed">
              "Don't forget how much I love your smile."
            </p>
            <span className="block mt-4 text-xs font-sans text-primary/40">- S</span>
          </div>
          <div 
            onClick={() => setTab('notes')}
            className="bg-[#F5F5DC] p-5 shadow-lg rotate-3 rounded-sm cursor-pointer hover:rotate-0 hover:scale-105 transition-all duration-300 text-center"
          >
            <p className="font-display text-sm italic text-primary leading-relaxed">
              "I'm so lucky to have you in my life, Pratik."
            </p>
            <span className="block mt-4 text-xs font-sans text-primary/40">- S</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-center space-y-4 pt-16 bg-transparent pb-16">
        <p className="font-display italic text-xl text-secondary">Handcrafted with love for Semika & Pratik</p>
        <div className="flex gap-4">
          <button onClick={() => alert('Anniversary established May 6, 2025.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Privacy Policy</button>
          <span className="text-on-surface-variant/20">•</span>
          <button onClick={() => alert('Forever is just the beginning.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Our Promise</button>
        </div>
      </footer>
    </div>
  );
}
