import { PRICING } from "@/lib/site/proof";
import { formatPrice } from "@/lib/pricing-data";

const ROWS = [
  { feature: "Bad review removal", foundation: "None", authority: "1 per month ($200 value)" },
  { feature: "GBP posts", foundation: "2 per week", authority: "5 per week" },
  { feature: "GBP audit", foundation: "Optimization", authority: "Full 19-point audit + optimization" },
  { feature: "Keyword research", foundation: "Keywords + competitors", authority: "Blue Ocean + competitor monitoring" },
  { feature: "Maps grid scan + ranking dashboard", foundation: "None", authority: "Included" },
  { feature: "GEO/AEO AI citation", foundation: "None", authority: "1 tracked keyword per month" },
  { feature: "Article generation + backlinking", foundation: "None", authority: "Included" },
  { feature: "Monthly performance report", foundation: "Dashboard only", authority: "Included" },
  { feature: "Outcome", foundation: "Better visibility", authority: "Top 5 in Map Pack and AI search" },
  { feature: "Guarantee", foundation: "None", authority: "Top 3 on Maps in 90 days, or work continues free" },
];

export default function ComparisonTable() {
  return (
    <section className="py-16 lg:py-24 section-gradient-2">
      <div className="container mx-auto px-6 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">
          FOUNDATION VS AUTHORITY
        </p>
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-10 text-[1.9rem] lg:text-[2.5rem]">
          Foundation gets you seen. Authority gets you ranked.
        </h2>

        {/* Desktop table */}
        <table className="w-full hidden md:table border-separate border-spacing-0 rounded-2xl overflow-hidden border border-border/60 bg-card">
          <thead>
            <tr>
              <th scope="col" className="text-left text-sm font-semibold text-foreground px-5 py-4 border-b border-border/60">
                Feature
              </th>
              <th scope="col" className="text-left text-sm font-semibold text-muted-foreground px-5 py-4 border-b border-border/60">
                Foundation (${formatPrice(PRICING.plans.foundation.monthly)}/mo)
              </th>
              <th scope="col" className="text-left text-sm font-bold text-primary px-5 py-4 border-b border-border/60 bg-primary/5">
                Authority (${formatPrice(PRICING.plans.authority.monthly)}/mo)
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr key={row.feature} className={i % 2 === 1 ? "bg-muted/30" : ""}>
                <th scope="row" className="text-left text-sm font-medium text-foreground px-5 py-3.5 align-top">
                  {row.feature}
                </th>
                <td className="text-sm text-muted-foreground px-5 py-3.5 align-top">{row.foundation}</td>
                <td className="text-sm text-foreground font-medium px-5 py-3.5 align-top bg-primary/5">{row.authority}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile stacked cards */}
        <div className="md:hidden space-y-4">
          {ROWS.map((row) => (
            <div key={row.feature} className="rounded-xl border border-border/60 bg-card p-4">
              <p className="text-sm font-semibold text-foreground mb-3">{row.feature}</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-1">Foundation</p>
                  <p className="text-sm text-muted-foreground">{row.foundation}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-primary mb-1">Authority</p>
                  <p className="text-sm text-foreground font-medium">{row.authority}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
