"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/pricing-data";
import {
  DOMINATION_PLAN,
  DOMINATION_ADDONS,
  DOMINATION_REVIEW_REMOVALS_PER_MONTH,
  REVIEW_REMOVAL_PRICE,
  AI_FRONT_DESK_PRICE,
  AI_FRONT_DESK_SETUP_PRICE,
  WORTH_ALONE_VALUE,
  REMAINING_VALUE,
  REMAINING_LINE_COUNT,
  BOOKING_HREF,
  buildWhatsappHref,
} from "./constants";
import { useProposalName } from "./ProposalNameContext";
import { useScrollReveal } from "./useScrollReveal";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function trackDominationEvent(eventName: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, { event_category: "engagement", event_label: "domination_price" });
  }
}

function pct(value: number): string {
  return `${((value / DOMINATION_PLAN.monthly) * 100).toFixed(1)}%`;
}

const REMOVALS_VALUE = DOMINATION_REVIEW_REMOVALS_PER_MONTH * REVIEW_REMOVAL_PRICE;

export default function Price() {
  const [annual, setAnnual] = useState(false);
  const name = useProposalName();
  const { ref, on } = useScrollReveal<HTMLDivElement>();
  const price = annual ? DOMINATION_PLAN.annual : DOMINATION_PLAN.monthly;

  return (
    <section className="dom-wrap" id="price">
      <div className="dom-price dom-dark">
        <div>
          <h2>One plan. All 20 deliverables.</h2>
          <div className="dom-tog">
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
              Monthly
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
              Annual, save 15%
            </button>
          </div>
          <div aria-live="polite">
            <div className="dom-num">
              ${formatPrice(price)}
              <small>/mo</small>
            </div>
            <p style={{ marginTop: 12 }}>
              {annual
                ? `Billed as $${formatPrice(DOMINATION_PLAN.annual * 12)} upfront for the year.`
                : "Billed monthly."}
            </p>
          </div>
          <p>1 outlet included. +${DOMINATION_PLAN.perOutlet}/mo per extra outlet.</p>
          <div className="dom-acts">
            <a
              href={buildWhatsappHref(name)}
              className="dom-btn"
              onClick={() => trackDominationEvent("domination_whatsapp_click")}
            >
              Start on WhatsApp
            </a>
            <Link
              href={BOOKING_HREF}
              className="dom-btn dom-ghost"
              onClick={() => trackDominationEvent("domination_book_call_click")}
            >
              Book a strategy call
            </Link>
          </div>
        </div>

        <div ref={ref} className={`dom-math dom-viz ${on ? "dom-on" : ""}`}>
          <h3>Two items alone are worth ${formatPrice(WORTH_ALONE_VALUE)} a month</h3>
          <dl>
            <div>
              <dt>
                {DOMINATION_REVIEW_REMOVALS_PER_MONTH} bad review removals, ${REVIEW_REMOVAL_PRICE} each
                <b>${formatPrice(REMOVALS_VALUE)}</b>
              </dt>
              <dd>
                <span
                  className="dom-math-bar"
                  data-a
                  style={{ "--w": pct(REMOVALS_VALUE), "--c": "var(--lime)" } as React.CSSProperties}
                />
              </dd>
            </div>
            <div>
              <dt>
                AI Front Desk<b>${AI_FRONT_DESK_PRICE}</b>
              </dt>
              <dd>
                <span
                  className="dom-math-bar"
                  data-a
                  style={{ "--d": ".4s", "--w": pct(AI_FRONT_DESK_PRICE), "--c": "var(--lime)" } as React.CSSProperties}
                />
              </dd>
            </div>
            <div>
              <dt>
                Domination, everything included<b>${formatPrice(DOMINATION_PLAN.monthly)}</b>
              </dt>
              <dd>
                <span
                  className="dom-math-bar"
                  data-a
                  style={{ "--d": ".8s", "--w": pct(DOMINATION_PLAN.monthly), "--c": "#a55b9f" } as React.CSSProperties}
                />
              </dd>
            </div>
          </dl>
          <p>
            At our own list prices, if you use all {DOMINATION_REVIEW_REMOVALS_PER_MONTH} removals. The other{" "}
            {REMAINING_LINE_COUNT} deliverables come to ${formatPrice(REMAINING_VALUE)} a month, and the $
            {AI_FRONT_DESK_SETUP_PRICE} AI Front Desk setup is included.
          </p>
        </div>
      </div>

      <div className="dom-adds">
        <h3>Add when you need it</h3>
        <ul>
          {DOMINATION_ADDONS.map((a) => (
            <li key={a.name}>
              <b>{a.name}</b>
              <strong>{a.price}</strong>
              <span>{a.body}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
