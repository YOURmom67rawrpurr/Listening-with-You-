
import React, { useState } from 'react';
import { JournalEntry } from '../types';

interface JournalHubProps {
  entries: JournalEntry[];
  onAddEntry: (text: string, imageUrl?: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const JournalHub: React.FC<JournalHubProps> = ({ entries, onAddEntry, isOpen, onToggle }) => {
  const [newText, setNewText] = useState('');
  const [newImage, setNewImage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    onAddEntry(newText, newImage || undefined);
    setNewText('');
    setNewImage('');
  };

  return (
    <>
      <button 
        onClick={onToggle}
        className={`fixed right-6 bottom-24 lg:bottom-12 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${isOpen ? 'bg-zinc-800 rotate-90' : 'bg-white text-black hover:scale-110'}`}
      >
        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-book-open-reader'} text-xl`}></i>
      </button>

      <div className={`fixed top-0 right-0 h-full w-full lg:w-96 glass-panel z-40 transition-transform duration-500 ease-in-out border-l border-white/10 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <header className="mb-8">
            <h2 className="text-2xl font-black text-white flex items-center gap-3">
              <i className="fa-solid fa-feather-pointed text-pink-500"></i>
              MY DIARY
            </h2>
            <p className="text-xs text-zinc-400 mt-1 uppercase tracking-widest font-bold">Shared only with connections</p>
          </header>

          <form onSubmit={handleSubmit} className="mb-8 space-y-4">
            <textarea 
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="How does this song make you feel?"
              className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-pink-500/50 transition-colors resize-none"
            />
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                placeholder="Image URL (optional)"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-pink-500/50"
              />
              <button 
                type="submit"
                className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold hover:bg-pink-500 hover:text-white transition-colors"
              >
                SAVE
              </button>
            </div>
          </form>

          <div className="flex-1 overflow-y-auto pr-2 space-y-6 custom-scrollbar">
            {entries.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-zinc-500 opacity-40">
                <i className="fa-solid fa-mountain-sun text-4xl mb-4"></i>
                <p className="text-xs font-bold uppercase">No memories captured yet</p>
              </div>
            ) : (
              entries.map(entry => (
                <article key={entry.id} className="group animate-in fade-in slide-in-from-right-4">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[10px] text-zinc-500 font-bold">{new Date(entry.timestamp).toLocaleDateString()} • {new Date(entry.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                  {entry.imageUrl && (
                    <img src={entry.imageUrl} className="w-full h-32 object-cover rounded-2xl mb-3 border border-white/5 group-hover:border-pink-500/30 transition-colors" alt="Memory" />
                  )}
                  <p className="text-sm text-zinc-200 leading-relaxed italic">"{entry.text}"</p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default JournalHub;
