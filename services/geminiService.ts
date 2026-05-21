
import { GoogleGenAI } from "@google/genai";
import { AspectRatio, StylePreset } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateThumbnail = async (
  prompt: string,
  style: StylePreset,
  ratio: AspectRatio,
  colorMood: string,
  referenceImage?: { data: string, mimeType: string }
): Promise<string> => {
  // Enhance the user's prompt for better AI results
  const enhancedPrompt = `
    High-end, professional thumbnail design. 
    Style: ${style}. 
    Core Content: ${prompt}. 
    Mood: ${colorMood}. 
    Technical details: ultra-detailed, 8k resolution, cinematic lighting, 
    highly commercial aesthetic, vibrant colors, clear focal point. 
    Exclude: blurry, low quality, distorted, text unless it looks like professional typography.
    ${referenceImage ? "Use the provided image as a strong visual reference for the composition and character/subject." : ""}
  `;

  try {
    const parts: any[] = [{ text: enhancedPrompt }];

    if (referenceImage) {
      parts.unshift({
        inlineData: {
          data: referenceImage.data,
          mimeType: referenceImage.mimeType,
        },
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        imageConfig: {
          aspectRatio: ratio,
        },
      },
    });

    let base64Image = "";
    
    // Iterate through candidates and parts to find the image
    for (const candidate of response.candidates || []) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          base64Image = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
      if (base64Image) break;
    }

    if (!base64Image) {
      throw new Error("No image data returned from Gemini API");
    }

    return base64Image;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};
