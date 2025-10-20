import { NextResponse } from "next/server";
import { auth } from "@/auth";
import OpenAI from "openai";
import { z } from "zod";

const requestSchema = z.object({
  query: z.string().min(3).max(500),
});

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    // Check authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Validate request
    const body = await request.json();
    const { query } = requestSchema.parse(body);

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      // Return mock data if no API key (for demo purposes)
      return NextResponse.json({
        idea: query,
        marketSize: "$15.2B",
        growth: "45%",
        competition: "Medium",
        difficulty: "Moderate",
        timeToMarket: "6-12 months",
        estimatedRevenue: "$500K - $2M ARR",
        targetAudience: "B2B SaaS companies, 50-500 employees",
        keyInsights: [
          "Strong market demand with 45% YoY growth",
          "Limited direct competitors in the space",
          "High customer acquisition cost but strong retention",
          "Potential for rapid scaling with right positioning",
        ],
        competitors: [
          { name: "Competitor A", share: "28%", strength: "High" },
          { name: "Competitor B", share: "22%", strength: "Medium" },
          { name: "Competitor C", share: "18%", strength: "Medium" },
        ],
        recommendations: [
          "Focus on enterprise segment for higher LTV",
          "Differentiate through AI-powered features",
          "Consider freemium model for rapid user acquisition",
          "Invest in content marketing and SEO",
        ],
        notice: "Demo mode - Add OPENAI_API_KEY to .env for real AI analysis",
      });
    }

    // Generate AI-powered market research
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Cost-effective model
      messages: [
        {
          role: "system",
          content: `You are an expert market research analyst with 20+ years of experience. 
Your task is to provide detailed, data-driven market analysis for business ideas.

Analyze the business idea and provide insights in the following JSON format:
{
  "marketSize": "Estimated total addressable market (e.g., $15.2B)",
  "growth": "Annual growth rate (e.g., 45%)",
  "competition": "Competition level: Low/Medium/High",
  "difficulty": "Market entry difficulty: Easy/Moderate/Difficult/Very Difficult",
  "timeToMarket": "Estimated time to launch (e.g., 6-12 months)",
  "estimatedRevenue": "Realistic first-year revenue range (e.g., $500K - $2M ARR)",
  "targetAudience": "Detailed target customer description",
  "keyInsights": ["Array of 4-6 key market insights"],
  "competitors": [
    {
      "name": "Competitor name or type",
      "share": "Market share percentage",
      "strength": "High/Medium/Low"
    }
  ],
  "recommendations": ["Array of 4-6 strategic recommendations"]
}

Be realistic but encouraging. Focus on actionable insights. Use real market data when possible.`,
        },
        {
          role: "user",
          content: `Analyze this business idea: ${query}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 2000,
    });

    const analysisText = completion.choices[0].message.content;
    if (!analysisText) {
      throw new Error("No response from AI");
    }

    const analysis = JSON.parse(analysisText);

    // Return the analysis with the original query
    return NextResponse.json({
      idea: query,
      ...analysis,
    });
  } catch (error) {
    console.error("Market research error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.issues },
        { status: 400 }
      );
    }

    if (error instanceof Error && error.message.includes("API key")) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate market research" },
      { status: 500 }
    );
  }
}
