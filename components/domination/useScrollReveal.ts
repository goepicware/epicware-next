"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref to attach to a graphic's wrapper and whether it has
 * scrolled into view yet (once true, stays true — these graphics play
 * once, not every time they re-enter the viewport). Every heading,
 * deliverable, price and FAQ answer the graphics sit next to renders
 * without this hook: it only gates the CSS animations inside `.dom-viz`
 * elements (see domination.css), so with JavaScript disabled every
 * graphic still shows its content, just without playing the animation.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setOn(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, on };
}
