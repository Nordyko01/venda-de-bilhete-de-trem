
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTripAdvice = async (origin: string, destination: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um assistente especialista em metrô. Um usuário quer ir de ${origin} para ${destination}. 
      Dê uma dica curta e amigável em português sobre essa rota (tempo estimado, se há baldeações famosas ou dicas de segurança). 
      Seja conciso (máximo 2 frases).`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Boa viagem! Verifique as indicações nas estações.";
  }
};
