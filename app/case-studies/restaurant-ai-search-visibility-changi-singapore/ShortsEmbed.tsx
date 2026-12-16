"use client";

import { useState } from "react";
import Image from "next/image";

const VIDEO_ID = "fx_MkfjajGQ";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ShortsEmbed() {
  const [playing, setPlaying] = useState(false);

  function handlePlay() {
    setPlaying(true);
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "video_play", {
        event_category: "engagement",
        event_label: "changi_restaurant_case_study_short",
        video_id: VIDEO_ID,
      });
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[380px] aspect-[9/16] rounded-2xl overflow-hidden border border-border/60 bg-muted/30 shadow-card">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1`}
          title="Watch the full before-and-after: Changi restaurant goes from zero AI mentions to #1 on ChatGPT, Gemini and Google AI"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play video: watch the full before-and-after on camera"
          className="absolute inset-0 w-full h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Image
            src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
            alt="Video thumbnail: the full screen-recorded before-and-after for this case study"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-primary translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
