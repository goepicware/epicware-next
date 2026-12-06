"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import WhatsAppButton from "./WhatsAppButton";

export default function FinalCta() {
  return (
    <section className="bg-[#111827] bg-[radial-gradient(ellipse_900px_500px_at_50%_-10%,rgba(15,122,85,0.10),transparent_65%)] py-24 lg:py-32">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.h2
          {...fadeUp(0)}
          className="font-display font-bold text-white leading-[1.1] tracking-[-0.02em] mb-10"
          style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
        >
          Think we cannot? Prove us wrong.
        </motion.h2>

        <motion.div {...fadeUp(0.08)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#apply"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-white text-[#111827] font-bold text-base hover:bg-gray-100 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.12)]"
          >
            Apply to qualify
          </a>
          <WhatsAppButton
            label="Message us on WhatsApp"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-200"
          />
        </motion.div>
      </div>
    </section>
  );
}
