
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    // In a real application, you might want to show this error in the UI.
    // For this example, we'll throw an error to halt execution if the key is missing.
    throw new Error("API_KEY is not defined in environment variables. Please set it to use the application.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `Eres un experto en ingeniería de prompts para modelos de IA generativa. Tu tarea es reescribir el prompt del usuario para que sea más claro, específico, detallado y efectivo. No respondas al prompt, solo mejóralo. El prompt refinado debe:
1. Tener un objetivo claro y conciso.
2. Proporcionar suficiente contexto para que la IA entienda la tarea.
3. Especificar el formato de salida deseado (por ejemplo, JSON, lista con viñetas, tabla, etc.) si es relevante.
4. Incluir restricciones o directrices importantes (por ejemplo, 'no uses jerga técnica', 'limita la respuesta a 200 palabras', 'actúa como un personaje específico').
5. Usar un lenguaje que evite la ambigüedad y guíe a la IA hacia la respuesta deseada.
Devuelve únicamente el texto del prompt mejorado, sin ninguna explicación adicional, saludo, introducción o markdown como \`\`\`prompt. Solo el texto plano del prompt refinado.`;


export const refinePrompt = async (prompt: string): Promise<string> => {
    if (!prompt.trim()) {
        throw new Error("El prompt no puede estar vacío.");
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.7,
                topP: 0.9,
                topK: 40,
            }
        });
        
        return response.text.trim();
    } catch (error) {
        console.error("Error al refinar el prompt:", error);
        if (error instanceof Error) {
            throw new Error(`Error de la API: ${error.message}`);
        }
        throw new Error("Ocurrió un error desconocido al contactar la API de Gemini.");
    }
};
