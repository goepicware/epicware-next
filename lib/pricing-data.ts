// Thin adapter over lib/pricing-plans.ts (the real single source of truth
// for /pricing) for the two other places that still want a flat plan
// list: /locations/singapore/seo's own plan grid, and
// components/authority/{Pricing,ComparisonTable}.tsx's formatPrice calls.
//
// Full Stack is intentionally absent — it was dropped from every plan
// card sitewide. It still exists as raw pricing data in PRICING.plans
// (lib/site/proof.ts) because /90-day-patient-engine reads it directly
// for its own, unrelated offer price — this file just doesn't surface it
// as a plan anymore.

import { PLANS_V2 } from "@/lib/pricing-plans";

export type Feature = string | { label: string; isNew: true };

export const PLANS: Array<{
  name: string;
  badge: string | null;
  monthlyPrice: number;
  annualPrice: number;
  subtitle: string;
  outcome: string | null;
  guarantee: string | null;
  features: Feature[];
  highlight: boolean;
  /** Fee for each outlet beyond the first — 0 means not applicable. */
  perOutlet: number;
}> = PLANS_V2.map((plan) => ({
  name: plan.name,
  badge: plan.badge ?? null,
  monthlyPrice: plan.monthly,
  annualPrice: plan.annual,
  subtitle: plan.outcome,
  outcome: plan.outcome,
  guarantee: plan.guarantee,
  features: plan.groups.flatMap((g) =>
    g.items.map((item): Feature => (item.isNew ? { label: item.label, isNew: true } : item.label))
  ),
  highlight: plan.dark,
  perOutlet: plan.perOutlet,
}));

export function formatPrice(p: number): string {
  return p.toLocaleString("en-SG");
}
