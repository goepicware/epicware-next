// Single source of truth for the /pricing page: the 3 plan cards, their
// grouped feature lists, expandable descriptions, guarantees and the
// add-on catalog. Every price, feature line and guarantee shown on
// /pricing reads from here — nothing is hardcoded in a component.
//
// Plan prices still come from PRICING.plans (lib/site/proof.ts) — that
// file is the one owner of the raw numbers (and is also read by the
// protected /90-day-patient-engine page via PRICING.plans.fullStack,
// which this file does not touch or re-export).

import { PRICING } from "@/lib/site/proof";

export type FeatureLine = {
  label: string;
  /** New or increased versus the plan before — shown in heavier type. */
  isNew?: boolean;
};

export type PlanGroup = {
  key: string;
  heading: string;
  /** Extra line shown above the feature list (e.g. the AI Front Desk value/usage note). */
  note?: string;
  /** Small pill shown next to the heading (e.g. "Worth $399/mo"). */
  badge?: string;
  items: FeatureLine[];
  /** Shown instead of items when this plan has nothing in this group. */
  mutedNote?: string;
};

export type Plan = {
  key: "foundation" | "authority" | "domination";
  name: string;
  outcome: string;
  monthly: number;
  annual: number;
  perOutlet: number;
  /** Only Domination has a badge ("Most complete"). */
  badge?: string;
  dark: boolean;
  guarantee: string | null;
  groups: PlanGroup[];
};

// Expandable description shown under each feature line on desktop, keyed
// by the feature's exact label — reused verbatim across plans so the same
// line never has two different explanations.
export const FEATURE_DESCRIPTIONS: Record<string, string> = {
  "Google profile optimisation": "Categories, services, description, photos and links, set up properly.",
  "3 Google posts a week": "Written and published for you.",
  "5 Google posts a week": "Written and published for you.",
  "Keyword and competitor research": "The searches worth winning and who holds them now.",
  "19-point Google profile audit and optimisation": "Categories, services, description, photos and links, set up properly.",
  "Maps rank tracking": "See where you rank across your area.",
  "Website SEO for 25 keywords": "We improve your pages for the keywords your customers search.",
  "AI citation work for 1 keyword a month": "We work to get your business named when customers ask AI for what you sell.",
  "AI citation work for 3 keywords a month": "We work to get your business named when customers ask AI for what you sell.",
  "AI search audit, setup and monitoring": "We fix what stops AI from understanding your business, then check it monthly.",
  "Articles and backlinks": "Search-focused articles, plus links from websites with a domain authority of 20 or more.",
  "10 articles a month": "Search-focused articles written for your business.",
  "Quality backlinks every month": "Links from websites with a domain authority of 20 or more.",
  "1 bad review removal a month": "We handle the removal request. Extra removals are $200 each, refunded if unsuccessful.",
  "5 bad review removals a month": "We handle the removal request. Extra removals are $200 each, refunded if unsuccessful.",
  "Review collection": "A QR standee and links that make it easy to leave a review.",
  "AI review replies": "Reviews answered automatically.",
  "Review sentiment insights": "See what customers praise, what they complain about and what to fix.",
  "AI social content generator": "Creates your social posts, ready to review and schedule.",
  "Email, SMS and WhatsApp campaigns": "Message your customer list by email, SMS or WhatsApp.",
  "WhatsApp and web chat answered instantly": "AI replies to new enquiries, day or night.",
  "Web form enquiries followed up": "Anyone who fills in your website form gets a reply.",
  "Every lead saved in one place": "See who enquired, what they asked and what happens next.",
  "Monthly performance report": "What we did, where you rank and what changed.",
  "Monthly performance and revenue report": "What we did, where you rank and what changed.",
  "Dedicated growth strategist": "One person who owns your plan and results.",
};

// Single source for add-on dollar amounts that are quoted in more than one
// place (the plan cards' badges/notes, the add-on tiles themselves, and
// /domination's value-bar maths) — every quoted figure derives from these
// instead of repeating the number as a separate string literal.
export const REVIEW_REMOVAL_PRICE = 200;
export const AI_FRONT_DESK_PRICE = 399;
export const AI_FRONT_DESK_VOICE_PRICE = 699;
export const AI_FRONT_DESK_SETUP_PRICE = 500;

// /domination's "two items alone are worth $X" value-bar maths reads this
// directly instead of hardcoding it a second time — keep it in sync with
// the Domination plan's own "chosen" group line below ("5 bad review
// removals a month").
export const DOMINATION_REVIEW_REMOVALS_PER_MONTH = 5;

