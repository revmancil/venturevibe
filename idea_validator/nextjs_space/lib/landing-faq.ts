import { AI_TOOL_COUNT } from "./marketing";

export type LandingFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const LANDING_FAQ_ITEMS: LandingFaqItem[] = [
  {
    id: "ai-data-accuracy",
    question: "Is the AI data accurate or just made up?",
    answer:
      `Every output is an AI-generated estimate, not a live data feed. VentureVibe runs your idea through ${AI_TOOL_COUNT} structured analyses so the reasoning is consistent and comparable, but market sizes, competitor lists, and financials are starting points for your own research — treat them as a first draft, not verified figures.`,
  },
  {
    id: "vs-chatgpt",
    question: "How is this different from just asking ChatGPT?",
    answer:
      `ChatGPT gives you a one-off answer with no structure and nothing to keep. VentureVibe runs ${AI_TOOL_COUNT} structured analyses against the same idea, saves them in one report you can revisit and refresh, and exports a PDF you can hand to an investor or co-founder.`,
  },
  {
    id: "idea-types",
    question: "Can I validate any type of business idea?",
    answer:
      "Yes — SaaS, physical product, service business, marketplace, or app. The validation framework adapts to your idea type automatically.",
  },
  {
    id: "idea-privacy",
    question: "What happens to my idea data?",
    answer:
      "Your ideas are private by default. We do not use your idea data to train AI models or share it with third parties. Full details in our Privacy Policy.",
  },
  {
    id: "free-tier",
    question: "Do I need a credit card to start?",
    answer: "No. The free plan requires only an email address.",
  },
];

export function getLandingFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LANDING_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
