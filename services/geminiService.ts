
import { GoogleGenAI, Type } from "@google/genai";
import { Song, VibeInsight } from "../types";

export const getVibeInsight = async (song: Song, listenerCount: number): Promise<VibeInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze the 'vibe' of the song "${song.title}" by ${song.artist}. 
    Currently, there are ${listenerCount} people listening to this song simultaneously across the globe on HarmonyMap.
    
    Provide a poetic and analytical "Vibe Insight" for these listeners. 
    Explain why they are connected by this specific track right now.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: 'A short poetic summary of the current global vibe.' },
            collectiveMood: { type: Type.STRING, description: 'One or two words describing the mood (e.g. Melancholic, Energetic).' },
            connectionStrength: { type: Type.NUMBER, description: 'A score from 1-100 on how deeply the song connects listeners.' },
            globalHotspots: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'Names of 3 cities where this song feels particularly fitting right now.'
            },
          },
          required: ['summary', 'collectiveMood', 'connectionStrength', 'globalHotspots']
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return result as VibeInsight;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "The music flows like a silent river connecting hearts across continents.",
      collectiveMood: "Unified",
      connectionStrength: 85,
      globalHotspots: ["Tokyo", "Berlin", "New York"]
    };
  }
};
