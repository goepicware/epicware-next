"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROOF } from "@/lib/site/proof";

/** youtu.be/oM9e7aeJt_s — founder-led VSL. Swap this id to update the video. */
const VSL_VIDEO_ID = "oM9e7aeJt_s";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function trackHeroEvent(eventName: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, {
      event_category: "engagement",
      event_label: "homepage_hero_vsl",
    });
  }
}

export default function HeroSection() {
  const [playing, setPlaying] = useState(false);

  function handlePlay() {
    setPlaying(true);
    trackHeroEvent("video_play");
  }

  return (
    <section className="relative overflow-hidden bg-[#fbfbff]">

      {/* Atmosphere gradient orbs — hidden on mobile to avoid costly blur paint */}
      <div className="absolute inset-0 pointer-events-none select-none hidden lg:block">
        <div className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full bg-violet-200/30 blur-[140px]" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full bg-teal-200/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6 pt-28 pb-20 text-center relative z-10">

        <p
          className="hero-fade-up font-semibold text-gray-500 mb-3"
          style={{ fontSize: "1.05rem", animationDelay: "0ms" }}
        >
          Get Found on Google. Get Cited by AI. Get Chosen Every Time.
        </p>

        <h1
          className="hero-fade-up font-bold text-gray-950 leading-[1.1] tracking-[-0.035em] mb-4"
          style={{ fontSize: "clamp(2.3rem, 4.2vw, 3.4rem)", animationDelay: "40ms" }}
        >
          AI-Powered Digital Marketing Agency in Singapore
        </h1>

        <p
          className="hero-fade-up text-[1.2rem] font-medium text-gray-700 mb-5"
          style={{ animationDelay: "80ms" }}
        >
          You&apos;ve built a great business. Let&apos;s help more customers discover it.
        </p>

        <p
          className="hero-fade-up text-[1.075rem] leading-[1.75] text-gray-500 mb-10 max-w-2xl mx-auto"
          style={{ animationDelay: "120ms" }}
        >
          From dominating Google Maps to getting recommended by ChatGPT and Gemini, Epicware
          combines custom AI automation software with local SEO strategies to turn local
          searches into calls, bookings, and revenue.
        </p>

        {/* VSL — click to load, privacy-enhanced (youtube-nocookie), space reserved to avoid layout shift */}
        <div
          className="hero-fade-up relative mx-auto w-full max-w-[960px] aspect-video rounded-[28px] overflow-hidden border border-gray-200 bg-gray-100 shadow-[0_12px_60px_rgba(0,0,0,0.14)] mb-10"
          style={{ animationDelay: "160ms" }}
        >
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VSL_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="The Epicware 360° Visibility System — how established businesses get found, get trusted and get chosen"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play video: The Epicware 360° Visibility System — how established businesses get found, get trusted and get chosen"
              className="absolute inset-0 w-full h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
            >
              <Image
                src={`https://img.youtube.com/vi/${VSL_VIDEO_ID}/maxresdefault.jpg`}
                alt="Vignesh, founder of Epicware, introducing the Epicware 360° Visibility System"
                fill
                sizes="(max-width: 960px) 100vw, 960px"
                className="object-cover"
                priority
                fetchPriority="high"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
                <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-6 h-6 lg:w-8 lg:h-8 text-violet-600 translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 pt-14 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white font-bold text-lg lg:text-2xl tracking-tight drop-shadow-md mb-1">
                  The Epicware 360° Visibility System
                </p>
                <p className="text-white/85 text-sm lg:text-base drop-shadow-md">
                  How established businesses can get found, get trusted and get chosen.
                </p>
              </div>
            </button>
          )}
        </div>

        <div className="hero-fade-up flex flex-col items-center gap-3 mb-10" style={{ animationDelay: "200ms" }}>
          <Link
            href="/book-demo#form"
            onClick={() => trackHeroEvent("strategy_call_click")}
            className="group inline-flex items-center gap-2 h-[52px] px-8 rounded-full bg-gray-950 text-white text-[0.9rem] font-semibold hover:bg-gray-800 transition-all duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_6px_28px_rgba(0,0,0,0.26)] hover:-translate-y-px"
          >
            Book a Free Strategy Call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
          <p className="text-sm text-gray-500">Let&apos;s discuss the next stage of your business growth.</p>
        </div>

        <div
          className="hero-fade-up grid grid-cols-3 divide-x divide-gray-200 max-w-md mx-auto"
          style={{ animationDelay: "240ms" }}
        >
          <div className="pr-4">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">{PROOF.outletsManaged.value}</p>
            <p className="text-[0.75rem] text-gray-400 font-medium mt-1.5 leading-none">outlets managed</p>
          </div>

          <div className="px-4">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">{PROOF.reviewsRemoved.value}</p>
            <p className="text-[0.75rem] text-gray-400 font-medium mt-1.5 leading-none">reputation issues handled</p>
          </div>

          <div className="pl-4">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">{PROOF.brandsServed.value}</p>
            <p className="text-[0.75rem] text-gray-400 font-medium mt-1.5 leading-none">brands served</p>
          </div>
        </div>
      </div>
    </section>
  );
}
