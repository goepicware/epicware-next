import { PROOF } from "@/lib/site/proof";
import BookingButton from "./BookingButton";
import { VIDEO_URL, DECK_EMBED_URL } from "./constants";

export default function Hero() {
  return (
    <section className="hero-gradient pt-14 pb-12 lg:pt-20 lg:pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/15 rounded-full px-4 py-1.5 text-xs font-semibold text-primary tracking-wide mb-5">
              THE AUTHORITY PLAN · $899/MO
            </div>
            <h1 className="font-display font-bold text-foreground leading-[1.08] tracking-tight mb-5 text-[2.1rem] lg:text-[2.75rem]">
              Be the business Google and AI recommend.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-7 max-w-xl">
              Everything in Foundation, plus the work that gets you into the top of the Map Pack
              and into AI answers. Done for you, every month.
            </p>

            <BookingButton className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-primary text-white font-semibold text-base hover:bg-primary/90 hover:scale-105 transition-all duration-300">
              Book a free strategy call
            </BookingButton>
            <p className="text-xs text-muted-foreground mt-3 mb-8">Free · 20 minutes · No hard sell</p>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              {[
                `${PROOF.outletsManaged.value} outlets managed`,
                `${PROOF.reviewsRemoved.value} negative reviews removed`,
                "In-house software, not a freelancer",
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 bg-muted/60 rounded-full px-3 py-1 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-border/60 bg-muted/60 shadow-card">
            {VIDEO_URL ? (
              <iframe
                src={VIDEO_URL}
                title="Epicware Authority plan walkthrough"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : DECK_EMBED_URL ? (
              <iframe
                loading="lazy"
                src={DECK_EMBED_URL}
                title="Epicware Authority Plan — full deck"
                className="absolute inset-0 w-full h-full border-0"
                allow="fullscreen"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-muted-foreground">
                Walkthrough video coming soon
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
