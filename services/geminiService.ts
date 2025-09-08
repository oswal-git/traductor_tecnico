
import { GoogleGenAI, Type } from "@google/genai";
import type { TranslationResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getSpanishExplanation(englishText: string): Promise<TranslationResponse> {
  const prompt = `
    You are an expert technical translator and explainer. Your task is to process an English technical instruction and provide both a direct Spanish translation and a step-by-step guide in Spanish.

    The user will provide a text. You must:
    1. Translate the entire text accurately into Spanish.
    2. Create a detailed, step-by-step guide in Spanish that explains how to perform the actions described in the original text. Use clear, simple language suitable for someone following instructions. Use markdown for clarity, such as numbered lists.

    Return the result as a JSON object that strictly adheres to the provided schema. Do not add any text or formatting outside of the JSON object.

    Original Text:
    ---
    ${englishText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            translation: {
              type: Type.STRING,
              description: "The direct and accurate Spanish translation of the original English text.",
            },
            explanation: {
              type: Type.STRING,
              description: "A detailed step-by-step guide in Spanish on how to perform the actions described. This should be formatted with markdown for clarity (e.g., numbered lists).",
            },
          },
          required: ['translation', 'explanation'],
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse: TranslationResponse = JSON.parse(jsonText);
    return parsedResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to process the request with Gemini API.");
  }
}
