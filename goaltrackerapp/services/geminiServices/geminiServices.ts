
import { GoogleGenAI, Type } from "@google/genai";
import { Client, Goal } from "../types";

// Standard initialization as per SDK guidelines: Always use { apiKey: process.env.API_KEY }.
const getAiClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const suggestGoalsForClient = async (client: Client, currentGoals: Goal[]) => {
  const ai = getAiClient();
  const prompt = `
    You are an elite high-performance coach. 
    Client Profile: Name: ${client.name}, Industry: ${client.industry}, Bio: ${client.bio}.
    Current Goals in progress: ${currentGoals.map(g => g.title).join(', ') || 'None'}.
    
    Suggest 3 distinct, high-impact SMART goals. 
    The category MUST be exactly one of: Health, Career, Finance, Personal, Skills.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
            milestones: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "category", "milestones"]
        }
      }
    }
  });

  try {
    // Correctly extracting string output from .text property
    const jsonStr = (response.text || '[]').trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const generateProgressSummary = async (client: Client, goals: Goal[]) => {
  const ai = getAiClient();
  const prompt = `
    Analyze ${client.name}'s progress. 
    Industry: ${client.industry}.
    Current Goals: ${goals.map(g => `${g.title} (${g.progress}% complete, Status: ${g.status})`).join('; ')}.
    
    Provide a professional executive summary. Identify 1 strategic win and 1 area needing immediate focus.
    Keep it encouraging but firm.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  // Access text via the .text property as per guidelines
  return response.text;
};
