import Lightbox from "./Lightbox";
import type { ProofScreenshot } from "./constants";

interface ProofProps {
  screenshots: ProofScreenshot[];
}

/** Only renders if at least one screenshot file actually exists — see app/authority/page.tsx. */
export default function Proof({ screenshots }: ProofProps) {
  if (screenshots.length === 0) return null;

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">
          WHAT YOU SEE EVERY MONTH
        </p>
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-12 text-[1.9rem] lg:text-[2.5rem] max-w-2xl mx-auto">
          Real dashboards. Real reports. No black box.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {screenshots.map((s) => (
            <Lightbox key={s.src} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
