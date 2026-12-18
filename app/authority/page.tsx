import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import ViewContentPixel from "@/components/authority/ViewContentPixel";
import Nav from "@/components/authority/Nav";
import Hero from "@/components/authority/Hero";
import Tagline from "@/components/authority/Tagline";
import Race from "@/components/authority/Race";
import Proof from "@/components/authority/Proof";
import Steps from "@/components/authority/Steps";
import Inclusions from "@/components/authority/Inclusions";
import ComparisonTable from "@/components/authority/ComparisonTable";
import Calculator from "@/components/authority/Calculator";
import GuaranteeSection from "@/components/authority/GuaranteeSection";
import Pricing from "@/components/authority/Pricing";
import Faq from "@/components/authority/Faq";
import FinalCta from "@/components/authority/FinalCta";
import { AUTHORITY_FAQ, PROOF_SCREENSHOTS } from "@/components/authority/constants";
import { PRICING } from "@/lib/site/proof";

export const metadata: Metadata = {
  title: { absolute: "The Authority Plan | Local SEO and AI Search for $899/mo | Epicware" },
  description:
    "Get into the top of the Map Pack and into AI answers. Audits, weekly posts, review removal, AI citations, reporting. Top 3 in 90 days, or work continues free.",
  alternates: { canonical: "https://www.epicware.ai/authority" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "The Authority Plan | Local SEO and AI Search for $899/mo | Epicware",
    description:
      "Get into the top of the Map Pack and into AI answers. Audits, weekly posts, review removal, AI citations, reporting. Top 3 in 90 days, or work continues free.",
    url: "https://www.epicware.ai/authority",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Authority Plan | Local SEO and AI Search for $899/mo | Epicware",
    description:
      "Get into the top of the Map Pack and into AI answers. Audits, weekly posts, review removal, AI citations, reporting. Top 3 in 90 days, or work continues free.",
  },
};

const schemaFAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: AUTHORITY_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/** Same plan, price and currency as the Authority entry in /pricing's ItemList schema (the source of truth). */
const schemaService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Authority",
  serviceType: "Local SEO and AI search visibility",
  description:
    "Audits, weekly posts, review removal, AI citations and reporting to get into the top of the Map Pack and into AI answers.",
  url: "https://www.epicware.ai/authority",
  provider: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  offers: {
    "@type": "Offer",
    price: String(PRICING.plans.authority.monthly),
    priceCurrency: "SGD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: String(PRICING.plans.authority.monthly),
      priceCurrency: "SGD",
      unitCode: "MON",
    },
    url: "https://www.epicware.ai/authority",
  },
};

/** Only render a screenshot card if the file actually exists — never a broken image or a grey box. */
function getExistingScreenshots() {
  return PROOF_SCREENSHOTS.filter((s) => fs.existsSync(path.join(process.cwd(), "public", s.src)));
}

export default function AuthorityPage() {
  const screenshots = getExistingScreenshots();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaService) }} />
      <ViewContentPixel />

      <Nav />
      <Hero />
      <Tagline />
      <Race />
      <Proof screenshots={screenshots} />
      <Steps />
      <Inclusions />
      <ComparisonTable />
      <Calculator />
      <GuaranteeSection />
      <Pricing />
      <Faq />
      <FinalCta />

      <p className="bg-ink text-white/40 text-[11px] text-center px-6 py-6">
        Results vary. The guarantee applies to 1 tracked keyword and is subject to the terms agreed at signup.
      </p>
    </>
  );
}
