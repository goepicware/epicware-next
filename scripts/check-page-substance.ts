import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { COUNTRIES } from "../lib/site/countries";
import { SERVICES } from "../lib/site/services";
import { REVIEW_REMOVAL_VARIANTS } from "../lib/site/reviewRemovalVariants";
import { checkUrlStatus, persistUrlCache } from "./lib/url-cache";

/**
 * Substance gate: a country-service or hub page can only carry
 * `draft: false` if its frontmatter proves it has real, market-specific
 * substance — not just a template with the country name swapped in. See
 * lib/site/content.ts's MoneyPageFrontmatter for the field shapes this
 * checks. Singapore is out of scope: its pages are bespoke .tsx, not
 * frontmatter-driven, and already live.
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const MIN_MARKET_FACTS = 4;
const MIN_FAQS = 5;

/**
 * Hosts confirmed to block Vercel's build-server requests specifically,
 * while loading fine for a normal browser/network. Confirmed 2026-12-29
 * for federalregister.gov: a request without a convincing browser
 * User-Agent gets redirected to an anti-bot interstitial
 * (unblock.federalregister.gov), and from Vercel's build IPs that
 * resolves to a 403; the exact same document URL, fetched with a real
 * browser User-Agent, returns a direct 200 with no redirect. Re-verified
 * the real target of
 * https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials
 * (the FTC's 16 CFR Part 465 rule, effective 2024-10-21) against the
 * Federal Register API: title, effective date and abstract all match what
 * the 6 citing pages say. Keep this list narrow and host-specific — it
 * only forgives the one symptom below (a 403 from this exact host), not
 * a genuinely broken link.
 */
const BUILD_BLOCKED_HOSTS = new Set(["www.federalregister.gov", "federalregister.gov"]);

