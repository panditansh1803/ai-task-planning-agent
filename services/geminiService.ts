import { GoogleGenAI, Type } from "@google/genai";
import type { GroundingChunk } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const planSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A creative and descriptive title for the overall plan." },
    location: { type: Type.STRING, description: "The primary city and country for the plan (e.g., 'Jaipur, India')." },
    duration: { type: Type.STRING, description: "The total duration of the plan (e.g., '3 Days')." },
    summary: { type: Type.STRING, description: "A brief, one-paragraph summary of the entire plan." },
    dailyPlan: {
      type: Type.ARRAY,
      description: "An array of objects, where each object represents a single day's plan.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER, description: "The day number (e.g., 1, 2, 3)." },
          title: { type: Type.STRING, description: "A short, thematic title for the day's activities (e.g., 'Cultural Immersion')." },
          weather: { type: Type.STRING, description: "A brief summary of the expected weather for the day, based on web search for the location and time of year." },
          activities: {
            type: Type.ARRAY,
            description: "An array of activities for the day.",
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING, description: "The suggested time for the activity (e.g., '9:00 AM', 'Afternoon', '7:00 PM')." },
                description: { type: Type.STRING, description: "A concise description of the activity." },
                details: { type: Type.STRING, description: "Optional extra details, tips, or context for the activity." },
              },
              required: ["time", "description"]
            }
          }
        },
        required: ["day", "title", "weather", "activities"]
      }
    }
  },
  required: ["title", "location", "duration", "summary", "dailyPlan"]
};

export const generatePlan = async (goal: string): Promise<{ planJson: string, sources: GroundingChunk[] }> => {
  const prompt = `
    User Goal: "${goal}"

    As an expert AI Task Planning Agent, your job is to create a comprehensive, day-by-day plan based on the user's goal.
    1.  Analyze the user's goal to understand the location, duration, and key interests.
    2.  Use Google Search to find relevant, real-time information. This includes:
        -   Cultural highlights, points of interest, restaurants, and activities.
        -   Expected weather conditions for the location and time of year.
    3.  Synthesize this information into a structured, day-by-day itinerary.
    4.  For each activity, provide a suggested time and a clear description.
    5.  Format the entire output as a single JSON object that strictly adheres to the provided schema. Do not include any text or markdown formatting before or after the JSON object.
    `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    let rawText = response.text.trim();
    if (!rawText) {
      throw new Error("Received empty response from the model.");
    }

    // The model might return the JSON wrapped in a markdown code block.
    // This regex will extract the content inside ```json ... ```
    const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonMatch && jsonMatch[1]) {
      rawText = jsonMatch[1];
    }
    
    // As a fallback, find the first '{' and last '}' to extract the JSON object,
    // which handles cases where the response has surrounding text but no markdown fences.
    const firstBraceIndex = rawText.indexOf('{');
    const lastBraceIndex = rawText.lastIndexOf('}');
    
    if (firstBraceIndex === -1 || lastBraceIndex === -1 || lastBraceIndex < firstBraceIndex) {
      console.error("Could not find a valid JSON object in the model's response:", response.text);
      throw new Error("Failed to extract a valid JSON object from the AI's response.");
    }

    const planJson = rawText.substring(firstBraceIndex, lastBraceIndex + 1);

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];

    return { planJson, sources };

  } catch (error) {
    console.error("Error generating plan with Gemini:", error);
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("Failed to communicate with the AI model.");
  }
};