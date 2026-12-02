"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

const STEPS = [
  {
    num: "1",
    title: "Pay $299",
    body: "One payment, thirty seconds. No contract.",
  },
  {
    num: "2",
    title: "Add us as a manager",
    body: "We send a two-minute guide. You keep ownership of your profile, always.",
  },
  {
    num: "3",
    title: "It's fixed within 48 hours",
    body: "You get the audit, the before scan and the walkthrough. Day 30, the re-scan.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          {...fadeUp(0)}
          className="font-bold text-gray-950 leading-[1.1] tracking-[-0.02em] text-center mb-14 mx-auto"
          style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", maxWidth: "560px" }}
        >
          Three steps. About ten minutes of your time.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <motion.div key={s.num} {...fadeUp(0.06 + i * 0.08)}>
              <div className="h-full rounded-2xl bg-white border border-gray-200 p-7 flex flex-col gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-950 text-white flex items-center justify-center font-bold text-sm">
                  {s.num}
                </div>
                <h3 className="text-[1.02rem] font-bold text-gray-900">{s.title}</h3>
                <p className="text-[0.9rem] text-gray-500 leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
