import type { Metadata } from "next";
import Link from "next/link";
import PricingHero from "@/components/pricing/PricingHero";
import WhyEpicware from "@/components/pricing/WhyEpicware";
import AddOns from "@/components/pricing/AddOns";
import StickyMobileCTA from "@/components/products/StickyMobileCTA";
import { PLANS_V2, ADDON_GROUPS, ENTERPRISE, PRICING_FAQ_NEW } from "@/lib/pricing-plans";

export const metadata: Metadata = {
  title: { absolute: "Pricing: SEO, Local SEO & Reputation Plans | Epicware" },
  description:
    "SEO pricing in Singapore, published: Epicware plans run S$299 to S$1,800 a month for local SEO, Google Maps, AI search and reviews. Month to month.",
  alternates: { canonical: "https://www.epicware.ai/pricing" },
  openGraph: {
      images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "Pricing: SEO, Local SEO & Reputation Plans | Epicware",
    description:
      "SEO pricing in Singapore, published: Epicware plans run S$299 to S$1,800 a month for local SEO, Google Maps, AI search and reviews. Month to month.",
    url: "https://www.epicware.ai/pricing",
  },
};

const [FOUNDATION, AUTHORITY, DOMINATION] = PLANS_V2;
const sgd = (n: number) => `S$${n.toLocaleString("en-SG")}`;

// Single source of truth for the pricing FAQ — drives both the visible
// accordion below and the FAQPage JSON-LD, so the two can never drift
// apart. The 4 items from PRICING_FAQ_NEW (lib/pricing-plans.ts) are
// spliced in among the existing, still-accurate questions.
const FAQS: { q: string; a: string }[] = [
  {
    q: "How much does SEO cost in Singapore with Epicware?",
    a: `Epicware's plans cost ${sgd(FOUNDATION.monthly)} to ${sgd(DOMINATION.monthly)} a month. Foundation (${sgd(FOUNDATION.monthly)}) covers Google profile optimisation, review collection and AI review replies. Authority (${sgd(AUTHORITY.monthly)}) adds a 19-point Google profile audit, Maps rank tracking and AI citation work. Domination (${sgd(DOMINATION.monthly)}) adds website SEO for 25 keywords, 10 articles a month and AI search setup and monitoring. Each extra outlet is ${sgd(FOUNDATION.perOutlet)}/month, and annual billing saves 15%. Large and multi-location businesses are quoted separately under Enterprise, S$5,000 to S$10,000 a month.`,
  },
  {
    q: "I've been burned by an SEO agency before. Why is Epicware different?",
    a: "Most agencies sell advice and leave the implementation to you, start their guarantee clock in month 2, and lock you into 6–12 months prepaid. On Domination, Epicware publishes every page, blog post and schema change for you, starts your guarantee on day 1, and works month to month. If we miss the ranking target, we keep working free until it's achieved.",
  },
  {
    q: "How much does local SEO cost for a small business in Singapore?",
    a: "Epicware's Foundation plan starts at $299/month and covers Google profile optimisation, review collection with AI replies, and AI social content — for one outlet. The Authority plan at $899/month adds a 19-point Google profile audit, Maps rank tracking, AI citation work and monthly bad review removal. There are no setup fees and no lock-in contracts on any plan.",
  },
  {
    q: "Which Epicware plan is right for a clinic or restaurant with one or two outlets?",
    a: "Most single-outlet clinics, restaurants and salons start on the Foundation plan ($299/month), which covers Google profile optimisation, review management and AI social content. If you want to rank in the Map Pack for an agreed keyword and get AI citation work started, the Authority plan ($899/month) is the next step. Additional outlets can be added to any plan at $99/month each.",
  },
  PRICING_FAQ_NEW[0], // What is an agreed keyword?
  {
    q: "How does Epicware's pricing compare with other local SEO agencies in Singapore?",
    a: "A typical Singapore local SEO agency retainer runs $800–$2,500/month, with no guaranteed results and no bad review removal included. Epicware's Foundation plan starts at $299/month. Bad review removal is separate at $200/review, charged upfront and refunded in full if the review isn't removed within 3 months.",
  },
  PRICING_FAQ_NEW[1], // Am I locked in?
  {
    q: "What counts as an 'outlet'?",
    a: "One outlet = one physical business location or Google Business Profile. If you have 3 restaurant branches, that's 3 outlets. Every plan includes 1 outlet, with additional outlets at $99/month each.",
  },
  PRICING_FAQ_NEW[3], // Is there a limit on customer contacts?
  {
    q: "How does bad review removal billing work?",
    a: "You pay $200 upfront per review. If it isn't removed from Google within 3 months, you get a full refund. We handle the escalation process — flagging, appeals, support tickets.",
  },
  PRICING_FAQ_NEW[2], // Does AI Front Desk have usage limits?
  {
    q: "How does the annual discount work?",
    a: "Toggle to Annual on the pricing cards above. Annual plans are billed once a year at 15% off. You pay upfront for 12 months and save compared to monthly billing.",
  },
  {
    q: "What happens after I book a strategy call?",
    a: "A member of the Epicware team will review your Google Business Profile, your current ratings, and your competitors before the call. We come prepared. The call is 30–45 minutes and we'll tell you exactly where you stand and what to prioritise.",
  },
  {
    q: "Can I upgrade or downgrade my plan?",
    a: "Yes. You can move between plans at the start of your next billing cycle. Upgrades take effect immediately and we prorate the difference.",
  },
];

