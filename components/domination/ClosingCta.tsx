"use client";

import Link from "next/link";
import { BOOKING_HREF } from "./constants";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ClosingCta() {
  return (
    <section className="dom-wrap dom-end">
      <h2>Ready to be the answer?</h2>
      <div className="dom-acts">
        <Link
          href={BOOKING_HREF}
          className="dom-btn"
          onClick={() => {
            if (typeof window !== "undefined" && window.gtag) {
              window.gtag("event", "domination_book_call_click", {
                event_category: "engagement",
                event_label: "domination_closing",
              });
            }
          }}
        >
          Book a strategy call
        </Link>
      </div>
    </section>
  );
}
