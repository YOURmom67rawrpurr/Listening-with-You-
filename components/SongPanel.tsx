
import React, { useState } from 'react';
import { Song } from '../types';
import { MOCK_SONGS } from '../constants';

interface SongPanelProps {
  currentSong: Song;
  onSelectSong: (song: Song) => void;
  listenerCount: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  isVerified: boolean;
  onVerify: () => void;
  onSyncLink: (url: string) => void;
}

const SongPanel: React.FC<SongPanelProps> = ({ 
  currentSong, 
  onSelectSong, 
  listenerCount,
  isPlaying,
  onTogglePlay,
  isVerified,
  onVerify,
  onSyncLink
}) => {
  const [pastedUrl, setPastedUrl] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const spotifyLink = `https://open.spotify.com/track/${currentSong.spotifyId}`;

  const handleAuth = () => {
    setIsAuthLoading(true);
    setTimeout(() => {
      onVerify();
      setIsAuthLoading(false);
    }, 1200);
  };

  const handleSync = (e: React.FormEvent) => {
    e.preventDefault();
    if (pastedUrl.includes('spotify.com/track/')) {
      onSyncLink(pastedUrl);
      setPastedUrl('');
    } else {
      alert("Please paste a valid Spotify Track link (e.g., https://open.spotify.com/track/...)");
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full lg:w-96 glass-panel p-7 rounded-[40px] shadow-2xl border-white/10 overflow-hidden transition-all duration-500 relative">
      {/* Visual Connection State */}
      {!isVerified ? (
        <div className="bg-[#1DB954] p-6 rounded-3xl mb-1 flex flex-col items-center text-center shadow-lg shadow-[#1DB954]/20 animate-in fade-in zoom-in duration-500">
           <i className="fa-brands fa-spotify text-white text-4xl mb-3"></i>
           <h3 className="text-white font-black text-lg uppercase tracking-tighter">Sync your Spotify</h3>
           <p className="text-white/80 text-[10px] mt-1 font-bold uppercase leading-tight">Appear as a verified listener and link your global frequency.</p>
           <button 
             onClick={handleAuth}
             disabled={isAuthLoading}
             className="mt-5 bg-white text-black px-8 py-3 rounded-full font-black text-[10px] uppercase hover:scale-105 transition-transform flex items-center gap-2 shadow-xl"
           >
             {isAuthLoading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : <i className="fa-solid fa-link"></i>}
             {isAuthLoading ? 'AUTHORIZING...' : 'CONNECT ACCOUNT'}
           </button>
        </div>
      ) : (
        <div className="w-full py-2 mb-1 bg-[#1DB954]/10 rounded-2xl flex items-center justify-center border border-[#1DB954]/20 animate-in slide-in-from-top-2">
           <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse"></div>
             <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#1DB954]">Spotify Resonance Verified</span>
           </div>
        </div>
      )}

      {/* Album Art & Primary Play Button */}
      <div className="relative group mx-auto">
        <div 
          className={`absolute -inset-6 rounded-full blur-[60px] opacity-40 transition-all duration-1000 ${isPlaying ? 'scale-110' : 'scale-75 opacity-0'}`} 
          style={{ backgroundColor: currentSong.theme.primary }}
        ></div>
        
        <div className="relative w-64 h-64 rounded-[32px] overflow-hidden shadow-2xl z-10 border border-white/10">
          <img 
            src={currentSong.albumArt} 
            alt={currentSong.title} 
            className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-110' : 'scale-100 grayscale-[30%]'}`}
          />
          
          {/* Central Play Overlay */}
          <div 
            onClick={onTogglePlay}
            className={`absolute inset-0 z-20 flex items-center justify-center cursor-pointer transition-all duration-300 ${isPlaying ? 'bg-black/20 opacity-0 group-hover:opacity-100' : 'bg-black/40 opacity-100'}`}
          >
            <div className="w-24 h-24 bg-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center border border-white/30 shadow-2xl transform transition-transform group-hover:scale-110 active:scale-90">
               <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-white text-5xl ${!isPlaying ? 'ml-2' : ''}`}></i>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-black tracking-tighter text-white uppercase truncate">{currentSong.title}</h2>
        <p className="text-zinc-400 text-sm font-bold">{currentSong.artist}</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-[8px] font-black text-zinc-500 uppercase tracking-widest">{currentSong.genre}</span>
          <span className="w-1 h-1 rounded-full bg-zinc-800"></span>
          <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">Origin: {currentSong.origin}</span>
        </div>
      </div>

      {/* Link Input & External Launch */}
      <div className="space-y-3">
        <form onSubmit={handleSync} className="relative group">
          <input 
            type="text"
            value={pastedUrl}
            onChange={(e) => setPastedUrl(e.target.value)}
            placeholder="Paste a Spotify song link to sync..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-[10px] text-white placeholder-zinc-600 focus:outline-none focus:border-[#1DB954]/50 transition-all font-bold pr-16"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1DB954] text-white p-2 rounded-xl text-[10px] font-black hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            SYNC
          </button>
        </form>

        <div className="flex gap-2">
          <button 
            onClick={onTogglePlay}
            className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 ${isPlaying ? 'bg-white text-black' : 'bg-pink-600 text-white'}`}
          >
            <i className={`fa-solid ${isPlaying ? 'fa-stop' : 'fa-play'}`}></i>
            {isPlaying ? 'PAUSE PREVIEW' : 'PLAY PREVIEW'}
          </button>
          <a 
            href={spotifyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-4 bg-[#1DB954] rounded-2xl text-white hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center"
            title="Open Full Song in Spotify App"
          >
            <i className="fa-brands fa-spotify text-lg"></i>
          </a>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-white/5 rounded-3xl border border-white/5">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase font-black text-zinc-500 tracking-widest mb-1">In Resonance</span>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-zinc-700'}`}></div>
            <span className="text-xs font-bold text-zinc-100">{(listenerCount + (isVerified ? 1 : 0)).toLocaleString()} Active</span>
          </div>
        </div>
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
             <div key={i} className="w-8 h-8 rounded-full border-2 border-black overflow-hidden shadow-lg">
               <img src={`https://picsum.photos/seed/face${i+900}/40/40`} className="w-full h-full object-cover" />
             </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[8px] font-black text-white">
            +12K
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongPanel;
