import { NextRequest, NextResponse } from "next/server";
import {
  authorizeValidationRequest,
  handleValidationRequest,
  ideaContext,
} from "@/lib/validation-helper";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const auth = await authorizeValidationRequest(request, 'swot-analysis');
    if (!auth.ok) return auth.response;
    const { idea } = auth.access;

    const prompt = `Perform a comprehensive SWOT analysis for this business idea:

${ideaContext(idea)}

Provide your analysis in this exact JSON format:
{
  "strengths": [
    { "title": "Short title", "description": "Detailed explanation" }
  ],
  "weaknesses": [
    { "title": "Short title", "description": "Detailed explanation" }
  ],
  "opportunities": [
    { "title": "Short title", "description": "Detailed explanation" }
  ],
  "threats": [
    { "title": "Short title", "description": "Detailed explanation" }
  ],
  "strategicInsight": "Overall strategic insight combining the SWOT findings"
}

Provide 3-4 items per category. Respond with ONLY valid JSON, no additional text.`;

    return handleValidationRequest({
      access: auth.access,
      fieldName: 'swotData',
      prompt,
      maxTokens: 3000,
    });
  } catch (error) {
    console.error('SWOT error:', error);
    return NextResponse.json({ error: 'Failed to generate SWOT' }, { status: 500 });
  }
}
