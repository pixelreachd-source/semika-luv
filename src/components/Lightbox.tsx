import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
}

export default function Lightbox({ isOpen, onClose, imageSrc, imageAlt }: LightboxProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Main Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            id="lightbox-container"
          >
            {/* Close trigger button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-white/70 hover:text-white hover:bg-white/10 p-2.5 rounded-full transition-all cursor-pointer z-[110]"
              id="lightbox-close-btn"
              aria-label="Close Lightbox"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Image container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
              className="relative max-w-4xl max-h-[75vh] md:max-h-[80vh] overflow-hidden rounded-2xl shadow-2xl flex flex-col items-center bg-zinc-900 border border-white/5"
            >
              <img
                className="max-w-full max-h-[75vh] md:max-h-[80vh] object-contain rounded-2xl"
                src={imageSrc}
                alt={imageAlt}
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Description or label */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="max-w-xl text-center mt-6 px-6"
            >
              <p className="text-white/90 font-display italic text-lg leading-relaxed">
                {imageAlt}
              </p>
              <span className="text-white/40 font-sans text-xs uppercase tracking-widest mt-2 block">
                Semika & Pratik Sanctuary
              </span>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