export const PLANS_V2: Plan[] = [
  {
    key: "foundation",
    name: "Foundation",
    outcome: "Get found. Get trusted.",
    monthly: PRICING.plans.foundation.monthly,
    annual: PRICING.plans.foundation.annual,
    perOutlet: PRICING.plans.foundation.perOutlet,
    dark: false,
    guarantee: null,
    groups: [
      {
        key: "found",
        heading: "Get Found on Google",
        items: [
          { label: "Google profile optimisation" },
          { label: "3 Google posts a week" },
          { label: "Keyword and competitor research" },
        ],
      },
      { key: "cited", heading: "Get Cited by AI", items: [], mutedNote: "Starts with Authority" },
      {
        key: "chosen",
        heading: "Get Chosen",
        items: [
          { label: "Review collection" },
          { label: "AI review replies" },
          { label: "Review sentiment insights" },
        ],
      },
      {
        key: "remembered",
        heading: "Get Remembered",
        items: [
          { label: "AI social content generator" },
          { label: "Email, SMS and WhatsApp campaigns" },
        ],
      },
      { key: "everyLead", heading: "Get Every Lead", items: [], mutedNote: "Add AI Front Desk from $399/mo" },
      { key: "numbers", heading: "Get the Numbers", items: [], mutedNote: "Starts with Authority" },
    ],
  },
  {
    key: "authority",
    name: "Authority",
    outcome: "Get to the top of Google Maps.",
    monthly: PRICING.plans.authority.monthly,
    annual: PRICING.plans.authority.annual,
    perOutlet: PRICING.plans.authority.perOutlet,
    dark: false,
    guarantee: "Top 3 on Google Maps for 1 agreed keyword within 90 days, or we work free until you are.",
    groups: [
      {
        key: "found",
        heading: "Get Found on Google",
        items: [
          { label: "19-point Google profile audit and optimisation", isNew: true },
          { label: "5 Google posts a week", isNew: true },
          { label: "Maps rank tracking", isNew: true },
          { label: "Keyword and competitor research" },
        ],
      },
      {
        key: "cited",
        heading: "Get Cited by AI",
        items: [
          { label: "AI citation work for 1 keyword a month", isNew: true },
          { label: "Articles and backlinks", isNew: true },
        ],
      },
      {
        key: "chosen",
        heading: "Get Chosen",
        items: [
          { label: "1 bad review removal a month", isNew: true },
          { label: "Review collection" },
          { label: "AI review replies" },
          { label: "Review sentiment insights" },
        ],
      },
      {
        key: "remembered",
        heading: "Get Remembered",
        items: [
          { label: "AI social content generator" },
          { label: "Email, SMS and WhatsApp campaigns" },
        ],
      },
      { key: "everyLead", heading: "Get Every Lead", items: [], mutedNote: "Add AI Front Desk from $399/mo" },
      {
        key: "numbers",
        heading: "Get the Numbers",
        items: [{ label: "Monthly performance report", isNew: true }],
      },
    ],
  },
  {
    key: "domination",
    name: "Domination",
    outcome: "Own your category on Google, Maps and AI.",
    monthly: PRICING.plans.domination.monthly,
    annual: PRICING.plans.domination.annual,
    perOutlet: PRICING.plans.domination.perOutlet,
    badge: "Most complete",
    dark: true,
    guarantee:
      "Top 3 for 3 agreed keywords and cited by ChatGPT or Gemini within 120 days, or we work free until you are.",
    groups: [
      {
        key: "found",
        heading: "Get Found on Google",
        items: [
          { label: "Website SEO for 25 keywords", isNew: true },
          { label: "19-point Google profile audit and optimisation" },
          { label: "5 Google posts a week" },
          { label: "Maps rank tracking" },
          { label: "Keyword and competitor research" },
        ],
      },
      {
        key: "cited",
        heading: "Get Cited by AI",
        items: [
          { label: "AI citation work for 3 keywords a month", isNew: true },
          { label: "AI search audit, setup and monitoring", isNew: true },
          { label: "10 articles a month", isNew: true },
          { label: "Quality backlinks every month", isNew: true },
        ],
      },
      {
        key: "chosen",
        heading: "Get Chosen",
        items: [
          { label: "5 bad review removals a month", isNew: true },
          { label: "Review collection" },
          { label: "AI review replies" },
          { label: "Review sentiment insights" },
        ],
      },
      {
        key: "remembered",
        heading: "Get Remembered",
        items: [
          { label: "AI social content generator" },
          { label: "Email, SMS and WhatsApp campaigns" },
        ],
      },
      {
        key: "everyLead",
        heading: "Get Every Lead with AI Front Desk",
        badge: `Worth $${AI_FRONT_DESK_PRICE}/mo`,
        note: "No usage limits. Provider usage is billed to you directly.",
        items: [
          { label: "WhatsApp and web chat answered instantly", isNew: true },
          { label: "Web form enquiries followed up", isNew: true },
          { label: "Every lead saved in one place", isNew: true },
        ],
      },
      {
        key: "numbers",
        heading: "Get the Numbers",
        items: [
          { label: "Monthly performance and revenue report", isNew: true },
          { label: "Dedicated growth strategist", isNew: true },
        ],
      },
    ],
  },
];

