import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const session = getChatSession();
    const response: GenerateContentResponse = await session.sendMessage({ message });
    return response.text || "Maaf kijiye, main abhi samajh nahi paaya. Phir se koshish karein?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Internet connection check karein ya thodi der baad try karein.";
  }
};
