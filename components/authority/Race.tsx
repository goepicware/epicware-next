const CARDS = [
  {
    label: "BUSINESS 1",
    title: "Hard to find",
    body: "Page two, few reviews.",
    highlight: false,
  },
  {
    label: "BUSINESS 2",
    title: "Found, then lost",
    body: "A bad review sits at the top.",
    highlight: false,
  },
  {
    label: "BUSINESS 3",
    title: "Found, trusted, recommended",
    body: "Top 3 on Maps, named by AI.",
    highlight: true,
  },
];

export default function Race() {
  return (
    <section className="bg-ink py-16 lg:py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4 text-center">
          THE RACE YOU DON&apos;T SEE
        </p>
        <h2 className="font-display font-bold text-white leading-tight text-center mb-12 text-[1.9rem] lg:text-[2.5rem] max-w-2xl mx-auto">
          A customer searches. They find three businesses.
        </h2>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {CARDS.map((card) => (
            <div
              key={card.label}
              className={`rounded-2xl p-6 border ${
                card.highlight
                  ? "bg-primary/15 border-primary"
                  : "bg-white/5 border-white/10"
              }`}
            >
              <p
                className={`text-xs font-bold tracking-widest mb-4 ${
                  card.highlight ? "text-primary" : "text-white/50"
                }`}
              >
                {card.label}
              </p>
              <p className="font-display font-bold text-white text-lg mb-2">{card.title}</p>
              <p className="text-white/70 text-sm leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-white/70 text-base">
          It is never one thing. It is Maps, reviews and AI, working together.
        </p>
      </div>
    </section>
  );
}
