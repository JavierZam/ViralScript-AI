import { GoogleGenAI, Type } from "@google/genai";
import { ScriptResponse } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const generateScript = async (inputData: string): Promise<ScriptResponse> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please set it in your environment.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Using gemini-3-pro-preview as requested for complex reasoning/creative tasks
  const modelId = "gemini-3-pro-preview";

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Data Masukan:\n${inputData}\n\nBuatlah naskah video viral berdasarkan data di atas.`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Using Thinking Mode for high-quality creative reasoning on pacing and visual direction
        thinkingConfig: {
          thinkingBudget: 32768, 
        },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            estimatedDuration: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  visual: { type: Type.STRING },
                  overlay: { type: Type.STRING },
                  sfx: { type: Type.STRING },
                  vo: { type: Type.STRING },
                },
                required: ["time", "visual", "overlay", "sfx", "vo"],
              },
            },
          },
          required: ["title", "estimatedDuration", "sections"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text generated.");
    }

    const parsedResponse = JSON.parse(text) as ScriptResponse;
    return parsedResponse;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};