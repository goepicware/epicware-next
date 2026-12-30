"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import Image from "next/image";

type ZoomImage = { src: string; alt: string; width: number; height: number };

const ZoomDialogContext = createContext<((image: ZoomImage) => void) | null>(null);

/**
 * One native <dialog> shared by every "tap to enlarge" screenshot on the
 * page (the map/keyword tabs, the proof cards) — mirrors the reference's
 * single #zoom dialog reused by every .shot button, instead of mounting a
 * dialog per screenshot. showModal() gives Escape-to-close for free;
 * clicking the backdrop also closes (checked via e.target === the dialog
 * element itself, not "any click", so clicking the image doesn't close
 * it). Focus returns to whichever button opened it.
 */
export function ZoomDialogProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [image, setImage] = useState<ZoomImage | null>(null);

  const openZoom = useCallback((img: ZoomImage) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setImage(img);
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
    triggerRef.current?.focus();
  }, []);

  return (
    <ZoomDialogContext.Provider value={openZoom}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label="Screenshot"
        className="dom-dialog"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onClose={() => setImage(null)}
      >
        <button type="button" onClick={close} className="dom-dialog-close">
          Close
        </button>
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="dom-dialog-img"
          />
        )}
      </dialog>
    </ZoomDialogContext.Provider>
  );
}

export function useZoomDialog() {
  const openZoom = useContext(ZoomDialogContext);
  if (!openZoom) throw new Error("useZoomDialog must be used inside ZoomDialogProvider");
  return openZoom;
}
