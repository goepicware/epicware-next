import BookingButton from "./BookingButton";
import WhatsAppButton from "./WhatsAppButton";

const COVERS = [
  "What I found when I checked your business: your Maps rank, AI visibility and reviews",
  "Your real numbers: which gap costs you most each month",
  "Your 90-day plan: what we fix first and when you reach top 3",
];

export default function FinalCta() {
  return (
    <section id="book" className="bg-ink py-16 lg:py-24 scroll-mt-16">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <h2 className="font-display font-bold text-white leading-tight mb-6 text-[1.9rem] lg:text-[2.5rem]">
          Book your free strategy call.
        </h2>
        <p className="text-white/70 text-base mb-6">On the call we will cover:</p>
        <ul className="space-y-3 mb-10 text-left max-w-md mx-auto">
          {COVERS.map((item) => (
            <li key={item} className="flex items-start gap-3 text-white/80 text-sm leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block mt-2 shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <BookingButton className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary text-white font-semibold text-base hover:bg-primary/90 hover:scale-105 transition-all duration-300">
            Book a free strategy call
          </BookingButton>
          <WhatsAppButton className="inline-flex items-center justify-center h-12 px-7 rounded-full border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-all duration-300">
            Message us on WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
