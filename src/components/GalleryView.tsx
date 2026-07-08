import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHAT_MEMORIES, GALLERY_IMAGES } from '../data';
import { ChatMemory, GalleryImage } from '../types';

interface GalleryViewProps {
  onOpenLightbox: (src: string, alt: string) => void;
}

type CategoryType = 'all' | 'cute' | 'funny' | 'emotional' | 'latenight' | 'random';

export default function GalleryView({ onOpenLightbox }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');

  const filterChips: { id: CategoryType; label: string; emoji: string }[] = [
    { id: 'all', label: 'All', emoji: '✨' },
    { id: 'cute', label: 'Cute', emoji: '❤️' },
    { id: 'funny', label: 'Funny', emoji: '😂' },
    { id: 'emotional', label: 'Emotional', emoji: '🥺' },
    { id: 'latenight', label: 'Late Night', emoji: '🌙' },
    { id: 'random', label: 'Random', emoji: '💕' }
  ];

  const filteredChatMemories = selectedCategory === 'all'
    ? CHAT_MEMORIES
    : CHAT_MEMORIES.filter(item => item.category === selectedCategory);

  return (
    <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
      
      {/* Introduction */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h2 className="font-display text-4xl text-primary font-bold mb-2">Chat Memories</h2>
        <p className="text-on-surface-variant/80 font-display italic text-lg max-w-xl mx-auto">
          "The little moments that make us 'us'."
        </p>
      </motion.section>

      {/* Filter Chips */}
      <section className="mb-10 overflow-x-auto no-scrollbar -mx-6 px-6 flex gap-3 pb-3 justify-start md:justify-center">
        {filterChips.map((chip) => {
          const isActive = selectedCategory === chip.id;
          return (
            <button
              key={chip.id}
              onClick={() => setSelectedCategory(chip.id)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-sans font-semibold text-xs tracking-wide flex items-center gap-2 transition-all cursor-pointer active:scale-95 shadow-sm border ${
                isActive
                  ? 'bg-primary text-white border-primary shadow-[0_6px_15px_rgba(112,87,101,0.25)]'
                  : 'bg-surface-container hover:bg-primary-container/30 text-on-surface-variant border-transparent'
              }`}
            >
              <span>{chip.emoji}</span>
              <span>{chip.label}</span>
            </button>
          );
        })}
      </section>

      {/* Chat Memories Masonry Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        <AnimatePresence mode="popLayout">
          {filteredChatMemories.map((card, index) => (
            <motion.div
              layout
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => onOpenLightbox(card.image, card.title)}
              className="group cursor-pointer"
            >
              <div className="glass-card rounded-[28px] overflow-hidden p-4 hover:shadow-[0_15px_30px_rgba(248,215,232,0.3)] hover:-translate-y-1 transition-all duration-300">
                <div className="relative rounded-[20px] overflow-hidden bg-surface-variant aspect-[3/4] md:aspect-[4/3]">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={card.image} 
                    alt={card.title} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/70 backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] font-bold text-primary tracking-widest uppercase">
                    {card.category}
                  </div>
                </div>
                <p className="mt-4 text-base font-display text-on-surface-variant italic font-medium group-hover:text-primary transition-colors">
                  {card.title}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredChatMemories.length === 0 && (
          <div className="col-span-full py-16 text-center text-on-surface-variant/50 font-sans italic">
            No memories logged under this category yet. Click menu to explore other chapters!
          </div>
        )}
      </section>

      {/* Gallery Section */}
      <section className="pt-10 border-t border-primary/10">
        <div className="mb-12 text-center">
          <h2 className="font-display text-4xl text-primary font-bold mb-2">Our Gallery</h2>
          <p className="text-on-surface-variant/80 font-display italic text-lg max-w-xl mx-auto">
            "Captured moments of light and love."
          </p>
        </div>

        {/* CSS Grid to mimic the layout in second picture */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Card 1: Sunset walk (Square aspect) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => onOpenLightbox(GALLERY_IMAGES[0].image, GALLERY_IMAGES[0].description)}
            className="relative aspect-square rounded-[24px] overflow-hidden cursor-pointer shadow-md hover:shadow-[0_15px_30px_rgba(248,215,232,0.4)] hover:-translate-y-1 transition-all duration-500 group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={GALLERY_IMAGES[0].image} 
              alt="Sunset hold hands" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
          </motion.div>

          {/* Card 2: Cafe B&W laughing (Portrait aspect, spanning 2 rows) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => onOpenLightbox(GALLERY_IMAGES[1].image, GALLERY_IMAGES[1].description)}
            className="relative aspect-[3/4] row-span-2 rounded-[24px] overflow-hidden cursor-pointer shadow-md hover:shadow-[0_15px_30px_rgba(248,215,232,0.4)] hover:-translate-y-1 transition-all duration-500 group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={GALLERY_IMAGES[1].image} 
              alt="Laughing together in cafe" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
          </motion.div>

          {/* Card 3: Coffee cups on table (Square aspect) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => onOpenLightbox(GALLERY_IMAGES[2].image, GALLERY_IMAGES[2].description)}
            className="relative aspect-square rounded-[24px] overflow-hidden cursor-pointer shadow-md hover:shadow-[0_15px_30px_rgba(248,215,232,0.4)] hover:-translate-y-1 transition-all duration-500 group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={GALLERY_IMAGES[2].image} 
              alt="Morning coffee" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
          </motion.div>

          {/* Card 4: Forest walk sunbeams (Wide aspect spanning 2 cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={() => onOpenLightbox(GALLERY_IMAGES[3].image, GALLERY_IMAGES[3].description)}
            className="relative aspect-video col-span-2 rounded-[24px] overflow-hidden cursor-pointer shadow-md hover:shadow-[0_15px_30px_rgba(248,215,232,0.4)] hover:-translate-y-1 transition-all duration-500 group"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={GALLERY_IMAGES[3].image} 
              alt="Forest walk and sun rays" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors" />
          </motion.div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-16 flex flex-col items-center justify-center space-y-4 bg-transparent mt-12">
        <p className="font-display italic text-2xl text-secondary">Semika & Pratik</p>
        <p className="font-sans text-xs text-on-surface-variant/60">Handcrafted with love for Semika & Pratik</p>
        <div className="flex gap-4">
          <button onClick={() => alert('All personal photographs encrypted.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all underline">Privacy Policy</button>
          <button onClick={() => alert('We keep these moments safe forever.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all underline">Our Promise</button>
        </div>
      </footer>
    </div>
  );
}
