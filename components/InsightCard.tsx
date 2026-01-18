
import React from 'react';
import { VibeInsight } from '../types';

interface InsightCardProps {
  insight: VibeInsight | null;
  loading: boolean;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, loading }) => {
  if (loading) {
    return (
      <div className="glass-panel p-6 rounded-3xl w-full max-w-lg space-y-4 animate-pulse">
        <div className="h-4 bg-white/10 rounded w-3/4"></div>
        <div className="h-20 bg-white/10 rounded"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 bg-white/10 rounded"></div>
          <div className="h-10 bg-white/10 rounded"></div>
        </div>
      </div>
    );
  }

  if (!insight) return null;

  return (
    <div className="glass-panel p-6 rounded-3xl w-full max-w-lg shadow-2xl transition-all hover:border-blue-500/30">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <i className="fa-solid fa-sparkles text-blue-400"></i>
          The Shared Vibe
        </h3>
        <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold uppercase">
          {insight.collectiveMood}
        </div>
      </div>
      
      <p className="text-zinc-300 leading-relaxed mb-6 italic">
        "{insight.summary}"
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-white/5 rounded-2xl">
          <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Frequency Sync</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-pink-500" 
                style={{ width: `${insight.connectionStrength}%` }}
              ></div>
            </div>
            <span className="text-xs font-bold">{insight.connectionStrength}%</span>
          </div>
        </div>
        <div className="p-3 bg-white/5 rounded-2xl">
          <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Active Resonance</p>
          <div className="flex flex-wrap gap-1">
            {insight.globalHotspots.map(city => (
              <span key={city} className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-zinc-300">
                {city}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
