import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { mockProductionData, mockExtractedEntities } from "@/lib/mock-data";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { type } = await req.json();

    let systemInstruction = `
      You are an expert Government Report Writer for the Ministry of Coal.
      Write a highly professional, well-formatted Markdown report.
      Use professional tables for data where appropriate.
    `;

    let context = `
      Current Data Context:
      Production Data: ${JSON.stringify(mockProductionData)}
      Recently Extracted Report: ${JSON.stringify(mockExtractedEntities)}
    `;

    let prompt = "";
    if (type === 'production') {
       prompt = `Generate a formal Monthly Production Report. Include an Executive Summary, a markdown table of the production numbers comparing Coal India and CMPDI, Key Insights, and Recommendations. Use the provided context data.`;
    } else if (type === 'parliament') {
       prompt = `Generate a formal Parliamentary Response answering a hypothetical inquiry about the Jharia Block II mine's performance and reserves. Use a strict, formal bureaucratic tone appropriate for government ministry responses. Reference the extracted entity data for Jharia Block II.`;
    } else {
       prompt = `Generate a comprehensive Executive Summary of the recent mining operations based on the provided context data.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `${context}\n\nTask: ${prompt}`,
      config: {
        systemInstruction,
      }
    });
    
    return NextResponse.json({ 
      text: response.text 
    });

  } catch (error) {
    console.error("Report API Error:", error);
    return NextResponse.json({ error: "Failed to generate report" }, { status: 500 });
  }
}
