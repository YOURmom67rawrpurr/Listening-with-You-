
import { Song } from './types';

export const MOCK_SONGS: Song[] = [
  {
    id: 'la-la-lost-you',
    title: 'La la lost you',
    artist: 'NIKI',
    albumArt: 'https://picsum.photos/seed/niki/600/600',
    genre: 'R&B',
    origin: 'Las Vegas, NV',
    originCoords: { lat: 36.1716, lng: -115.1391 },
    theme: {
      primary: '#f97316', 
      secondary: '#1DB954',
      background: '#0a0a0f' 
    },
    spotifyId: '4RscfshS3T1rI9hB8X6E9R',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808f3030e.mp3'
  },
  {
    id: 'starboy',
    title: 'Starboy',
    artist: 'The Weeknd',
    albumArt: 'https://picsum.photos/seed/starboy/600/600',
    genre: 'R&B/Soul',
    origin: 'Toronto, Canada',
    originCoords: { lat: 43.6532, lng: -79.3832 },
    theme: {
      primary: '#ef4444',
      secondary: '#1DB954',
      background: '#09090b'
    },
    spotifyId: '7fBv71oPUm6YyU6Zdy09mH',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3'
  },
  {
    id: 'midnight-city',
    title: 'Midnight City',
    artist: 'M83',
    albumArt: 'https://picsum.photos/seed/m83/600/600',
    genre: 'Synth-pop',
    origin: 'Antibes, France',
    originCoords: { lat: 43.5804, lng: 7.1251 },
    theme: {
      primary: '#a855f7',
      secondary: '#1DB954',
      background: '#020617'
    },
    spotifyId: '16Jna686Y39ZpYAnYv6566',
    audioUrl: 'https://cdn.pixabay.com/audio/2024/05/01/audio_4962d3a33a.mp3'
  }
];

export const MOCK_COMMENTS = [
  "This song literally saved my mood today.",
  "Reminds me of that summer in 2019...",
  "The bass line is absolutely incredible.",
  "I could listen to this on repeat forever.",
  "Makes me feel like I'm in a movie scene.",
  "Anyone else listening to this while studying?",
  "This track hits different at 2 AM.",
  "Pure nostalgia. Every time."
];

export const MAP_CONFIG = {
  GEO_JSON_URL: 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'
};
