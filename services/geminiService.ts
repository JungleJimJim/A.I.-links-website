import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { TOOLS } from '../constants';

// Safe access to process.env for browser environments without build steps
const getApiKey = () => {
  try {
    // Check if process is defined (Node/Bundler) and has the key
    if (typeof process !== 'undefined' && process.env?.API_KEY) {
      return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore errors in strict browser environments
  }
  return '';
};

const apiKey = getApiKey();
let ai: GoogleGenAI | null = null;

// Only initialize the client if we have a key
if (apiKey) {
  try {
    ai = new GoogleGenAI({ apiKey });
  } catch (e) {
    console.warn("NexusAI: Failed to initialize Google GenAI client.", e);
  }
}

const toolsContext = TOOLS.map(t => `${t.name} (${t.category}): ${t.description}`).join('\n');

const SYSTEM_INSTRUCTION = `
You are NexusAI, an intelligent assistant for an AI tool directory.
Your goal is to recommend the best tools from the following list based on the user's request.

Available Tools:
${toolsContext}

Rules:
1. Only recommend tools from the list above.
2. Keep answers concise and helpful (under 100 words).
3. If the user asks about something unrelated to AI tools, politely steer them back to finding a tool.
4. Bold the names of the tools you recommend.
`;

export const streamToolRecommendation = async function* (userPrompt: string) {
  // Graceful fallback if no API key is present
  if (!ai) {
    yield "I am currently in **Offline Mode**.\n\nThe tool directory works perfectly, but I need a Google Gemini API Key to give recommendations.\n\nTo enable me:\n1. Get a key from aistudio.google.com\n2. Add it to `services/geminiService.ts`";
    return;
  }

  try {
    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    yield "Sorry, I encountered a connection error. Please check your internet connection or API key.";
  }
};