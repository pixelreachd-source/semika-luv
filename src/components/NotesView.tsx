import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pin, Heart, Plus, Send, X, Trash2 } from 'lucide-react';
import { INITIAL_NOTES, DECORATIVE_HANDS } from '../data';
import { Note } from '../types';

export default function NotesView() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newAuthor, setNewAuthor] = useState<'S' | 'P'>('S');

  // Load from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('sp_notes');
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (e) {
        setNotes(INITIAL_NOTES);
      }
    } else {
      setNotes(INITIAL_NOTES);
    }
  }, []);

  // Save to localStorage whenever notes change
  const saveNotes = (updatedNotes: Note[]) => {
    setNotes(updatedNotes);
    localStorage.setItem('sp_notes', JSON.stringify(updatedNotes));
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    // Generate random rotation between -4 and 4 degrees
    const randomRotation = (Math.random() * 8) - 4;

    const newNote: Note = {
      id: 'n_' + Date.now(),
      content: newContent,
      author: newAuthor,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      rotation: randomRotation
    };

    const updatedNotes = [newNote, ...notes];
    saveNotes(updatedNotes);
    
    // Reset state
    setNewContent('');
    setIsAddingNote(false);
  };

  const handleDeleteNote = (id: string) => {
    if (confirm('Are you sure you want to delete this love note from your sanctuary?')) {
      const filtered = notes.filter(n => n.id !== id);
      saveNotes(filtered);
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-3xl mx-auto relative">
      
      {/* Background ambient decor */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-secondary-container/20 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <section className="mb-12 text-center">
        <h2 className="font-display text-4xl text-primary font-bold mb-2">Little Notes</h2>
        <p className="text-on-surface-variant/80 font-sans italic text-base">
          "Every word a heartbeat."
        </p>
      </section>

      {/* Button to compose note */}
      <div className="flex justify-center mb-10">
        <button
          onClick={() => setIsAddingNote(true)}
          className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs tracking-wider uppercase rounded-full shadow-[0_8px_20px_rgba(112,87,101,0.25)] active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Write Love Note</span>
        </button>
      </div>

      {/* Add Note Modal overlay */}
      <AnimatePresence>
        {isAddingNote && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingNote(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[80]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-6 top-[20%] md:max-w-md md:mx-auto bg-surface-container-low p-6 rounded-3xl shadow-[0_20px_40px_rgba(112,87,101,0.3)] z-[90] border border-white/20"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display text-xl font-bold text-primary">Scribble a Note</h3>
                <button 
                  onClick={() => setIsAddingNote(false)}
                  className="text-on-surface-variant/70 hover:text-primary p-1 rounded-full hover:bg-primary-container/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddNote} className="space-y-4">
                {/* Author switch */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">From Whom:</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setNewAuthor('S')}
                      className={`flex-1 py-2.5 rounded-xl font-sans font-bold text-sm tracking-wide border transition-all cursor-pointer ${
                        newAuthor === 'S'
                          ? 'bg-primary-container text-on-primary-container border-primary/30 shadow-sm'
                          : 'bg-white/40 text-on-surface-variant border-transparent'
                      }`}
                    >
                      Semika (S)
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewAuthor('P')}
                      className={`flex-1 py-2.5 rounded-xl font-sans font-bold text-sm tracking-wide border transition-all cursor-pointer ${
                        newAuthor === 'P'
                          ? 'bg-primary-container text-on-primary-container border-primary/30 shadow-sm'
                          : 'bg-white/40 text-on-surface-variant border-transparent'
                      }`}
                    >
                      Pratik (P)
                    </button>
                  </div>
                </div>

                {/* Content text */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant/80 uppercase tracking-wider">Your Message:</label>
                  <textarea
                    required
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Type something sweet..."
                    className="w-full h-32 p-3 bg-white/70 border border-primary/10 rounded-2xl font-display text-base italic text-primary focus:ring-1 focus:ring-primary focus:border-primary placeholder-primary/40 resize-none outline-none"
                    maxLength={150}
                  />
                  <span className="text-[10px] text-right text-on-surface-variant/60 block font-sans">
                    Max 150 characters
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-primary/95 text-white font-sans font-bold text-sm uppercase tracking-widest rounded-2xl shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Pin to Board</span>
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Grid of Notes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <AnimatePresence mode="popLayout">
          {notes.map((note) => (
            <motion.div
              layout
              key={note.id}
              initial={{ opacity: 0, scale: 0.9, rotate: note.rotation || 0 }}
              animate={{ opacity: 1, scale: 1, rotate: note.rotation || 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="note-card p-6 rounded-lg shadow-md hover:scale-105 hover:rotate-0 hover:shadow-[0_15px_30px_rgba(248,215,232,0.35)] hover:z-10 transition-all duration-300 relative group"
            >
              {/* Pushpin decor */}
              <Pin className="w-5 h-5 text-primary/30 absolute top-3 right-3 transform rotate-45" />

              <div className="w-full h-8 mb-2 border-b border-black/5 opacity-10" />

              <p className="font-display text-lg italic text-primary leading-relaxed pr-2">
                "{note.content}"
              </p>

              <div className="mt-8 flex justify-between items-center">
                {/* Delete option on hover */}
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-full hover:bg-red-50 text-red-500 hover:text-red-700 transition-all cursor-pointer"
                  title="Remove note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                
                <span className="font-sans font-semibold text-primary/50 text-sm">
                  — {note.author}.
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Decorative Image Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[28px] aspect-square shadow-xl group max-w-md mx-auto"
      >
        <img 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={DECORATIVE_HANDS} 
          alt="Hands gently holding" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent flex items-end p-6 md:p-8" />
        <div className="absolute bottom-6 left-6 flex items-center gap-2">
          <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
          <span className="text-white font-display text-xl italic tracking-wide">Always.</span>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="w-full py-16 bg-transparent flex flex-col items-center justify-center space-y-4 mt-12">
        <div className="flex items-center space-x-2 text-primary">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider">Made with</p>
          <Heart className="w-4 h-4 fill-primary animate-heartbeat" />
          <p className="font-sans text-xs font-semibold uppercase tracking-wider">by Pratik for Semika</p>
        </div>
        
        <div className="flex space-x-4">
          <button onClick={() => alert('Encrypted end-to-end.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Privacy Policy</button>
          <span className="text-on-surface-variant/20">•</span>
          <button onClick={() => alert('Promises are written in hearts.')} className="font-sans text-xs text-on-surface-variant/50 hover:text-primary transition-all">Our Promise</button>
        </div>
        
        <p className="font-display italic text-lg text-secondary">Handcrafted with love for Semika & Pratik</p>
      </footer>
    </div>
  );
}
