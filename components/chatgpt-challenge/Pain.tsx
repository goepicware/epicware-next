"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import DeviceFrame from "./DeviceFrame";

function ResultRow({ chosen }: { chosen?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl px-3 py-3 ${
        chosen ? "bg-[#0F7A55]/10 ring-1 ring-[#0F7A55]/25" : "bg-[#F6F3EC]"
      }`}
    >
      <span className={`w-8 h-8 rounded-full shrink-0 ${chosen ? "bg-[#0F7A55]/25" : "bg-[#E3DDCF]"}`} />
      <span className="flex-1 flex flex-col gap-1.5">
        <span className={`h-2.5 rounded-full block ${chosen ? "bg-[#0F7A55]/35" : "bg-[#E3DDCF]"}`} style={{ width: "55%" }} />
        <span className={`h-2 rounded-full block ${chosen ? "bg-[#0F7A55]/20" : "bg-[#E3DDCF]/70"}`} style={{ width: "80%" }} />
      </span>
      {chosen && (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#0F7A55] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
  );
}

export default function Pain() {
  return (
    <section className="bg-[#111827] bg-[radial-gradient(ellipse_900px_500px_at_50%_-10%,rgba(15,122,85,0.10),transparent_65%)] py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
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

        {/* Abstract illustration of the copy above — generic placeholder rows,
            never real business names or ratings — one "named" result highlighted. */}
        <motion.div {...fadeUp(0.18)}>
          <DeviceFrame barText="best restaurant near me">
            <div className="p-4 flex flex-col gap-2.5">
              <ResultRow />
              <ResultRow />
              <ResultRow chosen />
            </div>
          </DeviceFrame>
        </motion.div>
      </div>
    </section>
  );
}
