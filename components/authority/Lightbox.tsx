"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { X } from "lucide-react";
import type { ProofScreenshot } from "./constants";

export default function Lightbox({ src, alt, caption }: ProofScreenshot) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group block w-full text-left rounded-xl border border-border/60 bg-card shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden"
          aria-label={`Enlarge: ${caption}`}
        >
          <div className="relative w-full aspect-[4/3] bg-muted/60">
            <Image src={src} alt={alt} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
          </div>
          <p className="text-sm text-muted-foreground px-4 py-3">{caption}</p>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/80 z-50 data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92vw] max-w-3xl focus:outline-none"
          aria-describedby={undefined}
        >
          <Dialog.Title className="sr-only">{caption}</Dialog.Title>
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-card">
            <Image src={src} alt={alt} fill className="object-contain" />
          </div>
          <p className="text-white text-center text-sm mt-3">{caption}</p>
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white text-foreground flex items-center justify-center shadow-card hover:scale-105 transition-transform duration-200"
            >
              <X className="w-4 h-4" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
