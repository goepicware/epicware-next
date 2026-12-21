import type { Metadata } from "next";
import Link from "next/link";
import CategoryHero from "@/components/category/CategoryHero";
import FinalCTA from "@/components/home/FinalCTA";
import ServiceLeadCTA from "@/components/site/ServiceLeadCTA";
import StickyMobileCTA from "@/components/products/StickyMobileCTA";
import { LEAD_CTA_CONFIG } from "@/lib/site/leadCTA";

export const metadata: Metadata = {
  title: { absolute: "AEO Agency Singapore | Answer Engine Optimisation | Epicware" },
  description:
    "Epicware is an AEO agency in Singapore. We make your business the answer Google AI Overviews, ChatGPT and Gemini give, with dated, screen-recorded proof.",
  alternates: { canonical: "https://www.epicware.ai/locations/singapore/ai-search-visibility/aeo" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "AEO Agency Singapore | Answer Engine Optimisation | Epicware",
    description:
      "Epicware is an AEO agency in Singapore. We make your business the answer Google AI Overviews, ChatGPT and Gemini give, with dated, screen-recorded proof.",
    url: "https://www.epicware.ai/locations/singapore/ai-search-visibility/aeo",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Answer Engine Optimisation (AEO) Singapore",
  serviceType: "Answer Engine Optimisation",
  description:
    "Answer engine optimisation for Singapore businesses — becoming the answer Google AI Overviews, ChatGPT and Gemini quote.",
  provider: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  areaServed: { "@type": "Country", name: "Singapore" },
  url: "https://www.epicware.ai/locations/singapore/ai-search-visibility/aeo",
};

const HERO_STATS = [
  { value: "19 hrs", label: "not mentioned → #1 on ChatGPT, Gemini & Google AI Overview" },
  { value: "#1", label: "ChatGPT’s pick for an Orchard aesthetic clinic" },
  { value: "3", label: "Google AI Overview citations in 3 months, Ubi furniture showroom" },
];

const COMPARISON_ROWS = [
  { label: "Goal", seo: "Rank your pages in Google’s results", aeo: "Get your answer quoted by Google and AI tools", geo: "Get your brand recommended inside AI answers" },
  { label: "Where it shows", seo: "Blue links, Google Maps", aeo: "AI Overviews, featured snippets, “People also ask”, AI chat answers, voice answers", geo: "ChatGPT, Gemini, Perplexity, AI Overviews, AI Mode" },
  { label: "Main work", seo: "Keywords, technical fixes, content, links", aeo: "Question research, answer-first content, FAQs, schema, Google Business Profile answers", geo: "Google Business Profile, AI citations, consistent brand facts, third-party mentions, reviews" },
  { label: "Success looks like", seo: "Higher rankings and clicks", aeo: "Your business is the quoted answer", geo: "Your business is named as a top pick" },
];

const EPICWARE_COMPARISON_ROWS = [
  { label: "Who it’s built for", typical: "B2B, SaaS and ecommerce brands", epicware: "Singapore businesses customers visit, call or book" },
  { label: "Google Maps and Google Business Profile", typical: "Often left out or handed to another agency", epicware: "Part of every AEO plan" },
  { label: "Proof", typical: "Client logos, general claims, statistics without sources", epicware: "Dated, incognito, screen-recorded before-and-after tests" },
  { label: "AI case studies", typical: "Few or none with measured AI results", epicware: "AI results across F&B, aesthetics, retail and a multi-outlet chain" },
  { label: "Speed shown", typical: "“Results in 3 to 6 months”", epicware: "#1 on 3 AI platforms in 19 hours for a specific search" },
  { label: "Reviews and reputation", typical: "Usually not included", epicware: "Review generation and policy-violating review removal requests" },
  { label: "Tracking", typical: "Third-party tools or manual checks", epicware: "Our own platform for rankings, reviews and AI citations" },
  { label: "Scope", typical: "AEO, GEO and SEO sold as separate services", epicware: "One plan covering all three" },
  { label: "Promises", typical: "Vague promises of “ranking on ChatGPT”", epicware: "No guarantees, just tests you can verify" },
];

const CASE_STUDIES = [
  {
    name: "Rooftop restaurant, Changi Village",
    stat: "From not mentioned to #1 on ChatGPT, Gemini and Google AI in 19 hours, for “private birthday celebration restaurant in Changi”. Also #2 on Google Maps for the same search.",
    href: "/case-studies/restaurant-ai-search-visibility-changi-singapore",
  },
  {
    name: "Aesthetic clinic, Orchard and Hougang",
    stat: "#1 ChatGPT recommendation for “which is the best aesthetic medical clinic in orchard”, plus #1 in the Map Pack for “hougang aesthetic clinic”. +25% calls and enquiries in the first 60 days.",
    href: "/case-studies/aesthetic-clinic-seo-singapore",
  },
  {
    name: "Halal restaurant chain, 5 outlets",
    stat: "17.3K generative AI impressions in 6 months. Named first in Google AI Overviews for its two highest-value category searches.",
    href: "/case-studies/multi-outlet-restaurant-seo-case-study-singapore",
  },
  {
    name: "Furniture and mattress showroom, Ubi",
    stat: "3 AI Overview citations, including the first source for “foam and latex mattress”. Page-one keywords up from 1 to 22, with 7 at #1, in 3 months.",
    href: "/case-studies/furniture-store-seo-singapore",
  },
];

const FAQS: { q: string; a: string }[] = [
  { q: "What does an AEO agency do?", a: "An AEO agency finds the questions your customers ask and makes your business the clearest, most trusted answer. That covers your website content, FAQs, schema markup, Google Business Profile and listings. The aim is for Google AI Overviews, ChatGPT, Gemini and Perplexity to quote or name your business." },
  { q: "What is the difference between AEO and SEO?", a: "SEO helps your pages rank in Google's results. AEO helps your business become the answer that Google and AI tools quote directly. AEO builds on SEO, so the two work best together." },
  { q: "What is the difference between AEO and GEO?", a: "AEO focuses on answering specific questions so your content gets quoted. GEO focuses on getting your brand recommended in AI tools like ChatGPT and Gemini, using signals such as your Google Business Profile, citations and mentions." },
  { q: "How do I appear in Google AI Overviews?", a: "Answer the question clearly near the top of a relevant page, and add FAQ and business schema. Keep your Google Business Profile and listings consistent, and make sure your business details are the same everywhere. Our free audit shows which of your target searches already show an AI Overview, and which businesses it names." },
  { q: "Is answer engine optimization the same as answer engine optimisation?", a: "Yes. “Optimization” is the US spelling and “optimisation” is the UK and Singapore spelling. Both mean AEO." },
  { q: "How long does AEO take to show results?", a: "It depends on the question and the competition. For our Changi restaurant client, a specific, high-intent search went from not mentioned to #1 on three AI platforms in 19 hours. For a Ubi furniture showroom, AI Overview citations came within the first three months of a full SEO and content programme. Broad, competitive questions take longer." },
  { q: "How much do AEO services cost in Singapore?", a: "AEO services in Singapore are usually sold as a monthly retainer, and pricing varies widely depending on scope. At Epicware, AEO and GEO are included in our Domination plan and above, together with local SEO and Google Business Profile management." },
  { q: "Can you guarantee my business will appear in ChatGPT or AI Overviews?", a: "No. Anyone who guarantees it is misleading you. AI answers change and are personalised. We guarantee a clear method and honest, dated tests that show exactly where you stand." },
  { q: "Does AEO work for small local businesses?", a: "Yes, and often better than for big brands, because AI tools lean heavily on local signals like your Google Business Profile, reviews and consistent listings. Most of our AI results are for Singapore restaurants, clinics and retail shops." },
  { q: "Do I still need SEO if I do AEO?", a: "Yes. AI tools read and quote pages that search engines can find and trust. That's why we run SEO, AEO and GEO together." },
  { q: "How do you measure AEO results?", a: "We run your target questions on Google AI Overview, ChatGPT and Gemini in fresh incognito windows, with Singapore time on screen, and record the results. We also report Search Console, Google Business Profile and enquiry data." },
  { q: "What makes the best AEO agency in Singapore?", a: "Look for dated proof of AI results, not just claims. Check that the agency covers Google Business Profile and reviews, explains how it tests, and doesn't promise guaranteed ChatGPT rankings. Ask to see recordings of real before-and-after tests." },
  { q: "How do I start?", a: "Book a free AI visibility audit. We'll test your key customer questions, show you which competitors AI recommends instead, and tell you what it would take to get you into the answer." },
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

export default function AeoSingaporePage() {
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
          { label: "AEO" },
        ]}
        badge="AEO AGENCY · SINGAPORE"
        h1="AEO Agency Singapore: Be the Answer Google, ChatGPT and Gemini Give"
        subtitle="Answer engine optimisation (AEO) is the work of shaping your website, Google Business Profile and online mentions so that Google AI Overviews, ChatGPT, Gemini and Perplexity quote your business when customers ask a question. Epicware is an AEO agency in Singapore built for local businesses. We prove every result with dated, screen-recorded tests you can check yourself."
        ctaPrimary={{ label: leadConfig.primaryLabel, href: `#${leadConfig.formAnchorId}` }}
        ctaSecondary={{ label: "See Our AI Case Studies", href: "/case-studies" }}
        trustSignals={["AI Overviews", "ChatGPT", "Gemini", "Perplexity", "Featured Snippets"]}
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
          <h2 className="font-display text-foreground mb-6">Your customers are asking questions, not typing keywords</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Customers used to type &ldquo;aesthetic clinic Orchard&rdquo; and scroll through ten links. Now many of them ask a full question: &ldquo;Which is the best aesthetic clinic in Orchard?&rdquo; or &ldquo;Where can I celebrate a birthday in Changi?&rdquo;</p>
            <p>Google AI Overviews, ChatGPT and Gemini answer in a few lines and name a handful of businesses. If your business isn&apos;t in that answer, the customer may never see you, even if your website ranks on page one of Google.</p>
            <p>That&apos;s why answer engine optimisation in Singapore has become as important as traditional SEO. AEO is how you get into the answer.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">What is answer engine optimisation (AEO)?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Answer engine optimisation (AEO, also spelt answer engine optimization) makes your business easy for answer engines to understand, trust and quote. An answer engine is any tool that gives a direct answer instead of a list of links:</p>
            <ul>
              <li>Google AI Overviews and AI Mode</li>
              <li>ChatGPT, Gemini and Perplexity</li>
              <li>Google featured snippets and &ldquo;People also ask&rdquo; boxes</li>
              <li>Voice assistants like Google Assistant and Siri</li>
            </ul>
            <p>AEO focuses on the answer itself. We find the questions your customers ask. Then we make sure your website, Google Business Profile and listings answer them clearly, with the same facts everywhere. When an answer engine looks for the best response, yours is the easiest one to trust and quote.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-foreground mb-6">AEO vs SEO vs GEO: what&apos;s the difference?</h2>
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
          <p className="text-muted-foreground">
            The three work best together. Strong SEO gives AI tools pages to read. AEO gives them answers to quote.
            GEO gives them reasons to recommend you. Epicware runs all three as one plan, so you&apos;re not paying
            three agencies to do overlapping work. See our{" "}
            <Link href="/locations/singapore/ai-search-visibility/geo" className="text-primary font-medium hover:underline">GEO agency Singapore</Link> page.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Why AEO matters for Singapore businesses</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>AI gives answers, not lists.</strong> Google shows ten links. An AI answer usually names three to five businesses. If you&apos;re not one of them, you&apos;re not considered.</p>
            <p><strong>Ranking well isn&apos;t enough on its own.</strong> AI tools quote the businesses whose information is clearest and most consistent, not only the ones in position one.</p>
            <p><strong>Questions are closer to a sale.</strong> Someone asking &ldquo;which clinic in Orchard is best for pico laser&rdquo; is ready to book. AEO puts you in front of that customer at the moment they decide.</p>
            <p><strong>It&apos;s still early.</strong> Most Singapore businesses haven&apos;t optimised for AI answers yet. The businesses that move now take the top spots while competition is low.</p>
            <p><strong>It builds on itself.</strong> Each recommendation brings more visits, reviews and mentions, which strengthen the signals AI tools rely on next time.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Our AEO services in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>Customer question research.</strong> We find the real questions your customers ask Google, ChatGPT and Gemini, from &ldquo;best [service] near me&rdquo; to &ldquo;which [business] is good for [occasion]&rdquo;. For each one, we check who AI recommends today, so we know exactly where you&apos;re missing.</p>
            <p><strong>Answer-first page content.</strong> We rewrite your service and location pages so the answer comes first: a clear, short answer, then the details. This is the format answer engines quote most easily.</p>
            <p><strong>AI Overview optimisation.</strong> We find which of your target searches already show a Google AI Overview, see which sources it cites, and build pages that give Google a better source to cite: yours.</p>
            <p><strong>Featured snippet and &ldquo;People also ask&rdquo; optimisation.</strong> We format answers as short paragraphs, lists and tables that Google can lift into featured snippets and &ldquo;People also ask&rdquo; boxes.</p>
            <p><strong>FAQ content and schema markup.</strong> We add FAQs that match real customer questions, plus structured data, so Google and AI tools can read your business facts without guessing.</p>
            <p><strong>AEO for Google Business Profile.</strong> For local businesses, your Google Business Profile is one of the strongest signals AI tools use. We align your categories, services, description and posts with the questions customers ask.</p>
            <p><strong>Helpful guides that get cited.</strong> We write buyer guides that answer the questions customers ask before they buy. For a Ubi furniture showroom, these guides were cited in Google AI Overviews, including as the first source for &ldquo;foam and latex mattress&rdquo;.</p>
            <p><strong>Voice search optimisation.</strong> Voice assistants read out one answer. Short, direct answers and clean business data make your business the one they read.</p>
            <p><strong>Answer tracking and reporting.</strong> We test your target questions on Google AI Overview, ChatGPT and Gemini in fresh incognito windows, with Singapore time on screen, and record the results.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Local AEO: answers for businesses customers visit, call or book</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Most AEO agencies in Singapore focus on software and B2B brands. Local AEO in Singapore is different. When someone asks for &ldquo;a halal restaurant near Tampines&rdquo; or &ldquo;the best aesthetic clinic in Hougang&rdquo;, AI tools lean on local data: your Google Business Profile, your reviews, your listings and your location pages.</p>
            <p>
              Epicware is a{" "}
              <Link href="/locations/singapore/local-seo" className="text-primary font-medium hover:underline">local SEO agency</Link>{" "}
              first. Ranking Singapore businesses on Google Maps and Google Business Profile is our core work, so local AEO is built into everything we do:
            </p>
            <ul>
              <li>Google Business Profile services, descriptions and posts written to answer customer questions</li>
              <li>Location pages for each outlet, each with its own answers and FAQs</li>
              <li>Reviews that mention the services and occasions customers search for</li>
              <li>Consistent name, address and services on every listing AI tools read</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">AEO for your industry</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              <strong>AEO for <Link href="/industries/healthcare-clinics" className="text-primary font-medium hover:underline">clinics</Link> in Singapore.</strong> Patients ask AI which clinic to trust for a treatment. We build clear treatment pages that show practitioner credentials, and write within healthcare advertising rules. One of our aesthetic clinics became ChatGPT&apos;s #1 recommendation for &ldquo;which is the best aesthetic medical clinic in orchard&rdquo;.
            </p>
            <p>
              <strong><Link href="/industries/restaurants" className="text-primary font-medium hover:underline">Restaurants and F&amp;B</Link>.</strong> Diners ask where to go for birthdays, date nights or halal food. We answer those occasions on your website and Google Business Profile. A 5-outlet halal chain we work with is named first in Google AI Overviews for its two highest-value category searches.
            </p>
            <p>
              <strong><Link href="/industries/retail-stores" className="text-primary font-medium hover:underline">Retail and showrooms</Link>.</strong> Shoppers ask product questions before they visit. Our buyer guides for a Ubi furniture showroom earned 3 Google AI Overview citations in 3 months.
            </p>
            <p>
              <strong><Link href="/industries/nail-hair-salons" className="text-primary font-medium hover:underline">Salons, beauty, home and professional services</Link>.</strong> Customers ask who to book or hire. We answer the questions that come right before the booking.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How our AEO process works</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ol>
              <li><strong>Audit.</strong> We test the questions that matter to your business across Google AI Overview, ChatGPT and Gemini, and record a dated baseline of who gets recommended.</li>
              <li><strong>Prioritise.</strong> We pick the questions closest to a booking, call or purchase. A specific, high-intent question beats a broad keyword.</li>
              <li><strong>Build the answers.</strong> We update your pages, FAQs, schema and Google Business Profile so each priority question has one clear answer.</li>
              <li><strong>Back them up.</strong> We make sure the same facts appear on the listings and platforms AI tools read, so your answer can be confirmed from more than one place.</li>
              <li><strong>Re-test and report.</strong> We run the same tests under the same conditions, record the results, and move on to the next set of questions.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">What we measure</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ul>
              <li>Whether your business is named for each target question on Google AI Overview, ChatGPT and Gemini, and in what position</li>
              <li>AI Overview citations of your website pages</li>
              <li>Featured snippets and &ldquo;People also ask&rdquo; placements</li>
              <li>Google Search Console impressions, clicks and rankings for the same topics</li>
              <li>Google Business Profile calls, website clicks and direction requests</li>
              <li>Enquiries and bookings, where you track them</li>
            </ul>
            <p><strong>What we won&apos;t promise:</strong> No agency can guarantee that ChatGPT or Google will quote your business. AI answers change and are personalised. What we can promise is a clear method, honest dated tests and reporting you can check yourself.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Is AEO right for your business?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>AEO is a strong fit if:</strong></p>
            <ul>
              <li>Customers ask questions before choosing a business like yours</li>
              <li>You already have a website and a Google Business Profile, even if they need work</li>
              <li>Competitors are being recommended by AI tools and you&apos;re not</li>
            </ul>
            <p><strong>Start with SEO first if:</strong></p>
            <ul>
              <li>Your website has very few pages or isn&apos;t indexed by Google yet</li>
              <li>You don&apos;t have a Google Business Profile</li>
            </ul>
            <p>Not sure? The free AI visibility audit will tell you which one to start with.</p>
          </div>
        </div>
      </section>

      {/* Case study fold */}
      <section className="py-16 lg:py-20 section-gradient-1">
        <div className="container mx-auto px-6 max-w-5xl">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase text-center mb-2">Real results · Singapore businesses</p>
          <h2 className="font-display text-foreground text-2xl lg:text-3xl text-center mb-4">AI is already quoting our clients</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
            These are Singapore restaurants, clinics and shops that AI tools now name when customers ask. Every result
            was tested in incognito, with dates and Singapore time on screen. Client names are withheld at their request.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CASE_STUDIES.map((c) => (
              <Link key={c.href} href={c.href} className="block rounded-2xl border border-border/60 bg-card p-6 hover:border-primary/40 transition-colors">
                <p className="font-semibold text-foreground mb-2">{c.name}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.stat}</p>
              </Link>
            ))}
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
          <h2 className="font-display text-foreground mb-6">Why choose Epicware as your AEO agency in Singapore</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p><strong>Built for local businesses.</strong> We&apos;re an AEO company in Singapore that started in local SEO. We handle Google Maps, Google Business Profile and AI answers together, because that&apos;s where local customers decide.</p>
            <p><strong>Proof you can check.</strong> Every result is tested in a fresh incognito window with Singapore time on screen, and recorded before and after.</p>
            <p><strong>Results across industries.</strong> AI results for restaurants, a 5-outlet F&amp;B chain, an aesthetic clinic and a furniture showroom, all in Singapore. 10 published case studies in total.</p>
            <p><strong>Fast where it counts.</strong> For a specific, high-intent search, we&apos;ve taken a business from not mentioned to #1 on three AI platforms in 19 hours.</p>
            <p><strong>Our own software.</strong> Our in-house platform covers Google Business Profile optimisation, review generation, rank tracking and AI citation monitoring, so we see changes as they happen.</p>
            <p><strong>Reviews handled too.</strong> AI tools read your reputation. We help you earn more genuine reviews and request removal of reviews that break Google&apos;s policies.</p>
            <p><strong>SEO, AEO and GEO in one plan.</strong> One team, one report, no gaps between agencies and no work done twice.</p>
            <p><strong>An experienced team.</strong> Epicware was built by the team behind NinjaOS, an F&amp;B SaaS platform that processed over $120M in GMV before its exit in 2021.</p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-foreground mb-6">Epicware vs a typical AEO agency</h2>
          <p className="text-muted-foreground mb-6">Looking for the best AEO agency in Singapore? Compare what you get.</p>
          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-4 font-semibold text-foreground">What to check</th>
                  <th className="p-4 font-semibold text-foreground">Typical AEO / AI SEO agency</th>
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
          <h2 className="font-display text-foreground mb-6">How much does AEO cost in Singapore?</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>AEO services in Singapore are usually sold as a monthly retainer, and pricing varies widely depending on scope. Many agencies don&apos;t publish prices and quote after an audit.</p>
            <p><strong>What changes the cost:</strong></p>
            <ul>
              <li>Number of questions and searches you want to win, and how competitive they are</li>
              <li>Number of outlets or locations, since each needs its own Google Business Profile and location page work</li>
              <li>How many AI platforms are tracked: Google AI Overview, ChatGPT, Gemini, Perplexity</li>
              <li>Content volume: how many pages, FAQs and guides need writing or rewriting</li>
              <li>Your SEO starting point: a site with technical problems or few pages needs that fixed first</li>
              <li>Industry rules: healthcare and other regulated industries need more careful content</li>
            </ul>
            <p>
              <strong>How Epicware prices AEO:</strong> AI visibility work, including AEO and GEO, is included in our
              Domination plan and above, alongside local SEO and Google Business Profile management. There&apos;s no
              separate AEO bill. You can cancel anytime. See our{" "}
              <Link href="/pricing" className="text-primary font-medium hover:underline">pricing page</Link>, or book a free AI visibility audit and we&apos;ll recommend the right plan.
            </p>
            <p>A cheaper plan isn&apos;t always cheaper. A plan that tracks one AI platform without fixing your Google Business Profile or reviews may leave you invisible on the others. Ask any agency what&apos;s included, how they test results, and whether you can see the recordings.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-2xl mb-8 text-center">AEO Agency Singapore: Frequently Asked Questions</h2>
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
            <Link href="/locations/singapore/ai-search-visibility/geo" className="text-primary font-medium hover:underline">GEO agency Singapore</Link>
            <Link href="/case-studies" className="text-primary font-medium hover:underline">AI SEO case studies</Link>
            <Link href="/locations/singapore/local-seo" className="text-primary font-medium hover:underline">Local SEO Singapore</Link>
            <Link href="/locations/singapore/google-business-profile" className="text-primary font-medium hover:underline">Google Business Profile optimisation</Link>
            <Link href="/locations/singapore/seo" className="text-primary font-medium hover:underline">AI SEO agency Singapore</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground text-xl mb-3 text-center">Find out what AI says about your business</h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-8">
            Your customers are already asking Google, ChatGPT and Gemini where to go. Talk to an AEO agency in
            Singapore that can prove its results. We&apos;ll show you where you stand today and who is being
            recommended instead.
          </p>
          <ServiceLeadCTA countrySlug="singapore" serviceSlug="ai-search-visibility" variant="bottom" sourcePath="locations/singapore/ai-search-visibility/aeo" />
        </div>
      </section>

      <FinalCTA />
      <StickyMobileCTA />
      <div className="h-20 lg:hidden" />
    </>
  );
}
