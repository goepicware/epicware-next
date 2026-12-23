import type { Metadata } from "next";
import Link from "next/link";
import BlogArticle from "@/components/blog/BlogArticle";

export const metadata: Metadata = {
  title: "Can You Incentivise Google Reviews?",
  description: "Google's policy on incentivised reviews explained. What counts as an incentive, what the risks are, and how to ethically increase review count.",
  alternates: { canonical: "https://www.epicware.ai/blog/can-you-incentivize-google-reviews" },
  openGraph: {
      images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "Can You Incentivise Google Reviews? What the Policy Says",
    description: "Google's policy on incentivised reviews explained. What counts as an incentive, what the risks are, and how to ethically increase review count.",
    url: "https://www.epicware.ai/blog/can-you-incentivize-google-reviews",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Can You Incentivise Google Reviews? What the Policy Says",
  "description": "Google's policy on incentivised reviews explained. What counts as an incentive, what the risks are, and how to ethically increase review count.",
  "datePublished": "2026-06-01",
  "author": { "@type": "Organization", "name": "Epicware Pte. Ltd.", "url": "https://www.epicware.ai" },
  "publisher": { "@type": "Organization", "name": "Epicware Pte. Ltd.", "url": "https://www.epicware.ai" },
  "url": "https://www.epicware.ai/blog/can-you-incentivize-google-reviews"
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can you incentivise Google reviews?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Google's review content policy explicitly prohibits offering anything of value in exchange for a Google review. This covers all forms of incentive — cash, discounts, free products, prize draws, loyalty points, and any other reward offered specifically in exchange for leaving a review, regardless of whether a specific star rating is specified."
      }
    },
    {
      "@type": "Question",
      "name": "What counts as an incentive under Google's review policy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An incentive is anything of value offered in exchange for a review: discounts on future visits, free items or services, prize draw entries, loyalty points, cash payments, and implied preferential treatment. Simply asking for a review, sending a follow-up message, providing a direct review link, or thanking a reviewer after they post does NOT count as an incentive."
      }
    },
    {
      "@type": "Question",
      "name": "What are the consequences of incentivising Google reviews?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Google enforces its review policy through automated detection and manual review. Consequences include: removal of incentivised reviews (which can dramatically lower your rating overnight if a large portion were incentivised), Google Business Profile suspension removing your Maps presence entirely, and reputation risk if the incentive scheme is documented and reported by competitors or customers."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get more reviews without incentivising customers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The most effective approach is to fix the ask process: ask every satisfied customer (not just the most enthusiastic), ask at the right moment (immediately after the positive experience), use the right channel (WhatsApp in Singapore converts at 15–30%), and remove friction with a direct review link. Most customers who don't leave reviews simply weren't asked — not because they needed a financial incentive. A good ask process typically generates 3–5x more reviews than an incentive-based approach, without any policy risk."
      }
    }
  ]
};

