import type { Metadata } from "next";
import GuidePage from "@/components/content/GuidePage";
import PromptCopyBlock from "@/components/content/PromptCopyBlock";
import { PROOF } from "@/lib/site/proof";

export const metadata: Metadata = {
  title: { absolute: "10 Claude Workflows for Local SEO & GBP Management | Epicware" },
  description:
    "Ten ready-to-paste Claude prompts for GBP audits, review replies, rank tracking, AI search visibility and reporting. Built for Singapore SMBs.",
  alternates: { canonical: "https://www.epicware.ai/resources/guides/claude-workflows-for-local-seo" },
  openGraph: {
    images: [{ url: "/assets/HeroBanner-og.jpg", width: 1448, height: 1086, alt: "Epicware" }],
    title: "10 Claude Workflows for Local SEO & GBP Management | Epicware",
    description:
      "Ten ready-to-paste Claude prompts for GBP audits, review replies, rank tracking, AI search visibility and reporting. Built for Singapore SMBs.",
    url: "https://www.epicware.ai/resources/guides/claude-workflows-for-local-seo",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "10 Claude Workflows for Local SEO & Google Business Profile Management",
  description:
    "Ten ready-to-paste Claude prompts for GBP audits, review replies, local rank tracking, AI search visibility and reporting, built for Singapore SMBs.",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  image: { "@type": "ImageObject", url: "https://www.epicware.ai/assets/HeroBanner-og.jpg", width: 1448, height: 1086 },
  author: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  publisher: { "@type": "Organization", name: "Epicware Pte. Ltd.", url: "https://www.epicware.ai" },
  url: "https://www.epicware.ai/resources/guides/claude-workflows-for-local-seo",
};

const WORKFLOWS = [
  {
    title: "1. Google Business Profile Audit",
    needs: "Your GBP's category, hours, photo count, recent posts, Q&A status, and NAP as it appears on the profile.",
    output: "gbp-audit-[date].md, ranked Critical → Low, one fix per field.",
    prompt: `Audit this Google Business Profile for [BUSINESS NAME] in [LOCATION/DISTRICT].

## Profile Data
Paste or describe: primary category, secondary categories, business hours (including upcoming public holidays), number of photos, number of GBP posts in the last 90 days, whether Q&A is populated, and the exact NAP (Name, Address, Phone) as it appears on the profile.

## What To Check
- Primary and secondary category fit against [TARGET SERVICE/PRODUCT]
- Photo count against a 15-photo minimum, and whether categories (exterior, interior, team, product/service) are covered
- Posting cadence — flag if there have been no posts in the last 14 days
- Hours accuracy, including upcoming public holidays
- Q&A section — empty, or containing unanswered questions
- NAP consistency against [WEBSITE URL] — call out any mismatch

## Output
Save as ./gbp-audit-[date].md: one fix per line, ranked Critical/High/Medium/Low, each naming the exact field to change.

## Rules
If a field wasn't provided, write "not assessed — need [field]" instead of guessing.`,
  },
  {
    title: "2. Review Response & Reputation Workflow",
    needs: "Your unanswered reviews (rating + text) and a short description of your reply tone.",
    output: "review-responses-[date].md — a drafted reply for every unanswered review, flagged reviews called out separately.",
    prompt: `Draft responses to these Google reviews for [BUSINESS NAME].

## Reviews
Paste the reviews (star rating + text) that don't have a reply yet.

## Voice
[2–3 sentences describing the business's tone — e.g. warm and informal / professional and concise]. Thank the reviewer by first name when given.

## Rules
- Every 4–5★ review gets a short, specific reply that references something from the review itself, not a generic thank-you
- Every 1–3★ review gets a reply that acknowledges the specific issue, states what will be done (if known) or invites them to [CONTACT CHANNEL] to resolve it offline — never argue in public
- Flag (don't draft a reply for) any review that looks fake, off-topic, or in breach of Google's review policies — list those separately with the reason

## Output
Save as ./review-responses-[date].md, one review-and-reply pair per line, flagged reviews in their own section at the end.`,
  },
  {
    title: "3. Local Pack / Map Pack Ranking Audit",
    needs: "A rank-tracking export or grid-search results: keyword, location point, rank.",
    output: "map-pack-audit-[date].md — a one-line scorecard per district plus the top 3 fixes.",
    prompt: `Audit Map Pack visibility for [BUSINESS NAME] against [TARGET KEYWORDS] across [LIST OF DISTRICTS/NEIGHBOURHOODS, e.g. Tampines, Bishan, Jurong East].

## Data
Paste the rank-tracking export or grid-search results: keyword, location point, and rank (1–20, or "not in top 20").

## What To Check
- Which districts show a top-3 (Map Pack) position vs. which don't
- Whether one competitor appears in the top 3 across most districts — name them
- Districts where the business doesn't appear at all in the top 20 — these are gaps, not just low ranks

## Output
Save as ./map-pack-audit-[date].md: a one-line scorecard per district (rank, gap or lead), then the top three fixes overall, ranked by how many districts each would move.

## Rules
Do not estimate a rank for a district with no data — write "no data" instead.`,
  },
  {
    title: "4. AI Search Visibility (GEO) Audit",
    needs: "Raw responses from asking ChatGPT, Perplexity and/or Gemini a few real customer-style prompts.",
    output: "ai-visibility-[date].md — a mention/no-mention table plus up to 3 citation fixes.",
    prompt: `Audit AI search visibility for [BUSINESS NAME] ([CATEGORY], [LOCATION]).

## Data
Paste the raw responses from asking ChatGPT, Perplexity and/or Gemini these prompts: "best [category] in [district]", "[business name] reviews", and 1–2 more prompts a real customer would type.

## What To Check
- Is [BUSINESS NAME] mentioned at all, and in what position
- Which competitors are mentioned instead, and how many times
- What source each AI tool appears to be drawing from (GBP, a directory, a review site, the business's own website) — note where this can't be confirmed
- Whether the website has a clear, citable answer to the prompts above, not just a homepage mention

## Output
Save as ./ai-visibility-[date].md: a mention/no-mention table across tools and prompts, then up to three content or citation changes most likely to close the gap.

## Rules
Never guess why an AI tool did or didn't mention the business — if the source can't be identified from the pasted response, write "source unclear."`,
  },
  {
    title: "5. Multi-Location Scorecard",
    needs: "Per-outlet GBP completeness notes, review count/rating, and Map Pack rank for each location.",
    output: "multi-location-scorecard-[date].md — one row per outlet, plus a single fix-first ranking.",
    prompt: `Build a per-outlet scorecard for these locations of [BRAND NAME]: [LIST OUTLETS].

## Data
For each outlet, paste: GBP completeness notes (category, photo count, post cadence), current review count and rating, and Map Pack rank for its main keyword.

## What To Check
- Which outlets are furthest behind the brand's own best-performing outlet — not an external benchmark
- Whether the gap is GBP completeness, review volume, or rank — name the dominant cause per outlet
- Outlets with no GBP posts in 30+ days

## Output
Save as ./multi-location-scorecard-[date].md: one row per outlet (status, top 3 fixes), then a single ranked list of which outlet to fix first.

## Rules
If an outlet's data is incomplete, mark its row "incomplete" rather than scoring it against the others.`,
  },
  {
    title: "6. Competitor Gap → Local Content Calendar",
    needs: "Your target pages, 2–3 competitor pages or listicles ranking above you, and a keyword list if you have one.",
    output: "content-calendar.csv with date, topic, keyword, page type and priority.",
    prompt: `Turn a competitor content gap into a 90-day content calendar for [BUSINESS NAME] ([CATEGORY], [LOCATION]).

## Data
Paste: [our target pages/services] and [2–3 competitor pages or listicles ranking above us], plus any keyword list you have (volume/difficulty if available).

## What To Check
Topics or local angles (neighbourhood guides, seasonal/event tie-ins, FAQ-style pages) the competitors cover that we don't. Keep topics realistic for the business to speak on first-hand — skip anything needing invented expertise or data we don't have.

## Output
Save as ./content-calendar.csv with columns: date, topic, target keyword, page type (blog/service page/FAQ), priority (High/Med/Low), one-line angle.

## Rules
Never invent a statistic or case result to fill a content gap — flag where the business needs to supply its own numbers or customer story instead.`,
  },
  {
    title: "7. NAP & Citation Consistency Audit",
    needs: "Your canonical NAP, plus how it currently appears on GBP and each directory/listing.",
    output: "citation-audit-[date].md — one line per listing, match or mismatch.",
    prompt: `Audit NAP (Name, Address, Phone) consistency for [BUSINESS NAME] across its online listings.

## Data
Canonical NAP: [exact name, address, phone as it should appear everywhere].
Paste the name/address/phone as currently listed on: Google Business Profile, [directory 1, e.g. Facebook], [directory 2], [directory 3], and the website footer.

## What To Check
- Any mismatch against the canonical NAP, even small ones (missing unit number, "Pte Ltd" vs. without, a different phone format)
- Listings using an old address or a discontinued phone number
- Duplicate or abandoned listings for the same business

## Output
Save as ./citation-audit-[date].md: one line per listing (match/mismatch, exact field and fix needed).

## Rules
Flag "needs manual check" for any listing you weren't given data for — never assume it matches.`,
  },
  {
    title: "8. Local Business Schema Audit",
    needs: "Existing JSON-LD from your key pages (or \"none\"), plus category, address, hours and price range.",
    output: "A prioritised schema list with ready-to-paste JSON-LD.",
    prompt: `Audit structured data for [BUSINESS NAME]'s website ([HOMEPAGE AND KEY LOCATION PAGE URLS]).

## Data
Paste the existing JSON-LD from each page (or say "none" if there isn't any), plus: business type/category, address, phone, hours, and price range if public.

## What To Check
- Is LocalBusiness (or the correct subtype, e.g. Restaurant, Dentist) schema present and complete
- Are aggregateRating/review schema used — only recommend adding this if the business has genuine, displayed reviews to back it, never as a way to manufacture stars
- Missing sameAs links to the GBP profile and verified social profiles

## Output
A prioritised list: schema to add, with the exact JSON-LD block ready to paste, one per page.

## Rules
Never generate a rating, review count or price value that wasn't given — leave that field out of the JSON-LD rather than guess.`,
  },
  {
    title: "9. Monthly GBP + AI Visibility Report",
    needs: "This month's GBP insights, review count change, rank changes, and an AI visibility check.",
    output: "A client-facing summary under 400 words, plus a data appendix.",
    prompt: `Write this month's local visibility report for [BUSINESS NAME] ([MONTH/YEAR]).

## Data
Paste: GBP insights for the month (profile views, calls, direction requests — whatever is available), review count and rating at month start vs. end, Map Pack rank for [TARGET KEYWORDS] at month start vs. end, and this month's AI search visibility check (see Workflow 4).

## Output
A summary under 400 words, written for a business owner, not a marketer: what moved, by how much, and the one thing that mattered most this month. Follow it with a data appendix table of every number above.

## Rules
If a number isn't available, state "not tracked this month" in the appendix rather than omitting the row silently.`,
  },
  {
    title: "10. Post-Change Drift Monitoring",
    needs: "A baseline snapshot of GBP fields, rank and review count, then a later snapshot after a change.",
    output: "baseline-[date].md on the first run, then drift-report-[date].md after each one.",
    prompt: `Monitor [BUSINESS NAME]'s local visibility for unexpected changes after [WHAT CHANGED, e.g. a GBP edit, a website redesign, a new review-response policy].

## First run
Data: GBP category/hours/photo count, current review count and rating, Map Pack rank for [TARGET KEYWORDS].
Save this as the baseline: ./baseline-[date].md.

## Every run after
Data: the same fields, captured again.
Compare against the saved baseline and list only what changed — category, hours, photo count, rank, rating or review count — with a note on whether each looks like an improvement, a regression, or neutral.

## Output
./drift-report-[date].md listing changes since the last run, newest first.

## Rules
Never flag a change you can't see in the data — state what's known and what's a plausible-but-unconfirmed cause separately.`,
  },
];

export default function Page() {
  return (
    <GuidePage
      schema={schema}
      badge="CLAUDE WORKFLOWS"
      h1="10 Claude Workflows for Local SEO & Google Business Profile Management"
      subtitle="Ten ready-to-paste Claude prompts for Singapore SMBs managing their own GBP, reviews and AI search visibility — the same ground our own team covers for clients, written so you can run it yourself."
      trustSignals={["Copy-Paste Prompts", "No Email Required", `Built From ${PROOF.outletsManaged.value} Outlets Managed`, "Singapore Market"]}
      intro={
        <>
          <p>Claude can&apos;t see your Google Business Profile, your rankings, or your reviews on its own — it has no live connection to Google. What it can do is take data you already have (a GBP screenshot, a rank-tracking export, a pasted ChatGPT response) and turn it into a ranked, specific action list in one sitting.</p>
          <p>These are the ten workflows we lean on most for local SEO and reputation work in Singapore: Google Business Profile, Map Pack rank, reviews, and the newer question of whether ChatGPT and Perplexity recommend you at all. Each one names exactly what data it needs and stops instead of guessing when that data is missing.</p>
        </>
      }
      body={
        <>
          <h2>Where to start</h2>
          <p>If you&apos;ve never run an audit on this business before, start with Workflow 1 (GBP Audit). A messy or incomplete profile holds back every other workflow — rank tracking and AI visibility both lean on GBP being right first. Run Workflow 2 (Review Responses) on whatever cadence you can manage; weekly is realistic for most single-location SMBs. The rest run on the cadence their purpose sets: rank and AI visibility monthly, reporting monthly, drift monitoring after anything changes.</p>

          {WORKFLOWS.map((w) => (
            <div key={w.title}>
              <h2>{w.title}</h2>
              <p><strong>Needs:</strong> {w.needs}</p>
              <p><strong>Output:</strong> {w.output}</p>
              <PromptCopyBlock prompt={w.prompt} />
            </div>
          ))}

          <h2>Where this has a ceiling</h2>
          <p>These prompts get you a long way on your own — most single-location SMBs can run Workflows 1, 2 and 9 entirely in-house. Where it gets harder to DIY: grid-search rank data across many districts takes a paid tool to generate in the first place, and the <a href="/resources/guides/local-business-playbook-2026">AI search layer</a> keeps shifting fast enough that staying current is its own ongoing job. For multi-location brands running Workflow 5 across more than a handful of outlets, the data-gathering step alone becomes the bottleneck before Claude ever sees it.</p>
          <p>That gap — between having the right prompt and having the data pipeline to feed it — is most of what <a href="/">Epicware</a>&apos;s own <a href="/services/local-seo">local SEO</a> and <a href="/locations/singapore/google-business-profile">GBP management</a> team does day to day, on top of these same workflows.</p>
        </>
      }
      ctaHref="/free-audit"
      ctaLabel="Get a Free GBP Audit Instead"
    />
  );
}
