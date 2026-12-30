"use client";

import { useLayoutEffect, useRef } from "react";
import { PLANS_V2 } from "@/lib/pricing-plans";
import PlanCard from "./PlanCard";

// Rows 0–7 (name+outcome, price+CTA, the 6 feature groups) are height-
// matched across the 3 cards so their headings, prices and buttons line
// up. Row 8 (guarantee) is left out on purpose — Foundation has none and
// should end up shorter, not padded to match.
const ROWS_TO_MATCH = 8;

export default function PricingCards({ annual }: { annual: boolean }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    function matchRowHeights() {
      const cards = Array.from(grid!.querySelectorAll<HTMLElement>(":scope > .plan-card-desktop"));
      if (cards.length === 0 || getComputedStyle(cards[0]).display === "none") return;

      cards.forEach((card) => {
        for (let i = 0; i < ROWS_TO_MATCH; i++) {
          const child = card.children[i] as HTMLElement | undefined;
          if (child) child.style.minHeight = "";
        }
      });

      for (let i = 0; i < ROWS_TO_MATCH; i++) {
        const heights = cards.map((card) => (card.children[i] as HTMLElement | undefined)?.getBoundingClientRect().height ?? 0);
        const max = Math.max(...heights);
        cards.forEach((card) => {
          const child = card.children[i] as HTMLElement | undefined;
          if (child) child.style.minHeight = `${max}px`;
        });
      }
    }

    matchRowHeights();
    window.addEventListener("resize", matchRowHeights);
    return () => window.removeEventListener("resize", matchRowHeights);
  }, [annual]);

  return (
    <div>
      <div className="plan-card-grid" ref={gridRef}>
        {PLANS_V2.map((plan) => (
          <PlanCard key={plan.key} plan={plan} annual={annual} />
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        A dot marks what is new or increased from the plan before.
      </p>
    </div>
  );
}
