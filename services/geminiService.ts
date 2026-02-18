import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Ideally this should be handled in a context or custom hook for better lifecycle management,
// but for this service file, we instantiate it if the key exists.
const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const streamCourseAssistance = async function* (
  topic: string,
  userQuestion: string
) {
  if (!ai) {
    yield "I'm sorry, but the AI Study Assistant is currently unavailable (API Key missing).";
    return;
  }

  const systemInstruction = `You are an expert academic tutor specializing in ${topic}. 
  Your goal is to help students understand complex concepts, analyze texts, and improve their critical thinking.
  Keep responses concise, encouraging, and academically rigorous but accessible.
  If the user asks about the course schedule or grades, politely remind them you are a study assistant.`;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on simple queries
      },
    });

    const responseStream = await chat.sendMessageStream({ message: userQuestion });

    for await (const chunk of responseStream) {
       // chunk is GenerateContentResponse
       if (chunk.text) {
         yield chunk.text;
       }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    yield "I encountered an error while processing your request. Please try again later.";
  }
};
