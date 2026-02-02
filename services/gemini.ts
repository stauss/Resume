
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function summarizeProject(projectName: string, runbook: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the current state and core purpose of this project for a developer dashboard. Project: ${projectName}. Context: ${runbook}`,
      config: {
        systemInstruction: "You are a senior technical lead. Keep summaries concise, punchy, and helpful for jumping back into work."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate summary.";
  }
}

export async function generateNextSteps(projectName: string, context: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on this project context: ${context}, what are the logical next 3 technical steps to resume work?`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return ["Review outstanding issues", "Check environment variables"];
  }
}

export async function explainError(errorMessage: string, projectName: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain this developer error in plain terms and suggest a fix. Project context: ${projectName}. Error: ${errorMessage}`,
      config: {
        systemInstruction: "You are an expert debugger. Be helpful, concise, and provide actionable fixes."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I couldn't analyze this error right now. Check your dependencies or environment variables.";
  }
}
