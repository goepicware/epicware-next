import type { Metadata } from "next";
import Link from "next/link";
import IndustryPage from "@/components/industries/IndustryPage";

export const metadata: Metadata = {
  title: { absolute: "Retail Store SEO Singapore | Local SEO for Shops | Epicware" },
  description:
    "Bring more walk-ins to your Singapore shop with local SEO: Google Maps ranking, store details that match everywhere, reviews and AI search.",
  alternates: {
    canonical: "https://www.epicware.ai/industries/retail-stores",
  },
  openGraph: {
      images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "Retail Store SEO Singapore | Local SEO for Shops | Epicware",
    description:
      "Bring more walk-ins to your Singapore shop with local SEO: Google Maps ranking, store details that match everywhere, reviews and AI search.",
    url: "https://www.epicware.ai/industries/retail-stores",
  },
};

const schema = [
  {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO and Reputation Management for Singapore retail stores",
  serviceType: "Local SEO",
  description:
    "Local SEO and reputation management service for Singapore retail stores. GBP accuracy management and review generation.",
  provider: {
    "@type": "Organization",
    name: "Epicware Pte. Ltd.",
    url: "https://www.epicware.ai",
  },
  areaServed: { "@type": "Country", name: "Singapore" },
},
  {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.epicware.ai" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.epicware.ai/industries" },
    { "@type": "ListItem", position: 3, name: "Retail Stores", item: "https://www.epicware.ai/industries/retail-stores" },
  ],
},
];

const services = [
  {
    label: "GBP Optimisation",
    href: "/locations/singapore/google-business-profile",
    description:
      "Hours accuracy, product listings, seasonal updates, and full profile completeness.",
  },
  {
    label: "Review Generation",
    href: "/services/review-management#review-generation",
    description:
      "Post-purchase review requests via WhatsApp and email.",
  },
  {
    label: "Social Scheduling (EpicSocial)",
    href: "/growth-tools/epicsocial-social-scheduling",
    description:
      "New stock announcements, promotions, and seasonal content scheduled automatically.",
  },
  {
    label: "Bad Review Removal",
    href: "/locations/singapore/review-removal",
    description: "Remove fake or policy-violating reviews from competitors.",
  },
  {
    label: "Local Rank Tracking",
    href: "/services/local-seo#rank-tracking",
    description:
      "Track your rank for product category searches across Singapore districts.",
  },
  {
    label: "GBP Post Scheduling",
    href: "/services/google-business-profile",
    description:
      "Weekly GBP posts featuring new arrivals, promotions, and store updates.",
  },
];

const locationLinks = [
  { label: "Orchard", href: "/locations/singapore/orchard" },
  { label: "Jurong", href: "/locations/singapore/jurong" },
  { label: "Tampines", href: "/locations/singapore/tampines" },
  { label: "Woodlands", href: "/locations/singapore/woodlands" },
  { label: "Ang Mo Kio", href: "/locations/singapore/ang-mo-kio" },
  { label: "Bedok", href: "/locations/singapore/bedok" },
  { label: "Yishun", href: "/locations/singapore/yishun" },
  { label: "Clementi", href: "/locations/singapore/clementi" },
];

export default function RetailStoresPage() {
  return (
    <IndustryPage
      schema={schema}
      industryLabel="Retail Stores"
      badge="RETAIL STORES · LOCAL SEO"
      h1="Local SEO for Retail Stores Singapore — Rank Higher, Drive More In-Store Visits"
      subtitle={
        <>
          Singapore shoppers search Google Maps before they visit, so it pays to{" "}
          <Link
            href="/locations/singapore/google-business-profile"
            className="text-primary font-medium hover:underline"
          >
            optimise your Google Business Profile
          </Link>{" "}
          for each store. A retail store with updated hours, product photos, and strong reviews
          wins the visit over a competitor with an outdated profile. Epicware keeps your store
          profile current, reviewed, and visible.
        </>
      }
      trustSignals={[
        "Opening Hours Accuracy",
        "Product Photos Managed",
        "Singapore-Built",
        "Multi-Location Retail",
      ]}
      imageSrc="/assets/hero-image.jpg"
      openingParagraph={
        <>
          When a shopper searches 'mobile phone accessories near me' or 'art supplies shop in Ang Mo Kio', they use Google Maps to decide which store to visit. A retail store with accurate hours, high-quality product photos, 60+ reviews, and regular GBP posts converts that search into a walk-in. Retail is intensely location-dependent, and Google Maps rank within the immediate catchment area determines foot traffic volume. Epicware's team manages every GBP signal that affects that rank.{" "}
          <Link href="/locations/singapore/local-seo" className="text-primary font-medium hover:underline">Local SEO</Link>{" "}
          helps shoppers find each of your stores. Our{" "}
          <Link href="/" className="text-primary font-medium hover:underline">digital marketing team</Link>{" "}
          runs local SEO and reviews for retail brands across Singapore.
           See our full <Link href="/locations/singapore/seo" className="text-primary font-medium hover:underline">SEO agency in Singapore</Link> services for more on ranking local businesses like yours.
        </>
      }
      challengesTitle="Retail-Specific Reputation Challenges"
      challengesContent={
        <p>
          Retail stores face specific challenges: reviews about pricing (&apos;too
          expensive&apos;), out-of-stock complaints, and queue-related complaints are common
          — but often don&apos;t reflect the overall quality of the store. At the same time,
          happy customers rarely leave reviews unless asked. GBP hours accuracy is
          critical for retail — a wrong closing time on a public holiday sends a
          customer to a closed store and results in a 1-star review.{" "}
          <Link
            href="/use-cases/manage-multiple-gbp-locations"
            className="text-primary font-medium hover:underline"
          >
            Multi-location retail chains
          </Link>{" "}
          face all these challenges simultaneously across every outlet.
        </p>
      }
      howEpicwareHelps={
        <p>
          Epicware manages GBP accuracy for retail stores — hours, product listings,
          attributes, and seasonal opening hours for public holidays. Review generation
          sends WhatsApp or email requests after a purchase, converting satisfied
          customers into reviewers. EpicSocial manages social posts and GBP posts
          showcasing new stock, promotions, and seasonal collections. For fake or
          competitor-posted reviews, Bad Review Removal handles the removal process. See{" "}
          <Link
            href="/case-studies/furniture-store-seo-singapore"
            className="text-primary font-medium hover:underline"
          >
            how a Singapore furniture store went from 1 to 22 page-one keywords
          </Link>{" "}
          in three months.
        </p>
      }
      services={services}
      locationLinks={locationLinks}
    />
  );
}
