import { NextRequest, NextResponse } from "next/server";
import {
  authorizeValidationRequest,
  handleValidationRequest,
  ideaContext,
} from "@/lib/validation-helper";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const auth = await authorizeValidationRequest(request, 'idea-refinement');
    if (!auth.ok) return auth.response;
    const { idea } = auth.access;

    const prompt = `You are a startup mentor and idea refinement expert. Based on the following business idea, suggest 3-5 concrete ways to improve, refine, or pivot the idea to increase its chances of success. Focus on addressing weaknesses and untapped opportunities.

${ideaContext(idea)}

Provide your suggestions in this exact JSON format:
{
  "currentAssessment": "Brief assessment of the idea's current state and main weaknesses",
  "suggestions": [
    {
      "type": "improve|pivot|expand|narrow|reposition",
      "title": "Short descriptive title",
      "description": "Detailed explanation of the suggestion",
      "expectedImpact": "What this change would improve",
      "effort": "low|medium|high",
      "example": "A real-world example or analogy"
    }
  ],
  "recommendedNext": "The single most important next step the founder should take"
}

Respond with ONLY valid JSON, no additional text.`;

    return handleValidationRequest({
      access: auth.access,
      fieldName: 'refinementData',
      prompt,
      maxTokens: 3000,
    });
  } catch (error) {
    console.error('Refinement error:', error);
    return NextResponse.json({ error: 'Failed to generate refinement suggestions' }, { status: 500 });
  }
}
