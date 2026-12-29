import type { Metadata } from "next";
import Link from "next/link";
import CategoryHero from "@/components/category/CategoryHero";
import ServicesGrid from "@/components/category/ServicesGrid";
import FinalCTA from "@/components/home/FinalCTA";
import MoneyPageLinkRings from "@/components/site/MoneyPageLinkRings";
import ServiceLeadCTA from "@/components/site/ServiceLeadCTA";
import StickyMobileCTA from "@/components/products/StickyMobileCTA";
import { LEAD_CTA_CONFIG } from "@/lib/site/leadCTA";
import { getServiceLanguages } from "@/lib/site/content";

export const metadata: Metadata = {
  title: { absolute: "AI Search Agency Singapore | AI Visibility | Epicware" },
  description:
    "Epicware is an AI search agency in Singapore. Get your business recommended on ChatGPT, Gemini and Google AI Overviews. Book a free AI visibility audit.",
  alternates: {
    canonical: "https://www.epicware.ai/locations/singapore/ai-search-visibility",
    languages: getServiceLanguages("ai-search-visibility"),
  },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "AI Search Agency Singapore | AI Visibility | Epicware",
    description:
      "Epicware is an AI search agency in Singapore. Get your business recommended on ChatGPT, Gemini and Google AI Overviews. Book a free AI visibility audit.",
    url: "https://www.epicware.ai/locations/singapore/ai-search-visibility",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Search Visibility Singapore",
  serviceType: "AI Search Optimisation",
  description:
    "AEO, GEO and AI citation building for Singapore businesses. Get recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews.",
  provider: {
    "@type": "Organization",
    name: "Epicware Pte. Ltd.",
    url: "https://www.epicware.ai",
  },
  areaServed: { "@type": "Country", name: "Singapore" },
  url: "https://www.epicware.ai/locations/singapore/ai-search-visibility",
};

const HERO_STATS = [
  { value: "19 hrs", label: "not mentioned → #1 on ChatGPT, Gemini & Google AI Overview" },
  { value: "#1", label: "ChatGPT’s pick for an Orchard aesthetic clinic" },
  { value: "17.3K", label: "AI impressions in 6 months, 5-outlet restaurant chain" },
];

const SERVICE_CARDS = [
  {
    name: "Answer Engine Optimisation (AEO)",
    href: "/locations/singapore/ai-search-visibility/aeo",
    description: "Make your business the answer Google AI Overviews, ChatGPT and Gemini quote. Question research, answer-first pages, FAQs and schema.",
  },
  {
    name: "Generative Engine Optimisation (GEO)",
    href: "/locations/singapore/ai-search-visibility/geo",
    description: "Get your business recommended by ChatGPT, Gemini and Google AI. Google Business Profile alignment, AI citation building and consistent brand facts across platforms.",
  },
  {
    name: "AI visibility audit and tracking",
    href: "/ai-visibility",
    description: "See where you stand on every major AI platform, which competitors are named instead, and how that changes month by month. Every test is recorded in incognito with Singapore time on screen.",
  },
  {
    name: "Google Business Profile optimisation",
    href: "/locations/singapore/google-business-profile",
    description: "AI tools lean heavily on your Google Business Profile for local searches. We align your categories, services, description and posts with the searches you want to win.",
  },
  {
    name: "Reviews and reputation",
    href: "/locations/singapore/review-management",
    description: "AI reads your reputation too. We help you earn more genuine reviews and request removal of reviews that break Google’s policies.",
  },
  {
    name: "SEO for Google and AI",
    href: "/locations/singapore/seo",
    description: "AI tools read the pages that search engines trust. Our AI SEO agency team keeps your website ranking on Google so AI has strong pages to draw from.",
  },
];

