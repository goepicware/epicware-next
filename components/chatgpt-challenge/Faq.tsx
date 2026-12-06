"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp } from "./motion";
import { FAQ } from "./constants";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#EDE8DC] py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6">
        <motion.h2
          {...fadeUp(0)}
          className="font-display font-bold text-[#111827] leading-[1.1] tracking-[-0.02em] text-center mb-10"
          style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.1rem)" }}
        >
          Questions before you apply
        </motion.h2>

        <div className="flex flex-col gap-3">
          {FAQ.map((item, i) => (
            <motion.div key={item.q} {...fadeUp(0.05 + i * 0.04)}>
              <div className="rounded-2xl border border-[#E3DDCF] bg-white overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left min-h-[44px]"
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-[0.93rem] font-bold text-[#111827]">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#6B7280] shrink-0 transition-transform duration-300 ${
                      open === i ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {open === i && (
                  <div id={`faq-answer-${i}`} className="px-6 pb-5">
                    <p className="text-[0.875rem] text-[#374151] leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
