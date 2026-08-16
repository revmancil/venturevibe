import { NextRequest, NextResponse } from "next/server";
import {
  authorizeValidationRequest,
  handleValidationRequest,
  ideaContext,
} from "@/lib/validation-helper";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const auth = await authorizeValidationRequest(request, 'risk-assessment');
    if (!auth.ok) return auth.response;
    const { idea } = auth.access;

    const prompt = `You are a risk assessment expert. Evaluate the risks for this business idea:

${ideaContext(idea)}

Provide your analysis in this exact JSON format:
{
  "overallRiskLevel": "low|medium|high|critical",
  "riskScore": 45,
  "categories": [
    {
      "category": "Market Risk",
      "level": "low|medium|high",
      "risks": [
        { "risk": "Risk description", "impact": "high|medium|low", "likelihood": "high|medium|low", "mitigation": "How to mitigate" }
      ]
    },
    {
      "category": "Technical Risk",
      "level": "low|medium|high",
      "risks": [
        { "risk": "Risk description", "impact": "high|medium|low", "likelihood": "high|medium|low", "mitigation": "How to mitigate" }
      ]
    },
    {
      "category": "Financial Risk",
      "level": "low|medium|high",
      "risks": [
        { "risk": "Risk description", "impact": "high|medium|low", "likelihood": "high|medium|low", "mitigation": "How to mitigate" }
      ]
    },
    {
      "category": "Legal & Regulatory Risk",
      "level": "low|medium|high",
      "risks": [
        { "risk": "Risk description", "impact": "high|medium|low", "likelihood": "high|medium|low", "mitigation": "How to mitigate" }
      ]
    }
  ],
  "topRisks": ["Most critical risk 1", "Most critical risk 2", "Most critical risk 3"],
  "mitigationPlan": "Overall risk mitigation strategy summary"
}

Provide 2-3 risks per category. Respond with ONLY valid JSON, no additional text.`;

    return handleValidationRequest({
      access: auth.access,
      fieldName: 'riskAssessmentData',
      prompt,
      maxTokens: 3500,
    });
  } catch (error) {
    console.error('Risk assessment error:', error);
    return NextResponse.json({ error: 'Failed to generate risk assessment' }, { status: 500 });
  }
}
