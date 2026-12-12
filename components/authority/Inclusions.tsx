import { CheckCircle2 } from "lucide-react";

const INCLUSIONS = [
  "1 bad review removal per month (worth $200)",
  "GEO/AEO AI citation for 1 tracked keyword per month",
  "Full 19-point GBP audit and optimization",
  "5 SEO-optimized GBP posts per week",
  "AI social media generator and scheduler",
  "Blue Ocean keyword research and competitor monitoring",
  "Local Maps grid scan and ranking dashboard",
  "Article generation with backlinking",
  "Monthly performance report",
];

export default function Inclusions() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">
          EVERYTHING IN FOUNDATION, PLUS
        </p>
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-12 text-[1.9rem] lg:text-[2.5rem]">
          Ten Authority inclusions.
        </h2>

        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-4 mb-10">
          {INCLUSIONS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-foreground/80 text-[0.95rem] leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-2xl border border-primary/20 bg-primary/5 px-6 py-5 text-center">
          <p className="text-sm font-semibold text-foreground">
            <span className="text-primary">Outcome: </span>
            top 5 in the Map Pack and AI search.
          </p>
        </div>
      </div>
    </section>
  );
}
