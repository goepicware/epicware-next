"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import PaymentButton from "./PaymentButton";
import WhatsAppButton from "./WhatsAppButton";
import Heatmap from "./Heatmap";
import HeatmapLegend from "./HeatmapLegend";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbfbff] pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="absolute inset-0 pointer-events-none select-none hidden lg:block">
        <div className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full bg-violet-200/40 blur-[140px]" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full bg-teal-200/30 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        {/* Left — copy */}
        <div>
          <motion.div {...fadeUp(0)} className="mb-5">
            <span className="inline-flex items-center gap-2 bg-white border border-[#C8321D]/20 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#C8321D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8321D] inline-block" />
              The 48-Hour Maps Fix · $299 one-time
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.06)}
            className="font-bold text-gray-950 leading-[1.08] tracking-[-0.03em] mb-6"
            style={{ fontSize: "clamp(2.2rem, 4.2vw, 3.5rem)" }}
          >
            Your Google profile, fully fixed in 48 hours.
          </motion.h1>

          <motion.p {...fadeUp(0.12)} className="text-gray-500 text-[1.075rem] leading-relaxed mb-8 max-w-[520px]">
            So the next person who searches &quot;near me&quot; finds a business worth calling. We
            audit, rebuild and tune your Google Business Profile for $299, once. No contract. No
            monthly fee.
          </motion.p>

          <motion.div {...fadeUp(0.18)} className="flex flex-wrap gap-3 mb-6">
            <PaymentButton
              label="Fix my profile — $299"
              className="inline-flex items-center justify-center h-[52px] px-8 rounded-full bg-gray-950 text-white text-[0.9rem] font-bold hover:bg-gray-800 transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.18)]"
            />
            <WhatsAppButton
              label="Prefer WhatsApp? Message us"
              className="inline-flex items-center justify-center h-[52px] px-7 rounded-full border border-gray-300 text-gray-700 text-[0.9rem] font-semibold hover:bg-gray-50 transition-all duration-200"
            />
          </motion.div>

          <motion.p {...fadeUp(0.24)} className="text-gray-400 text-xs font-medium">
            48 hours or your money back · 50+ outlets managed · In-house software, not a freelancer
          </motion.p>
        </div>

        {/* Right — map scan card */}
        <motion.div {...fadeUp(0.15)}>
          <div className="rounded-3xl bg-[#0A0F1E] border border-white/[0.08] p-6 lg:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <p className="text-white text-sm font-bold mb-5">Where customers can see you</p>

            <p className="sr-only">
              Illustrative map scan grids showing a business&apos;s Google Maps visibility across
              a district: a before grid, mostly red and orange (ranking poorly outside the top
              20), and a day-30 grid with more green and yellow cells (ranking in the top 10).
              Results vary and are not guaranteed.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase mb-2">Before</p>
                <Heatmap variant="before" />
              </div>
              <div>
                <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase mb-2">Day 30</p>
                <Heatmap variant="day30" />
              </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-white/[0.08]">
              <HeatmapLegend />
            </div>

            <p className="text-white/30 text-[10px] leading-relaxed mt-4">
              Illustrative example of a map scan. Your own scan shows your real positions. Results
              vary and are not guaranteed.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
