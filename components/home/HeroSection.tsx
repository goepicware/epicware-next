"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { PROOF } from "@/lib/site/proof";

/** youtu.be/oM9e7aeJt_s — founder-led VSL. Swap this id to update the video. */
const VSL_VIDEO_ID = "oM9e7aeJt_s";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

namespace YT {
  export class Player {
    constructor(element: HTMLElement, options: Record<string, unknown>) {
      void element;
      void options;
    }
    playVideo(): void {}
    pauseVideo(): void {}
    mute(): void {}
    unMute(): void {}
    destroy(): void {}
  }
  export const PlayerState = { PLAYING: 1 };
}

function trackHeroEvent(eventName: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, {
      event_category: "engagement",
      event_label: "homepage_hero_vsl",
    });
  }
}

/** Loads the YouTube IFrame API once per page, resolving when window.YT.Player is ready. */
function loadYouTubeIframeApi(): Promise<void> {
  return new Promise((resolve) => {
    if (window.YT?.Player) {
      resolve();
      return;
    }
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      resolve();
    };
    if (!document.getElementById("youtube-iframe-api")) {
      const tag = document.createElement("script");
      tag.id = "youtube-iframe-api";
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });
}

export default function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const playerSlotRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<InstanceType<typeof YT.Player> | null>(null);
  const hasStartedRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reducedMotionFallback, setReducedMotionFallback] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setReducedMotionFallback(true);
      return;
    }

    let observer: IntersectionObserver | null = null;
    let cancelled = false;

    loadYouTubeIframeApi().then(() => {
      if (cancelled || !playerSlotRef.current || !window.YT) return;

      playerRef.current = new window.YT.Player(playerSlotRef.current, {
        videoId: VSL_VIDEO_ID,
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          rel: 0,
          modestbranding: 1,
          cc_load_policy: 1,
          playsinline: 1,
          mute: 1,
        },
        events: {
          onReady: () => {
            if (!wrapperRef.current) return;
            playerRef.current?.mute();
            observer = new IntersectionObserver(
              (entries) => {
                entries.forEach((entry) => {
                  if (!playerRef.current) return;
                  if (entry.isIntersecting) {
                    playerRef.current.mute();
                    playerRef.current.playVideo();
                    if (!hasStartedRef.current) {
                      hasStartedRef.current = true;
                      trackHeroEvent("video_autoplay_start");
                    }
                  } else if (hasStartedRef.current) {
                    playerRef.current.pauseVideo();
                  }
                });
              },
              { threshold: 0.5 }
            );
            observer.observe(wrapperRef.current);
          },
          onStateChange: (event: { data: number }) => {
            if (event.data === window.YT?.PlayerState.PLAYING) {
              setStarted(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      playerRef.current?.destroy();
    };
  }, []);

  function toggleMute() {
    if (!playerRef.current) return;
    if (muted) {
      playerRef.current.unMute();
      setMuted(false);
      trackHeroEvent("video_unmute");
    } else {
      playerRef.current.mute();
      setMuted(true);
    }
  }

  function handleFallbackPlay() {
    setStarted(true);
    trackHeroEvent("video_play");
  }

  return (
    <section className="relative overflow-hidden hero-gradient">

      <div className="mx-auto max-w-4xl px-6 pt-28 pb-20 text-center relative z-10">

        <div
          className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklch,var(--secondary)_25%,transparent)] bg-[color-mix(in_oklch,var(--secondary)_8%,transparent)] px-4 py-1.5 mb-6"
          style={{ animationDelay: "0ms" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
          <span className="text-[0.75rem] font-bold uppercase tracking-wide text-secondary">
            Get Found on Google. Get Cited by AI. Get Chosen Every Time.
          </span>
        </div>

        <h1
          className="hero-fade-up font-bold text-gray-950 leading-[1.1] tracking-[-0.035em] mb-5"
          style={{ fontSize: "clamp(2.3rem, 4.2vw, 3.4rem)", animationDelay: "40ms" }}
        >
          AI-Powered Digital Marketing Agency in Singapore
        </h1>

        <p
          className="hero-fade-up text-[1.075rem] leading-[1.7] text-gray-600 max-w-xl mx-auto mb-2"
          style={{ animationDelay: "80ms" }}
        >
          You&apos;ve built a great business. Let&apos;s help more customers discover it.
        </p>

        <p
          className="hero-fade-up text-[1rem] leading-[1.75] text-gray-500 mb-10 max-w-2xl mx-auto"
          style={{ animationDelay: "120ms" }}
        >
          From dominating Google Maps to getting recommended by ChatGPT and Gemini, Epicware
          combines custom AI automation software with local SEO strategies to turn local
          searches into calls, bookings, and revenue.
        </p>

        {/* VSL — autoplays muted when scrolled into view (youtube-nocookie), space reserved to avoid layout shift */}
        <div
          ref={wrapperRef}
          className="hero-fade-up relative mx-auto w-full max-w-[960px] aspect-video rounded-[28px] overflow-hidden border border-gray-200 bg-gray-100 shadow-[0_12px_60px_rgba(0,0,0,0.14)] mb-10"
          style={{ animationDelay: "160ms" }}
        >
          {reducedMotionFallback ? (
            started ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VSL_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1`}
                title="The Epicware 360° Visibility System — how established businesses get found, get trusted and get chosen"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={handleFallbackPlay}
                aria-label="Play video: The Epicware 360° Visibility System — how established businesses get found, get trusted and get chosen"
                className="absolute inset-0 w-full h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
              >
                <Image
                  src="/assets/vsl-cover.jpg"
                  alt="Vignesh, founder of Epicware, introducing the Epicware 360° Visibility System"
                  fill
                  sizes="(max-width: 960px) 100vw, 960px"
                  className="object-cover"
                  priority
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.3),transparent_55%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 lg:w-8 lg:h-8 text-secondary translate-x-0.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            )
          ) : (
            <>
              <div ref={playerSlotRef} className="absolute inset-0 w-full h-full" />

              <div
                className={`absolute inset-0 transition-opacity duration-500 ${started ? "opacity-0 pointer-events-none" : "opacity-100"}`}
              >
                <Image
                  src="/assets/vsl-cover.jpg"
                  alt="Vignesh, founder of Epicware, introducing the Epicware 360° Visibility System"
                  fill
                  sizes="(max-width: 960px) 100vw, 960px"
                  className="object-cover"
                  priority
                  fetchPriority="high"
                />
              </div>

              {started && (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-black/55 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              )}
            </>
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
          className="hero-fade-up grid grid-cols-3 gap-3 max-w-lg mx-auto"
          style={{ animationDelay: "240ms" }}
        >
          <div className="rounded-2xl py-5 px-2 bg-[color-mix(in_oklch,var(--primary)_6%,transparent)]">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">{PROOF.outletsManaged.value}</p>
            <p className="text-[0.75rem] text-gray-500 font-medium mt-1.5 leading-none">outlets managed</p>
          </div>

          <div className="rounded-2xl py-5 px-2 bg-[color-mix(in_oklch,var(--secondary)_6%,transparent)]">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">{PROOF.reviewsRemoved.value}</p>
            <p className="text-[0.75rem] text-gray-500 font-medium mt-1.5 leading-none">reputation issues handled</p>
          </div>

          <div className="rounded-2xl py-5 px-2 bg-[color-mix(in_oklch,var(--accent)_10%,transparent)]">
            <p className="text-[1.9rem] font-bold text-gray-950 leading-none tracking-tight">90</p>
            <p className="text-[0.75rem] text-gray-500 font-medium mt-1.5 leading-none">day top-3 guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}
