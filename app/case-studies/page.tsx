import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "SEO Case Studies Singapore | Real Results | Epicware" },
  description:
    "See how Singapore restaurants, clinics and salons won #1 Google Maps rankings, more reviews and AI search citations with Epicware. Real numbers.",
  alternates: { canonical: "https://www.epicware.ai/case-studies" },
  openGraph: {
    type: "website",
    locale: "en_SG",
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    url: "https://www.epicware.ai/case-studies",
  },
};

const CASE_STUDIES = [
  {
    href: "/case-studies/pet-ambulance-ai-search-visibility-singapore",
    badge: "AI Search Visibility (GEO) · Singapore · 10 Weeks",
    title: "How a Singapore Pet Ambulance Became the #1 Answer on ChatGPT, Gemini and Google Maps",
    result: "8 #1 AI search placements, #1 Maps grid rank, +89% GBP interactions",
  },
  {
    href: "/case-studies/restaurant-ai-search-visibility-changi-singapore",
    badge: "AI Search Visibility (GEO) · Singapore · 19 Hours",
    title: "How We Got a Changi Restaurant to #1 on ChatGPT, Gemini and Google AI in Under 24 Hours",
    result: "0 → #1 on ChatGPT, Gemini & Google AI Overview in 19 hours",
  },
  {
    href: "/case-studies/google-review-removal-wins",
    badge: "Review Removal · Singapore · 5 Businesses",
    title: "Google Review Removal Wins: Five Real Removals Across Five Different Businesses",
    result: "5 policy-violating reviews removed, 5 different industries",
  },
  {
    href: "/case-studies/furniture-store-seo-singapore",
    badge: "Furniture & Mattress Retail · Singapore · 1 Showroom",
    title: "From 1 Keyword to 22: How a Singapore Furniture Store Won Google, Maps and AI Search",
    result: "1 → 22 page-one keywords, 7 #1 rankings, 3 AI Overview citations",
  },
  {
    href: "/case-studies/hair-salon-seo-singapore",
    badge: "Hair & Beauty · Singapore · 2 Mall Outlets",
    title: "Rankings Don't Fill Chairs. Bookings Do.",
    result: "+283% website users, #1 rankings, 5x engagement",
  },
  {
    href: "/case-studies/aesthetic-clinic-seo-singapore",
    badge: "Medical Aesthetics · Singapore · 2 Outlets",
    title: "Top 3 in 60 Days: How a Singapore Medical Aesthetic Clinic Won Orchard and Hougang",
    result: "#1 Map Pack, #1 ChatGPT recommendation, +25% enquiries",
  },
  {
    href: "/case-studies/multi-outlet-restaurant-seo-case-study-singapore",
    badge: "F&B · Singapore · 5 Outlets",
    title: "How a 5-Outlet Singapore Restaurant Chain Became the Answer on Google Maps, Search and AI Overviews",
    result: "+24.1% organic traffic, #1 rankings, AI Overview citations",
  },
  {
    href: "/case-studies/restaurant-multi-outlet-growth-singapore",
    badge: "F&B · Singapore",
    title: "How a Singapore Restaurant Group Grew to 200+ Reviews Per Outlet",
    result: "45 → 200+ reviews per outlet in 90 days",
  },
  {
    href: "/case-studies/clinic-review-growth-singapore",
    badge: "Healthcare · Singapore",
    title: "How a Singapore Clinic Network Raised Their Google Rating to 4.7",
    result: "Fake reviews removed, rating raised to 4.7",
  },
  {
    href: "/case-studies/salon-whatsapp-automation",
    badge: "Hair Salons · Singapore",
    title: "How a Singapore Salon Chain Grew to 150+ Reviews and Ranked in the Top 3",
    result: "150+ reviews per outlet, top 3 Maps rank",
  },
];

const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.epicware.ai" },
    { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://www.epicware.ai/case-studies" },
  ],
};

export default function CaseStudiesIndexPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4 block">Case Studies</span>
        <h1 className="font-display font-bold text-foreground text-3xl lg:text-4xl mb-4 max-w-2xl">
          Real Singapore SMBs. Real Local SEO Results.
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-6">
          From restaurant chains to clinics to salons, see what our{" "}
          <Link href="/" className="text-primary font-medium hover:underline">AI-powered digital marketing agency</Link>{" "}
          did for each client, and the numbers it produced.
        </p>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-14">
          Every case study below covers the same ground: where the business started (Maps rank, review count, review rating), what we changed (GBP optimisation, review automation, local SEO, or a combination), and where they ended up — measured over a fixed window, usually 60–90 days. We don't publish projections or best-case scenarios; every number here is from a client's actual Google Business Profile or website analytics at the time the case study was written.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-2xl border border-border/60 bg-card p-7 hover:shadow-card transition-all duration-300 flex flex-col gap-4 group hover:-translate-y-1"
            >
              <span className="text-[11px] font-bold uppercase tracking-wide text-primary">{c.badge}</span>
              <h2 className="font-semibold text-foreground text-lg leading-snug flex-1">{c.title}</h2>
              <p className="text-sm text-muted-foreground">{c.result}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                Read the case study
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
