import { GoogleGenAI, Chat, GenerateContentResponse, Type } from "@google/genai";
import { DesignIdea } from "../types";

// Ensure API Key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

/**
 * Generates an image based on a prompt and aspect ratio.
 * Uses gemini-2.5-flash-image for standard generation.
 */
export const generateImage = async (prompt: string, aspectRatio: '1:1' | '16:9'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio
        }
      }
    });

    // Extract image from response parts
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const base64Data = part.inlineData.data;
          // Assuming PNG based on typical output, but could check mimeType if provided
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${base64Data}`;
        }
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
};

/**
 * Generates 4 unique design ideas and prompts.
 */
export const generateDesignIdeas = async (topic: string, type: 'logo' | 'thumbnail'): Promise<DesignIdea[]> => {
  try {
    const prompt = `You are TN Ruler AI. The user wants a ${type} for: "${topic}". 
    Create 4 unique, distinct, and creative design concepts.
    For each concept, provide:
    1. A catchy Title.
    2. A friendly Description of the idea.
    3. A precise, high-quality Image Generation Prompt.
    
    Return the result as a JSON array.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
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
              imagePrompt: { type: Type.STRING },
            },
            required: ["title", "description", "imagePrompt"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as DesignIdea[];
  } catch (error) {
    console.error("Design ideas error:", error);
    // Fallback if JSON fails
    return [];
  }
};

/**
 * Generates text tips specifically for Free Fire based on device and sensitivity.
 */
export const generateGamingTips = async (topic: string, device: string = 'Unknown', sensitivity: string = 'Default'): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are TN Ruler AI, an elite Free Fire coach.
      The user is playing on a "${device}" with current sensitivity settings: "${sensitivity}".
      Provide detailed, actionable, and pro-level tips for the following topic: "${topic}".
      
      Tailor your advice specifically to their device (consider screen size, touch sampling, performance) and their sensitivity.
      Use friendly gaming terminology.`,
    });
    return response.text || "No tips generated.";
  } catch (error) {
    console.error("Tips generation error:", error);
    throw error;
  }
};

/**
 * Chat instance for Tech Support.
 */
let chatSession: Chat | null = null;

export const initTechChat = () => {
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "You are TN Ruler AI, a smart and friendly tech assistant. You specialize in answering tech questions in a simple, easy-to-understand way for gamers. Avoid overly complex jargon unless you explain it. Be helpful, cool, and direct.",
    },
  });
};

/**
 * Sends a message to the tech support chat and yields chunks for streaming.
 */
export const sendTechMessageStream = async function* (message: string) {
  if (!chatSession) {
    initTechChat();
  }

  if (!chatSession) {
      throw new Error("Failed to initialize chat session");
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    
    for await (const chunk of result) {
       const c = chunk as GenerateContentResponse;
       if (c.text) {
         yield c.text;
       }
    }
  } catch (error) {
    console.error("Chat error:", error);
    yield "Error: TN Ruler AI connection unstable. Retrying...";
  }
};