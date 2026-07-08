import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar } from 'lucide-react';
import { Milestone } from '../types';

interface MilestoneDetailModalProps {
  isOpen: boolean;
  milestone: Milestone | null;
  onClose: () => void;
}

export default function MilestoneDetailModal({ isOpen, milestone, onClose }: MilestoneDetailModalProps) {
  if (!milestone) return null;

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
            className="fixed inset-x-6 top-[15%] bottom-[15%] md:max-w-md md:mx-auto bg-surface rounded-[32px] shadow-[0_30px_60px_rgba(112,87,101,0.35)] z-[90] overflow-hidden flex flex-col border border-white/30"
          >
            {/* Header image cover if milestone has one */}
            {milestone.image ? (
              <div className="relative h-48 w-full shrink-0 bg-primary-container">
                <img
                  className="w-full h-full object-cover"
                  src={milestone.image}
                  alt={milestone.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/20" />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white hover:bg-black/20 p-2 rounded-full transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="p-6 pb-0 flex justify-end">
                <button
                  onClick={onClose}
                  className="text-on-surface-variant hover:bg-primary-container/20 p-2 rounded-full transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Content body */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2 text-primary font-sans text-xs font-bold tracking-wider uppercase">
                <Calendar className="w-4 h-4" />
                <span>{milestone.date}</span>
              </div>
              
              <h3 className="font-display text-2xl text-primary font-bold">
                {milestone.title}
              </h3>

              <p className="text-on-surface-variant font-sans text-base leading-relaxed italic border-l-2 border-primary/20 pl-3">
                "{milestone.description}"
              </p>

              {milestone.details && (
                <div className="text-on-surface-variant/90 font-sans text-sm leading-relaxed space-y-3 pt-2">
                  <p>{milestone.details}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 shrink-0 border-t border-primary/5 bg-surface-container-low/40 flex justify-center text-xs font-sans text-on-surface-variant/40">
              <span>Handcrafted milestone memory</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