const CASE_STUDIES = [
  {
    name: "Rooftop restaurant, Changi Village",
    stat: "From not mentioned to #1 on ChatGPT, Gemini and Google AI Overview in 19 hours",
    href: "/case-studies/restaurant-ai-search-visibility-changi-singapore",
  },
  {
    name: "Aesthetic clinic, Orchard and Hougang",
    stat: "ChatGPT’s #1 recommendation for “which is the best aesthetic medical clinic in orchard”. +25% calls and enquiries in the first 60 days.",
    href: "/case-studies/aesthetic-clinic-seo-singapore",
  },
  {
    name: "Halal restaurant chain, 5 outlets",
    stat: "Named first in Google AI Overviews for its two highest-value category searches. 17.3K generative AI impressions in 6 months.",
    href: "/case-studies/multi-outlet-restaurant-seo-case-study-singapore",
  },
  {
    name: "Furniture and mattress showroom, Ubi",
    stat: "3 Google AI Overview citations in 3 months, including the first source for “foam and latex mattress”.",
    href: "/case-studies/furniture-store-seo-singapore",
  },
];

const COMPARISON_ROWS: { label: string; typical: string; epicware: string }[] = [
  { label: "Who it’s built for", typical: "B2B, SaaS and ecommerce brands", epicware: "Singapore businesses customers visit, call or book" },
  { label: "Google Maps and Google Business Profile", typical: "Often left out", epicware: "Part of every AI search plan" },
  { label: "Proof", typical: "Logos and general claims", epicware: "Dated, incognito, screen-recorded tests" },
  { label: "AI case studies", typical: "Few or none with measured results", epicware: "AI results across F&B, aesthetics, retail and a multi-outlet chain" },
  { label: "Reviews", typical: "Usually not included", epicware: "Review generation and policy-violating review removal requests" },
  { label: "Tracking", typical: "Third-party tools or manual checks", epicware: "Our own platform for rankings, reviews and AI citations" },
  { label: "Promises", typical: "Vague promises of “ranking on ChatGPT”", epicware: "No guarantees, just tests you can verify" },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "What does an AI search agency do?",
    a: "An AI search agency helps your business get mentioned and recommended when customers ask ChatGPT, Gemini, Perplexity or Google AI for help. The work covers your Google Business Profile, website content, listings, reviews and mentions across the web, plus testing and reporting on what AI says about you.",
  },
  {
    q: "Which Singapore agency can help my business show up in AI search results?",
    a: "Epicware is an AI search agency in Singapore that focuses on local businesses. We've taken a Changi restaurant from not mentioned to #1 on ChatGPT, Gemini and Google AI Overview in 19 hours, with dated recordings, and we publish our case studies.",
  },
  {
    q: "How do I check if my business shows up in AI search?",
    a: "Ask ChatGPT, Gemini and Google the questions your customers would ask, in a private or incognito window so the results aren't personalised. Or book our free AI visibility audit, and we'll test your key searches and show you who is named instead.",
  },
  {
    q: "What is the difference between AI search optimisation and SEO?",
    a: "SEO helps your pages rank in Google's results. AI search optimisation helps your business get named inside AI answers. They support each other, because AI tools read pages that search engines trust.",
  },
  {
    q: "What is the difference between AEO and GEO?",
    a: "AEO makes your business the answer that AI and Google quote for specific questions. GEO gets your business recommended by AI tools like ChatGPT and Gemini.",
  },
  {
    q: "How long does AI search optimisation take?",
    a: "It depends on the search and the competition. Specific, high-intent searches can move within days; our fastest result took 19 hours. Broader, competitive searches take longer.",
  },
  {
    q: "How much does AI search optimisation cost in Singapore?",
    a: "At Epicware, AI search visibility is included in our Domination plan and above, together with local SEO and Google Business Profile management. Book a free AI visibility audit and we'll recommend the right plan.",
  },
  {
    q: "Can any agency guarantee ChatGPT will recommend my business?",
    a: "No. AI answers change and are personalised, so anyone who guarantees a ChatGPT recommendation is misleading you. We promise a proven method and dated, recorded tests you can check.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function AiSearchVisibilitySingaporePage() {
  const leadConfig = LEAD_CTA_CONFIG["ai-search-visibility"];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <CategoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: "Singapore", href: "/locations/singapore" },
          { label: "AI Search Visibility" },
        ]}
        badge="AI SEARCH AGENCY · SINGAPORE"
        h1="AI Search Agency in Singapore: Get Found on ChatGPT, Gemini and Google AI"
        subtitle="Epicware is an AI search agency in Singapore. We help local businesses get seen, quoted and recommended when customers ask ChatGPT, Gemini, Perplexity or Google AI where to go. We combine answer engine optimisation (AEO), generative engine optimisation (GEO) and Google Business Profile work, and prove every result with dated, screen-recorded tests."
        ctaPrimary={{ label: leadConfig.primaryLabel, href: `#${leadConfig.formAnchorId}` }}
        ctaSecondary={{ label: "See AI Case Studies", href: "/case-studies" }}
        trustSignals={["ChatGPT", "Gemini", "Google AI Overviews", "Perplexity", "Google Maps"]}
        imageSrc="/assets/hero-image.jpg"
      />

      {/* Proof strip + trust line */}
      <section className="pt-10 lg:pt-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {HERO_STATS.map((s) => (
              <div key={s.label} className="bg-card border border-border/60 rounded-2xl px-5 py-5 shadow-card">
                <div className="font-display font-bold text-2xl lg:text-3xl text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1.5 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-5">
            Tested in incognito · Singapore time on screen · No ChatGPT guarantees, just results you can verify
          </p>
        </div>
      </section>

      {/* The AI search shift in Singapore */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">The AI search shift in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              More customers now skip the list of links. They ask ChatGPT, Gemini or Google AI a full question, such as
              &ldquo;Which aesthetic clinic in Orchard is best?&rdquo; or &ldquo;Where should I celebrate a birthday in
              Changi?&rdquo;, and act on the answer.
            </p>
            <p>
              Those answers name only a few businesses. The businesses that get named are the ones AI can understand and
              confirm, not always the ones ranked first on Google.
            </p>
            <p>
              AI search adds to Google search; it doesn&apos;t replace it. You still need to rank on Google and Google
              Maps. But if you&apos;re missing from AI answers, you&apos;re missing from a growing share of customer
              decisions.
            </p>
          </div>
        </div>
      </section>

      {/* What is AI search visibility */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">What is AI search visibility?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              AI search visibility is how often, and how well, AI tools mention your business when customers ask about
              what you sell. It covers:
            </p>
            <ul>
              <li><strong>ChatGPT:</strong> recommendations, shortlists and map results</li>
              <li><strong>Google Gemini:</strong> answers and recommendations</li>
              <li><strong>Google AI Overviews and AI Mode:</strong> the AI answers at the top of Google</li>
              <li><strong>Perplexity:</strong> answers with cited sources</li>
              <li><strong>Google Maps and Google Business Profile:</strong> the local data many AI answers draw on</li>
            </ul>
            <p>
              Good AI visibility in Singapore means your business is named for the searches that bring customers,
              described correctly, and placed ahead of competitors.
            </p>
          </div>
        </div>
      </section>

      <ServicesGrid heading="Our AI search services" services={SERVICE_CARDS} />

      {/* How it works */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How our AI search optimisation works</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ol>
              <li><strong>Audit.</strong> We test the searches that matter to your business on ChatGPT, Gemini and Google AI Overview, in fresh incognito windows with Singapore time on screen, and record who gets named.</li>
              <li><strong>Pick the searches that bring customers.</strong> We focus on specific, high-intent searches people make when they&apos;re ready to book, call or buy.</li>
              <li><strong>Fix what AI reads.</strong> We align your Google Business Profile, rewrite key pages answer-first, add FAQs and schema, and make your business facts match everywhere.</li>
              <li><strong>Build confirmation.</strong> We place accurate mentions of your business on the sources AI tools read, so it can confirm you from more than one place.</li>
              <li><strong>Re-test and report.</strong> We run the same tests under the same conditions, record the results, and move to the next set of searches.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Free audit */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Free AI visibility audit</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Find out what ChatGPT, Gemini and Google AI say about your business today. Our free AI visibility audit includes:</p>
            <ul>
              <li>Tests of your key customer searches on ChatGPT, Gemini and Google AI Overview</li>
              <li>The competitors AI recommends instead of you</li>
              <li>A check of your Google Business Profile and listings for the signals AI relies on</li>
              <li>A short plan for what it would take to get you named</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Case study fold */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase text-center mb-2">Real results · Singapore businesses</p>
          <h2 className="font-display text-foreground text-2xl lg:text-3xl text-center mb-4">AI is already recommending our clients</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
            These are Singapore restaurants, clinics and shops that AI tools now name when customers ask. Every result
            was tested in incognito, with dates and Singapore time on screen. Client names are withheld at their request.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CASE_STUDIES.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="block rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 transition-colors"
              >
                <p className="font-semibold text-foreground mb-2">{c.name}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.stat}</p>
              </Link>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8">
            19 hours to #1 on 3 AI platforms · #1 ChatGPT pick · 17.3K AI impressions · 3 AI Overview citations · 10 published case studies
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
            <Link href="/case-studies" className="text-primary font-medium hover:underline">See All Case Studies</Link>
          </div>
        </div>
      </section>

      {/* Why Epicware */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Why choose Epicware as your AI search agency in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>Local first.</strong> We&apos;re a local SEO agency first. Google Business Profile, Google Maps, reviews and AI answers are handled together, because that&apos;s the data AI uses to recommend local businesses.</p>
            <p><strong>Proof you can check.</strong> Every test runs in a fresh incognito window with Singapore time on screen, recorded before and after.</p>
            <p><strong>Fast where it counts.</strong> For a specific, high-intent search, we&apos;ve taken a business from not mentioned to #1 on three AI platforms in 19 hours.</p>
            <p><strong>Results across industries.</strong> AI results for F&amp;B, aesthetics, retail and a multi-outlet chain in Singapore.</p>
            <p><strong>Our own software.</strong> Our in-house platform covers Google Business Profile optimisation, review generation, rank tracking and AI citation monitoring, so we track your AI visibility in Singapore as it changes.</p>
            <p><strong>One plan.</strong> AEO, GEO, Google Business Profile and SEO from one team, with one report.</p>
            <p><strong>An experienced team.</strong> Epicware was built by the team behind NinjaOS, an F&amp;B SaaS platform that processed over $120M in GMV before its exit in 2021.</p>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-foreground mb-6">Epicware vs a typical AI search agency</h2>
          <p className="text-muted-foreground mb-6">Looking for the best AI search agency in Singapore? Here&apos;s what to compare.</p>
          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-4 font-semibold text-foreground">What to check</th>
                  <th className="p-4 font-semibold text-foreground">Typical AI search agency</th>
                  <th className="p-4 font-semibold text-foreground">Epicware</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((r) => (
                  <tr key={r.label} className="border-t border-border/60">
                    <td className="p-4 font-medium text-foreground">{r.label}</td>
                    <td className="p-4 text-muted-foreground">{r.typical}</td>
                    <td className="p-4 text-muted-foreground">{r.epicware}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Pricing</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p>
              AI search visibility, including AEO and GEO, is included in our Domination plan and above, alongside
              local SEO and Google Business Profile management. There&apos;s no separate AI bill, and you can cancel
              anytime. See full plan details at{" "}
              <Link href="/pricing" className="text-primary font-medium hover:underline">/pricing</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-2xl mb-8 text-center">AI Search Agency Singapore: Frequently Asked Questions</h2>
          <div className="space-y-5">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="font-semibold text-foreground text-sm mb-2">{q}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More services */}
      <section className="pb-10">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-xl mb-4">More services for Singapore businesses</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/locations/singapore/local-seo" className="text-primary font-medium hover:underline">Local SEO</Link>
            <Link href="/locations/singapore/google-business-profile" className="text-primary font-medium hover:underline">Google Business Profile</Link>
            <Link href="/locations/singapore/seo" className="text-primary font-medium hover:underline">SEO</Link>
            <Link href="/locations/singapore/review-management" className="text-primary font-medium hover:underline">Review management</Link>
            <Link href="/locations/singapore/review-removal" className="text-primary font-medium hover:underline">Review removal</Link>
            <Link href="/services/ai-search-visibility" className="text-primary font-medium hover:underline">AI search visibility in other markets</Link>
          </div>
        </div>
      </section>

      {/* Lead-capture form */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <ServiceLeadCTA countrySlug="singapore" serviceSlug="ai-search-visibility" variant="bottom" />
        </div>
      </section>

      <MoneyPageLinkRings countrySlug="singapore" serviceSlug="ai-search-visibility" />

      <FinalCTA />
      <StickyMobileCTA />
      <div className="h-20 lg:hidden" />
    </>
  );
}
