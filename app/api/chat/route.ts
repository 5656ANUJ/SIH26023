import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { mockCitations } from "@/lib/mock-data";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    // In a real application, we would embed the prompt using Sentence Transformers 
    // and query Qdrant to fetch the top-k most relevant chunks.
    // Here we simulate this by injecting our pre-defined mock citations as context.

    const systemInstruction = `
      You are the GeoMine AI Chatbot, an expert answering queries about geological and mining reports for the government.
      You must answer the user's question using ONLY the provided context.
      If the information is not in the context, you must reply exactly: "No verified information found."
      
      You must return a JSON object with this exact structure:
      {
        "text": "Your markdown formatted answer here.",
        "citations": [
          {
            "document": "Document Name",
            "page": "Page Number or identifier",
            "confidence": 0.95,
            "text": "The exact sentence you used as a citation"
          }
        ]
      }
      
      Context:
      ${JSON.stringify(mockCitations)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    return NextResponse.json({ 
      text: result.text || "No verified information found.",
      citations: result.citations || []
    });

  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
