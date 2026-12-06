"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/meta-tracking";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "./constants";

interface WhatsAppButtonProps {
  label: string;
  className?: string;
}

export default function WhatsAppButton({ label, className = "" }: WhatsAppButtonProps) {
  const isExternal = Boolean(WHATSAPP_NUMBER);

  return (
    <Link
      href={WHATSAPP_HREF}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={() =>
        trackEvent("Contact", {
          customData: { content_name: "The 48-Hour ChatGPT Ranking Challenge", method: "whatsapp" },
        })
      }
      className={className}
    >
      {label}
    </Link>
  );
}
