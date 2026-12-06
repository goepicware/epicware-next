"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import { GoogleIcon, GeminiIcon, ChatGPTIcon } from "@/components/icons/AIToolIcons";

function CrossMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C8321D] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function CheckMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#0F7A55] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

const BEFORE_ROWS = [
  { Icon: GoogleIcon, name: "Google AI Overview", detail: "Atelier By The Bay not named." },
  { Icon: GeminiIcon, name: "Gemini", detail: "Not named." },
  { Icon: ChatGPTIcon, name: "ChatGPT", detail: "Not named." },
];

const AFTER_ROWS = [
  { Icon: GoogleIcon, name: "Google AI Overview", detail: "Named #1." },
  { Icon: GeminiIcon, name: "Gemini", detail: "Named #1." },
  { Icon: ChatGPTIcon, name: "ChatGPT", detail: "Named #1." },
];

function ProofCard({
  label,
  labelColor,
  timestamp,
  rows,
  status,
  delay,
}: {
  label: string;
  labelColor: string;
  timestamp: string;
  rows: typeof BEFORE_ROWS;
  status: "before" | "after";
  delay: number;
}) {
  return (
    <motion.div {...fadeUp(delay)}>
      <div className="h-full rounded-2xl border border-[#E3DDCF] bg-white overflow-hidden shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
        {/* Browser-chrome frame, so each card reads as a captured screen rather than a text list */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-[#F6F3EC] border-b border-[#E3DDCF]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#E3DDCF]" />
          <span className="ml-3 text-[11px] font-semibold text-[#9CA3AF] truncate">
            &quot;private birthday celebration restaurant in Changi&quot;
          </span>
        </div>

        <div className="p-6">
          <span
            className="inline-block rounded-full text-[11px] font-bold tracking-widest uppercase px-3 py-1 mb-3"
            style={{ backgroundColor: `${labelColor}1A`, color: labelColor }}
          >
            {label}
          </span>
          <p className="text-[#6B7280] text-xs font-semibold mb-4">{timestamp}</p>
          <ul className="flex flex-col gap-3">
            {rows.map((row) => (
              <li key={row.name} className="flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F6F3EC] shrink-0">
                  <row.Icon className="w-4 h-4" />
                </span>
                <span className="flex-1 text-[#374151] text-[0.92rem] leading-snug">
                  <span className="font-semibold">{row.name}:</span> {row.detail}
                </span>
                {status === "before" ? <CrossMark /> : <CheckMark />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function Proof() {
  return (
    <section className="bg-[#F6F3EC] py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div {...fadeUp(0)} className="text-center mb-10">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase mb-4" style={{ color: "#C8321D" }}>
            The proof
          </p>
          <h2
            className="font-display font-bold text-[#111827] leading-[1.1] tracking-[-0.02em] mx-auto mb-5"
            style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}
          >
            Not named on Tuesday. Number one on Wednesday.
          </h2>
          <p className="text-[#374151] text-[1rem] leading-relaxed max-w-xl mx-auto">
            We typed one prompt into Google AI Overview, Gemini and ChatGPT: &quot;private
            birthday celebration restaurant in Changi&quot;. We recorded the screen both times.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <ProofCard
            label="Before"
            labelColor="#C8321D"
            timestamp="Tue 17 Nov 2026 · 6:44 PM"
            rows={BEFORE_ROWS}
            status="before"
            delay={0.08}
          />
          <ProofCard
            label="After"
            labelColor="#0F7A55"
            timestamp="Wed 18 Nov 2026 · 2:00 PM"
            rows={AFTER_ROWS}
            status="after"
            delay={0.14}
          />
        </div>

        <motion.p {...fadeUp(0.2)} className="text-[#6B7280] text-xs leading-relaxed text-center max-w-xl mx-auto">
          Under 24 hours between the two checks. Real client, shown with permission. This is one
          client&apos;s result; yours depends on your search, your website and your Google
          profile, which is why we assess every application first.
        </motion.p>
      </div>
    </section>
  );
}
