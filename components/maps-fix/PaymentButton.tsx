"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/meta-tracking";
import { PAYMENT_HREF } from "./constants";

interface PaymentButtonProps {
  label: string;
  className?: string;
}

export default function PaymentButton({ label, className = "" }: PaymentButtonProps) {
  return (
    <Link
      href={PAYMENT_HREF}
      onClick={() =>
        trackEvent("InitiateCheckout", {
          customData: { content_name: "The 48-Hour Maps Fix", value: 299, currency: "SGD" },
        })
      }
      className={className}
    >
      {label}
    </Link>
  );
}
