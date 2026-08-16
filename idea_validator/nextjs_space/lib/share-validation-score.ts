import { PRODUCTION_SITE_URL } from "./site-url";

export const VENTUREVIBE_SHARE_URL = PRODUCTION_SITE_URL;
export const VENTUREVIBE_TWITTER_HANDLE = "VentureVibePro";

export function buildValidationScoreTweet(score: number, ideaTitle: string): string {
  return `I just validated my startup idea on @${VENTUREVIBE_TWITTER_HANDLE} and scored ${score}/100 — ${ideaTitle}. Validate yours free: ${VENTUREVIBE_SHARE_URL}`;
}

export function twitterIntentUrl(text: string): string {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
}
