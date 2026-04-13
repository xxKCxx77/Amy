import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateDanceReview(stats: {
  totalHours: number;
  calories: number;
  mainStyle: string;
  classesCount: number;
}) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, encouraging, and slightly witty dance review for a user who practiced ${stats.totalHours} hours this week, burned ${stats.calories} calories, attended ${stats.classesCount} classes, and focused on ${stats.mainStyle}. Keep it under 100 words and in Chinese.`,
      config: {
        systemInstruction: "You are an expert dance coach who is encouraging, energetic, and uses modern dance slang.",
      },
    });
    return response.text || "继续保持，舞出自我！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "本周表现不错，继续加油！";
  }
}