function isBuildBlockedHost(url: string): boolean {
  try {
    return BUILD_BLOCKED_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
}

type SourceUrlVerdict =
  | { kind: "ok" }
  | { kind: "warning"; message: string }
  | { kind: "problem"; message: string };

/**
 * Turns an HTTP status (or null for a network error/timeout/DNS failure)
 * into a pass/warn/fail verdict for one marketFacts[].sourceUrl. Exported
 * so scripts/check-substance-gate-allowlist.ts can test it directly
 * against simulated statuses without hitting the network.
 */
export function classifySourceUrlStatus(sourceUrl: string, status: number | null): SourceUrlVerdict {
  if (status === 200) return { kind: "ok" };

  const blocked = isBuildBlockedHost(sourceUrl);

  if (status === null) {
    // No response proves nothing by itself: it's indistinguishable from a
    // transient network blip or a host blocking the build server's IP
    // (observed with natlawreview.com from Vercel's build infra while the
    // same URL loads fine from a normal browser/network) — so a normal
    // host still just gets a warning here. But a host on the allowlist
    // above gets no further benefit of the doubt: that allowlist exists
    // for one confirmed, specific symptom (a 403, not a network failure),
    // so a timeout/DNS error from it is still treated as broken.
    return blocked
      ? { kind: "problem", message: `sourceUrl could not be reached (network error/timeout/DNS, not a 403 — not forgiven even for an allowlisted host): ${sourceUrl}` }
      : { kind: "warning", message: `sourceUrl could not be reached (network error/timeout — not necessarily dead): ${sourceUrl}` };
  }

  if (status === 403 && blocked) {
    return {
      kind: "warning",
      message: `sourceUrl returned 403 from an allowlisted host (confirmed to block build-server requests while loading fine for a normal browser) — not treated as dead: ${sourceUrl}`,
    };
  }

  return { kind: "problem", message: `sourceUrl returned ${status} (expected 200): ${sourceUrl}` };
}

interface CheckResult {
  id: string;
  draft: boolean;
  problems: string[];
  warnings: string[];
}

/** Lowercase, strip punctuation, collapse whitespace — for "does this fact actually appear in the body" containment checks. */
function normalizeForPresence(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function checkFrontmatter(id: string, data: Record<string, unknown>, body: string): Promise<CheckResult> {
  const draft = data.draft !== false;
  if (draft) return { id, draft: true, problems: [], warnings: [] };

  const problems: string[] = [];
  const warnings: string[] = [];
  const normalizedBody = normalizeForPresence(body);

  const marketFacts = data.marketFacts as unknown[] | undefined;
  if (!Array.isArray(marketFacts) || marketFacts.length < MIN_MARKET_FACTS) {
    problems.push(
      `marketFacts: needs at least ${MIN_MARKET_FACTS}, has ${Array.isArray(marketFacts) ? marketFacts.length : 0}`
    );
  } else {
    for (let i = 0; i < marketFacts.length; i++) {
      const entry = marketFacts[i] as Record<string, unknown>;
      const fact = entry?.fact;
      const sourceUrl = entry?.sourceUrl;
      if (!fact || typeof fact !== "string") {
        problems.push(`marketFacts[${i}].fact missing`);
      } else if (!normalizedBody.includes(normalizeForPresence(fact))) {
        problems.push(`marketFacts[${i}].fact doesn't appear (normalised match) in the rendered body: "${fact}"`);
      }
      if (!sourceUrl || typeof sourceUrl !== "string") {
        problems.push(`marketFacts[${i}].sourceUrl missing`);
      } else {
        const status = await checkUrlStatus(sourceUrl);
        const verdict = classifySourceUrlStatus(sourceUrl, status);
        if (verdict.kind === "problem") {
          problems.push(`marketFacts[${i}].${verdict.message} — cited by ${id}`);
        } else if (verdict.kind === "warning") {
          warnings.push(`marketFacts[${i}].${verdict.message} — cited by ${id}`);
        }
      }
    }
  }

  const proof = data.proof as Record<string, unknown> | undefined;
  const caseStudy = proof?.caseStudy as Record<string, unknown> | undefined;
  const hasCaseStudy = !!caseStudy?.title && !!caseStudy?.summary && !!caseStudy?.sourceUrl;
  const hasPresence = typeof proof?.presenceStatement === "string" && (proof.presenceStatement as string).trim().length > 0;
  if (!hasCaseStudy && !hasPresence) {
    problems.push("proof: needs either proof.caseStudy (title+summary+sourceUrl) or proof.presenceStatement");
  }
  if (hasCaseStudy && hasPresence) {
    problems.push("proof: has both caseStudy and presenceStatement — pick one, not both");
  }

  const pricing = data.pricing as Record<string, unknown> | undefined;
  const hasPricing =
    !!pricing && typeof pricing.currency === "string" && (typeof pricing.from === "number" || typeof pricing.display === "string");
  if (!hasPricing) {
    problems.push("pricing: needs currency + (from or display)");
  }

  const faqs = data.faqs as unknown[] | undefined;
  if (!Array.isArray(faqs) || faqs.length < MIN_FAQS) {
    problems.push(`faqs: needs at least ${MIN_FAQS}, has ${Array.isArray(faqs) ? faqs.length : 0}`);
  } else {
    faqs.forEach((f, i) => {
      const entry = f as Record<string, unknown>;
      if (!entry?.question || typeof entry.question !== "string") problems.push(`faqs[${i}].question missing`);
      if (!entry?.answer || typeof entry.answer !== "string") problems.push(`faqs[${i}].answer missing`);
    });
  }

  return { id, draft: false, problems, warnings };
}

/** No FAQ question may be reused verbatim across countries for the same service. */
function checkFaqReuse(frontmatterByService: Map<string, { id: string; questions: string[] }[]>): string[] {
  const problems: string[] = [];
  for (const [service, entries] of frontmatterByService) {
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const shared = entries[i].questions.filter((q) => entries[j].questions.includes(q));
        if (shared.length > 0) {
          problems.push(
            `${entries[i].id} and ${entries[j].id} (service: ${service}) reuse FAQ question(s) verbatim: ${shared
              .map((s) => `"${s}"`)
              .join(", ")}`
          );
        }
      }
    }
  }
  return problems;
}

