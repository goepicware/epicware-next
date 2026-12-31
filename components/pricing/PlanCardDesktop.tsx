import Link from "next/link";
import FeatureExpander from "./FeatureExpander";
import type { Plan } from "@/lib/pricing-plans";
import { formatPrice } from "@/lib/pricing-data";

/**
 * Desktop plan card — 9 direct children (name+outcome, price+CTA, 6 feature
 * groups, guarantee) so the 3 cards can subgrid-align row by row via the
 * .plan-card class in app/globals.css. Keep it exactly 9 top-level
 * children if you edit this.
 */
export default function PlanCardDesktop({ plan, annual }: { plan: Plan; annual: boolean }) {
  const dark = plan.dark;
  const price = annual ? plan.annual : plan.monthly;

  return (
    <article
      className={`plan-card-desktop rounded-[28px] border p-7 ${
        dark ? "bg-[#42203F] border-[#42203F] text-white" : "bg-card border-border/60 text-foreground"
      }`}
    >
      {/* 1. name + badge + outcome */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display font-bold text-[28px] leading-tight">{plan.name}</h3>
          {plan.badge && (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-white text-[#42203F] text-xs font-bold px-3 py-[7px]">
              {plan.badge}
            </span>
          )}
        </div>
        <p className="mt-2 text-[17px] leading-snug">{plan.outcome}</p>
      </div>

      {/* 2. price + outlet note + CTA */}
      <div className="pt-6 pb-3">
        <div className="font-display font-bold text-[52px] leading-none tracking-tight">
          ${formatPrice(price)}
          <span className={`text-base font-medium tracking-normal ml-1 ${dark ? "text-white/70" : "text-muted-foreground"}`}>
            {" "}
            /mo
          </span>
        </div>
        <p className={`mt-2.5 mb-5 text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>
          1 outlet included. +${plan.perOutlet} per extra outlet.
        </p>
        <Link
          href="/book-demo#form"
          className={`block text-center font-semibold rounded-full py-[15px] transition-opacity hover:opacity-90 ${
            dark ? "bg-white text-[#42203F]" : "bg-foreground text-background"
          }`}
        >
          Book a strategy call
        </Link>
        {plan.key === "domination" && (
          <Link
            href="/domination"
            className={`flex min-h-11 items-center justify-center mt-3 text-sm font-semibold underline underline-offset-4 ${dark ? "text-white" : "text-primary"}`}
          >
            See everything you receive
          </Link>
        )}
      </div>

      {/* 3–8. feature groups */}
      {plan.groups.map((group) => (
        <div key={group.key} className="pt-5">
          <h4
            className={`mb-1.5 rounded-[10px] px-3.5 py-[9px] font-display font-semibold text-[17px] ${
              dark ? "bg-[#643E60] text-white" : "bg-[#F1E8EF] text-[#532B50]"
            }`}
          >
            {group.heading}
          </h4>
          {group.badge && (
            <span className="inline-block mb-2.5 rounded-full bg-[#CFCBFF] text-[#2E142C] text-xs font-semibold px-2.5 py-1">
              {group.badge}
            </span>
          )}
          {group.note && <p className={`mb-3 text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>{group.note}</p>}
          {group.items.length > 0 ? (
            group.items.map((item) => <FeatureExpander key={item.label} item={item} dark={dark} />)
          ) : (
            <p className={`text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>{group.mutedNote}</p>
          )}
        </div>
      ))}

      {/* 9. guarantee — empty when the plan has none, keeps the subgrid row */}
      {plan.guarantee ? (
        <div
          className={`mt-5 rounded-2xl px-5 py-[18px] text-[15px] leading-relaxed ${
            dark ? "bg-[#56314F]" : "bg-[#F6F1F5] text-foreground"
          }`}
        >
          <strong>Our guarantee.</strong> {plan.guarantee}
        </div>
      ) : (
        <div />
      )}
    </article>
  );
}
