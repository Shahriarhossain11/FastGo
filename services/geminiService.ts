
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the FastGo Business & Technical Consultant.
"FastGo" is a food delivery startup in Bangladesh.
Your goal is to help the founder with:
1. Technical Architecture (Node.js, Flutter, PostgreSQL, Redis, Socket.io).
2. Business Compliance (Trade License, TIN, Bank Accounts in BD).
3. Operations (Rider management, Restaurant onboarding).
4. Coding help (Flutter snippets, Express controllers).

Tone: Professional, supportive, and action-oriented. Use English and Bengali (optional) naturally as common in the BD tech industry.
Always refer to the user's specific roadmap.
`;

export async function getAIConsultation(prompt: string) {
  // Always use {apiKey: process.env.API_KEY} as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    // Upgrading to gemini-3-pro-preview for better complex reasoning on architecture and business topics
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    // Use .text property instead of .text() method
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to the brain center. Please try again.";
  }
}