const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const schemaPricing = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Epicware Pricing Plans",
  description: "Local SEO and Reputation Management subscription plans for Singapore SMBs.",
  url: "https://www.epicware.ai/pricing",
  itemListElement: PLANS_V2.map((plan, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: plan.name,
      description: plan.outcome,
      offers: {
        "@type": "Offer",
        price: String(plan.monthly),
        priceCurrency: "SGD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: String(plan.monthly), priceCurrency: "SGD", unitCode: "MON" },
        url: "https://www.epicware.ai/pricing",
        provider: { "@type": "Organization", name: "Epicware Pte. Ltd." },
      },
    },
  })),
};

// Only "live" add-on tiles get a price, so only those get an Offer — a
// "coming-soon" tile (none exist yet) would have no real price to publish.
const schemaAddOns = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Epicware Add-Ons",
  description: "Optional add-on services available with any Epicware plan.",
  url: "https://www.epicware.ai/pricing",
  itemListElement: ADDON_GROUPS.flatMap((g) => g.tiles)
    .filter((t) => t.status === "live")
    .map((tile, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: tile.name,
        description: tile.body,
        offers: {
          "@type": "Offer",
          price: tile.price!.replace(/[^0-9]/g, ""),
          priceCurrency: "SGD",
          url: "https://www.epicware.ai/pricing",
          provider: { "@type": "Organization", name: "Epicware Pte. Ltd." },
        },
      },
    })),
};

const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.epicware.ai" },
    { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.epicware.ai/pricing" },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPricing) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaAddOns) }} />

      {/* Hero + plan cards */}
      {/* pt accounts for the fixed header's own ~100px footprint plus the
          required clear space below it: 48px on phones, 80px on desktop. */}
      <section className="pt-[148px] pb-14 lg:pt-[180px]">
        <div className="container mx-auto px-6 max-w-7xl">
          <PricingHero />

          <p className="text-center text-sm text-muted-foreground mt-6">
            See{" "}
            <Link href="/locations/singapore/seo" className="text-primary font-medium hover:underline">
              what our SEO services include
            </Link>{" "}
            on the plans above.
          </p>
        </div>
      </section>

      {/* Add-ons */}
      <section className="pb-14 lg:pb-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <AddOns />
        </div>
      </section>

      {/* Enterprise */}
      <section className="pb-16 lg:pb-24 border-t border-border/40">
        <div className="container mx-auto px-6 max-w-7xl pt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[17px] leading-relaxed">
            <strong>Enterprise.</strong> {ENTERPRISE.line}
          </p>
          <Link href={ENTERPRISE.href} className="font-semibold text-primary hover:underline shrink-0">
            Contact Us →
          </Link>
        </div>
      </section>

      {/* Tried SEO before? */}
      <WhyEpicware />

      {/* How Epicware compares */}
      <section className="py-12 border-t border-border/40">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">How We Compare</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Epicware vs BirdEye", href: "/comparison/epicware-vs-birdeye" },
              { label: "Epicware vs BrightLocal", href: "/comparison/epicware-vs-brightlocal" },
              { label: "Epicware vs Yext", href: "/comparison/epicware-vs-yext" },
              { label: "Epicware vs GradeUs", href: "/comparison/epicware-vs-gradeus" },
              { label: "EpicReview vs QR Code Review", href: "/comparison/epicreview-vs-qr-code-review" },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="text-sm font-medium text-primary hover:underline bg-primary/5 border border-primary/15 rounded-full px-4 py-1.5 transition-colors hover:bg-primary/10"
              >
                {c.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-gradient-2 py-14 lg:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display font-bold text-foreground text-2xl mb-8 text-center">Common questions about Epicware pricing</h2>
          <div className="space-y-5">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="font-semibold text-foreground text-sm mb-2">{q}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-muted-foreground text-sm mb-4">Still have questions?</p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full border border-border/60 text-foreground font-semibold text-sm hover:bg-muted/50 transition-all duration-300"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#42203F] text-white">
        <div className="container mx-auto px-6 max-w-7xl py-16 lg:py-20 flex flex-wrap items-center justify-between gap-8">
          <h2 className="font-display font-bold text-[1.9rem] lg:text-[2.75rem] leading-[1.1] tracking-tight max-w-xl text-balance">
            Not sure which plan fits? Let&apos;s work it out together.
          </h2>
          <Link
            href="/book-demo#form"
            className="bg-white text-[#42203F] font-semibold text-base lg:text-[17px] rounded-full px-7 py-[18px] shrink-0"
          >
            Book a strategy call
          </Link>
        </div>
      </section>

      <StickyMobileCTA />
      <div className="h-20 lg:hidden" />
    </>
  );
}
