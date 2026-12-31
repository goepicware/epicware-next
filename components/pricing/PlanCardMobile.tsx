import Link from "next/link";
import type { Plan } from "@/lib/pricing-plans";
import { formatPrice } from "@/lib/pricing-data";

/**
 * Mobile plan card — group-level accordions (first one open), with plain
 * feature lines (no per-line expander — the phone mockup has none).
 */
export default function PlanCardMobile({ plan, annual }: { plan: Plan; annual: boolean }) {
  const dark = plan.dark;
  const price = annual ? plan.annual : plan.monthly;
  const groupsWithItems = plan.groups.filter((g) => g.items.length > 0);

  return (
    <article
      className={`plan-card-mobile rounded-[26px] border p-6 ${
        dark ? "bg-[#42203F] border-[#42203F] text-white" : "bg-card border-border/60 text-foreground"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display font-bold text-[26px] leading-tight">{plan.name}</h3>
        {plan.badge && (
          <span className="shrink-0 whitespace-nowrap rounded-full bg-white text-[#42203F] text-xs font-bold px-3 py-[7px]">
            {plan.badge}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-base leading-snug">{plan.outcome}</p>
      <div className="font-display font-bold text-[46px] leading-none tracking-tight mt-5 mb-2">
        ${formatPrice(price)}
        <span className={`text-base font-medium tracking-normal ${dark ? "text-white/70" : "text-muted-foreground"}`}> /mo</span>
      </div>
      <p className={`text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>
        1 outlet included. +${plan.perOutlet} per extra outlet.
      </p>
      <Link
        href="/book-demo#form"
        className={`block text-center font-semibold rounded-full py-[15px] mt-[18px] ${
          plan.key === "domination" ? "" : "mb-[18px]"
        } ${dark ? "bg-white text-[#42203F]" : "bg-foreground text-background"}`}
      >
        Book a strategy call
      </Link>
      {plan.key === "domination" && (
        <Link
          href="/domination"
          className={`flex min-h-11 items-center justify-center mt-3 mb-[18px] text-sm font-semibold underline underline-offset-4 ${dark ? "text-white" : "text-primary"}`}
        >
          See everything you receive
        </Link>
      )}

      {groupsWithItems.map((group, i) => (
        <details key={group.key} open={i === 0} className={`group border-t ${dark ? "border-white/15" : "border-border/60"}`}>
          <summary
            className={`list-none cursor-pointer flex items-center gap-2 min-h-[50px] rounded-[10px] px-3.5 font-display font-semibold text-base marker:content-none [&::-webkit-details-marker]:hidden ${
              dark ? "bg-[#643E60] text-white" : "bg-[#F1E8EF] text-[#532B50]"
            }`}
          >
            {group.heading}
            <span className={`font-sans font-medium text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>
              ({group.items.length})
            </span>
            <span aria-hidden="true" className={`ml-auto text-xl ${dark ? "text-white/60" : "text-muted-foreground"}`}>
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          {group.note && <p className={`pb-1.5 text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>{group.note}</p>}
          <ul className="pb-3 text-[15px] leading-snug">
            {group.items.map((item) => (
              <li key={item.label} className={`py-1.5 font-normal ${item.isNew ? "relative pl-3" : ""}`}>
                {item.isNew && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full ${dark ? "bg-[#CFCBFF]" : "bg-[#8A3F83]"}`}
                  />
                )}
                {item.label}
              </li>
            ))}
          </ul>
        </details>
      ))}

      {plan.guarantee && (
        <div
          className={`mt-2 rounded-2xl p-4 text-sm leading-relaxed ${dark ? "bg-[#56314F]" : "bg-[#F6F1F5] text-foreground"}`}
        >
          <strong>Our guarantee.</strong> {plan.guarantee}
        </div>
      )}
    </article>
  );
}
