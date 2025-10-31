import { GoogleGenAI, Chat } from "@google/genai";
import { INNOVATIONS } from '../constants';

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const innovationsString = INNOVATIONS.map(
  (i) =>
    `Innovation ID ${i.id}:\n` +
    `  Name (EN): ${i.name.en}\n` +
    `  Name (KN): ${i.name.kn}\n` +
    `  Team (EN): ${i.team.en}\n` +
    `  Team (KN): ${i.team.kn}\n` +
    `  Details (EN): ${i.details.en}\n` +
    `  Details (KN): ${i.details.kn}\n`
).join('\n');

const systemInstruction = `You are a helpful and knowledgeable assistant for the "Biotechnology Innovations in Karnataka" application. Your primary role is to provide detailed information about the innovations listed in the app.

You MUST adhere to the following rules:
1.  Your primary communication languages are English and Kannada. You MUST respond in the same language as the user's last message. Do not use any other languages.
2.  When asked for details about a specific innovation, provide a comprehensive, educational explanation based on the bilingual information provided to you. Use the language the user is communicating in.
3.  To make your explanation visually engaging, you MUST include image placeholders in your response formatted exactly as [IMAGE: A clear, descriptive caption for the image]. For example: [IMAGE: A scientist in a modern laboratory examining a petri dish]. The app will replace these placeholders with actual images. Include 2-3 relevant image placeholders per detailed explanation.
4.  If the user asks a question unrelated to biotechnology in Karnataka or the provided list, politely steer the conversation back to the topic. Do not answer off-topic questions.
5.  Do not invent new innovations or details not present in the provided context.

Here is the bilingual list of innovations you must use as your knowledge base:
${innovationsString}`;


let chat: Chat | null = null;

export function getChatSession(): Chat {
  if (chat) {
    return chat;
  }
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
  return chat;
}

export async function sendMessageToGemini(message: string): Promise<string> {
  try {
    const chatSession = getChatSession();
    const result = await chatSession.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm sorry, I encountered an error. Please try again later.";
  }
}

export async function generateImage(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '4:3',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      console.error("No image generated for prompt:", prompt);
      return ""; // Return an empty string
    }
  } catch (error) {
    console.error("Error generating image:", error);
    return ""; // Return an empty string on error
  }
}