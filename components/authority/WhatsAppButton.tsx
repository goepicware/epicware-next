"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/meta-tracking";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "./constants";

interface WhatsAppButtonProps {
  children: React.ReactNode;
  className?: string;
}

export default function WhatsAppButton({ children, className = "" }: WhatsAppButtonProps) {
  const isExternal = Boolean(WHATSAPP_NUMBER);

  return (
    <Link
      href={WHATSAPP_HREF}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={() => trackEvent("Contact", { customData: { content_name: "Authority Plan", method: "whatsapp" } })}
      className={className}
    >
      {children}
    </Link>
  );
}
