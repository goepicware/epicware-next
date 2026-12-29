"use client";

import { useState } from "react";
import { PLANS_V2 } from "@/lib/pricing-plans";
import BillingToggle from "./BillingToggle";
import PlanCard from "./PlanCard";

export default function PricingCards() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <div className="flex justify-center mb-10">
        <BillingToggle annual={annual} onChange={setAnnual} />
      </div>

      <div className="plan-card-grid">
        {PLANS_V2.map((plan) => (
          <PlanCard key={plan.key} plan={plan} annual={annual} />
        ))}
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Bold lines are new or increased from the plan before.
      </p>
    </div>
  );
}
