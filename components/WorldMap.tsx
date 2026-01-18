
import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { Listener, Song } from '../types';
import { MAP_CONFIG } from '../constants';

interface WorldMapProps {
  listeners: Listener[];
  currentSong: Song;
  onReact: (listenerId: string, reactionType: 'heart' | 'brokenHeart' | 'thumbsUp' | 'smile') => void;
  onFollow: (listenerId: string) => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ listeners, currentSong, onReact, onFollow }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [worldData, setWorldData] = useState<any>(null);
  const [zoomK, setZoomK] = useState(1);

  useEffect(() => {
    fetch(MAP_CONFIG.GEO_JSON_URL)
      .then((res) => res.json())
      .then((data) => setWorldData(data));
  }, []);

  useEffect(() => {
    if (!worldData || !svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    svg.selectAll('*').remove();

    const projection = d3.geoMercator()
      .scale(width / 6.5)
      .translate([width / 2, height / 1.6]);

    const path = d3.geoPath().projection(projection);

    svg.style('background', `radial-gradient(circle at center, ${currentSong.theme.background} 0%, #000 100%)`);

    const mainGroup = svg.append('g').attr('class', 'main-group');

    mainGroup.append('g')
      .selectAll('path')
      .data((topojson.feature(worldData, worldData.objects.countries) as any).features)
      .enter()
      .append('path')
      .attr('d', path as any)
      .attr('fill', '#000') 
      .attr('fill-opacity', 0.4)
      .attr('stroke', '#ffffff') 
      .attr('stroke-width', 1.2) 
      .attr('stroke-opacity', 0.6);

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 25])
      .on('zoom', (event) => {
        mainGroup.attr('transform', event.transform);
        setZoomK(event.transform.k);
      });

    svg.call(zoom);

    const contentGroup = mainGroup.append('g');

    // Origin
    const originCoords = projection([currentSong.originCoords.lng, currentSong.originCoords.lat]);
    if (originCoords) {
      const [ox, oy] = originCoords;
      const originG = contentGroup.append('g').attr('class', 'origin-marker');
      originG.append('circle').attr('cx', ox).attr('cy', oy).attr('r', 25).attr('fill', currentSong.theme.primary).attr('opacity', 0.3);
      originG.append('circle').attr('cx', ox).attr('cy', oy).attr('r', 8).attr('fill', currentSong.theme.primary).attr('stroke', '#fff').attr('stroke-width', 2);
    }

    listeners.forEach((listener) => {
      const coords = projection([listener.lng, listener.lat]);
      if (!coords) return;
      const [lx, ly] = coords;

      const listenerG = contentGroup.append('g').attr('class', 'listener-node');

      if (zoomK < 6) {
        // Pulse for Spotify Verified
        if (listener.isSpotifyVerified) {
          listenerG.append('circle')
            .attr('cx', lx)
            .attr('cy', ly)
            .attr('r', 8)
            .attr('fill', '#1DB954')
            .attr('opacity', 0.4)
            .append('animate')
            .attr('attributeName', 'r')
            .attr('values', '4;10;4')
            .attr('dur', '2s')
            .attr('repeatCount', 'indefinite');
        }

        listenerG.append('circle')
          .attr('cx', lx)
          .attr('cy', ly)
          .attr('r', listener.isUser ? 6 : 3)
          .attr('fill', listener.isSpotifyVerified ? '#1DB954' : (listener.isFollowing ? '#facc15' : currentSong.theme.primary))
          .attr('stroke', '#fff')
          .attr('stroke-width', 0.5);
      } else {
        const cardWidth = 160;
        const cardHeight = 140;
        
        const foreignObject = listenerG.append('foreignObject')
          .attr('x', lx - cardWidth / 2)
          .attr('y', ly - cardHeight / 2)
          .attr('width', cardWidth)
          .attr('height', cardHeight);

        const div = foreignObject.append('xhtml:div')
          .attr('class', `glass-panel rounded-2xl p-3 text-[7px] text-white border ${listener.isSpotifyVerified ? 'border-[#1DB954]/50' : 'border-white/20'} shadow-2xl flex flex-col h-full bg-black/80 backdrop-blur-md`);

        div.html(`
          <div class="flex items-center justify-between gap-2 mb-2 border-b border-white/10 pb-2">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-4 h-4 rounded-full flex-shrink-0 border border-white/20" style="background: ${listener.isSpotifyVerified ? '#1DB954' : currentSong.theme.primary}"></div>
              <span class="font-black truncate uppercase tracking-tighter flex items-center gap-1">
                ${listener.userName}
                ${listener.isSpotifyVerified ? '<i class="fa-brands fa-spotify text-[#1DB954] text-[8px]"></i>' : ''}
              </span>
            </div>
            ${!listener.isUser ? `
              <button onclick="window.dispatchMapFollow('${listener.id}')" class="px-2 py-1 rounded-lg ${listener.isFollowing ? 'bg-yellow-500 text-black' : 'bg-white/10 text-white'} text-[5px] font-black">
                ${listener.isFollowing ? 'FOLLOWING' : '+ FOLLOW'}
              </button>
            ` : ''}
          </div>
          
          <div class="flex-1 overflow-y-auto scrollbar-hide text-[6px] text-zinc-300 italic mb-2 bg-white/5 p-2 rounded-lg">
            "${listener.comment}"
            ${listener.isSpotifyVerified ? `<div class="mt-2 pt-2 border-t border-white/10 text-[#1DB954] font-black uppercase text-[5px]">Verified Spotify Listener</div>` : ''}
          </div>

          <div class="flex justify-between items-center gap-2 mt-2 pt-2 border-t border-white/10">
            <button onclick="window.dispatchMapReaction('${listener.id}', 'heart')">❤️ ${listener.reactions.heart}</button>
            <button onclick="window.dispatchMapReaction('${listener.id}', 'smile')">😊 ${listener.reactions.smile}</button>
            ${listener.spotifyProfileUrl ? `
              <a href="${listener.spotifyProfileUrl}" target="_blank" class="ml-auto text-[#1DB954] hover:scale-110 transition-transform">
                <i class="fa-brands fa-spotify text-[10px]"></i>
              </a>
            ` : ''}
          </div>
        `);
      }
    });

    (window as any).dispatchMapReaction = (id: string, type: any) => onReact(id, type);
    (window as any).dispatchMapFollow = (id: string) => onFollow(id);

  }, [worldData, listeners, currentSong, zoomK]);

  return (
    <div ref={containerRef} className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <svg ref={svgRef} className="block w-full h-full"></svg>
    </div>
  );
};

export default WorldMap;