async function main() {
  const results: CheckResult[] = [];
  const byService = new Map<string, { id: string; questions: string[] }[]>();

  for (const country of COUNTRIES) {
    if (country.slug === "singapore") continue;

    for (const service of SERVICES) {
      const filePath = path.join(ROOT, "content", "locations", country.slug, `${service.slug}.mdx`);
      if (!fs.existsSync(filePath)) continue;
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);
      const id = `${country.slug}/${service.slug}`;
      results.push(await checkFrontmatter(id, data, content));

      if (Array.isArray(data.faqs)) {
        const questions = (data.faqs as Array<{ question?: string }>)
          .map((f) => (f?.question ?? "").trim().toLowerCase())
          .filter(Boolean);
        const arr = byService.get(service.slug) ?? [];
        arr.push({ id, questions });
        byService.set(service.slug, arr);
      }
    }

    const hubPath = path.join(ROOT, "content", "locations", country.slug, "hub.mdx");
    if (fs.existsSync(hubPath)) {
      const raw = fs.readFileSync(hubPath, "utf-8");
      const { data, content } = matter(raw);
      results.push(await checkFrontmatter(`${country.slug}/hub`, data, content));
    }

    // City/platform variants under a country×service page — currently only
    // usa/review-removal/{miami,los-angeles,new-york,yelp,google}. Same
    // substance checks as the parent page, and folded into the same
    // service's FAQ-reuse group below (a variant must not reuse a FAQ
    // question verbatim from its own parent or siblings).
    if (country.slug === "usa") {
      for (const variant of REVIEW_REMOVAL_VARIANTS) {
        const filePath = path.join(ROOT, "content", "locations", country.slug, "review-removal", `${variant.slug}.mdx`);
        if (!fs.existsSync(filePath)) continue;
        const raw = fs.readFileSync(filePath, "utf-8");
        const { data, content } = matter(raw);
        const id = `${country.slug}/review-removal/${variant.slug}`;
        results.push(await checkFrontmatter(id, data, content));

        if (Array.isArray(data.faqs)) {
          const questions = (data.faqs as Array<{ question?: string }>)
            .map((f) => (f?.question ?? "").trim().toLowerCase())
            .filter(Boolean);
          const arr = byService.get("review-removal") ?? [];
          arr.push({ id, questions });
          byService.set("review-removal", arr);
        }
      }
    }
  }

  persistUrlCache();

  const faqReuseProblems = checkFaqReuse(byService);

  console.log("=== Substance gate ===\n");
  const live = results.filter((r) => !r.draft);
  const drafts = results.filter((r) => r.draft);
  console.log(`${live.length} page(s) marked draft:false, ${drafts.length} page(s) still draft:true (not checked).\n`);

  let failing = 0;
  for (const r of results) {
    if (r.draft) continue;
    if (r.problems.length === 0) {
      console.log(`  [PASS] ${r.id}`);
    } else {
      failing++;
      console.log(`  [FAIL] ${r.id}`);
      for (const p of r.problems) console.log(`         - ${p}`);
    }
    for (const w of r.warnings) console.log(`         ! ${w}`);
  }

  if (faqReuseProblems.length > 0) {
    console.log("\n  [FAIL] FAQ question reuse across countries (same service):");
    for (const p of faqReuseProblems) console.log(`         - ${p}`);
    failing += faqReuseProblems.length;
  }

  if (failing > 0) {
    console.log(`\n${failing} substance failure(s). Build blocked.`);
    process.exitCode = 1;
    return;
  }
  console.log("\nAll live (draft:false) pages pass the substance gate.");
}

// Only run the gate when this file is executed directly (tsx scripts/check-page-substance.ts),
// not when scripts/check-substance-gate-host-allowlist.ts imports classifySourceUrlStatus from it.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}

