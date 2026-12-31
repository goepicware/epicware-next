/**
 * Behavioral checks for classifySourceUrlStatus() (scripts/check-page-substance.ts)
 * — this repo has no jest/vitest, so this follows the existing scripts/check-*.ts
 * convention (plain tsx script, manual assertions, process.exitCode = 1 on failure)
 * instead of installing a test framework for one function.
 *
 * Simulates HTTP outcomes by passing a status directly, rather than mocking
 * fetch: classifySourceUrlStatus never calls fetch itself, it only turns an
 * already-resolved status (or null for a network error) into a verdict.
 */

import { classifySourceUrlStatus } from "./check-page-substance";

const FEDERAL_REGISTER_URL =
  "https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials";
const OTHER_HOST_URL = "https://www.natlawreview.com/some-article";

let failures = 0;

function check(label: string, condition: boolean) {
  if (condition) {
    console.log(`  [PASS] ${label}`);
  } else {
    console.log(`  [FAIL] ${label}`);
    failures++;
  }
}

function run() {
  // ---- Allowlisted host (federalregister.gov) ----
  check(
    "a simulated 200 from federalregister.gov passes",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, 200).kind === "ok"
  );
  check(
    "a simulated 403 from federalregister.gov is a warning, not a failure",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, 403).kind === "warning"
  );
  check(
    "a simulated 404 from federalregister.gov still fails the build",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, 404).kind === "problem"
  );
  check(
    "a simulated 410 from federalregister.gov still fails the build",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, 410).kind === "problem"
  );
  check(
    "a simulated 500 from federalregister.gov still fails the build",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, 500).kind === "problem"
  );
  check(
    "a simulated network error/timeout/DNS failure (status: null) from federalregister.gov still fails the build",
    classifySourceUrlStatus(FEDERAL_REGISTER_URL, null).kind === "problem"
  );

  // ---- Any other host is unaffected by the allowlist ----
  check("a simulated 200 from a non-allowlisted host passes", classifySourceUrlStatus(OTHER_HOST_URL, 200).kind === "ok");
  check(
    "a simulated 403 from a non-allowlisted host still fails the build",
    classifySourceUrlStatus(OTHER_HOST_URL, 403).kind === "problem"
  );
  check(
    "a simulated 404 from a non-allowlisted host still fails the build",
    classifySourceUrlStatus(OTHER_HOST_URL, 404).kind === "problem"
  );
  check(
    "a simulated network error/timeout (status: null) from a non-allowlisted host is a warning, not a failure (unchanged pre-existing behavior)",
    classifySourceUrlStatus(OTHER_HOST_URL, null).kind === "warning"
  );

  console.log("");
  if (failures > 0) {
    console.log(`${failures} check(s) failed.`);
    process.exitCode = 1;
  } else {
    console.log("All checks passed.");
  }
}

run();
