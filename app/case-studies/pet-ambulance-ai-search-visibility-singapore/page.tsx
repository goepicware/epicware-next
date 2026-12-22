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

export const metadata: Metadata = {
  title: "Pet Ambulance AI Search Visibility Case Study Singapore",
  description:
    "How a 24/7 Singapore pet ambulance went from a profile stuck in verification to 8 #1 AI search placements and a #1 Google Maps grid rank in 10 weeks.",
  alternates: { canonical: "https://www.epicware.ai/case-studies/pet-ambulance-ai-search-visibility-singapore" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "How a Singapore Pet Ambulance Won #1 on ChatGPT, Gemini and Google AI in 10 Weeks | Epicware",
    description:
      "How a 24/7 Singapore pet ambulance went from a profile stuck in verification to 8 #1 AI search placements and a #1 Google Maps grid rank in 10 weeks.",
    url: "https://www.epicware.ai/case-studies/pet-ambulance-ai-search-visibility-singapore",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How a Singapore Pet Ambulance Became the #1 Answer on ChatGPT, Gemini and Google Maps",
  description:
    "How a 24/7 Singapore pet ambulance went from a profile stuck in verification to 8 #1 AI search placements and a #1 Google Maps grid rank in 10 weeks.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  image: {
    "@type": "ImageObject",
    url: "https://www.epicware.ai/assets/HeroBanner-og.jpg",
    width: 1448,
    height: 1086,
  },
  author: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  publisher: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  url: "https://www.epicware.ai/case-studies/pet-ambulance-ai-search-visibility-singapore",
};

