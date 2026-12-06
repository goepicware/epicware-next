"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export default function Pain() {
  return (
    <section className="bg-[#111827] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.p {...fadeUp(0)} className="text-white/35 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">
          The new first page
        </motion.p>

        <motion.h2
          {...fadeUp(0.06)}
          className="font-display font-bold text-white leading-[1.15] tracking-[-0.02em] mb-6"
          style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
        >
          Ask ChatGPT for &quot;best restaurant near me&quot;. It names three places. People book
          one.
        </motion.h2>

        <motion.p {...fadeUp(0.12)} className="text-white/55 text-[1.05rem] leading-relaxed">
          If you are not in the answer, you never got a chance. You will not see the booking you
          did not get, and you will not know who your customer asked instead. Your competitor may
          be named for a simple reason: their website explains what they do better than yours
          does.
        </motion.p>
      </div>
    </section>
  );
}
