"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DOMINATION_PLAN, BOOKING_HREF } from "./constants";
import { useProposalName } from "./ProposalNameContext";
import { useScrollReveal } from "./useScrollReveal";
import { formatPrice } from "@/lib/pricing-data";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const WORDS = ["Google Maps", "Google", "ChatGPT", "Gemini"];
const FLIP_ROUNDS = 3; // 3 rounds through the 4 words, then rests — matches the reference.

function trackDominationEvent(eventName: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, { event_category: "engagement", event_label: "domination_hero" });
  }
}

export default function Hero() {
  const name = useProposalName();
  const { ref, on } = useScrollReveal<HTMLDivElement>();
  const [wordIndex, setWordIndex] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const roundsStartedRef = useRef(false);

  useEffect(() => {
    if (roundsStartedRef.current) return;
    roundsStartedRef.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let i = 0;
    const totalTicks = WORDS.length * FLIP_ROUNDS;
    const id = window.setInterval(() => {
      i += 1;
      setWordIndex(i % WORDS.length);
      setFlipKey((k) => k + 1);
      if (i >= totalTicks) window.clearInterval(id);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const businessName = name || "Your Business";

  return (
    <div className="dom-wrap dom-wrap-top">
      <section className="dom-hero dom-dark">
        <div>
          <p className={`dom-for ${name ? "dom-for-shown" : ""}`}>Prepared for {name}</p>
          <h1>
            <span aria-hidden="true">
              Be the answer on{" "}
              <span className="dom-pill">
                <span key={flipKey} className="dom-in">
                  {WORDS[wordIndex]}
                </span>
              </span>
            </span>
            <span className="sr-only">Be the answer on Google Maps, Google, ChatGPT and Gemini</span>
          </h1>
          <p className="dom-lead">
            Domination is our most complete plan. We do the work that gets your business found, recommended and
            chosen, every month. Here is exactly what you receive.
          </p>
          <div className="dom-acts">
            <Link
              href={BOOKING_HREF}
              className="dom-btn"
              onClick={() => trackDominationEvent("domination_book_call_click")}
            >
              Book a strategy call
            </Link>
            <a href="#deliverables" className="dom-btn dom-ghost">
              See all 20 deliverables
            </a>
          </div>
          <p className="dom-note">${formatPrice(DOMINATION_PLAN.monthly)}/mo. No lock-in. Cancel with 30 days&apos; notice.</p>
        </div>

        <div
          ref={ref}
          className={`dom-board dom-viz ${on ? "dom-on" : ""}`}
          role="img"
          aria-label="Illustration of your business climbing from fourth to first in a Google Maps result"
        >
          <div className="dom-search">
            <svg width="20" height="20" fill="none" stroke="#d3ff33" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="8.5" cy="8.5" r="6" />
              <path d="m13.5 13.5 4.5 4.5" />
            </svg>
            best near me
          </div>
          <div className="dom-rank">
            <ol>
              <li>1</li>
              <li>2</li>
              <li>3</li>
              <li>4</li>
            </ol>
            <ul>
              <li className="dom-you" data-a>
                <div>
                  <i />
                  <b>{businessName}</b>
                </div>
              </li>
              <li className="dom-r2" data-a>
                <div>
                  <i />
                  <b>Competitor A</b>
                </div>
              </li>
              <li className="dom-r3" data-a>
                <div>
                  <i />
                  <b>Competitor B</b>
                </div>
              </li>
              <li className="dom-r4" data-a>
                <div>
                  <i />
                  <b>Competitor C</b>
                </div>
              </li>
            </ul>
          </div>
          <p className="dom-note">Illustration. Our guarantee is below, in plain words.</p>
        </div>
      </section>
    </div>
  );
}
