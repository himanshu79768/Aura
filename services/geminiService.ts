import { GoogleGenAI } from "@google/genai";
import { JournalEntry } from "../types";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

export const summarizeEntries = async (entries: JournalEntry[]): Promise<string> => {
  if (!ai) {
    return "AI features are currently unavailable. Please configure your API key.";
  }
  
  const model = 'gemini-2.5-flash';

  const promptContent = entries.map(entry => `- "${entry.content}"`).join('\n');
  const fullPrompt = `You are a friendly and helpful assistant named Aura. 
  You provide insightful, encouraging, and concise summaries based on a user's journal entries.
  Based on the following entries from today, please provide a short, compassionate summary (about 2-3 sentences). 
  Focus on the main feelings, recurring themes, and key events mentioned.
  
  Entries:
  ${promptContent}
  
  Summary:`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        temperature: 0.4,
        topP: 0.9,
      }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Could not get a summary from the AI. The service might be temporarily unavailable.");
  }
};
