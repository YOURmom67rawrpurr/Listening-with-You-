
export interface Song {
  id: string;
  title: string;
  artist: string;
  albumArt: string;
  genre: string;
  origin: string;
  originCoords: { lat: number; lng: number };
  theme: {
    primary: string;
    secondary: string;
    background: string;
  };
  spotifyId: string;
  audioUrl: string; // Native playback URL
}

export interface Reactions {
  heart: number;
  brokenHeart: number;
  thumbsUp: number;
  smile: number;
}

export interface JournalEntry {
  id: string;
  text: string;
  imageUrl?: string;
  timestamp: number;
  userId: string;
}

export interface Listener {
  id: string;
  lat: number;
  lng: number;
  userName: string;
  comment?: string;
  reactions: Reactions;
  isUser?: boolean;
  timestamp: number;
  isFollowing?: boolean;
  isSpotifyVerified?: boolean;
  spotifyProfileUrl?: string;
  journalEntries?: JournalEntry[];
}

export interface VibeInsight {
  summary: string;
  collectiveMood: string;
  connectionStrength: number;
  globalHotspots: string[];
}
