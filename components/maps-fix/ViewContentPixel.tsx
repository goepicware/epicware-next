"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/meta-tracking";

/** Fires the standard Meta ViewContent event once, on mount. Renders nothing. */
export default function ViewContentPixel() {
  useEffect(() => {
    trackEvent("ViewContent", {
      customData: {
        content_name: "The 48-Hour Maps Fix",
        content_type: "product",
        value: 299,
        currency: "SGD",
      },
    });
  }, []);

  return null;
}
