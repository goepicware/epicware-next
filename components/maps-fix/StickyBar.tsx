"use client";

import { useState, useEffect, useRef } from "react";
import WhatsAppButton from "./WhatsAppButton";

export default function StickyBar() {
  const [visible, setVisible] = useState(false);
  const [orderInView, setOrderInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });

    const orderEl = document.getElementById("order");
    if (orderEl) {
      observerRef.current = new IntersectionObserver(
        ([entry]) => setOrderInView(entry.isIntersecting),
        { threshold: 0.1 }
      );
      observerRef.current.observe(orderEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  const show = visible && !orderInView;

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 md:hidden transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-[#0A0F1E]/95 backdrop-blur-md border-t border-white/10 px-5 py-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-white text-sm font-bold leading-tight">48-Hour Maps Fix</p>
          <p className="text-gray-500 text-xs mt-0.5">$299 once · Money back</p>
        </div>
        <WhatsAppButton
          label="Fix my profile"
          className="shrink-0 h-11 px-5 rounded-full bg-white text-gray-950 font-bold text-sm transition-colors flex items-center"
        />
      </div>
    </div>
  );
}
