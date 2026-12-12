const STEPS = [
  {
    number: "1",
    title: "Get found",
    body: "A full 19-point GBP audit and optimization, 5 SEO-optimized GBP posts a week, and a Local Maps grid scan so you see where you rank.",
  },
  {
    number: "2",
    title: "Get named by AI",
    body: "GEO/AEO AI citation work on 1 tracked keyword a month, plus articles with backlinking that build authority.",
  },
  {
    number: "3",
    title: "Get chosen",
    body: "1 bad review removal every month (worth $200), and an AI social media generator and scheduler that keeps you active.",
  },
];

export default function Steps() {
  return (
    <section className="py-16 lg:py-24 section-gradient-2">
      <div className="container mx-auto px-6 max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-4 text-center">
          HOW IT WORKS
        </p>
        <h2 className="font-display font-bold text-foreground leading-tight text-center mb-12 text-[1.9rem] lg:text-[2.5rem] max-w-2xl mx-auto">
          Three steps. We do the work.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div key={step.number} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="w-10 h-10 rounded-full bg-primary text-white font-display font-bold flex items-center justify-center mb-5">
                {step.number}
              </div>
              <p className="font-display font-bold text-foreground text-lg mb-2">{step.title}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
