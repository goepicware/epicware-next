"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "./motion";

const PAIN_ITEMS = [
  "The wrong category, or only one",
  "Services missing, so Google can't match you to what people search",
  "A description that never says what you do and where",
  "Photos from three years ago, and no posts",
  "Reviews unanswered, and a bad one sitting at the top",
];

function CrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 text-[#F07F2E] shrink-0 mt-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function Pain() {
  return (
    <section className="bg-[#0A0F1E] py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-12 lg:gap-16 items-center">
        {/* Left — copy */}
        <div>
          <motion.p {...fadeUp(0)} className="text-white/35 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">
            9:47 PM
          </motion.p>

          <motion.h2
            {...fadeUp(0.06)}
            className="font-bold text-white leading-[1.15] tracking-[-0.02em] mb-6"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
          >
            Someone types &quot;facial near me&quot;. Google shows three businesses. Yours
            isn&apos;t one.
          </motion.h2>

          <motion.p {...fadeUp(0.12)} className="text-white/55 text-[1.05rem] leading-relaxed mb-6">
            They call the first one that looks real. You never see the call you didn&apos;t get,
            and you never find out who walked past. Most of the time it isn&apos;t your service.
            It&apos;s a half-built profile:
          </motion.p>

          <motion.ul {...fadeUp(0.18)} className="flex flex-col gap-3">
            {PAIN_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/70 text-[0.95rem] leading-relaxed">
                <CrossIcon />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right — real "near me" search */}
        <motion.div {...fadeUp(0.2)}>
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-3 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "4/3" }}>
              <Image
                src="/assets/maps-fix-near-me-search.png"
                alt='A real Google Maps search for "best facial near me", showing three competing businesses in the results'
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>
          <p className="text-white/30 text-[11px] leading-relaxed mt-3 px-1">
            A real Google Maps search. The businesses shown aren&apos;t Epicware clients — this is
            just what a &quot;near me&quot; search actually looks like.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
