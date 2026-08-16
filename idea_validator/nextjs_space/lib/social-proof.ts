import { AI_TOOL_COUNT_LABEL } from "./marketing";

/**
 * Homepage social proof stats. These are marketing claims: only render them once the
 * numbers are real and substantiated, by setting NEXT_PUBLIC_SHOW_SOCIAL_PROOF=true.
 */
export const SHOW_SOCIAL_PROOF = process.env.NEXT_PUBLIC_SHOW_SOCIAL_PROOF === "true";

export const SOCIAL_PROOF = {
  ideasValidated: "2,400+",
  averageRating: "4.8",
  countryCount: 38,
} as const;

export const SOCIAL_PROOF_ITEMS = [
  {
    id: "ideas-validated",
    label: `${SOCIAL_PROOF.ideasValidated} ideas validated`,
  },
  {
    id: "average-rating",
    label: `${SOCIAL_PROOF.averageRating}★ average rating`,
  },
  {
    id: "countries",
    label: `Trusted by founders in ${SOCIAL_PROOF.countryCount} countries`,
  },
] as const;

/** Substantiated, non-quantified alternatives shown until real numbers exist. */
export const PRODUCT_HIGHLIGHT_ITEMS = [
  { id: "tools", label: AI_TOOL_COUNT_LABEL },
  { id: "no-card", label: "Free to start — no credit card" },
  { id: "export", label: "Investor-ready PDF export" },
] as const;
