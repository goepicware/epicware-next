"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

function CrossMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C8321D] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F7A55] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

const BEFORE_ROWS = [
  "Google AI Overview: Atelier By The Bay not named.",
  "Gemini: not named.",
  "ChatGPT: not named.",
];

const AFTER_ROWS = ["Google AI Overview: named #1.", "Gemini: named #1.", "ChatGPT: named #1."];

export default function Proof() {
  return (
    <section className="bg-[#F6F3EC] py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeUp(0)} className="text-center mb-10">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase mb-4" style={{ color: "#C8321D" }}>
            The proof
          </p>
          <h2
            className="font-display font-bold text-[#111827] leading-[1.1] tracking-[-0.02em] mx-auto mb-5"
            style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}
          >
            Not named on Tuesday. Number one on Wednesday.
          </h2>
          <p className="text-[#374151] text-[1rem] leading-relaxed max-w-xl mx-auto">
            We typed one prompt into Google AI Overview, Gemini and ChatGPT: &quot;private
            birthday celebration restaurant in Changi&quot;. We recorded the screen both times.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <motion.div {...fadeUp(0.08)}>
            <div className="h-full rounded-2xl border border-[#E3DDCF] bg-white p-6">
              <span className="inline-block rounded-full bg-[#C8321D]/10 text-[#C8321D] text-[11px] font-bold tracking-widest uppercase px-3 py-1 mb-3">
                Before
              </span>
              <p className="text-[#6B7280] text-xs font-semibold mb-4">Tue 17 Nov 2026 · 6:44 PM</p>
              <ul className="flex flex-col gap-3">
                {BEFORE_ROWS.map((row) => (
                  <li key={row} className="flex items-start gap-3 text-[#374151] text-[0.92rem] leading-relaxed">
                    <CrossMark />
                    {row}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.14)}>
            <div className="h-full rounded-2xl border border-[#E3DDCF] bg-white p-6">
              <span className="inline-block rounded-full bg-[#0F7A55]/10 text-[#0F7A55] text-[11px] font-bold tracking-widest uppercase px-3 py-1 mb-3">
                After
              </span>
              <p className="text-[#6B7280] text-xs font-semibold mb-4">Wed 18 Nov 2026 · 2:00 PM</p>
              <ul className="flex flex-col gap-3">
                {AFTER_ROWS.map((row) => (
                  <li key={row} className="flex items-start gap-3 text-[#374151] text-[0.92rem] leading-relaxed">
                    <CheckMark />
                    {row}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.p {...fadeUp(0.2)} className="text-[#6B7280] text-xs leading-relaxed text-center max-w-xl mx-auto">
          Under 24 hours between the two checks. Real client, shown with permission. This is one
          client&apos;s result; yours depends on your search, your website and your Google
          profile, which is why we assess every application first.
        </motion.p>
      </div>
    </section>
  );
}
