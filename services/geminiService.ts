import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { TOOLS } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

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
  if (!apiKey) {
    yield "API Key not found. Please configure the environment variable.";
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
    yield "Sorry, I encountered an error while thinking. Please try again later.";
  }
};
