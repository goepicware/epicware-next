"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

export default function Guarantee() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.p {...fadeUp(0)} className="text-[11px] font-bold tracking-[0.14em] uppercase mb-4" style={{ color: "#0F7A55" }}>
          The guarantee
        </motion.p>

        <motion.h2
          {...fadeUp(0.06)}
          className="font-bold text-gray-950 leading-[1.1] tracking-[-0.02em] mb-7 mx-auto"
          style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)" }}
        >
          48 hours, or your $299 back.
        </motion.h2>

        <motion.p {...fadeUp(0.12)} className="text-gray-600 text-[1.02rem] leading-relaxed mb-5">
          The clock starts when we get manager access. If the audit, rebuild, before scan, posts,
          review kit and walkthrough aren&apos;t done in 48 hours, we refund you in full.
        </motion.p>

        <motion.p {...fadeUp(0.18)} className="text-gray-500 text-[0.95rem] leading-relaxed">
          We won&apos;t promise a ranking. Nobody honest can. We promise the work is done, done
          fast, and that you can see the before and after.
        </motion.p>

        <motion.div {...fadeUp(0.26)} className="mt-14 pt-10 border-t border-gray-100 text-left">
          <h3 className="text-[1.05rem] font-bold text-gray-900 mb-3">What happens after?</h3>
          <p className="text-gray-500 text-[0.95rem] leading-relaxed">
            A fixed profile is the foundation. Climbing into the top 3 takes ongoing work: fresh
            posts, reviews, content and AI search. If you want us to keep going, upgrade to our
            Authority plan within 14 days and your $299 comes off your first month. If you
            don&apos;t, you keep everything we built.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
