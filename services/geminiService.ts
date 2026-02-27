
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateWeeklyMenu = async (preferences: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a healthy hostel mess menu for 7 days (Monday to Sunday) for four meals (Breakfast, Lunch, Snacks, Dinner). 
    Preferences/Constraints: ${preferences}. Return the menu as a JSON array of objects with fields: day, meal, dish, calories.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            meal: { type: Type.STRING },
            dish: { type: Type.STRING },
            calories: { type: Type.NUMBER }
          },
          required: ["day", "meal", "dish", "calories"]
        }
      }
    }
  });

  return JSON.parse(response.text || '[]');
};

export const analyzeFeedback = async (feedbacks: any[]) => {
  const feedbackText = feedbacks.map(f => `[${f.category}] ${f.comment} (${f.rating}/5)`).join('\n');
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following hostel mess feedback and provide a concise summary including: 
    1. Overall sentiment.
    2. Key areas of improvement.
    3. Suggested action plan.
    Feedback:
    ${feedbackText}`,
  });

  return response.text;
};
