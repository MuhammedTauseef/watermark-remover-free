import { GoogleGenAI, Modality } from "@google/genai";
import { fileToBase64 } from "../utils/imageUtils";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const removeWatermark = async (imageFile: File): Promise<string> => {
  try {
    const base64Data = await fileToBase64(imageFile);
    const mimeType = imageFile.type;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: 'Act as an expert photo editor. Your primary task is to identify and completely remove any watermarks, logos, or text overlays from this image. The area where the watermark was should be seamlessly inpainted to match the surrounding background, preserving the original image quality. The final output should be only the clean, edited image.',
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    
    throw new Error("No image data returned from the API.");

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to remove watermark. The API call failed.");
  }
};
