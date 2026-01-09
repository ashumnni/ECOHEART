
import { GoogleGenAI, Modality } from "@google/genai";

const NGO_CONTEXT = `
You are the EcoHeart Global Assistant. 
EcoHeart Global is a high-tech non-profit organization focused on verified planetary restoration.
Our key areas:
1. Reforestation: AI-monitored planting.
2. Water Security: IoT-enabled solar wells.
3. Eco-Governance: Transparent fund allocation.

Your tone: Intellectual, visionary, and technical.
Always cite your sources with URLs when providing grounding info.
`;

export const getGeminiAssistantResponse = async (userPrompt: string, location?: { latitude: number; longitude: number }) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    // Use gemini-2.5-flash for Maps grounding as specified in the guidelines.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: NGO_CONTEXT,
        tools: [{ googleMaps: {} }, { googleSearch: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: location
          }
        },
        temperature: 0.7,
      },
    });
    
    // Correct access to the text property as per documentation.
    let text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    return { text, groundingChunks };
  } catch (error) {
    console.error("Gemini Assistant Error:", error);
    return { text: "Uplink interrupted. Retrying synchronization...", groundingChunks: [] };
  }
};

export const getDailyEcoBriefing = async () => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a 3-bullet point 'Daily Planet Briefing'. Focus on one major reforestation win, one climate tech breakthrough, and one urgent area needing donor attention. Keep it punchy and high-end.",
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.5,
      },
    });
    return response.text;
  } catch (error) {
    return "Briefing offline. Satellite recalibrating.";
  }
};

export const fetchRegionStatus = async (region: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const prompt = `Provide a real-time summary of the environmental status, recent news, and reforestation progress in ${region}. Include specific statistics if available and provide source URLs.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
      },
    });
    
    return {
      text: response.text,
      grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks
    };
  } catch (error) {
    console.error("Fetch Region Status Error:", error);
    return null;
  }
};

export const generateImpactArt = async (cause: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const prompt = `A beautiful, high-quality artistic digital painting representing environmental impact: ${cause}. Style: ethereal, vibrant, heart-shaped nature elements, professional NGO branding style.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    return null;
  }
};

export const generateMissionVideo = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: `Cinematic footage of ${prompt}, high definition, nature documentary style, hopeful atmosphere.`,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (downloadLink) {
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    }
    return null;
  } catch (error) {
    throw error;
  }
};

export const generateMissionAudio = async (text: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say warmly and inspiringly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    return null;
  }
};

export function decode(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encode(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}