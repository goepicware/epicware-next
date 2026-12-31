// Single source of truth for /domination's non-copy values: links, the
// WhatsApp number, proposal-name sanitisation, and the value-bar maths
// (derived from lib/pricing-plans.ts so this page can never drift from
// /pricing's own numbers).
import {
  PLANS_V2,
  ADDON_GROUPS,
  REVIEW_REMOVAL_PRICE,
  AI_FRONT_DESK_PRICE,
  AI_FRONT_DESK_VOICE_PRICE,
  AI_FRONT_DESK_SETUP_PRICE,
  DOMINATION_REVIEW_REMOVALS_PER_MONTH,
} from "@/lib/pricing-plans";

export const DOMINATION_PLAN = PLANS_V2.find((p) => p.key === "domination")!;

export const BOOKING_HREF = "/book-demo#form";
export const CASE_STUDY_HREF = "/case-studies/aesthetic-clinic-seo-singapore";

// Same shared number every other landing page on the site uses — see
// components/authority/constants.ts.
export const WHATSAPP_NUMBER = "6584446582";

export function buildWhatsappHref(name: string): string {
  const message = `Hi Epicware, I would like to start the Domination plan${name ? ` for ${name}` : ""}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Trims, drops anything that isn't plain text-safe, and caps at 60 chars.
 * The result is only ever rendered as React text (never dangerouslySetInnerHTML
 * or innerHTML), so this is a length/shape guard, not an HTML sanitiser —
 * but it also strips angle brackets so a value like "<b>test</b>" can never
 * even look like markup if it ends up somewhere unexpected (a title attr,
 * a URL query string echoed back, etc).
 */
export function sanitizeProposalName(raw: string): string {
  return raw
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 60);
}

// ---- Value-bar maths (Price section) ---------------------------------
// "Two items alone are worth $1,399": 5 bad review removals at Epicware's
// own list price, plus the AI Front Desk add-on's own list price.
const REMOVALS_VALUE = DOMINATION_REVIEW_REMOVALS_PER_MONTH * REVIEW_REMOVAL_PRICE;
export const WORTH_ALONE_VALUE = REMOVALS_VALUE + AI_FRONT_DESK_PRICE;

const TOTAL_LINE_COUNT = DOMINATION_PLAN.groups.reduce((n, g) => n + g.items.length, 0);
const FRONT_DESK_LINE_COUNT = DOMINATION_PLAN.groups.find((g) => g.key === "everyLead")!.items.length;
// The 16 other deliverables: every line except the one removals line and
// the 3 lines already counted inside the Front Desk figure above.
export const REMAINING_LINE_COUNT = TOTAL_LINE_COUNT - 1 - FRONT_DESK_LINE_COUNT;
export const REMAINING_VALUE = DOMINATION_PLAN.monthly - WORTH_ALONE_VALUE;

export { REVIEW_REMOVAL_PRICE, AI_FRONT_DESK_PRICE, AI_FRONT_DESK_SETUP_PRICE, DOMINATION_REVIEW_REMOVALS_PER_MONTH };

// ---- Stats section (four numbers) -------------------------------------
// Pulled from the same deliverable lines rather than retyped, so a future
// price/plan edit to pricing-plans.ts can't silently leave these stale.
// Per the brief, these numbers render as plain static text — not the
// reference's JS count-up — since they sit outside any of the page's
// animated graphics (see Stats.tsx).
function leadingNumber(label: string): number {
  return Number(label.match(/\d+/)?.[0] ?? 0);
}
const foundGroup = DOMINATION_PLAN.groups.find((g) => g.key === "found")!;
const citedGroup = DOMINATION_PLAN.groups.find((g) => g.key === "cited")!;

// ---- "Add when you need it" tiles (Price section) ----------------------
// Pulled straight from ADDON_GROUPS (lib/pricing-plans.ts) rather than
// retyped, so a price change there shows up here automatically.
function findTile(groupKey: string, name: string) {
  const group = ADDON_GROUPS.find((g) => g.key === groupKey)!;
  const tile = group.tiles.find((t) => t.name === name)!;
  return tile;
}
const googleAds = findTile("faster", "Google Ads");
const websiteRebuild = findTile("website", "Website rebuild");
const websiteCare = findTile("website", "Website care");
const voiceUpgrade = AI_FRONT_DESK_VOICE_PRICE - AI_FRONT_DESK_PRICE;

export const DOMINATION_ADDONS = [
  {
    name: "Phone calls, SMS and booking",
    price: `+$${voiceUpgrade}/mo`,
    body: "Upgrades your AI Front Desk to the Voice version.",
  },
  { name: "Google Ads or Meta Ads", price: `${googleAds.price}/mo each`, body: "Built and managed. Ad spend is separate, with no lead or sales guarantee." },
  { name: "Website rebuild", price: `${websiteRebuild.price} one-time`, body: `Up to 5 pages.` },
  { name: "Website care", price: `${websiteCare.price}/mo`, body: "WordPress maintenance." },
];

export const DOMINATION_STATS = [
  {
    value: leadingNumber(foundGroup.items.find((i) => i.label.startsWith("Website SEO"))!.label),
    label: "keywords worked on your website",
  },
  {
    value: leadingNumber(citedGroup.items.find((i) => i.label.includes("articles a month"))!.label),
    label: "articles written every month",
  },
  { value: DOMINATION_REVIEW_REMOVALS_PER_MONTH, label: "bad review removals a month" },
  {
    value: leadingNumber(foundGroup.items.find((i) => i.label.includes("Google posts a week"))!.label),
    label: "Google posts every week",
  },
];
