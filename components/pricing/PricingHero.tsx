"use client";

import { useState } from "react";
import BillingToggle from "./BillingToggle";
import PricingCards from "./PricingCards";

/**
 * Owns the Monthly/Annual toggle state so it can be shown twice from one
 * source of truth: on the right of the headline row on desktop, centered
 * above the cards on phones.
 */
export default function PricingHero() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-[560px] flex-1">
          <h1 className="font-display font-bold text-foreground text-[2.25rem] lg:text-[3.5rem] leading-[1.06] tracking-tight text-balance">
            Your next customer will ask Google, Maps or AI. Be the answer.
          </h1>
          <p className="mt-5 text-lg lg:text-xl text-muted-foreground leading-relaxed">
            Every deliverable, listed. No lock-in. Cancel with 30 days&apos; notice.
          </p>
        </div>
        <div className="pricing-toggle-desktop shrink-0">
          <BillingToggle annual={annual} onChange={setAnnual} />
        </div>
      </div>

      <div className="pricing-toggle-mobile justify-center mb-10">
        <BillingToggle annual={annual} onChange={setAnnual} />
      </div>

      <PricingCards annual={annual} />
    </>
  );
}
