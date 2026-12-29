import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CategoryHero from "@/components/category/CategoryHero";
import FinalCTA from "@/components/home/FinalCTA";
import MoneyPageLinkRings from "@/components/site/MoneyPageLinkRings";
import ServiceLeadCTA from "@/components/site/ServiceLeadCTA";
import StickyMobileCTA from "@/components/products/StickyMobileCTA";
import { LEAD_CTA_CONFIG } from "@/lib/site/leadCTA";
import { getServiceLanguages } from "@/lib/site/content";

export const metadata: Metadata = {
  title: { absolute: "Bad Google Review Removal in Singapore | Epicware" },
  description:
    "Remove fake, malicious and policy-violating Google reviews in Singapore. Free eligibility check, formal Google requests and escalation until a decision.",
  alternates: {
    canonical: "https://www.epicware.ai/locations/singapore/review-removal",
    languages: getServiceLanguages("review-removal"),
  },
  openGraph: {
      images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "Bad Google Review Removal in Singapore | Epicware",
    description:
      "Remove fake, malicious and policy-violating Google reviews in Singapore. Free eligibility check, formal Google requests and escalation until a decision.",
    url: "https://www.epicware.ai/locations/singapore/review-removal",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Bad Review Removal Singapore",
  serviceType: "Bad Review Removal",
  description:
    "Remove fake, malicious, or policy-violating Google reviews from your Singapore business profile. $200 per review, refunded in full if not removed within 3 months.",
  provider: {
    "@type": "Organization",
    name: "Epicware Pte. Ltd.",
    url: "https://www.epicware.ai",
  },
  areaServed: {
    "@type": "Country",
    name: "Singapore",
  },
  url: "https://www.epicware.ai/locations/singapore/review-removal",
};

const REMOVAL_PROOF: { src: string; w: number; h: number; alt: string; note: string }[] = [
  {
    src: "/assets/review-removal-proof/removal-1-pet-budgie.png",
    w: 999,
    h: 652,
    alt: "Google Business Profile email confirming a 1-star review was removed for violating Google's policies",
    note: "Removed for a policy violation — reviewer had no verifiable customer relationship",
  },
  {
    src: "/assets/review-removal-proof/removal-2-pet-ambulance.png",
    w: 1453,
    h: 619,
    alt: "Google Business Profile email confirming an anonymous 1-star review was removed for violating Google's policies",
    note: "Removed — anonymous account, no verifiable transaction",
  },
  {
    src: "/assets/review-removal-proof/removal-3-talks-workshops.png",
    w: 1177,
    h: 649,
    alt: "Google Business Profile email confirming a 1-star review was removed for violating Google's policies",
    note: "Removed — generalised attack with no specific experience described",
  },
  {
    src: "/assets/review-removal-proof/removal-4-cropped.png",
    w: 1321,
    h: 555,
    alt: "Google Business Profile email confirming a 1-star review was removed for violating Google's policies (business name cropped out)",
    note: "Removed for a client in the pet care industry (business name withheld)",
  },
  {
    src: "/assets/review-removal-proof/removal-5-cropped.png",
    w: 1023,
    h: 490,
    alt: "Google Business Profile email confirming a 1-star review was removed for violating Google's policies (business name cropped out)",
    note: "Removed for a client in the home furnishings industry (business name withheld)",
  },
];

const CHILD_SERVICES = [
  {
    name: "Fake Review Removal",
    href: "/services/review-removal",
    description:
      "Remove reviews posted by competitors, bots, or non-customers. Coordinated fake review attacks handled with batch removal requests.",
  },
  {
    name: "Unfair Review Removal",
    href: "/services/review-removal",
    description:
      "Challenge ex-employee attacks, dispute-motivated 1-star reviews, and reviews containing false factual claims.",
  },
  {
    name: "Google Review Removal Policy",
    href: "/blog/google-review-policy-explained",
    description:
      "Understand exactly which reviews qualify for removal under Google's content policies — and get a free assessment before any payment.",
  },
];

export default function BadReviewRemovalSingaporePage() {
  const leadConfig = LEAD_CTA_CONFIG["review-removal"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <CategoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: "Singapore", href: "/locations/singapore" },
          { label: "Review Removal" },
        ]}
        badge="BAD REVIEW REMOVAL · SINGAPORE"
        h1="Bad Review Removal Singapore — $200 Per Review, Refunded If Not Removed"
        subtitle="One fake review from a competitor or a disgruntled non-customer can drop your Google rating below 4.0 and cost you thousands in lost business. Epicware removes it. $200 charged upfront — refunded in full if it isn't removed within 3 months."
        ctaPrimary={{ label: leadConfig.primaryLabel, href: `#${leadConfig.formAnchorId}` }}
        ctaSecondary={{ label: "Book a Strategy Call", href: "/book-demo?country=singapore&service=review-removal" }}
        trustSignals={[
          "$200/Review · Refund Guarantee",
          "Singapore-Built",
          "Removal Initiated Within 24 Hours",
          "Multi-Outlet Ready",
        ]}
        imageSrc="/assets/review-management-illustration.png"
      />

      {/* Opening paragraph */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Singapore businesses face a unique problem: their entire local customer base is concentrated in a few square
            kilometres. One bad review is visible to every potential customer in your district. A competitor with a grudge,
            a non-customer who got the wrong business, or a review that violates Google&apos;s content policies can sit on
            your profile for months unless you know exactly how to challenge it. Most SMB owners try the flag button, get a
            generic rejection, and give up. Epicware doesn&apos;t give up. We submit the policy violation with the correct
            legal and procedural framing, escalate through the right channels, and keep following up until the review is
            removed or Google gives a final ruling.
          </p>
        </div>
      </section>

      {/* Which Reviews Qualify */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Which Reviews Qualify for Removal</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>Not every negative review can be removed. The process works for:</p>
            <ul className="space-y-2">
              <li><strong>Fake reviews</strong> posted by competitors, strangers, or bots with no real customer relationship</li>
              <li><strong>Malicious reviews</strong> from ex-employees, disputed business relationships, or targeted harassment campaigns</li>
              <li><strong>Policy-violating reviews</strong> containing personal attacks, offensive language, spam, or false factual claims</li>
              <li><strong>Misattributed reviews</strong> left on the wrong business profile by a customer who confused two locations</li>
            </ul>
            <p>
              If a review is simply negative but genuine — a real customer who had a bad experience and is entitled to their
              opinion — it will not qualify for removal. Epicware&apos;s first step is a free assessment to identify which
              reviews are removable before any work begins.
            </p>
          </div>
        </div>
      </section>

      {/* How Epicware Removes Bad Reviews */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">How Epicware Removes Bad Reviews</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <ol className="space-y-4 list-decimal list-inside">
              <li><strong>Assessment</strong> — we review the flagged review, identify the specific Google policy violation, and confirm eligibility</li>
              <li><strong>Submission</strong> — we submit a formal removal request through Google&apos;s business channels with the correct violation framing</li>
              <li><strong>Escalation</strong> — if the first request is rejected, we escalate through additional channels and re-submit with supplementary evidence</li>
              <li><strong>Follow-through</strong> — we track the case until Google issues a final resolution. You're charged $200 upfront when the case begins. If the review isn't removed within 3 months, you get a full refund.</li>
            </ol>
            <p>
              Timeline: removal is typically initiated within 24 hours of submission. Resolution time varies depending on
              Google&apos;s review cycle, but most cases are resolved within 7–21 days.
            </p>
          </div>
        </div>
      </section>

      {/* Real Removals */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="font-display text-foreground mb-4 text-center">Real Removals We&apos;ve Won</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
            These are Google&apos;s own confirmation emails, not a mockup. Where the client gave permission to show
            their business name, we&apos;ve left it in; otherwise it&apos;s cropped out.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {REMOVAL_PROOF.map((item) => (
              <figure key={item.src} className="rounded-2xl overflow-hidden border border-border/60 bg-card shadow-card">
                <Image src={item.src} alt={item.alt} width={item.w} height={item.h} className="w-full h-auto" loading="lazy" />
                <figcaption className="text-xs text-muted-foreground px-4 py-3 border-t border-border/40">{item.note}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-10 lg:py-14 section-gradient-1">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">Pricing</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              <strong>$200 per review, charged upfront.</strong> There are no retainers, no monthly
              subscriptions. If Google rejects the removal request and we exhaust all escalation paths and the review isn&apos;t
              removed within 3 months, you get a full refund. For businesses with multiple reviews to challenge, we assess
              each one individually. See full platform pricing at{" "}
              <Link href="/pricing" className="text-primary font-medium hover:underline">/pricing</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Why Epicware */}
      <section className="py-10 lg:py-14">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-foreground mb-6">An SEO Agency With Its Own Software</h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p>
              Epicware is an SEO agency with its own software. Not a generic SEO tool. Our team does the work —
              no hourly billing, no waiting on someone else&apos;s team, no monthly report that is
              already out of date. You log in, you see your data, you take action.
            </p>
            <p>
              The platform was built by the team behind NinjaOS, an F&amp;B SaaS product that processed over $120M in GMV
              before its 2021 exit. Epicware is Singapore-built.
            </p>
            <p>
              Bad Review Removal is the only service of its kind in Singapore with this refund guarantee. No other
              platform or agency offers it. See the full picture at{" "}
              <Link href="/" className="text-primary font-medium hover:underline">AI marketing agency Epicware</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Types of Bad Review Removal */}
      <section className="py-16 lg:py-20 section-gradient-1">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="font-display text-foreground text-center mb-10">Types of Bad Review Removal</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {CHILD_SERVICES.map((service) => (
              <Link key={service.name} href={service.href} className="card-feature group block h-full">
                <div className="card-feature-inner p-7 flex flex-col gap-4 h-full">
                  <h3 className="font-display font-semibold text-foreground text-lg leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary pt-3 border-t border-border/30">
                    Learn More →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Further reading */}
      <section className="py-10 border-t border-border/40">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 text-center">Further Reading</p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
            {[
              { label: "Complete Removal Guide", href: "/resources/guides/bad-review-removal-guide" },
              { label: "Fake or Unfair Reviews: What to Do", href: "/blog/fake-or-unfair-google-reviews-what-to-do" },
              { label: "Google Review Policy Explained", href: "/blog/google-review-policy-explained" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-primary hover:underline bg-primary/5 border border-primary/15 rounded-full px-4 py-1.5 transition-colors hover:bg-primary/10"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lead-capture form */}
      <section className="pb-16 lg:pb-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <ServiceLeadCTA countrySlug="singapore" serviceSlug="review-removal" variant="bottom" />
        </div>
      </section>

      <MoneyPageLinkRings countrySlug="singapore" serviceSlug="review-removal" />

      <FinalCTA />
      <StickyMobileCTA />
      <div className="h-20 lg:hidden" />
    </>
  );
}
