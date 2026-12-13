"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/meta-tracking";
import { BOOKING_HREF } from "./constants";

interface BookingButtonProps {
  children: React.ReactNode;
  className?: string;
  /** Override the default BOOKING_HREF — used by the nav link, which always scrolls to #book. */
  href?: string;
  /** Fire the Lead pixel event on click. Off for the nav link, which isn't the actual booking CTA. */
  trackLead?: boolean;
}

export default function BookingButton({ children, className = "", href, trackLead = true }: BookingButtonProps) {
  const resolvedHref = href ?? BOOKING_HREF;
  const isExternal = resolvedHref !== "#book" && !resolvedHref.startsWith("#");

  return (
    <Link
      href={resolvedHref}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={() => {
        if (trackLead) {
          trackEvent("Lead", { customData: { content_name: "Authority Plan", value: 899, currency: "SGD" } });
        }
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