export type AddOnStatus = "live" | "coming-soon";

export type AddOnTile = {
  name: string;
  /** Omit for "coming-soon" tiles — the UI shows "Coming soon" instead. */
  price?: string;
  period?: string;
  body: string;
  includes?: string[];
  /** Lines shown in heavier type, appended after `includes`. */
  includesNew?: string[];
  footer?: string;
  status: AddOnStatus;
};

export type AddOnGroup = {
  key: string;
  heading: string;
  note?: string;
  tiles: AddOnTile[];
};

export const ADDON_GROUPS: AddOnGroup[] = [
  {
    key: "everyLead",
    heading: "Get every lead",
    note: `$${AI_FRONT_DESK_SETUP_PRICE} one-time setup on either version. No usage limits. You connect your own provider accounts and pay them directly for messages, calls and AI usage.`,
    tiles: [
      {
        name: "AI Front Desk",
        price: `$${AI_FRONT_DESK_PRICE}`,
        period: "/mo",
        body: "Every WhatsApp, chat and form gets a reply.",
        includes: [
          "WhatsApp answered instantly",
          "Web chat answered instantly",
          "Web form enquiries followed up",
          "Every lead saved in one place",
        ],
        footer: "Included in Domination, setup and all.",
        status: "live",
      },
      {
        name: "AI Front Desk + Voice",
        price: `$${AI_FRONT_DESK_VOICE_PRICE}`,
        period: "/mo",
        body: "No call, chat, text or form goes unanswered.",
        includes: [
          "WhatsApp answered instantly",
          "Web chat answered instantly",
          "Web form enquiries followed up",
          "Every lead saved in one place",
        ],
        includesNew: ["Phone calls answered by AI voice", "SMS replies", "Appointment booking"],
        footer: `Domination clients upgrade for $${AI_FRONT_DESK_VOICE_PRICE - AI_FRONT_DESK_PRICE}/mo.`,
        status: "live",
      },
    ],
  },
  {
    key: "faster",
    heading: "Get customers faster",
    note: "Ad spend is separate. Ads carry no lead or sales guarantee.",
    tiles: [
      { name: "Google Ads", price: "$1,000", period: "/mo", body: "Campaigns built and managed.", status: "live" },
      { name: "Meta Ads", price: "$1,000", period: "/mo", body: "Facebook and Instagram ads built and managed.", status: "live" },
      { name: "ChatGPT Ads (Pilot)", price: "$1,000", period: "/mo", body: "Test ads inside ChatGPT.", status: "live" },
    ],
  },
  {
    key: "website",
    heading: "Get a better website",
    tiles: [
      { name: "Website rebuild", price: "$1,000", period: "one-time", body: "Up to 5 pages.", status: "live" },
      { name: "Website build", price: "$3,000", period: "one-time", body: "10 pages.", status: "live" },
      { name: "Website care", price: "$500", period: "/mo", body: "WordPress maintenance.", status: "live" },
    ],
  },
  {
    key: "chosen",
    heading: "Get chosen",
    tiles: [
      {
        name: "Bad review removal",
        price: `$${REVIEW_REMOVAL_PRICE}`,
        period: "per review",
        body: "Paid upfront. Refunded if unsuccessful.",
        status: "live",
      },
    ],
  },
];

export const ENTERPRISE = {
  line: "For large and multi-location businesses, $5,000 to $10,000/mo.",
  href: "/contact",
};

export const PRICING_FAQ_NEW: { q: string; a: string }[] = [
  {
    q: "What is an agreed keyword?",
    a: 'A phrase your customers type or ask, such as "facial near me". We agree it with you at the start.',
  },
  {
    q: "Am I locked in?",
    a: "No. Plans run month to month. Cancel with 30 days' notice.",
  },
  {
    q: "Does AI Front Desk have usage limits?",
    a: "No. It runs on your own accounts with the messaging, calling and AI providers. They bill you directly for what you use, and we help you connect them during setup.",
  },
  {
    q: "Is there a limit on customer contacts?",
    a: "Foundation covers 1,000 contacts. Authority and Domination cover 5,000.",
  },
];
