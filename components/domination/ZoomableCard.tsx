"use client";

import Image from "next/image";
import { useZoomDialog } from "./ZoomDialogContext";

export default function ZoomableCard({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const openZoom = useZoomDialog();

  return (
    <button
      type="button"
      className="dom-shot"
      aria-label="Enlarge screenshot"
      onClick={() => openZoom({ src, alt, width, height })}
    >
      <Image src={src} alt={alt} width={width} height={height} />
    </button>
  );
}
