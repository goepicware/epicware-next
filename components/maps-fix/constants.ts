// ── The 48-Hour Maps Fix — offer config ─────────────────────────────
// TODO(vignesh): fill in before launch. Until then, payment and WhatsApp
// buttons fall back to "#order" so the page never ships a dead/invented link.

/** Stripe/payment link for the $299 one-time offer. Empty = not wired yet. */
export const PAYMENT_LINK = "";

/**
 * WhatsApp number in international format, digits only (e.g. "6584446582").
 * Empty = not wired yet.
 *
 * Note: the site already uses +65 8444 6582 for WhatsApp elsewhere (the
 * case-study pages, as WHATSAPP_HREF = "https://wa.me/6584446582"). Left
 * empty here per the build spec ("never invent a link") — set this to
 * "6584446582" if that's the number to use for this offer too.
 */
export const WHATSAPP_NUMBER = "";

/** "We take N new profiles a week" — set to null to hide that sentence. */
export const WEEKLY_SPOTS: number | null = 10;

export const WHATSAPP_MESSAGE = "FIX";

export const WHATSAPP_HREF = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "#order";

export const PAYMENT_HREF = PAYMENT_LINK || "#order";

export interface MapsFixFaqItem {
  q: string;
  a: string;
}

export const MAPS_FIX_FAQ: MapsFixFaqItem[] = [
  {
    q: "Will I be number one in 48 hours?",
    a: "No. Your profile will be fully fixed in 48 hours. Rankings move over the following weeks, which is why we scan again at day 30.",
  },
  {
    q: "What do you need from me?",
    a: "Manager access to your Google profile, your best photos, and a list of what you sell. About ten minutes.",
  },
  {
    q: "Is it really one-time?",
    a: "Yes. $299 once. No subscription, no lock-in, nothing renews.",
  },
  {
    q: "Do I still own my profile?",
    a: "Always. We work as a manager and you can remove us at any time.",
  },
  {
    q: "I have more than one outlet.",
    a: "Message us on WhatsApp and we'll quote it the same day.",
  },
];
