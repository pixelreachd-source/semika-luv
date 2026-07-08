import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart } from 'lucide-react';
import { FEATURED_STORY_IMAGE } from '../data';

interface StoryDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StoryDetailModal({ isOpen, onClose }: StoryDetailModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[80]"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 25 }}
            className="fixed inset-x-6 top-[10%] bottom-[10%] md:max-w-2xl md:mx-auto bg-surface rounded-[32px] shadow-[0_30px_60px_rgba(112,87,101,0.35)] z-[90] overflow-hidden flex flex-col border border-white/30"
          >
            {/* Header image cover */}
            <div className="relative h-60 md:h-72 w-full shrink-0 bg-primary-container">
              <img
                className="w-full h-full object-cover"
                src={FEATURED_STORY_IMAGE}
                alt="Beach sunset walk"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/30" />
              <button
                onClick={onClose}
                className="absolute top-5 right-5 text-white md:text-on-surface hover:bg-black/20 md:hover:bg-primary-container/30 p-2 rounded-full transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary fill-primary animate-heartbeat" />
                <span className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold bg-white/70 backdrop-blur-md px-3 py-1 rounded-full">
                  Our Sanctuary Diary
                </span>
              </div>
            </div>

            {/* Scrollable content body */}
            <div className="flex-grow overflow-y-auto p-6 md:p-10 space-y-6">
              <h3 className="font-display text-3xl text-primary font-bold">
                The Day We Said Yes
              </h3>

              <div className="space-y-4 font-sans text-on-surface-variant/90 text-base leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-primary">
                  It was a chilly, windswept Saturday evening at twilight. The horizon was thick with sea mist, and we had walked the quiet shoreline for hours, lost in warm laughter and comfortable silences that felt deeper than any words.
                </p>
                <p>
                  We talked about our futures, our silly habits, and the strange, beautiful alignment of the universe that brought us together in 2023. Pratik stopped walking, took both of Semika’s hands, and looked straight into her eyes. Time stood completely still.
                </p>
                <blockquote className="border-l-4 border-primary-container pl-4 italic font-display text-primary text-lg my-6">
                  "Let's build a home out of these moments. Let's make every single day feel like a Sunday morning. Will you walk this journey with me?"
                </blockquote>
                <p>
                  With tears of absolute joy shimmering in the golden glow of the breaking sunset, she smiled, held his hands tighter, and whispered "yes."
                </p>
                <p>
                  This application is our private sanctuary—a living, breathing ledger of the laughter, conversations, and quiet promises we've made since that day. We will hold these digital heartbeats safe, forever.
                </p>
              </div>

              {/* Signature stamp */}
              <div className="pt-8 border-t border-primary/5 flex justify-between items-center text-sm font-sans italic text-on-surface-variant/60">
                <span>Anniversary Date: May 6, 2025</span>
                <span className="font-display text-primary text-base font-semibold">Semika & Pratik</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
