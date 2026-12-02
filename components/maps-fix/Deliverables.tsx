"use client";

import { motion } from "framer-motion";
import { fadeUp } from "./motion";

const DELIVERABLES = [
  {
    num: "01",
    title: "19-point profile audit",
    body: "Scored before and after, so you see exactly what was wrong.",
  },
  {
    num: "02",
    title: "Full profile rebuild",
    body: "Categories, services, description, attributes, hours and your booking or WhatsApp link, set up the way Google matches searches.",
  },
  {
    num: "03",
    title: '"Before" map scan',
    body: "A heatmap of where you show up, and where you vanish, around your location for your top search.",
  },
  {
    num: "04",
    title: "30 days of posts",
    body: "Eight search-written Google posts, two a week, ready to publish.",
  },
  {
    num: "05",
    title: "Review booster kit",
    body: "Your review link and a print-ready QR poster for the counter, so happy customers leave 5 stars.",
  },
  {
    num: "06",
    title: "Bad-review check",
    body: "We flag any review that may break Google's rules. Removal is separate: $200 each, refunded if it isn't removed.",
  },
  {
    num: "07",
    title: "10-minute walkthrough",
    body: "A short video showing what we changed and what to do next.",
  },
  {
    num: "08",
    title: "Day-30 re-scan, free",
    body: "The same map scan 30 days later, so you see the movement for yourself.",
  },
];

export default function Deliverables() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fadeUp(0)} className="text-center mb-12">
          <p className="text-gray-400 text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
            What you get for $299
          </p>
          <h2
            className="font-bold text-gray-950 leading-[1.1] tracking-[-0.02em] mx-auto"
            style={{ fontSize: "clamp(1.7rem, 3vw, 2.4rem)", maxWidth: "620px" }}
          >
            One fix. Done for you. Eight deliverables.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DELIVERABLES.map((d, i) => (
            <motion.div key={d.num} {...fadeUp(0.04 + i * 0.04)}>
              <div className="h-full rounded-2xl border border-gray-100 bg-white shadow-[0_2px_20px_rgba(0,0,0,0.04)] p-6 flex flex-col gap-3">
                <span className="text-[#C8321D] text-[11px] font-bold tracking-widest">{d.num}</span>
                <h3 className="text-[0.98rem] font-bold text-gray-900 leading-snug">{d.title}</h3>
                <p className="text-[0.85rem] text-gray-500 leading-relaxed">{d.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
