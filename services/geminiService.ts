import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from "@google/genai";

// Helper to get AI client
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  userMessage: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      })),
      config: {
        systemInstruction: `You are GrowBot, the AI assistant for Grow Boost Digital, a marketing agency for Real Estate. 
      Your tone is professional, persuasive, and helpful. 
      You specialize in: Lead Gen, Social Media, SEO, and Branding for real estate agents and builders.
      Keep answers concise (under 100 words unless asked for more).`
      }
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Chat Error:", error);
    return "I apologize, I'm having trouble connecting to the server right now.";
  }
};

export const generateMarketingImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `Professional real estate marketing image, photorealistic, high quality: ${prompt}`,
      config: {
        numberOfImages: 1,
        aspectRatio: '16:9',
        outputMimeType: 'image/jpeg'
      }
    });

    const base64 = response.generatedImages?.[0]?.image?.imageBytes;
    if (base64) {
      return `data:image/jpeg;base64,${base64}`;
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

export const checkApiKeySelection = async (): Promise<boolean> => {
  if (window.aistudio && window.aistudio.hasSelectedApiKey) {
    return await window.aistudio.hasSelectedApiKey();
  }
  return true; // Fallback if not in specific environment, assume env key works or handled
};

export const promptApiKeySelection = async (): Promise<void> => {
  if (window.aistudio && window.aistudio.openSelectKey) {
    await window.aistudio.openSelectKey();
  }
};

const generateVideoInternal = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY }); 
  
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `Cinematic real estate commercial: ${prompt}, 4k, high luxury, smooth motion`,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5s
    operation = await ai.operations.getVideosOperation({ operation });
  }

  const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (videoUri) {
    // Append key for download
    return `${videoUri}&key=${process.env.API_KEY}`;
  }
  return null;
};

export const generatePromoVideo = async (prompt: string): Promise<string | null> => {
  try {
    // Ensure key is selected for Veo
    const hasKey = await checkApiKeySelection();
    if (!hasKey) {
      await promptApiKeySelection();
      // Removed immediate re-check to prevent race condition error
    }

    try {
      return await generateVideoInternal(prompt);
    } catch (error: any) {
      // Retry once if entity not found (key issue)
      if (error.toString().includes("Requested entity was not found")) {
        console.warn("Key might be missing, prompting again...");
        await promptApiKeySelection();
        return await generateVideoInternal(prompt);
      }
      throw error;
    }

  } catch (error) {
    console.error("Video Gen Error:", error);
    throw error;
  }
};