// ── The 48-Hour ChatGPT Ranking Challenge — offer config ────────────

/**
 * Path to the vertical (9:16) proof video in /public. Left empty — no
 * file was supplied for this build. Hero.tsx renders a labelled
 * placeholder instead of a broken <video> when this is empty. Set this
 * once the real file is added to /public, e.g. "/videos/chatgpt-challenge.mp4".
 */
export const VIDEO_SRC = "";

/** Poster frame for the video, shown before play and as the placeholder background. */
export const VIDEO_POSTER = "";

/**
 * WhatsApp number in international format, digits only (e.g. "6584446582").
 * Empty = not wired yet, so the button falls back to "#apply" rather than
 * inventing a link. (The rest of the site uses +65 8444 6582 for WhatsApp —
 * see components/maps-fix/constants.ts — set this to "6584446582" if that's
 * the number to use here too.)
 */
export const WHATSAPP_NUMBER = "";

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