export default function Post() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BlogArticle
      schema={schema}
      badge="REVIEW POLICY"
      h1="Can You Incentivise Google Reviews? What the Policy Says"
      publishDate="June 2026"
      readTime="5 min read"
      intro={
        <>
          <p>The short answer: no. Google&apos;s review policy explicitly prohibits incentivising reviews — offering anything of value in exchange for a customer leaving a Google review is a policy violation, regardless of whether you specify a star rating or leave it open.</p>
          <p>But the policy has nuances worth understanding. This guide explains exactly what counts as an incentive, what doesn&apos;t, the consequences of violation, and how to generate reviews ethically.</p>
        </>
      }
      body={
        <>
          <h2>What Google&apos;s Policy Says</h2>
          <p>Google&apos;s review content policy states: &quot;Don&apos;t offer or accept money, products, or services to write reviews for a business or to write negative reviews about a competitor.&quot;</p>
          <p>This covers all forms of incentive — cash, discounts, free products, prize draws, loyalty points, and any other form of compensation or reward offered specifically in exchange for leaving a review.</p>

          <h2>What Counts as an Incentive</h2>
          <ul>
            <li><strong>Discount on next visit</strong> — offering 10% off if the customer leaves a review is a direct incentive</li>
            <li><strong>Free item or service</strong> — &quot;leave us a review and get a free dessert&quot; violates policy</li>
            <li><strong>Prize draw entry</strong> — &quot;all reviewers this month enter our lucky draw&quot; is an incentive</li>
            <li><strong>Loyalty points</strong> — if your loyalty programme awards points for leaving reviews, this is an incentive</li>
            <li><strong>Cash payment</strong> — paying customers, influencers, or staff to leave reviews is a direct violation</li>
            <li><strong>Future preferential treatment</strong> — implying that reviewers will receive better service or priority treatment is an implicit incentive</li>
          </ul>

          <h2>What Does NOT Count as an Incentive</h2>
          <ul>
            <li><strong>Simply asking</strong> — requesting a review without any associated reward is always permitted</li>
            <li><strong>Sending a follow-up message</strong> — a polite WhatsApp or email asking for an honest review is not an incentive</li>
            <li><strong>Making it easy</strong> — providing <Link href="/blog/how-to-create-google-review-link-qr-code" className="text-primary underline underline-offset-2 hover:text-primary/80">a direct review link, a QR code</Link>, or automated reminders does not incentivise in the policy sense</li>
            <li><strong>Thanking a reviewer</strong> — responding to a review with gratitude after it&apos;s posted is not an incentive (the review already exists; no quid pro quo occurred)</li>
          </ul>

          <h2>The Risks of Violating This Policy</h2>
          <p>Google enforces its review policy through a combination of automated detection and manual review. The consequences of being caught incentivising reviews:</p>
          <ul>
            <li><strong>Review removal</strong> — incentivised reviews identified by Google are removed under <Link href="/blog/google-review-policy-explained" className="text-primary underline underline-offset-2 hover:text-primary/80">Google&apos;s review policy</Link>. If a large portion of your reviews were incentivised, a mass removal can dramatically lower your rating overnight.</li>
            <li><strong>Profile suspension</strong> — repeat violations can result in your Google Business Profile being suspended, removing your Maps presence entirely.</li>
            <li><strong>Reputation risk</strong> — if the incentive scheme is documented (receipts, social media posts, staff instructions), competitors or disgruntled customers can use it to file a report with Google.</li>
          </ul>

          <h2>The Ethical Alternative</h2>
          <p>The most effective way to generate more reviews without incentivising is to fix the ask process:</p>
          <ul>
            <li>Ask every satisfied customer — not just the ones who seem very happy</li>
            <li>Ask at the right moment (immediately after the positive experience)</li>
            <li>Use the right channel (WhatsApp in Singapore, not email)</li>
            <li>Remove friction (direct review link, not instructions to &quot;search for us on Google&quot;)</li>
          </ul>
          <p>The majority of satisfied customers who don&apos;t leave reviews don&apos;t leave them because they were never asked — not because they needed a financial incentive. Fixing the ask process typically generates 3–5x more reviews than an incentive-based approach, without any policy risk.</p>

          <h2>Why the Ask Is Underutilised</h2>
          <p>Business owners frequently avoid asking for reviews because it feels presumptuous or uncomfortable. The framing that helps: you&apos;re not asking for a favour, you&apos;re making it easy for satisfied customers to do something they already want to do — help a business they had a good experience with. Most customers, when asked simply and directly, are happy to oblige.</p>
          <p>The businesses with hundreds of Google reviews are almost always businesses that ask every customer, consistently, through the right channels. Not businesses that run incentive programmes.</p>
        </>
      }
      ctaHref="/services/review-management#review-generation"
      ctaLabel="Ethical Review Generation Campaigns"
      ctaContext={
        <>
          Epicware, a <Link href="/" className="text-primary underline underline-offset-2 hover:text-primary/80">digital marketing agency in Singapore</Link>, runs{" "}
          <Link href="/services/review-management#review-generation" className="text-primary underline underline-offset-2 hover:text-primary/80">review campaigns</Link>{" "}
          that are policy-compliant: personalised, timely and free of incentives.
        </>
      }
      relatedPosts={[
        { title: "Review Gating Explained", href: "/blog/review-gating-explained" },
        { title: "How to Get More Google Reviews", href: "/blog/how-to-get-more-google-reviews" },
        { title: "Google Review Policy Explained", href: "/blog/google-review-policy-explained" },
        { title: "Customer Feedback System: Private vs Public Reviews", href: "/blog/customer-feedback-system-private-vs-public-reviews" },
        { title: "Cost Per Review: Spot an Overpriced Reputation Package", href: "/blog/cost-per-review-spot-an-overpriced-reputation-package" },
      ]}
    />
    </>
  );
}
