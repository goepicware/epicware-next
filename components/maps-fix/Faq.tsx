"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp } from "./motion";
import { MAPS_FIX_FAQ } from "./constants";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6">
        <motion.h2
          {...fadeUp(0)}
          className="font-bold text-gray-950 leading-[1.1] tracking-[-0.02em] text-center mb-10"
          style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.1rem)" }}
        >
          Questions before you start
        </motion.h2>

        <div className="flex flex-col gap-3">
          {MAPS_FIX_FAQ.map((item, i) => (
            <motion.div key={item.q} {...fadeUp(0.05 + i * 0.05)}>
              <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={open === i}
                >
                  <span className="text-[0.93rem] font-bold text-gray-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-300 ${
                      open === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <p className="text-[0.875rem] text-gray-500 leading-relaxed">{item.a}</p>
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
