import type { Metadata } from "next";
import DominationView from "@/components/domination/DominationView";
import { DOMINATION_FAQ } from "@/components/domination/faq";
import { DOMINATION_PLAN } from "@/components/domination/constants";

// Title/description are given verbatim by the brief. `title: { absolute }`
// (not a plain string) because the root layout sets
// `template: "%s | Epicware"` — a plain string here would render
// "Domination Plan: Everything You Receive | Epicware | Epicware".
export const metadata: Metadata = {
  title: { absolute: "Domination Plan: Everything You Receive | Epicware" },
  description:
    "See all 20 deliverables in Epicware's Domination plan, with real client results, one price and a 120-day guarantee.",
  alternates: { canonical: "https://www.epicware.ai/domination" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "Domination Plan: Everything You Receive | Epicware",
    description:
      "See all 20 deliverables in Epicware's Domination plan, with real client results, one price and a 120-day guarantee.",
    url: "https://www.epicware.ai/domination",
  },
};

const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.epicware.ai" },
    { "@type": "ListItem", position: 2, name: "Pricing", item: "https://www.epicware.ai/pricing" },
    { "@type": "ListItem", position: 3, name: "Domination", item: "https://www.epicware.ai/domination" },
  ],
};

// Same questions shown in the Questions section (components/domination/faq.ts)
// — one source so the visible accordion and this JSON-LD can never drift apart.
const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DOMINATION_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/** Same plan, price and currency as the Domination entry in /pricing's ItemList schema (the source of truth). */
const schemaService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: DOMINATION_PLAN.name,
  serviceType: "Local SEO and AI search visibility",
  description: DOMINATION_PLAN.outcome,
  url: "https://www.epicware.ai/domination",
  provider: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  offers: {
    "@type": "Offer",
    price: String(DOMINATION_PLAN.monthly),
    priceCurrency: "SGD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: String(DOMINATION_PLAN.monthly),
      priceCurrency: "SGD",
      unitCode: "MON",
    },
    url: "https://www.epicware.ai/domination",
  },
};

export default function DominationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaService) }} />
      <DominationView />
    </>
  );
}
