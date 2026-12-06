"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { fadeUp } from "./motion";

export default function Guarantee() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          {...fadeUp(0)}
          className="mx-auto mb-6 w-20 h-20 rounded-full border-2 border-[#0F7A55]/25 bg-[#0F7A55]/5 flex flex-col items-center justify-center"
        >
          <ShieldCheck className="w-5 h-5 text-[#0F7A55] mb-0.5" aria-hidden="true" />
          <span className="text-lg font-display font-bold text-[#0F7A55] leading-none">3/5</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#0F7A55]/70 mt-0.5">checks</span>
        </motion.div>

        <motion.p {...fadeUp(0.03)} className="text-[11px] font-bold tracking-[0.14em] uppercase mb-4" style={{ color: "#0F7A55" }}>
          The guarantee
        </motion.p>

        <motion.h2
          {...fadeUp(0.06)}
          className="font-display font-bold text-[#111827] leading-[1.1] tracking-[-0.02em] mb-7 mx-auto"
          style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)" }}
        >
          Named by ChatGPT in 48 hours, or your money back.
        </motion.h2>

        <motion.p {...fadeUp(0.12)} className="text-[#374151] text-[1.02rem] leading-relaxed mb-5">
          We win when your business is named as a recommendation in ChatGPT&apos;s answer to your
          agreed search in at least 3 of 5 fresh checks, recorded on screen with visible
          timestamps. Miss that, and you get a full refund.
        </motion.p>

        <motion.p {...fadeUp(0.16)} className="text-[#374151] text-[1.02rem] leading-relaxed mb-5">
          We only take challenges we believe we can win. If your search is already won, or we
          cannot beat what ChatGPT is reading for it, we will tell you before you pay anything.
        </motion.p>

        <motion.p {...fadeUp(0.2)} className="text-[#6B7280] text-[0.95rem] leading-relaxed">
          We cannot promise a ranking stays forever. ChatGPT is a live system. We will show you
          how to keep it.
        </motion.p>
      </div>
    </section>
  );
}
