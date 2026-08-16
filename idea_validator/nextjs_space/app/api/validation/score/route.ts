import { NextRequest, NextResponse } from "next/server";
import {
  authorizeValidationRequest,
  handleValidationRequest,
  ideaContext,
} from "@/lib/validation-helper";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const auth = await authorizeValidationRequest(request, 'validation-score');
    if (!auth.ok) return auth.response;
    const { idea } = auth.access;

    const prompt = `You are a startup validation expert. Evaluate this business idea and provide a validation score from 0 to 100.

${ideaContext(idea)}

Provide your analysis in this exact JSON format:
{
  "score": 75,
  "grade": "B+",
  "summary": "One-sentence overall assessment",
  "dimensions": [
    { "name": "Market Demand", "score": 80, "reasoning": "Why this score" },
    { "name": "Competition Level", "score": 65, "reasoning": "Why this score" },
    { "name": "Feasibility", "score": 70, "reasoning": "Why this score" },
    { "name": "Revenue Potential", "score": 75, "reasoning": "Why this score" },
    { "name": "Timing & Trends", "score": 80, "reasoning": "Why this score" }
  ],
  "topStrengths": ["strength1", "strength2", "strength3"],
  "topConcerns": ["concern1", "concern2", "concern3"],
  "verdict": "Clear recommendation: proceed, pivot, or pass with reasoning"
}

Respond with ONLY valid JSON, no additional text.`;

    return handleValidationRequest({
      access: auth.access,
      fieldName: 'validationScoreData',
      prompt,
      maxTokens: 2000,
    });
  } catch (error) {
    console.error('Score generation error:', error);
    return NextResponse.json({ error: 'Failed to generate score' }, { status: 500 });
  }
}
