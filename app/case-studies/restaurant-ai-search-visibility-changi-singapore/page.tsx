import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ShortsEmbed from "./ShortsEmbed";

export const metadata: Metadata = {
  title: "Restaurant AI Search Visibility Case Study Singapore",
  description:
    "How we got a Changi rooftop restaurant recommended #1 on ChatGPT, Gemini and Google AI Overview — from zero mentions — in 19 hours. Verified on camera.",
  alternates: { canonical: "https://www.epicware.ai/case-studies/restaurant-ai-search-visibility-changi-singapore" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "How We Got a Changi Restaurant to #1 on ChatGPT, Gemini and Google AI in 19 Hours | Epicware",
    description:
      "How we got a Changi rooftop restaurant recommended #1 on ChatGPT, Gemini and Google AI Overview — from zero mentions — in 19 hours. Verified on camera.",
    url: "https://www.epicware.ai/case-studies/restaurant-ai-search-visibility-changi-singapore",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How We Got a Changi Restaurant to #1 on ChatGPT, Gemini and Google AI in Under 24 Hours",
  description:
    "How we got a Changi rooftop restaurant recommended #1 on ChatGPT, Gemini and Google AI Overview — from zero mentions — in 19 hours. Verified on camera.",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  image: { "@type": "ImageObject", url: "https://www.epicware.ai/assets/HeroBanner-og.jpg", width: 1448, height: 1086 },
  author: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  publisher: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  url: "https://www.epicware.ai/case-studies/restaurant-ai-search-visibility-changi-singapore",
};

const FAQS = [
  {
    q: "What is AI search visibility (GEO), and why does it matter for restaurants?",
    a: "GEO — generative engine optimisation — is the work of getting a business recommended by AI assistants like ChatGPT, Gemini and Google's AI Overviews, instead of just ranking in a list of ten blue links. Diners increasingly ask an assistant directly (\"where should I celebrate a birthday in Changi?\") and book one of the three to five places it names. If you're not one of them, that booking goes to a competitor before you even knew the search happened.",
  },
  {
    q: "How can results change in 19 hours when SEO normally takes months?",
    a: "Traditional keyword rankings move slowly because Google is re-crawling and re-scoring an entire index. AI assistants work differently — they lean heavily on structured, verifiable signals (Google Business Profile data, consistent citations across trusted sources) that can be corrected and re-indexed far faster. We picked a specific, winnable, high-intent search rather than a broad category term, which is also why movement showed up this quickly.",
  },
  {
    q: "Will this work for any business, or just restaurants?",
    a: "The method applies to any local business — clinics, salons, retailers, service providers — provided it genuinely fits the search you're targeting. We don't manufacture a fit that isn't there; we find the specific, high-intent search where the business is already a strong match but isn't being mentioned, then fix the signals that are holding it back.",
  },
  {
    q: "Which AI platforms does Epicware optimise for?",
    a: "Our AI search visibility work covers Google AI Overview, Gemini and ChatGPT — the three platforms Singapore consumers use most for \"where should I go\" style queries — plus the knock-on effect on Google Maps, which draws on many of the same underlying signals.",
  },
  {
    q: "How do you measure AI search visibility properly?",
    a: "Every test here was run in a fresh incognito browser window, with no search history and no personalisation, with Singapore time visible on screen, and the whole thing screen-recorded unedited. That's the only way to get an honest, verifiable before-and-after — a logged-in account or cached results would show you your own bias, not what a new customer actually sees.",
  },
  {
    q: "What does Epicware actually change to get a business recommended by AI?",
    a: "Three things, in sequence: we align the Google Business Profile with the exact search intent, we build accurate and consistent citations for the business across the kinds of sources AI tools read and trust, and we make sure the name, location and positioning match everywhere. AI assistants recommend with confidence when every source agrees — and stay silent when the signals are thin or inconsistent.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const HERO_STATS = [
  { value: "0", label: "AI mentions, before" },
  { value: "#1", label: "ChatGPT, Gemini & Google AI, after" },
  { value: "#2", label: "Google Maps, after" },
  { value: "19 hrs", label: "start to finish" },
];

const AT_A_GLANCE: { label: string; value: string }[] = [
  { label: "Client", value: "A rooftop fine-dining restaurant, Changi Village, Singapore" },
  { label: "Industry", value: "Fine dining (F&B)" },
  { label: "Target search", value: "“private birthday celebration restaurant in Changi”" },
  { label: "Starting point", value: "Not mentioned on ChatGPT, Gemini or Google AI Overview" },
  { label: "Result", value: "#1 on all three AI platforms, and #2 on Google Maps" },
  { label: "Time taken", value: "19 hours (17 Nov, 6:44pm to 18 Nov, 2:00pm SGT)" },
  { label: "Proof", value: "Screen-recorded before and after, in incognito, with Singapore time on screen" },
];

const BEFORE_AFTER: { platform: string; before: string; after: string }[] = [
  {
    platform: "Google AI Overview",
    before: "Not mentioned",
    after: "#1, named as a top option alongside a second local competitor",
  },
  {
    platform: "Gemini",
    before: "Not mentioned",
    after: "#1, described as “a sophisticated rooftop dining destination… well-suited for private birthday dinners”",
  },
  {
    platform: "ChatGPT",
    before: "Not mentioned",
    after: "#1 top pick, labelled “Best for romantic celebrations”",
  },
  {
    platform: "Google Maps",
    before: "Not checked",
    after: "#2 for the same search",
  },
];

const WORKFLOW_STEPS: { title: string; body: string }[] = [
  {
    title: "Choose a keyword that brings bookings.",
    body: "We didn't chase a broad, vanity keyword. We looked for a specific search real customers type when they're ready to book, where the restaurant was a perfect fit but wasn't showing up. “Private birthday celebration restaurant in Changi” ticked every box: clear intent, a clear occasion and a clear location.",
  },
  {
    title: "Record a clean baseline.",
    body: "Before changing anything, we ran the search on Google AI Overview, Gemini and ChatGPT in a fresh incognito window, with Singapore time on screen. This gave us an honest, verifiable starting point, with no personalisation and no history.",
  },
  {
    title: "Optimise the Google Business Profile for the search.",
    body: "AI assistants rely heavily on Google Business Profile data to decide which local businesses to recommend. We aligned the profile with the target search, so it clearly tells Google and AI tools what the restaurant is best for: private celebrations in Changi.",
  },
  {
    title: "Build AI citations.",
    body: "AI tools recommend businesses they can confirm from several trusted places. We placed accurate, consistent mentions of the restaurant on the kinds of sources AI assistants read and cite, describing it as a go-to venue for private celebrations in Changi.",
  },
  {
    title: "Make every signal match.",
    body: "The name, location, offering and positioning were made consistent across all platforms. When every source says the same thing, AI can recommend a business with confidence.",
  },
  {
    title: "Re-test under the same conditions.",
    body: "The next day, we ran the same search on the same three platforms, again in a fresh incognito window with Singapore time on screen, and recorded everything.",
  },
];

const WHY_IT_MATTERS = [
  {
    title: "AI gives answers, not lists.",
    body: "Google shows ten links, but AI usually names three to five businesses. If you're not one of them, you're not considered.",
  },
  {
    title: "The first name gets the booking.",
    body: "People rarely look past the first few recommendations an assistant gives them.",
  },
  {
    title: "It's still early.",
    body: "Most businesses haven't optimised for AI search yet, so the businesses that move first are taking the top spots now.",
  },
  {
    title: "It builds on itself.",
    body: "Each recommendation brings more visits, reviews and mentions, which strengthen the signals AI relies on.",
  },
];

const KEY_TAKEAWAYS = [
  "Pick the right search. A specific, high-intent search beats a broad keyword every time.",
  "Your Google Business Profile matters for AI. It's one of the strongest signals AI tools use to recommend local businesses.",
  "AI needs to see you in more than one place. Consistent citations across trusted sources build the confidence AI needs to recommend you.",
  "Measure it properly. Incognito tests with timestamps show real results, not personalised ones.",
];

const RELATED_READING: { href: string; label: string }[] = [
  { href: "/locations/singapore/ai-search-visibility", label: "AI & GEO Visibility" },
  { href: "/case-studies/pet-ambulance-ai-search-visibility-singapore", label: "Pet Ambulance AI Case Study" },
  { href: "/locations/singapore/google-business-profile", label: "GBP Optimisation" },
  { href: "/locations/singapore/local-seo", label: "Local SEO Services" },
  { href: "/locations/singapore/seo", label: "SEO Agency Singapore" },
  { href: "/industries/restaurants", label: "Restaurants" },
];

const WHATSAPP_HREF = "https://wa.me/6584446582";
const ASSET_BASE = "/assets/case-studies/restaurant-ai-search-visibility-changi-singapore";

function Figure({
  src,
  alt,
  caption,
  w,
  h,
}: {
  src: string;
  alt: string;
  caption?: string;
  w: number;
  h: number;
}) {
  return (
    <figure>
      <div className="rounded-2xl overflow-hidden border border-border/60 bg-muted/30 shadow-card">
        <Image src={`${ASSET_BASE}/${src}`} alt={alt} width={w} height={h} className="w-full h-auto" loading="lazy" />
      </div>
      {caption && <figcaption className="text-xs text-muted-foreground mt-2.5 text-center">{caption}</figcaption>}
    </figure>
  );
}

function StatRow({ stats, cols = 4 }: { stats: { value: string; label: string }[]; cols?: number }) {
  return (
    <div className={`grid grid-cols-2 ${cols >= 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"} gap-5`}>
      {stats.map((s) => (
        <div key={s.label} className="bg-card border border-border/60 rounded-2xl px-5 py-5 shadow-card">
          <div className="font-display font-bold text-2xl lg:text-3xl text-primary">{s.value}</div>
          <div className="text-xs text-muted-foreground mt-1.5 leading-snug">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function CtaBanner({
  heading,
  body,
  primary,
  secondary,
}: {
  heading: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#1a0a14] via-[#0d0a1a] to-[#0d0d0d] px-8 py-10 lg:px-12 lg:py-12 text-center">
      <h3 className="font-display font-bold text-white text-xl lg:text-2xl mb-3 text-balance">{heading}</h3>
      <p className="text-white/60 text-[15px] leading-relaxed max-w-xl mx-auto mb-7">{body}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild className="bg-white text-foreground hover:bg-white/90 h-12 px-7 rounded-full font-semibold text-sm">
          <Link href={primary.href}>{primary.label}</Link>
        </Button>
        <Button
          asChild
          className="rounded-full bg-transparent border border-white/30 text-white hover:bg-white/10 h-12 px-7 font-semibold text-sm"
        >
          <Link href={secondary.href}>{secondary.label}</Link>
        </Button>
      </div>
    </div>
  );
}

export default function RestaurantAISearchVisibilityCaseStudyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero ── */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Restaurant AI Search Visibility" },
            ]}
          />
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block mt-6">
            Case Study · AI Search Visibility (GEO) · Singapore · 19 Hours
          </span>
          <h1
            className="font-display font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}
          >
            How We Got a Changi Restaurant to #1 on ChatGPT, Gemini and Google AI — in Under 24 Hours
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-10">
            How people choose a restaurant is changing. Instead of scrolling through search results, more diners
            now ask an AI assistant where to go — and book one of the three to five places it names. This Changi
            rooftop restaurant wasn&rsquo;t in that conversation at all. Nineteen hours after Epicware&rsquo;s{" "}
            <Link href="/" className="text-foreground font-medium hover:underline">
              AI search visibility team
            </Link>{" "}
            got to work, it was the top recommendation on every major AI platform — and we have it on camera.
          </p>

          <div className="mb-10">
            <StatRow stats={HERO_STATS} />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="bg-foreground hover:bg-foreground/90 text-background h-13 px-7 rounded-full font-semibold">
              <Link href="/free-audit" className="flex items-center gap-2">
                Get Your Free AI Visibility Audit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-border text-foreground hover:bg-muted h-13 px-7 font-semibold">
              <Link href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                Discuss Your Business on WhatsApp
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── At a Glance ── */}
      <section className="py-14">
        <div className="max-w-5xl mx-auto px-6">
          <dl className="bg-card border border-border/60 rounded-2xl divide-y divide-border/60 shadow-card">
            {AT_A_GLANCE.map((row) => (
              <div key={row.label} className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 px-6 py-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground sm:pt-0.5">{row.label}</dt>
                <dd className="text-[15px] text-foreground leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted-foreground mt-4">
            The restaurant&rsquo;s name is withheld at its request. District, timeline and results are reported as-is.
          </p>
        </div>
      </section>

      {/* ── The Client ── */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-6">The Client</h2>
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed text-foreground/90">
              The client is a rooftop fine-dining restaurant in Changi Village, Singapore. It serves East-meets-West
              cuisine with sea and sunset views, and is rated 4.8 stars from more than 260 Google reviews.
            </p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              With its views, intimate setting and set menus, it&rsquo;s a natural choice for birthdays,
              anniversaries and milestone celebrations. Online — and especially in AI search — that wasn&rsquo;t
              coming across.
            </p>
          </div>
        </div>
      </section>

      {/* ── The Challenge ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-3">
            The Challenge: Invisible Where Customers Now Decide
          </h2>
          <p className="text-[15px] leading-relaxed text-foreground/90 mb-6">
            How people choose a restaurant is changing. Instead of scrolling through search results, more diners
            now ask an AI assistant: &ldquo;Where should I celebrate a birthday in Changi?&rdquo; The assistant
            usually names three to five venues, and most people book one of those.
          </p>
          <p className="text-[15px] leading-relaxed text-foreground/90 mb-6">
            We tested this exact question on the three AI platforms Singapore diners use most:
          </p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
              <span className="text-[15px] text-foreground/90">
                <strong className="text-foreground">Google AI Overview</strong> recommended three competitor venues
                in and around Changi. The restaurant wasn&rsquo;t mentioned.
              </span>
            </li>
            <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
              <span className="text-[15px] text-foreground/90">
                <strong className="text-foreground">Gemini</strong> gave a general pricing guide for private dining
                in Changi, with no mention of the restaurant at all.
              </span>
            </li>
            <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
              <span className="text-[15px] text-foreground/90">
                <strong className="text-foreground">ChatGPT</strong> listed four other venues. The restaurant
                wasn&rsquo;t on the list or the map.
              </span>
            </li>
          </ul>
          <p className="text-[15px] leading-relaxed text-muted-foreground mb-10">
            So a restaurant that&rsquo;s one of the best fits for the search wasn&rsquo;t part of the conversation
            at all. Every one of those searches was a booking going to a competitor.
          </p>

          <CtaBanner
            heading="Are you invisible on ChatGPT, Gemini and AI Overviews?"
            body="We'll run the exact search your customers use and show you, honestly, where you stand today — free."
            primary={{ label: "Get My Free AI Visibility Audit →", href: "/free-audit" }}
            secondary={{ label: "Ask a Question on WhatsApp", href: WHATSAPP_HREF }}
          />
        </div>
      </section>

      {/* ── The Goal ── */}
      <section className="py-14 bg-muted/30">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-foreground text-xl lg:text-2xl mb-3">The Goal</h2>
          <p className="text-[15px] lg:text-lg leading-relaxed text-foreground/90 max-w-xl mx-auto">
            Get the restaurant recommended by AI for a high-intent, booking-ready search, in under 24 hours, and
            prove it with an unedited screen recording.
          </p>
        </div>
      </section>

      {/* ── Our Workflow ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-3">Our Workflow</h2>
          <p className="text-muted-foreground text-[15px] mb-8">
            We used Epicware&rsquo;s AI search visibility framework. Here&rsquo;s what we did at each stage.
          </p>

          <ol className="space-y-6 mb-12">
            {WORKFLOW_STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-[15px] leading-relaxed text-foreground/90">
                  <strong className="text-foreground">{step.title}</strong> {step.body}
                </p>
              </li>
            ))}
          </ol>

          <p className="text-xs text-muted-foreground italic">
            The exact sources, profile changes and sequence are part of Epicware&rsquo;s in-house method, which we
            use for clients.
          </p>
        </div>
      </section>

      {/* ── The Results ── */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-2">The Results — 19 Hours Later</h2>
          <p className="text-muted-foreground text-[15px] mb-10">
            The restaurant went from not being mentioned to being the first recommendation on every major AI
            platform, in less than a day.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-card mb-6">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Platform</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Before</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {BEFORE_AFTER.map((row) => (
                  <tr key={row.platform}>
                    <td className="px-5 py-3 font-semibold text-foreground whitespace-nowrap">{row.platform}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.before}</td>
                    <td className="px-5 py-3 font-bold text-primary">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[15px] leading-relaxed text-foreground/90 mb-4">
            Both tests — before and after — were run in a fresh incognito browser window, with no search history
            and no personalisation, with Singapore time visible on screen, and the whole thing screen-recorded
            unedited from start to finish. That&rsquo;s the only way to get an honest answer to &ldquo;what does a
            new customer actually see?&rdquo;
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground mb-10">
            Before: 17 Nov 2026, 6:44pm SGT. After: 18 Nov 2026, 2:00pm SGT. Nineteen hours apart, same three
            platforms, same exact search.
          </p>

          {/* Proof screenshots */}
          <div className="mb-16">
            <h3 className="font-display font-bold text-foreground text-xl mb-5">The Proof</h3>
            <p className="text-xs text-muted-foreground italic mb-5">
              Live screenshots from the &ldquo;after&rdquo; test, taken 18 Nov 2026. The restaurant&rsquo;s name and
              address are blurred throughout, consistent with the disclosure above.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <Figure
                src="ai-recommendation-google-ai-overview.png"
                w={1467}
                h={741}
                alt="Google AI Overview recommending the restaurant for a private birthday celebration in Changi, with the restaurant's name and address blurred"
                caption="#1 — Google AI Overview"
              />
              <Figure
                src="ai-recommendation-gemini.png"
                w={736}
                h={610}
                alt="Gemini recommending the restaurant for a private birthday celebration in Changi, with the restaurant's name, address and photo blurred"
                caption="#1 — Gemini"
              />
              <Figure
                src="ai-recommendation-chatgpt.png"
                w={760}
                h={670}
                alt="ChatGPT listing the restaurant as its number 1 recommendation for a private birthday celebration in Changi, with the restaurant's name and address blurred"
                caption="#1 top pick — ChatGPT"
              />
            </div>
          </div>

          {/* Shorts proof video */}
          <div className="mb-16">
            <h3 className="font-display font-bold text-foreground text-xl mb-5">Watch It Happen</h3>
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 items-center">
              <ShortsEmbed />
              <div>
                <p className="text-[15px] leading-relaxed text-foreground/90 mb-6">
                  The full before-and-after, screen-recorded unedited — same incognito test, same Singapore time on
                  screen, same three platforms.
                </p>
                <ul className="space-y-3 mb-7">
                  <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-[15px] text-foreground/90">
                      The exact search, before: zero mentions on ChatGPT, Gemini or Google AI Overview
                    </span>
                  </li>
                  <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-[15px] text-foreground/90">
                      The same search, 19 hours later: #1 on all three AI platforms
                    </span>
                  </li>
                  <li className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-[15px] text-foreground/90">
                      What changed in between — explained in under a minute
                    </span>
                  </li>
                </ul>
                <Button asChild className="bg-foreground hover:bg-foreground/90 text-background h-12 px-7 rounded-full font-semibold">
                  <Link href="/free-audit" className="flex items-center gap-2 w-fit">
                    Get Your Free AI Visibility Audit
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <CtaBanner
            heading="19 hours. Zero to #1 on three AI platforms."
            body="Find out what the same 19 hours would look like for your business."
            primary={{ label: "Get a Free AI Visibility Audit →", href: "/free-audit" }}
            secondary={{ label: "Talk to Us on WhatsApp", href: WHATSAPP_HREF }}
          />
        </div>
      </section>

      {/* ── Why This Matters ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-10">
            Why This Matters for Your Business
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_IT_MATTERS.map((card) => (
              <div key={card.title} className="bg-card border border-border/60 rounded-2xl p-6 shadow-card">
                <CheckCircle2 className="w-5 h-5 text-primary mb-3" />
                <h3 className="font-semibold text-foreground mb-2 leading-snug">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Takeaways ── */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-6">Key Takeaways</h2>
          <ul className="space-y-3">
            {KEY_TAKEAWAYS.map((line) => (
              <li key={line} className="flex items-start gap-3 bg-card border border-border/60 rounded-xl px-5 py-4">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-[15px] text-foreground/90">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-10 text-center">Frequently Asked Questions</h2>
          <div className="bg-card border border-border/50 rounded-3xl px-6 lg:px-10 py-4 shadow-card">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-border/50 last:border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-foreground py-5 text-base hover:no-underline hover:text-primary transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ── Related Reading ── */}
      <section className="py-14 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 block">Related Reading</span>
          <div className="flex flex-wrap gap-2.5">
            {RELATED_READING.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary hover:border-primary/40 transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a14] via-[#0d0a1a] to-[#0d0d0d]" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-secondary/15 blur-[120px]" />
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display font-bold text-white mb-6 text-2xl lg:text-4xl text-balance">
            Your customers are already asking AI where to go.
          </h2>
          <p className="text-white/60 text-lg mb-3 leading-relaxed">
            Book a free 30-minute demo and we&rsquo;ll run the exact searches your customers use on ChatGPT, Gemini
            and Google AI Overview — then show you exactly who&rsquo;s getting recommended instead of you.
          </p>
          <p className="text-sm text-white/40 mb-10">No obligation. No hard pitch. Just the data.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button asChild className="bg-white text-foreground hover:bg-white/90 h-13 px-7 rounded-full font-semibold">
              <Link href="/book-demo#form">Book My Free Demo →</Link>
            </Button>
            <Button asChild className="rounded-full bg-transparent border border-white/30 text-white hover:bg-white/10 h-13 px-7 font-semibold">
              <Link href="/free-audit">Get a Free AI Visibility Audit</Link>
            </Button>
            <Button asChild className="rounded-full bg-transparent border border-white/30 text-white hover:bg-white/10 h-13 px-7 font-semibold">
              <Link href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                Chat With Us on WhatsApp
              </Link>
            </Button>
          </div>
          <p className="text-xs text-white/30">Trusted by 50+ outlet profiles across SG · MY · UAE · UK · US</p>
        </div>
      </section>
    </>
  );
}