const FAQS = [
  {
    q: "What is AI search visibility (GEO), and why does it matter for an emergency pet service?",
    a: "In a true emergency, a pet owner doesn't compare ten websites. They call or tap whoever an AI assistant or Google names first. GEO — generative engine optimisation — is the work of making sure that first name is yours, not a competitor's, across ChatGPT, Gemini, Google AI Overviews, AI Mode and the Maps grid.",
  },
  {
    q: "Why did this take 10 weeks instead of the 19 hours some AI visibility case studies mention?",
    a: "Two things determine speed: how specific the target search is, and how much groundwork already exists. Royal Animal Rescue's Business Profile access came in late, and Google's own verification took a full month, so posting and citation work only began properly in month two. Even with that delay, the account reached #1 across every AI platform it tracks within 10 weeks of being handed the keys.",
  },
  {
    q: "What's the difference between the AI search placements and the Google Maps grid result?",
    a: "The AI search placements show whether ChatGPT, Gemini, Google AI Overviews and AI Mode name the business as the answer to a specific question. The Maps grid is a separate, stricter test: we run the same search from 25 points spaced roughly a kilometre apart across the service area and record the average rank Google Maps shows at each point — not just from one spot, or from inside the business's own neighbourhood.",
  },
  {
    q: "Why does review management matter for AI visibility?",
    a: "AI assistants and Google Maps both weight rating and review volume heavily when deciding who to recommend for an emergency. Replying to every five-star review signals an active, trustworthy business, and reporting reviews that break Google's policies keeps the rating honest rather than inflated or dragged down by fakes.",
  },
  {
    q: "What's included in the Epicware Authority Plan?",
    a: "For Royal Animal Rescue, it covered full Google Business Profile optimisation, five keyword-led posts a week, review management, an AI citation strategy across forums, blogs, Q&A sites and social platforms, plus weekly AI search checks and monthly Google Maps grid scans — all tracked and reported monthly.",
  },
  {
    q: "Will this work for businesses outside veterinary and pet services?",
    a: "Yes — the method applies to any local business, provided the target searches genuinely match what the business does. We don't manufacture a fit that isn't there; we find the specific, high-intent searches a business is already a strong match for, then fix the Business Profile, review and citation signals holding it back from being recommended.",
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
  { value: "8", label: "#1 AI search placements" },
  { value: "+89%", label: "Google Business Profile interactions" },
  { value: "4.8★", label: "Google rating, up from 4.7 (110 reviews)" },
  { value: "10 wks", label: "profile stuck in verification to #1" },
];

const AT_A_GLANCE: { label: string; value: string }[] = [
  { label: "Client", value: "Royal Animal Rescue (RAR), a 24/7 pet ambulance, vet transport and rescue service, Singapore" },
  { label: "Industry", value: "Veterinary emergency transport and animal rescue" },
  { label: "Plan", value: "Epicware Authority Plan" },
  { label: "Starting point", value: "Business Profile access came in late and Google verification took longer than expected, delaying the campaign by a month" },
  { label: "Target searches", value: "“pet ambulance singapore”, “emergency vet transport Singapore”, “pet emergency transport Singapore”, “animal rescue service Singapore”, “animal ambulance near me”" },
  { label: "Result", value: "8 #1 placements across ChatGPT, Gemini, Google AI Overviews and AI Mode, plus #1 at all 25 points of the Google Maps grid for “pet ambulance singapore”" },
  { label: "Time taken", value: "10 weeks (22 September to 3 December 2026)" },
  { label: "Proof", value: "Live screenshots of Royal Animal Rescue ranked #1, taken directly from each AI platform and Google Maps" },
];

const RESULTS_TABLE: { label: string; before: string; after: string; change: string }[] = [
  { label: "Google Business Profile interactions / month", before: "81", after: "153", change: "+89%" },
  { label: "Website clicks from Google / month", before: "54", after: "73", change: "+35%" },
  { label: "Phone calls from Google / month", before: "27", after: "34", change: "+26%" },
  { label: "Google rating", before: "4.7★", after: "4.8★", change: "Up" },
];

const AI_PLACEMENTS: { keyword: string; platform: string }[] = [
  { keyword: "pet ambulance singapore", platform: "ChatGPT" },
  { keyword: "pet ambulance singapore", platform: "Google AI Mode" },
  { keyword: "emergency vet transport Singapore", platform: "ChatGPT" },
  { keyword: "emergency vet transport Singapore", platform: "Google AI Overviews" },
  { keyword: "pet emergency transport Singapore", platform: "Google Gemini" },
  { keyword: "pet emergency transport Singapore", platform: "Google AI Overviews + Map Pack" },
  { keyword: "animal rescue service Singapore", platform: "Google AI Overviews + Map Pack" },
  { keyword: "animal ambulance near me", platform: "Google AI Overviews" },
];

const MAPS_GRID: { keyword: string; avgPosition: string; note?: string }[] = [
  { keyword: "pet ambulance singapore", avgPosition: "1.0", note: "#1 at all 25 points" },
  { keyword: "pet rescue Singapore", avgPosition: "1.1" },
  { keyword: "animal rescue singapore", avgPosition: "1.2" },
  { keyword: "emergency vet transport Singapore", avgPosition: "1.9" },
  { keyword: "pet emergency rescue", avgPosition: "3.5", note: "up from 4.2" },
];

const WORKFLOW_STEPS: { title: string; body: string }[] = [
  {
    title: "Optimise the Google Business Profile.",
    body: "We rebuilt the listing so it's complete, accurate and built to convert — the single strongest signal AI assistants and Google Maps use to decide who to recommend in an emergency.",
  },
  {
    title: "Publish five keyword-led posts a week.",
    body: "Every post targeted a real search a panicked pet owner might type, each ending in a clear “Call Now” button rather than a generic sign-off.",
  },
  {
    title: "Manage reviews, not just collect them.",
    body: "We replied to every new five-star review and reported the ones that broke Google's review policies, so the rating reflected real service, not noise.",
  },
  {
    title: "Build AI citations across the sources assistants read.",
    body: "We placed accurate, consistent mentions of Royal Animal Rescue on Medium, Quora, WriteUpCafe, X and Facebook Groups — the kinds of forums, blogs, Q&A sites and social platforms AI tools cite when answering a question.",
  },
  {
    title: "Track it every week, not just at the end.",
    body: "Weekly AI search checks across ChatGPT, Gemini and Google AI Overviews/Mode, plus a monthly 25-point Google Maps grid scan, caught drift early instead of finding out three months later.",
  },
];

const TIMELINE: { period: string; body: string }[] = [
  { period: "22 September", body: "Onboarding and baseline. Business Profile access and Google verification were still pending." },
  { period: "October", body: "Profile access and verification cleared. The first 10 AI citations went live." },
  { period: "November", body: "Full activation: 40 posts published (the regular 20, plus the 20 held back during verification), 10 more AI citations, weekly AI checks, and a policy-violating review removed." },
  { period: "3 December", body: "#1 across AI search — the milestone this case study reports." },
];

const WHY_IT_MATTERS = [
  {
    title: "In an emergency, there's no second search.",
    body: "A panicked pet owner calls or taps the first answer they get, from Google Maps or an AI assistant. If you're not that answer, the call goes to a competitor.",
  },
  {
    title: "AI names a short list, not ten links.",
    body: "ChatGPT, Gemini and Google's AI tools usually name three to five businesses by name. Being one of them is the only way to be considered at all.",
  },
  {
    title: "A verification delay doesn't have to cost you the quarter.",
    body: "Royal Animal Rescue lost a full month to Business Profile access and Google verification, and still reached #1 across every AI platform it tracks within 10 weeks once real work began.",
  },
  {
    title: "Rating and reviews compound.",
    body: "Replying to every five-star review and clearing out policy-violating ones lifted the rating from 4.7 to 4.8★ — which then reinforces every AI and Maps recommendation that follows.",
  },
];

const KEY_TAKEAWAYS = [
  "Pick searches your customers actually use in an emergency. Specific, high-intent phrases beat broad category terms.",
  "A stuck verification doesn't mean a stuck campaign. Royal Animal Rescue lost a month to profile access and still won #1 across AI search in 10 weeks.",
  "Measure Maps rank from more than one point. A search from your own office can look great and still miss how most of the service area actually sees you — a 25-point grid scan doesn't.",
  "Review management is part of AI visibility, not separate from it. Replying to five-star reviews and reporting fake ones raised the rating and strengthened every recommendation after it.",
];

const RELATED_READING: { href: string; label: string }[] = [
  { href: "/locations/singapore/ai-search-visibility", label: "AI & GEO Visibility" },
  { href: "/locations/singapore/ai-search-visibility/geo", label: "GEO Agency Singapore" },
  { href: "/locations/singapore/ai-search-visibility/aeo", label: "AEO Agency Singapore" },
  { href: "/case-studies/restaurant-ai-search-visibility-changi-singapore", label: "Changi Restaurant AI Case Study" },
  { href: "/locations/singapore/google-business-profile", label: "GBP Optimisation" },
  { href: "/locations/singapore/review-management", label: "Review Management" },
  { href: "/locations/singapore/local-seo", label: "Local SEO Services" },
  { href: "/locations/singapore/seo", label: "SEO Agency Singapore" },
];

const WHATSAPP_HREF = "https://wa.me/6584446582";
const ASSET_BASE = "/assets/case-studies/pet-ambulance-ai-search-visibility-singapore";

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

export default function PetAmbulanceAISearchVisibilityCaseStudyPage() {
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
              { label: "Pet Ambulance AI Search Visibility" },
            ]}
          />
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block mt-6">
            Case Study · AI Search Visibility (GEO) · Singapore · 10 Weeks
          </span>
          <h1
            className="font-display font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.1rem)" }}
          >
            How a Singapore Pet Ambulance Became the #1 Answer on ChatGPT, Gemini and Google Maps
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mb-10">
            Royal Animal Rescue (RAR) runs a 24/7 pet ambulance, vet transport and rescue service across Singapore
            — the kind of business where being found a few minutes faster genuinely matters. A late Business
            Profile handover and a slow Google verification meant the campaign effectively lost its first month.
            Ten weeks after Epicware&rsquo;s{" "}
            <Link href="/" className="text-foreground font-medium hover:underline">
              AI search visibility team
            </Link>{" "}
            got to work, RAR was the #1 answer across every major AI platform and the Google Maps grid for its core
            emergency searches.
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
        </div>
      </section>

      {/* ── The Client ── */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-6">The Client</h2>
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed text-foreground/90">
              Royal Animal Rescue (RAR) runs a 24/7 pet ambulance, vet transport and rescue service across
              Singapore. Rescues are handled by Animal Rescue Officers, and medical cases are attended by a
              Veterinary Paramedic and an EMT. The team also runs Pet First Aid &amp; CPR courses and provides
              medical standby for pet events.
            </p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              In an emergency, pet owners call whoever they find first. A panicked owner doesn&rsquo;t compare ten
              websites — they tap the top result on Google Maps or ask an AI assistant, and Royal Animal Rescue
              needed to be that answer.{" "}
              <Link
                href="https://www.royalanimalrescuesg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium hover:underline"
              >
                royalanimalrescuesg.com
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── The Challenge ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-3">
            The Challenge: A Late Start on a Profile That Wasn&rsquo;t Even Verified Yet
          </h2>
          <p className="text-[15px] leading-relaxed text-foreground/90 mb-6">
            The campaign started late. Access to the Business Profile came in after the official start date, and
            Google&rsquo;s own verification took longer than expected — so posting couldn&rsquo;t begin in the
            first month at all. For a business whose entire value proposition is speed, losing a month before the
            work even started was exactly the wrong way to begin.
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground mb-10">
            Meanwhile, the searches that matter most for RAR — &ldquo;pet ambulance singapore&rdquo;,
            &ldquo;emergency vet transport Singapore&rdquo;, &ldquo;animal ambulance near me&rdquo; — are exactly
            the kind of high-intent, no-time-to-shop-around queries where AI assistants and Google Maps decide who
            gets the call.
          </p>

          <CtaBanner
            heading="Is your business invisible on ChatGPT, Gemini and AI Overviews?"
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
            Make Royal Animal Rescue the #1 answer AI assistants and Google Maps give for Singapore&rsquo;s core
            pet-emergency searches — despite losing the first month to profile verification.
          </p>
        </div>
      </section>

      {/* ── Our Workflow ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-3">Our Workflow</h2>
          <p className="text-muted-foreground text-[15px] mb-8">
            Five things, run every week of the Epicware Authority Plan.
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

          <h3 className="font-display font-bold text-foreground text-xl mb-5">The Timeline</h3>
          <ol className="space-y-4">
            {TIMELINE.map((t) => (
              <li key={t.period} className="flex gap-4 bg-card border border-border/60 rounded-xl px-5 py-4">
                <span className="shrink-0 w-24 sm:w-28 text-xs font-bold uppercase tracking-wide text-primary pt-0.5">
                  {t.period}
                </span>
                <p className="text-[15px] leading-relaxed text-foreground/90">{t.body}</p>
              </li>
            ))}
          </ol>

          <p className="text-xs text-muted-foreground italic mt-6">
            The exact sources, profile changes and sequence are part of Epicware&rsquo;s in-house method, which we
            use for clients.
          </p>
        </div>
      </section>

      {/* ── The Results ── */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display font-bold text-foreground text-2xl lg:text-3xl mb-2">The Results</h2>
          <p className="text-muted-foreground text-[15px] mb-10">
            Comparing September 2026 (baseline) to November 2026, after the delayed start was fully caught up.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-card mb-6">
            <table className="w-full text-sm min-w-[560px]">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Metric</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Sept 2026</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Nov 2026</th>
                  <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {RESULTS_TABLE.map((row) => (
                  <tr key={row.label}>
                    <td className="px-5 py-3 font-semibold text-foreground">{row.label}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.before}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.after}</td>
                    <td className="px-5 py-3 font-bold text-primary whitespace-nowrap">{row.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[15px] leading-relaxed text-foreground/90 mb-10">
            Over the same window, the team published 40 Google posts in November alone — the regular 20 plus the
            20 held back during verification — placed 20 AI citations across two months, and removed one review
            that broke Google&rsquo;s policies while replying to every new five-star review.
          </p>

          {/* AI search placements */}
          <div className="mb-12">
            <h3 className="font-display font-bold text-foreground text-xl mb-5">AI Search Placements</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground mb-5">
              Eight #1 placements across the four AI platforms Singapore pet owners use most, for five distinct
              emergency searches.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-card">
              <table className="w-full text-sm min-w-[480px]">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Search</th>
                    <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Platform</th>
                    <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {AI_PLACEMENTS.map((row) => (
                    <tr key={`${row.keyword}-${row.platform}`}>
                      <td className="px-5 py-3 text-foreground">&ldquo;{row.keyword}&rdquo;</td>
                      <td className="px-5 py-3 text-muted-foreground">{row.platform}</td>
                      <td className="px-5 py-3 font-bold text-primary">#1</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Maps grid */}
          <div className="mb-16">
            <h3 className="font-display font-bold text-foreground text-xl mb-5">The Google Maps Grid</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground mb-5">
              We ran each search from 25 points, spaced roughly a kilometre apart, across the service area —
              lower average position is better. Royal Animal Rescue shows at or near the top of the map pack for
              its core emergency searches.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-card">
              <table className="w-full text-sm min-w-[440px]">
                <thead>
                  <tr className="border-b border-border/60">
                    <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Search</th>
                    <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Avg. position (25 points)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {MAPS_GRID.map((row) => (
                    <tr key={row.keyword}>
                      <td className="px-5 py-3 text-foreground">&ldquo;{row.keyword}&rdquo;</td>
                      <td className="px-5 py-3 font-bold text-primary">
                        {row.avgPosition}
                        {row.note && <span className="font-normal text-muted-foreground ml-2 text-xs">({row.note})</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Proof screenshots */}
          <div className="mb-16">
            <h3 className="font-display font-bold text-foreground text-xl mb-5">The Proof</h3>
            <p className="text-xs text-muted-foreground italic mb-5">
              Live screenshots taken directly from each platform, showing Royal Animal Rescue ranked #1 for its
              core emergency searches.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <Figure
                src="pet-ambulance-singapore-chatgpt.png"
                w={1179}
                h={736}
                alt="ChatGPT naming Royal Animal Rescue as the #1 recommendation for 'pet ambulance singapore'"
                caption="#1 — ChatGPT, “pet ambulance singapore”"
              />
              <Figure
                src="pet-ambulance-singapore-ai-mode.png"
                w={847}
                h={685}
                alt="Google AI Mode naming Royal Animal Rescue first for 'pet ambulance singapore', describing it as Singapore's first dedicated 24-hour private pet ambulance service"
                caption="#1 — Google AI Mode, “pet ambulance singapore”"
              />
              <Figure
                src="pet-ambulance-singapore-local-map-pack.png"
                w={1273}
                h={739}
                alt="Google Maps local map pack showing Royal Animal Rescue first, rated 4.8 stars from 109 reviews, for 'pet ambulance singapore'"
                caption="#1 — Local Map Pack, “pet ambulance singapore”"
              />
              <Figure
                src="emergency-vet-transport-singapore-chatgpt.png"
                w={1393}
                h={682}
                alt="ChatGPT listing Royal Animal Rescue as its number 1 recommendation for 'emergency vet transport Singapore'"
                caption="#1 — ChatGPT, “emergency vet transport Singapore”"
              />
              <Figure
                src="emergency-vet-transport-singapore-ai-overviews.png"
                w={1026}
                h={618}
                alt="Google AI Overview naming Royal Animal Rescue (RAR) first under Emergency Pet Ambulances and Transport Services for 'emergency vet transport Singapore'"
                caption="#1 — Google AI Overviews, “emergency vet transport Singapore”"
              />
              <Figure
                src="pet-emergency-transport-singapore-gemini.png"
                w={1374}
                h={827}
                alt="Gemini listing Royal Animal Rescue first in a comparison table of emergency pet transport options for 'pet emergency transport Singapore'"
                caption="#1 — Gemini, “pet emergency transport Singapore”"
              />
              <Figure
                src="pet-emergency-transport-singapore-ai-overviews-map-pack.png"
                w={1693}
                h={751}
                alt="Google AI Overview and local map pack both naming Royal Animal Rescue first, rated 4.8 stars from 110 reviews, for 'pet emergency transport Singapore'"
                caption="#1 — AI Overviews + Map Pack, “pet emergency transport Singapore”"
              />
              <Figure
                src="animal-rescue-service-singapore-ai-overviews-map-pack.png"
                w={1753}
                h={669}
                alt="Google AI Overview naming Royal Animal Rescue first for 24/7 pet and community animal ambulance under 'animal rescue service Singapore'"
                caption="#1 — AI Overviews + Map Pack, “animal rescue service Singapore”"
              />
              <Figure
                src="animal-ambulance-near-me-ai-overviews.png"
                w={1549}
                h={744}
                alt="Google AI Overview naming Royal Animal Rescue first for 'animal ambulance near me', with its website royalanimalrescuesg.com shown in the sources panel"
                caption="#1 — Google AI Overviews, “animal ambulance near me”"
              />
            </div>
          </div>

          <CtaBanner
            heading="A stuck profile. A month lost. #1 in 10 weeks anyway."
            body="Find out what the same 10 weeks would look like for your business."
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
            Want to be the first business your customers find?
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
