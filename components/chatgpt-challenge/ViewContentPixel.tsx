"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/meta-tracking";

/**
 * Fires the standard Meta ViewContent event once, on mount. Renders
 * nothing. Guarded with a ref (not just the effect's empty deps array)
 * because dev StrictMode double-invokes effects, which would otherwise
 * double-fire this event in development.
 */
export default function ViewContentPixel() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    trackEvent("ViewContent", {
      customData: {
        content_name: "The 48-Hour ChatGPT Ranking Challenge",
        content_type: "product",
      },
    });
  }, []);

  return null;
}
