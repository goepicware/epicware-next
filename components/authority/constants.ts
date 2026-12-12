// ── Authority plan landing page — offer config ──────────────────────
// All copy strings and config constants live here so the page/components
// stay free of hardcoded values. See each constant's comment for TODOs.

/**
 * Where "Book a free strategy call" buttons go. Empty = not wired yet;
 * buttons fall back to "#book" (the on-page final CTA) so the page never
 * ships a dead/invented link. Set this before running ads — until then,
 * every "Book a free strategy call" click fires a Lead event even though
 * it only scrolls the page, which will inflate/pollute Lead counts.
 */
export const BOOKING_LINK = "";
export const BOOKING_HREF = BOOKING_LINK || "#book";

/**
 * WhatsApp number in international format, digits only (e.g. "6584446582").
 * Empty = not wired yet; falls back to "#book".
 *
 * Note: the site already uses +65 8444 6582 for WhatsApp elsewhere
 * (case-study pages, components/maps-fix). Left empty here per the build
 * spec ("never invent a link") — set this to "6584446582" if that's the
 * number to use for this offer too.
 */
export const WHATSAPP_NUMBER = "";
export const WHATSAPP_MESSAGE = "AUTHORITY";
export const WHATSAPP_HREF = WHATSAPP_NUMBER
  ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  : "#book";

/** Walkthrough video embed URL (YouTube/Vimeo/Loom-style embed URL). Empty = show the placeholder. */
export const VIDEO_URL = "";

export interface ProofScreenshot {
  /** Public path, e.g. "/authority/grid-scan.png" */
  src: string;
  alt: string;
  caption: string;
}

/**
 * Screenshot slots for the "What You See Every Month" section. Only
 * renders a card if the file actually exists in /public/authority/ — see
 * app/authority/page.tsx's server-side existence check. Never fabricate
 * images or mock data to fill a slot.
 */
export const PROOF_SCREENSHOTS: ProofScreenshot[] = [
  {
    src: "/authority/grid-scan.png",
    alt: "Local Maps grid scan heat map showing ranking by street",
    caption: "Where you rank, street by street.",
  },
  {
    src: "/authority/ranking-dashboard.png",
    alt: "Ranking dashboard tracking keyword position over time",
    caption: "Every keyword, tracked monthly.",
  },
  {
    src: "/authority/review-removal.png",
    alt: "Before and after of a removed negative review, client name blurred",
    caption: "One bad review gone every month.",
  },
  {
    src: "/authority/monthly-report.png",
    alt: "Monthly performance report page",
    caption: "Your monthly performance report.",
  },
  {
    src: "/authority/gbp-post.png",
    alt: "A live Google Business Profile post example",
    caption: "5 SEO-optimized posts a week.",
  },
];

export interface AuthorityFaqItem {
  q: string;
  a: string;
}

// Single source of truth for the FAQ — drives both the visible accordion
// and the FAQPage JSON-LD in app/authority/page.tsx.
export const AUTHORITY_FAQ: AuthorityFaqItem[] = [
  {
    q: "Will I be number one?",
    a: "No. The guarantee is top 3 on Google Maps for 1 tracked keyword within 90 days, or the work continues free until it's achieved.",
  },
  {
    q: "What is a tracked keyword?",
    a: 'The search you most want to win, for example "facial near me". We track it with a Maps grid scan so you see your real position.',
  },
  {
    q: "Do I still own my Google profile?",
    a: "Always. We work as a manager and you can remove us at any time.",
  },
  {
    q: "Can I start with something smaller?",
    a: "Yes. Our Foundation plan is $299/mo and you can upgrade to Authority later.",
  },
  {
    q: "I have more than one outlet.",
    a: "Each extra outlet is +$99 per month. Message us on WhatsApp and we will confirm the setup.",
  },
];

export const CALCULATOR_DEFAULTS = {
  customersLost: { value: 20, min: 1, max: 100, step: 1 },
  winRate: { value: 30, min: 5, max: 90, step: 1 },
  averageSale: { value: 500, min: 50, max: 10000, step: 50 },
};
