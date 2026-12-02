"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import PaymentButton from "./PaymentButton";
import WhatsAppButton from "./WhatsAppButton";
import { WEEKLY_SPOTS } from "./constants";

export default function FinalCta() {
  return (
    <section id="order" className="bg-[#0A0F1E] py-24 lg:py-32">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.h2
          {...fadeUp(0)}
          className="font-bold text-white leading-[1.1] tracking-[-0.02em] mb-5"
          style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
        >
          Be the one they find next time they search.
        </motion.h2>

        <motion.p {...fadeUp(0.06)} className="text-white/55 text-[1.02rem] leading-relaxed mb-10 max-w-xl mx-auto">
          {WEEKLY_SPOTS !== null && <>We take {WEEKLY_SPOTS} new profiles a week so each one is done properly. </>}
          $299 once, 48 hours or your money back.
        </motion.p>

        <motion.div {...fadeUp(0.12)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <PaymentButton
            label="Fix my profile — $299"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-white text-gray-950 font-bold text-base hover:bg-gray-100 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.12)]"
          />
          <WhatsAppButton
            label="Message us on WhatsApp"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-200"
          />
        </motion.div>
      </div>
    </section>
  );
}
