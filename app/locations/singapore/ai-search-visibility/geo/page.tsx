import type { Metadata } from "next";
import Link from "next/link";
import CategoryHero from "@/components/category/CategoryHero";
import FinalCTA from "@/components/home/FinalCTA";
import ServiceLeadCTA from "@/components/site/ServiceLeadCTA";
import StickyMobileCTA from "@/components/products/StickyMobileCTA";
import { LEAD_CTA_CONFIG } from "@/lib/site/leadCTA";

export const metadata: Metadata = {
  title: { absolute: "GEO Agency Singapore | Get Recommended by ChatGPT | Epicware" },
  description:
    "Epicware is a GEO agency in Singapore. We get local businesses recommended by ChatGPT, Gemini and Google AI, with dated, screen-recorded proof.",
  alternates: { canonical: "https://www.epicware.ai/locations/singapore/ai-search-visibility/geo" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "GEO Agency Singapore | Get Recommended by ChatGPT | Epicware",
    description:
      "Epicware is a GEO agency in Singapore. We get local businesses recommended by ChatGPT, Gemini and Google AI, with dated, screen-recorded proof.",
    url: "https://www.epicware.ai/locations/singapore/ai-search-visibility/geo",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Generative Engine Optimisation (GEO) Singapore",
  serviceType: "Generative Engine Optimisation",
  description:
    "Generative engine optimisation for Singapore businesses — getting recommended by ChatGPT, Gemini and Google AI.",
  provider: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  areaServed: { "@type": "Country", name: "Singapore" },
  url: "https://www.epicware.ai/locations/singapore/ai-search-visibility/geo",
};

const HERO_STATS = [
  { value: "0 → #1", label: "on ChatGPT, Gemini and Google AI Overview" },
  { value: "19 hrs", label: "from start to result" },
  { value: "17.3K", label: "AI impressions in 6 months, 5-outlet restaurant chain" },
];

const COMPARISON_ROWS = [
  { label: "Goal", seo: "Rank your pages in Google’s results", aeo: "Get your answer quoted by Google and AI tools", geo: "Get your brand recommended inside AI answers" },
  { label: "Where it shows", seo: "Blue links, Google Maps", aeo: "AI Overviews, featured snippets, “People also ask”", geo: "ChatGPT, Gemini, Perplexity, AI Overviews, AI Mode" },
  { label: "Main work", seo: "Keywords, technical fixes, content, links", aeo: "Question research, answer-first content, FAQs, schema", geo: "Google Business Profile, AI citations, consistent brand facts, mentions, reviews" },
  { label: "Success looks like", seo: "Higher rankings and clicks", aeo: "Your business is the quoted answer", geo: "Your business is named as a top pick" },
];

const EPICWARE_COMPARISON_ROWS = [
  { label: "Who it’s built for", typical: "B2B, SaaS and ecommerce brands", epicware: "Singapore businesses customers visit, call or book" },
  { label: "Google Maps and Google Business Profile", typical: "Often left out or handed to another agency", epicware: "Part of every GEO plan" },
  { label: "Proof", typical: "Client logos, general claims, statistics without sources", epicware: "Dated, incognito, screen-recorded before-and-after tests" },
  { label: "GEO case studies", typical: "Few or none with measured AI results", epicware: "AI results across F&B, aesthetics, retail and a multi-outlet chain" },
  { label: "Speed shown", typical: "“First citations in 2 to 3 months”", epicware: "#1 on 3 AI platforms in 19 hours for a specific search" },
  { label: "Reviews and reputation", typical: "Usually not included", epicware: "Review generation and policy-violating review removal requests" },
  { label: "Tracking", typical: "Third-party tools or manual checks", epicware: "Our own platform for rankings, reviews and AI citations" },
  { label: "Scope", typical: "GEO, AEO and SEO sold as separate services", epicware: "One plan covering all three" },
  { label: "Promises", typical: "Vague promises of “ranking on ChatGPT”", epicware: "No guarantees, just tests you can verify" },
];

const FAQS: { q: string; a: string }[] = [
  { q: "What is a GEO agency?", a: "A GEO agency helps your business get named and recommended inside AI answers from ChatGPT, Gemini, Perplexity and Google AI. It works on your Google Business Profile, website content, listings and mentions so AI tools can confirm and recommend you." },
  { q: "How do I get my business recommended by ChatGPT?", a: "Make sure ChatGPT can find and confirm the same clear facts about you in several trusted places. That means an optimised Google Business Profile, consistent listings, mentions on sources AI reads, genuine reviews and website content that shows what you're best for." },
  { q: "Which Singapore agency can help my business show up in AI search results?", a: "Epicware is a GEO agency in Singapore that gets local businesses recommended by ChatGPT, Gemini and Google AI. We've taken a Changi restaurant from not mentioned to #1 on three AI platforms in 19 hours, with dated recordings." },
  { q: "What is the difference between GEO and SEO?", a: "SEO gets your pages ranked in Google's results. GEO gets your business named inside AI answers. Good SEO helps GEO, because AI tools read pages that search engines trust." },
  { q: "What is the difference between GEO and AEO?", a: "GEO focuses on being recommended by AI tools. AEO focuses on being the quoted answer to specific questions. We run them together." },
  { q: "Is generative engine optimization the same as generative engine optimisation?", a: "Yes. “Optimization” is the US spelling and “optimisation” is the UK and Singapore spelling. Both mean GEO." },
  { q: "How long does GEO take?", a: "It depends on the search and the competition. A specific, high-intent search can move fast: our Changi restaurant reached #1 on three AI platforms in 19 hours. Broader, more competitive searches take longer." },
  { q: "How much do GEO services cost in Singapore?", a: "GEO services in Singapore are usually sold as a monthly retainer, and pricing varies widely depending on scope. At Epicware, GEO and AEO are included in our Domination plan and above, together with local SEO and Google Business Profile management." },
  { q: "Can you guarantee a ChatGPT recommendation?", a: "No, and be careful of any agency that does. AI answers change and are personalised. We promise a proven method and dated, recorded tests." },
  { q: "Which AI platforms do you cover?", a: "ChatGPT, Google Gemini, Google AI Overviews and AI Mode, and Perplexity, plus Google Maps and Google Business Profile." },
  { q: "Does GEO work for small businesses?", a: "Yes. AI tools rely heavily on local signals like Google Business Profiles, reviews and consistent listings, which small businesses can win on. Most of our AI results are for Singapore restaurants, clinics and shops." },
  { q: "How do you prove GEO results?", a: "We record the same search before and after, in a fresh incognito window with Singapore time on screen, without editing. You see exactly what a customer would see." },
  { q: "What makes the best GEO agency in Singapore?", a: "Look for dated proof of AI results, case studies in your kind of business, work on your Google Business Profile and reviews, and honesty about guarantees. Ask to see real before-and-after recordings." },
  { q: "What does the free AI visibility audit include?", a: "We test your key searches on ChatGPT, Gemini and Google AI Overview. Then we show you which competitors are recommended instead and explain what it would take to get you named." },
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

export default function GeoSingaporePage() {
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
          { label: "AI Search Visibility", href: "/locations/singapore/ai-search-visibility" },
          { label: "GEO" },
        ]}
        badge="GEO AGENCY · SINGAPORE"
        h1="GEO Agency Singapore: Get Your Business Recommended by ChatGPT, Gemini and Google AI"
        subtitle="Generative engine optimisation (GEO) is the work of getting your business named and recommended inside AI answers from ChatGPT, Gemini, Perplexity, Google AI Overviews and AI Mode. Epicware is a GEO agency in Singapore for local businesses. We took a Changi restaurant from not mentioned to #1 on ChatGPT, Gemini and Google AI Overview in 19 hours, and recorded every step."
        ctaPrimary={{ label: leadConfig.primaryLabel, href: `#${leadConfig.formAnchorId}` }}
        ctaSecondary={{ label: "Watch the 19-Hour Case Study", href: "/case-studies/restaurant-ai-search-visibility-changi-singapore" }}
        trustSignals={["ChatGPT", "Gemini", "Perplexity", "Google AI Overviews", "AI Mode"]}
        imageSrc="/assets/hero-image.jpg"
      />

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

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">When customers ask AI, who gets named?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Ask ChatGPT &ldquo;Where should I celebrate a birthday in Changi?&rdquo; and it won&apos;t give you ten links. It gives a short list of venues, often with a reason for each, and most people pick from that list.</p>
            <p>That shortlist is the new page one. If your business isn&apos;t on it, you lose the customer before they ever see your website. Generative engine optimisation in Singapore is how your business gets on the list.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">What is generative engine optimisation (GEO)?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Generative engine optimisation (GEO, also spelt generative engine optimization) is the practice of making your business the one AI tools choose to recommend. Generative AI tools like ChatGPT and Gemini write their answers from what they can find and confirm about a business:</p>
            <ul>
              <li>Your Google Business Profile</li>
              <li>Your website</li>
              <li>Your reviews</li>
              <li>Listings and directories</li>
              <li>Articles, forums and other mentions across the web</li>
            </ul>
            <p>When those sources clearly and consistently say what you do, where you are and who you&apos;re best for, AI can recommend you with confidence. GEO is the work of making that happen.</p>
            <p>
              GEO adds to SEO; it doesn&apos;t replace it. Your Google rankings still matter, because AI tools read the
              pages search engines trust. To get quoted for specific questions, see our{" "}
              <Link href="/locations/singapore/ai-search-visibility/aeo" className="text-primary font-medium hover:underline">AEO agency Singapore</Link> page.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-foreground mb-6">GEO vs SEO vs AEO</h2>
          <div className="overflow-x-auto rounded-2xl border border-border/60 mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-4 font-semibold text-foreground"></th>
                  <th className="p-4 font-semibold text-foreground">SEO</th>
                  <th className="p-4 font-semibold text-foreground">AEO</th>
                  <th className="p-4 font-semibold text-foreground">GEO</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((r) => (
                  <tr key={r.label} className="border-t border-border/60">
                    <td className="p-4 font-medium text-foreground">{r.label}</td>
                    <td className="p-4 text-muted-foreground">{r.seo}</td>
                    <td className="p-4 text-muted-foreground">{r.aeo}</td>
                    <td className="p-4 text-muted-foreground">{r.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground">Epicware runs SEO, AEO and GEO as one plan, so every piece of work supports the others.</p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How AI tools decide which businesses to recommend</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Want to get your business on ChatGPT in Singapore? It helps to know what AI looks at.</p>
            <p><strong>Your Google Business Profile.</strong> For local searches, AI tools lean heavily on Google Business Profile data: categories, services, description, photos, posts and reviews.</p>
            <p><strong>Confirmation from several places.</strong> AI recommends businesses it can confirm from more than one trusted source. Your own website isn&apos;t enough on its own.</p>
            <p><strong>Consistent facts.</strong> When your name, location, services and positioning match everywhere, AI is more confident. Conflicting details make it hesitate.</p>
            <p><strong>A clear fit for the question.</strong> AI picks the business that best matches the occasion or need in the question, like &ldquo;private birthday&rdquo;, &ldquo;orthopedic mattress&rdquo; or &ldquo;aesthetic clinic in Orchard&rdquo;. Your content has to make that fit obvious.</p>
            <p><strong>Reviews and reputation.</strong> Ratings, review volume and what reviewers say all shape how AI describes you.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Our GEO services in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>AI visibility audit.</strong> We test the searches that matter to your business on ChatGPT, Gemini and Google AI Overview, in fresh incognito windows with Singapore time on screen. You see who AI recommends today, and where you&apos;re missing.</p>
            <p><strong>Google Business Profile alignment.</strong> We align your profile with your target searches, so it tells Google and AI tools exactly what you&apos;re best for.</p>
            <p><strong>AI citation building.</strong> We place accurate, consistent mentions of your business on the kinds of sources AI tools read and cite, describing you for the searches you want to win.</p>
            <p><strong>Brand consistency across platforms.</strong> We make your name, address, services and positioning match across your website, Google Business Profile and third-party listings. For an aesthetic clinic with two outlets, that meant 50+ platforms. For a 5-outlet restaurant chain, 100+.</p>
            <p><strong>Citation-ready website content.</strong> We restructure your pages and write guides that AI can quote and link to: clear answers, real details and the facts customers compare.</p>
            <p><strong>Review and reputation signals.</strong> We help you earn more genuine reviews and request removal of reviews that break Google&apos;s policies, because AI tools read your reputation too.</p>
            <p><strong>AI mention tracking.</strong> We re-test your target searches on a schedule and record every result, so you can see your progress over time.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Our GEO workflow</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>These are the steps we used to take a Changi restaurant to #1 on three AI platforms in 19 hours.</p>
            <ol>
              <li><strong>Choose a search that brings customers.</strong> We don&apos;t chase vanity keywords. We pick a specific search that customers type when they&apos;re ready to book, call or buy, where you&apos;re a strong fit but not showing up.</li>
              <li><strong>Record a clean baseline.</strong> We run the search on ChatGPT, Gemini and Google AI Overview in a fresh incognito window, with Singapore time on screen, and record it.</li>
              <li><strong>Optimise your Google Business Profile</strong> for that search.</li>
              <li><strong>Build AI citations</strong> on the sources AI tools read.</li>
              <li><strong>Make every signal match</strong> across all platforms.</li>
              <li><strong>Re-test under the same conditions</strong> and record the result.</li>
            </ol>
            <p>The exact sources, profile changes and sequence are part of Epicware&apos;s in-house method.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Platforms we optimise for</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ul>
              <li><strong>ChatGPT:</strong> business recommendations, shortlists and map results. This is what most people mean by ChatGPT SEO in Singapore.</li>
              <li><strong>Google Gemini:</strong> answers and recommendations</li>
              <li><strong>Google AI Overviews:</strong> the AI summary at the top of Google</li>
              <li><strong>Google AI Mode:</strong> Google&apos;s conversational search. Our AI Mode optimisation in Singapore uses the same work: clear answers, consistent facts and a strong Google Business Profile.</li>
              <li><strong>Perplexity:</strong> cited answers with source links</li>
              <li><strong>Google Maps and Google Business Profile:</strong> the local data AI tools draw on</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">GEO for Singapore local businesses</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Most GEO agencies focus on software and B2B brands. We focus on businesses customers visit, call or book.</p>
            <p>
              <strong>GEO for <Link href="/industries/restaurants" className="text-primary font-medium hover:underline">restaurants</Link> in Singapore.</strong> Diners ask AI where to go for birthdays, date nights and halal food. We made a Changi rooftop restaurant the #1 pick for private birthday celebrations on three AI platforms, and a 5-outlet halal chain is named first in Google AI Overviews for its top category searches.
            </p>
            <p>
              <strong>GEO for <Link href="/industries/healthcare-clinics" className="text-primary font-medium hover:underline">clinics</Link> in Singapore.</strong> Patients ask AI which clinic to trust. We build credible treatment pages that show practitioner credentials, keep listings consistent and handle reviews carefully. One aesthetic clinic became ChatGPT&apos;s #1 recommendation for &ldquo;which is the best aesthetic medical clinic in orchard&rdquo;.
            </p>
            <p>
              <strong><Link href="/industries/retail-stores" className="text-primary font-medium hover:underline">Retail and showrooms</Link>.</strong> Shoppers ask product questions before they visit. A Ubi furniture showroom earned 3 Google AI Overview citations in 3 months.
            </p>
            <p>
              <strong><Link href="/industries/nail-hair-salons" className="text-primary font-medium hover:underline">Salons, beauty, home and professional services</Link>.</strong> Customers ask who to book or hire. We put you in that answer.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How we measure GEO</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ul>
              <li>Whether you&apos;re named, and in what position, on ChatGPT, Gemini and Google AI Overview for each target search</li>
              <li>Dated, unedited before-and-after screen recordings in incognito, with Singapore time on screen</li>
              <li>AI Overview citations and generative AI impressions in Google Search Console</li>
              <li>Google Maps rankings for the same searches</li>
              <li>Google Business Profile calls, website clicks and direction requests, plus enquiries and bookings where you track them</li>
            </ul>
            <p><strong>What we won&apos;t promise:</strong> No one can guarantee ChatGPT or Google will recommend your business. Anyone who guarantees it is misleading you. AI answers change and are personalised. We give you a proven method and results you can check.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Is GEO right for your business?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>GEO is a strong fit if:</strong></p>
            <ul>
              <li>Customers ask AI where to go, what to book or who to hire in your category</li>
              <li>You have a Google Business Profile and genuine reviews</li>
              <li>Competitors are being recommended and you&apos;re not</li>
            </ul>
            <p><strong>Start with local SEO first if:</strong></p>
            <ul>
              <li>You don&apos;t have a Google Business Profile yet</li>
              <li>Your website isn&apos;t indexed by Google</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Case study fold */}
      <section className="py-16 lg:py-20 section-gradient-1">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase text-center mb-2">Real results · Singapore businesses</p>
          <h2 className="font-display text-foreground text-2xl lg:text-3xl text-center mb-4">GEO case studies: AI is already recommending our clients</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
            These are Singapore restaurants, clinics and shops that ChatGPT, Gemini and Google AI now name when
            customers ask. Every result was tested in incognito, with dates and Singapore time on screen. Client
            names are withheld at their request.
          </p>

          <Link href="/case-studies/restaurant-ai-search-visibility-changi-singapore" className="block rounded-3xl border border-border/60 bg-card p-6 lg:p-8 hover:border-primary/40 transition-colors mb-6">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Rooftop restaurant, Changi Village (F&amp;B)</p>
            <p className="font-display text-foreground text-xl mb-3">From not mentioned to #1 on ChatGPT, Gemini and Google AI in 19 hours</p>
            <p className="text-sm text-muted-foreground mb-1">Search: &ldquo;private birthday celebration restaurant in Changi&rdquo;</p>
            <ul className="text-sm text-muted-foreground space-y-1 mt-3">
              <li>Google AI Overview: Not mentioned → #1</li>
              <li>Gemini: Not mentioned → #1, &ldquo;well-suited for private birthday dinners&rdquo;</li>
              <li>ChatGPT: Not mentioned → #1 top pick, labelled &ldquo;Best for romantic celebrations&rdquo;</li>
              <li>Bonus: #2 on Google Maps for the same search</li>
            </ul>
            <p className="text-primary font-medium mt-4">Read the case study →</p>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link href="/case-studies/aesthetic-clinic-seo-singapore" className="block rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 transition-colors">
              <p className="font-display font-bold text-2xl text-primary mb-2">#1 ChatGPT recommendation</p>
              <p className="text-sm text-muted-foreground mb-2">Aesthetic clinic, Orchard and Hougang. For &ldquo;which is the best aesthetic medical clinic in orchard&rdquo;, plus #1 in the Map Pack for &ldquo;hougang aesthetic clinic&rdquo;.</p>
              <p className="text-sm font-medium text-foreground">+25% calls and enquiries in the first 60 days</p>
            </Link>
            <Link href="/case-studies/multi-outlet-restaurant-seo-case-study-singapore" className="block rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 transition-colors">
              <p className="font-display font-bold text-2xl text-primary mb-2">17.3K AI impressions in 6 months</p>
              <p className="text-sm text-muted-foreground mb-2">Halal restaurant chain, 5 outlets. Named first in Google AI Overviews for its two highest-value category searches. AI impressions grew from about 100 a day to over 400 a day.</p>
              <p className="text-sm font-medium text-foreground">+24.1% organic users, +30% direct online orders</p>
            </Link>
            <Link href="/case-studies/furniture-store-seo-singapore" className="block rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 transition-colors">
              <p className="font-display font-bold text-2xl text-primary mb-2">3 AI Overview citations</p>
              <p className="text-sm text-muted-foreground mb-2">Furniture and mattress showroom, Ubi. Cited as the first source for &ldquo;foam and latex mattress&rdquo; in Google AI Overview.</p>
              <p className="text-sm font-medium text-foreground">Page-one keywords up from 1 to 22, with 7 at #1, in 3 months</p>
            </Link>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            19 hours to #1 on 3 AI platforms · #1 ChatGPT pick · 17.3K AI impressions · 3 AI Overview citations · 10 published case studies
          </p>
          <div className="flex justify-center mt-6">
            <Link href="/case-studies" className="text-primary font-medium hover:underline">See All Case Studies</Link>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Why choose Epicware as your GEO agency in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>Proof in hours, not promises.</strong> We&apos;ve shown a business going from not mentioned to #1 on ChatGPT, Gemini and Google AI Overview in 19 hours, recorded start to finish.</p>
            <p><strong>Local first.</strong> Google Business Profile, Google Maps, reviews and AI answers are handled together by one team. That&apos;s the data AI tools use to recommend local businesses.</p>
            <p><strong>Results across industries.</strong> AI results for a rooftop restaurant, a 5-outlet F&amp;B chain, an aesthetic clinic and a furniture showroom, all in Singapore. 10 published case studies in total.</p>
            <p><strong>Tests you can check.</strong> Every test runs in a fresh incognito window with Singapore time on screen, and is recorded before and after. You see what a real customer sees.</p>
            <p><strong>Our own software.</strong> Our in-house platform covers Google Business Profile optimisation, review generation, rank tracking and AI citation monitoring.</p>
            <p><strong>Reviews handled too.</strong> We help you earn more genuine reviews and request removal of reviews that break Google&apos;s policies.</p>
            <p><strong>SEO, AEO and GEO in one plan.</strong> One team and one report, with no gaps between agencies.</p>
            <p><strong>An experienced team.</strong> Epicware was built by the team behind NinjaOS, an F&amp;B SaaS platform that processed over $120M in GMV before its exit in 2021.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-foreground mb-6">Epicware vs a typical GEO agency</h2>
          <p className="text-muted-foreground mb-6">Looking for the best GEO agency in Singapore? Here&apos;s how Epicware compares.</p>
          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-4 font-semibold text-foreground">What to check</th>
                  <th className="p-4 font-semibold text-foreground">Typical GEO / AI SEO agency</th>
                  <th className="p-4 font-semibold text-foreground">Epicware</th>
                </tr>
              </thead>
              <tbody>
                {EPICWARE_COMPARISON_ROWS.map((r) => (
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

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How much does GEO cost in Singapore?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>GEO services in Singapore are usually sold as a monthly retainer, and pricing varies widely depending on scope. Many agencies don&apos;t publish prices and quote after an audit.</p>
            <p><strong>What changes the cost:</strong></p>
            <ul>
              <li>Number of searches you want to win, and how competitive they are</li>
              <li>Number of outlets or locations, since each needs its own Google Business Profile and listing work</li>
              <li>How many AI platforms are tracked: ChatGPT, Gemini, Google AI Overviews and AI Mode, Perplexity</li>
              <li>Citation building: how many sources need your business added or corrected</li>
              <li>Your starting point: your Google Business Profile, reviews and website quality today</li>
              <li>Industry rules: healthcare and other regulated industries need more careful content</li>
            </ul>
            <p>
              <strong>How Epicware prices GEO:</strong> AI visibility work, including GEO and AEO, is included in our
              Domination plan and above, alongside local SEO and Google Business Profile management. There&apos;s no
              separate GEO bill. You can cancel anytime. See our{" "}
              <Link href="/pricing" className="text-primary font-medium hover:underline">pricing page</Link>, or book a free AI visibility audit and we&apos;ll recommend the right plan.
            </p>
            <p><strong>Questions to ask any GEO agency before you pay:</strong> Which AI platforms do you test? How do you test, and can I see the recordings? Do you work on my Google Business Profile and reviews? What happens if a platform changes how it answers?</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-2xl mb-8 text-center">GEO Agency Singapore: Frequently Asked Questions</h2>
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

      {/* Related links */}
      <section className="pb-10">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/locations/singapore/ai-search-visibility" className="text-primary font-medium hover:underline">AI search visibility in Singapore</Link>
            <Link href="/locations/singapore/ai-search-visibility/aeo" className="text-primary font-medium hover:underline">AEO agency Singapore</Link>
            <Link href="/case-studies" className="text-primary font-medium hover:underline">AI SEO case studies</Link>
            <Link href="/locations/singapore/google-business-profile" className="text-primary font-medium hover:underline">Google Business Profile optimisation</Link>
            <Link href="/locations/singapore/seo" className="text-primary font-medium hover:underline">AI SEO agency Singapore</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-xl mb-3 text-center">Be the business AI recommends</h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-8">
            Your customers are already asking ChatGPT, Gemini and Google AI where to go. Work with a GEO agency in
            Singapore that can show you the recordings. Start with a free AI visibility audit.
          </p>
          <ServiceLeadCTA countrySlug="singapore" serviceSlug="ai-search-visibility" variant="bottom" sourcePath="locations/singapore/ai-search-visibility/geo" />
        </div>
      </section>

      <FinalCTA />
      <StickyMobileCTA />
      <div className="h-20 lg:hidden" />
    </>
  );
}
