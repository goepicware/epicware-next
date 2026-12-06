"use client";

import { motion } from "framer-motion";
import { Search, Wrench, Video } from "lucide-react";
import { fadeUp } from "./motion";

const STEPS = [
  {
    num: "01",
    Icon: Search,
    title: "Pick the search",
    body: 'You and we agree one long-tail search your customers really type, such as "best [service] in [area] for [specific need]". It is agreed in writing before the clock starts.',
  },
  {
    num: "02",
    Icon: Wrench,
    title: "We do the work",
    body: "We fix what is stopping ChatGPT from naming you, on your website and on the other sources it reads.",
  },
  {
    num: "03",
    Icon: Video,
    title: "We prove it on screen",
    body: "We run fresh checks and record them with timestamps, so you see exactly what a customer would see.",
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-[#1a2332] bg-[radial-gradient(ellipse_900px_500px_at_50%_-10%,rgba(15,122,85,0.10),transparent_65%)] py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          {...fadeUp(0)}
          className="font-display font-bold text-white leading-[1.1] tracking-[-0.02em] text-center mb-14 mx-auto"
          style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", maxWidth: "560px" }}
        >
          One search. 48 hours. Recorded on screen.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <motion.div key={s.num} {...fadeUp(0.06 + i * 0.08)}>
              <div className="h-full rounded-2xl bg-white/[0.04] border border-white/10 p-7 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <s.Icon className="w-4 h-4 text-white" aria-hidden="true" />
                  </div>
                  <span className="text-white/30 text-xs font-bold tracking-widest">{s.num}</span>
                </div>
                <h3 className="text-[1.02rem] font-bold text-white">{s.title}</h3>
                <p className="text-[0.9rem] text-white/60 leading-relaxed">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
