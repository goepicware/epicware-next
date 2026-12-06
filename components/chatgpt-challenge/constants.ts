// ── The 48-Hour ChatGPT Ranking Challenge — offer config ────────────

/**
 * YouTube video ID for the vertical (9:16) proof video — a YouTube Short
 * (youtube.com/shorts/fx_MkfjajGQ). Rendered as a click-to-play embed, same
 * pattern as components/home/VideoSection.tsx. next.config.ts's CSP
 * frame-src already allowlists youtube.com for that homepage embed.
 */
export const VIDEO_ID = "fx_MkfjajGQ";

/** WhatsApp number in international format, digits only — confirmed by the user. */
export const WHATSAPP_NUMBER = "6584446582";

export const WHATSAPP_MESSAGE = "CHALLENGE";

export const WHATSAPP_HREF = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "#apply";

/** "We accept N challenges a week" — set to a number to show that sentence, null to hide it. */
export const WEEKLY_SPOTS: number | null = null;

/**
 * The application form posts to this internal route (app/api/chatgpt-challenge-lead/route.ts),
 * which follows the same honeypot + time-trap + Resend pattern as
 * app/api/contact/route.ts. No external FORM_ENDPOINT — the site already
 * has a lead-handling convention, so this uses that instead of inventing one.
 */
export const FORM_ENDPOINT = "/api/chatgpt-challenge-lead";

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: "What counts as ranking?",
    a: "Your business is named as a recommendation in ChatGPT's answer to your agreed search in at least 3 of 5 fresh checks, recorded on screen with timestamps.",
  },
  {
    q: "What if you miss?",
    a: "We refund you in full, the same day, and send you the recording.",
  },
  {
    q: "Does it stay?",
    a: "We cannot guarantee that. ChatGPT is a live system. We will show you how to keep your position.",
  },
  {
    q: "Why do you assess me first?",
    a: "Because we only take challenges we can win. It protects you from paying for something we would not promise.",
  },
  {
    q: "When does the 48 hours start?",
    a: "When payment, access to your website and Google profile, and the agreed search are all done.",
  },
  {
    q: "Is this tied to OpenAI, Google or Gemini?",
    a: "No. Epicware is an independent service.",
  },
  {
    q: "Do you check Gemini and Google too?",
    a: "Yes, we check and show them, as in the video above. Only ChatGPT decides the refund.",
  },
];
