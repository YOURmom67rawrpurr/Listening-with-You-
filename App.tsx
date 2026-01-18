
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Song, Listener, VibeInsight, Reactions, JournalEntry } from './types';
import { MOCK_SONGS, MOCK_COMMENTS } from './constants';
import WorldMap from './components/WorldMap';
import SongPanel from './components/SongPanel';
import InsightCard from './components/InsightCard';
import JournalHub from './components/JournalHub';
import { getVibeInsight } from './services/geminiService';

const NAMES = ["Alex", "Jordan", "Mila", "Kai", "Elena", "Sven", "Yuki", "Amara", "Carlos", "Zoe"];

const App: React.FC = () => {
  const [currentSong, setCurrentSong] = useState<Song>(MOCK_SONGS[0]);
  const [listeners, setListeners] = useState<Listener[]>([]);
  const [insight, setInsight] = useState<VibeInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          setUserLocation({ lat: 40.7128, lng: -74.0060 }); // NYC fallback
        }
      );
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentSong.audioUrl;
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleSyncLink = (url: string) => {
    try {
      // Extract ID from https://open.spotify.com/track/4RscfshS3T1rI9hB8X6E9R?si=...
      const idMatch = url.match(/track\/([a-zA-Z0-9]+)/);
      if (idMatch && idMatch[1]) {
        const newId = idMatch[1];
        // For custom songs, we build a new object. 
        // We'll use a random mock audio and album art placeholder for now since we don't have a lookup API
        const newSong: Song = {
          id: `custom-${newId}`,
          title: "Synced Track",
          artist: "Discovered via Link",
          albumArt: `https://picsum.photos/seed/${newId}/600/600`,
          genre: "New Discoveries",
          origin: "Global Cloud",
          originCoords: { lat: 0, lng: 0 },
          theme: { primary: isVerified ? '#1DB954' : '#f97316', secondary: '#1DB954', background: '#050505' },
          spotifyId: newId,
          audioUrl: 'https://cdn.pixabay.com/audio/2023/10/01/audio_1086209796.mp3' // Generic upbeat fallback
        };
        setCurrentSong(newSong);
        setIsPlaying(true);
      }
    } catch (e) {
      console.error("Failed to parse link", e);
    }
  };

  const generateListeners = useCallback(() => {
    const count = 50 + Math.floor(Math.random() * 50);
    const newListeners: Listener[] = [];

    if (userLocation) {
      newListeners.push({
        id: 'user',
        lat: userLocation.lat,
        lng: userLocation.lng,
        userName: isVerified ? 'Verified Listener' : 'You',
        comment: isPlaying ? 'In the frequency.' : 'Ready to sync.',
        reactions: { heart: 0, brokenHeart: 0, thumbsUp: 0, smile: 0 },
        isUser: true,
        isSpotifyVerified: isVerified,
        timestamp: Date.now(),
        journalEntries: journalEntries.slice(0, 1)
      });
    }

    for (let i = 0; i < count; i++) {
      const id = `listener-${i}-${Date.now()}`;
      const isSpotify = Math.random() > 0.4;
      newListeners.push({
        id,
        lat: (Math.random() * 120) - 60,
        lng: (Math.random() * 300) - 150,
        userName: NAMES[Math.floor(Math.random() * NAMES.length)],
        comment: MOCK_COMMENTS[Math.floor(Math.random() * MOCK_COMMENTS.length)],
        reactions: { heart: 5, brokenHeart: 0, thumbsUp: 3, smile: 4 },
        timestamp: Date.now() - (Math.random() * 300000),
        isSpotifyVerified: isSpotify,
        spotifyProfileUrl: isSpotify ? 'https://open.spotify.com' : undefined,
      });
    }

    setListeners(newListeners);
  }, [userLocation, journalEntries, isPlaying, isVerified]);

  useEffect(() => {
    generateListeners();
    setLoadingInsight(true);
    getVibeInsight(currentSong, 12432).then(data => {
      setInsight(data);
      setLoadingInsight(false);
    });
  }, [currentSong, generateListeners]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050505] font-sans selection:bg-[#1DB954]/30">
      <audio ref={audioRef} loop />

      <div className="absolute inset-0 z-0">
        <WorldMap 
          listeners={listeners} 
          currentSong={currentSong} 
          onReact={() => {}} 
          onFollow={() => {}}
        />
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/70 via-transparent to-black/95 z-10"></div>

      <header className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-20 pointer-events-none">
        <div className="pointer-events-auto">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-700 ${isVerified ? 'bg-[#1DB954] shadow-[#1DB954]/50 scale-110' : 'bg-white/10 ring-1 ring-white/10'}`}>
              <i className={`fa-brands fa-spotify ${isVerified ? 'text-white' : 'text-zinc-500'} text-3xl`}></i>
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-white uppercase flex items-center gap-3">
                Frequency <span className={isVerified ? 'text-[#1DB954]' : 'text-white'}>Sync</span>
                {isVerified && <span className="bg-[#1DB954] text-white text-[9px] px-2 py-0.5 rounded-md font-black animate-pulse shadow-lg">VERIFIED</span>}
              </h1>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Global Listening Network</p>
            </div>
          </div>
        </div>
      </header>

      <main className="absolute inset-0 flex flex-col lg:flex-row items-end lg:items-center justify-between p-6 lg:p-12 z-20 pointer-events-none">
        <div className="pointer-events-auto w-full lg:w-auto">
          <SongPanel 
            currentSong={currentSong} 
            onSelectSong={setCurrentSong} 
            listenerCount={12432}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            isVerified={isVerified}
            onVerify={() => setIsVerified(true)}
            onSyncLink={handleSyncLink}
          />
        </div>

        <div className="pointer-events-auto w-full lg:w-auto self-end flex flex-col gap-6 items-end">
          <InsightCard insight={insight} loading={loadingInsight} />
        </div>
      </main>

      <JournalHub entries={journalEntries} onAddEntry={(t, i) => setJournalEntries([{id: Date.now().toString(), text: t, imageUrl: i, timestamp: Date.now(), userId: 'u'}, ...journalEntries])} isOpen={isJournalOpen} onToggle={() => setIsJournalOpen(!isJournalOpen)} />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1600px] rounded-full blur-[250px] pointer-events-none z-0 opacity-[0.08] transition-all duration-1000"
           style={{ background: `radial-gradient(circle, ${isVerified ? '#1DB954' : currentSong.theme.primary} 0%, transparent 70%)` }}></div>
    </div>
  );
};

export default App;
