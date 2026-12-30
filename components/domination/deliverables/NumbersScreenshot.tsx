"use client";

import Image from "next/image";
import { useZoomDialog } from "../ZoomDialogContext";

const SRC = "/assets/domination/search-console.webp";
const ALT = "Google Search Console chart showing 6.35K clicks and 1.17M impressions over three months";
const WIDTH = 1200;
const HEIGHT = 488;

export default function NumbersScreenshot() {
  const openZoom = useZoomDialog();

  return (
    <figure className="dom-panel dom-black">
      <button
        type="button"
        className="dom-shot"
        aria-label="Enlarge screenshot"
        onClick={() => openZoom({ src: SRC, alt: ALT, width: WIDTH, height: HEIGHT })}
      >
        <Image src={SRC} alt={ALT} width={WIDTH} height={HEIGHT} />
      </button>
      <figcaption className="dom-note">
        A real client&apos;s Google Search Console: 1.17M views in search and 6.35K clicks in 3 months. Aesthetic
        clinic, two outlets.
      </figcaption>
    </figure>
  );
}
