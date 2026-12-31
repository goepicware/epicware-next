"use client";

import { useState } from "react";
import Image from "next/image";
import { useZoomDialog } from "../ZoomDialogContext";

const TABS = [
  {
    label: "Map scan",
    src: "/assets/domination/map-scan.webp",
    alt: "Map of central Singapore with rank numbers at 25 points, average rank 1.8 and 84% top 3 coverage",
    caption:
      "Maps rank tracking. This is a real scan of Epicware's own listing, 14 June 2026. Each dot is our position at that spot.",
  },
  {
    label: "Keywords",
    src: "/assets/domination/keywords.webp",
    alt: "Keyword list showing category, search volume and competition for each keyword",
    caption: "Keyword research. This is Epicware's own keyword list inside our software.",
  },
];
const WIDTH = 1500;
const HEIGHT = 827;

export default function MapScanTabs() {
  const [active, setActive] = useState(0);
  const openZoom = useZoomDialog();
  const tab = TABS[active];

  return (
    <figure className="dom-panel">
      <div className="dom-tabs" role="tablist">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-pressed={i === active}
            aria-selected={i === active}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="dom-shot"
        aria-label="Enlarge screenshot"
        onClick={() => openZoom({ src: tab.src, alt: tab.alt, width: WIDTH, height: HEIGHT })}
      >
        <Image src={tab.src} alt={tab.alt} width={WIDTH} height={HEIGHT} />
      </button>
      <figcaption className="dom-note">{tab.caption}</figcaption>
    </figure>
  );
}
