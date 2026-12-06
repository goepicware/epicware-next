"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

const STEPS = [
  {
    num: "1",
    title: "Apply",
    body: "Tell us your business, your website and the search you want to win. Two minutes.",
  },
  {
    num: "2",
    title: "We assess you within 24 hours",
    body: "We check your website, your Google profile and your search. If we believe we can win, we say yes and send a payment link on WhatsApp. If not, we tell you why and what to fix first.",
  },
  {
    num: "3",
    title: "The 48-hour clock starts",
    body: "It starts when payment, access and the agreed search are all in. We show you the live result on screen. Win: you keep it. Miss: full refund.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#EDE8DC] py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          {...fadeUp(0)}
          className="font-display font-bold text-[#111827] leading-[1.1] tracking-[-0.02em] text-center mb-14 mx-auto"
          style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}
        >
          Three steps.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <motion.div key={s.num} {...fadeUp(0.06 + i * 0.08)}>
              <div className="h-full rounded-2xl bg-white border border-[#E3DDCF] p-7 flex flex-col gap-3">
                <div className="w-9 h-9 rounded-full bg-[#111827] text-white flex items-center justify-center font-bold text-sm">
                  {s.num}
                </div>
                <h3 className="text-[1.02rem] font-bold text-[#111827]">{s.title}</h3>
                <p className="text-[0.9rem] text-[#374151] leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
