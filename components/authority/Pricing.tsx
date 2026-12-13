import { CheckCircle2 } from "lucide-react";
import { PRICING } from "@/lib/site/proof";
import { formatPrice } from "@/lib/pricing-data";
import BookingButton from "./BookingButton";

export default function Pricing() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-lg">
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-10 text-[1.9rem] lg:text-[2.5rem]">
          One plan. ${formatPrice(PRICING.plans.authority.monthly)} a month.
        </h2>

        <div className="rounded-3xl border border-primary/40 bg-card p-8 shadow-card">
          <ul className="space-y-3 mb-6">
            {[
              "Everything in Foundation, plus the 10 Authority inclusions",
              `1 outlet, +$${formatPrice(PRICING.plans.authority.perOutlet)} per additional outlet`,
              "Cancel anytime with 30 days' notice",
              "Not PSG-approved, no lock-in contract",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground/80 text-[0.95rem] leading-snug">{item}</span>
              </li>
            ))}
          </ul>

          <BookingButton className="flex items-center justify-center w-full h-12 rounded-full bg-primary text-white font-semibold text-base hover:bg-primary/90 hover:scale-[1.02] transition-all duration-300">
            Book a free strategy call
          </BookingButton>
        </div>
      </div>
    </section>
  );
}
