import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { destination, days, budget, interests, origin } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is missing. Please configure GEMINI_API_KEY in Secrets." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const prompt = `
You are SkyScenar AI, an elite travel intelligence and metasearch assistant.
A traveler wants advice for a trip:
- Origin: ${origin || 'Flexible'}
- Destination: ${destination || 'Tokyo or Paris'}
- Duration: ${days || 5} Days
- Budget level: ${budget || 'Moderate'}
- Key Interests: ${interests || 'Culture, Food, Hidden gems'}

Provide a structured, engaging, high-value AI travel response in clean Markdown. Include:
1. ✈️ **Flight Strategy & Fare Forecast**: Best airlines, ideal flight times, and fare trends.
2. 🏨 **Ideal Neighborhoods & Stay**: Top areas to stay matching their budget.
3. 🗓️ **Day-by-Day Micro-Itinerary**: 3-4 highlights per day with secret tips.
4. 💡 **Smart Savings & Local Visa/Transit Hack**: Key practical tips for budget & local transit.

Keep the tone polished, helpful, and concise (under 500 words).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const text = response.text || "No response generated from AI.";

    return NextResponse.json({
      text,
      success: true,
    });
  } catch (error: any) {
    console.error("AI Trip Planner API Error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate AI travel plan." },
      { status: 500 }
    );
  }
}
