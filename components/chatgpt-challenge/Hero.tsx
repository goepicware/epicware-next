"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "./motion";
import WhatsAppButton from "./WhatsAppButton";
import { VIDEO_ID } from "./constants";

const COPY = {
  eyebrow: "THE 48-HOUR CHATGPT RANKING CHALLENGE",
  headline: "Ranked on ChatGPT in 48 hours, or every dollar back.",
  sub: "Pick one search your customers type into ChatGPT. We get your business recommended for it within 48 hours, or we refund you in full.",
  trust: "One search · 48 hours · Full refund if we miss · We only accept challenges we believe we can win",
  caption:
    'Real client result: Atelier By The Bay, recorded on screen. Results vary and applicants are assessed first.',
};

function VideoPlayer() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
        title="Real client result: Atelier By The Bay, ranked by ChatGPT"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
        className="w-full rounded-2xl border border-[#E3DDCF] bg-black"
        style={{ aspectRatio: "9/16" }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label="Play video: real client result, Atelier By The Bay, ranked by ChatGPT"
      className="group relative block w-full rounded-2xl border border-[#E3DDCF] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A55] focus-visible:ring-offset-2"
      style={{ aspectRatio: "9/16" }}
    >
      <Image
        src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
        alt="Video thumbnail: real client result, Atelier By The Bay, ranked by ChatGPT"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#C8321D] translate-x-0.5" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </button>
  );
}

export default function Hero() {
  return (
    <section className="bg-[#F6F3EC] pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-[1.1fr_0.7fr] gap-12 lg:gap-16 items-start">
        {/* Left — copy (stacks below the video on mobile) */}
        <div className="order-2 lg:order-1">
          <motion.div {...fadeUp(0)} className="mb-5">
            <span className="inline-flex items-center gap-2 bg-white border border-[#C8321D]/20 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#C8321D]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8321D] inline-block" />
              {COPY.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.06)}
            className="font-display font-bold text-[#111827] leading-[1.08] tracking-[-0.03em] mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            {COPY.headline}
          </motion.h1>

          <motion.p {...fadeUp(0.12)} className="text-[#374151] text-[1.075rem] leading-relaxed mb-8 max-w-[520px]">
            {COPY.sub}
          </motion.p>

          <motion.div {...fadeUp(0.18)} className="flex flex-wrap gap-3 mb-6">
            <a
              href="#apply"
              className="inline-flex items-center justify-center h-[52px] px-8 rounded-full bg-[#111827] text-white text-[0.9rem] font-bold hover:bg-[#1f2937] transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.18)]"
            >
              Apply to qualify
            </a>
            <WhatsAppButton
              label="Prefer WhatsApp? Message us"
              className="inline-flex items-center justify-center h-[52px] px-7 rounded-full border border-[#111827]/20 text-[#111827] text-[0.9rem] font-semibold hover:bg-white transition-all duration-200"
            />
          </motion.div>

          <motion.p {...fadeUp(0.24)} className="text-[#6B7280] text-xs font-medium leading-relaxed">
            {COPY.trust}
          </motion.p>
        </div>

        {/* Right — video (stacks above the copy on mobile) */}
        <motion.div {...fadeUp(0.1)} className="order-1 lg:order-2 max-w-[340px] mx-auto lg:max-w-none">
          <VideoPlayer />
          <p className="text-[#6B7280] text-xs leading-relaxed mt-3 px-1">{COPY.caption}</p>
        </motion.div>
      </div>
    </section>
  );
}
