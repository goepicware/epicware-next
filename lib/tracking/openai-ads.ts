"use client";

/**
 * OpenAI Ads Manager conversion tracking. Wraps the oaiq() pixel already
 * loaded once, site-wide, in app/layout.tsx. Call from a form's own success
 * handler, right next to its existing `trackGoogleAdsLead` call — same
 * convention as lib/tracking/google-ads.ts.
 */

declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void;
  }
}

export function trackOpenAiAppointmentScheduled(): void {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") return;
  window.oaiq("measure", "appointment_scheduled", { type: "customer_action" });
}
