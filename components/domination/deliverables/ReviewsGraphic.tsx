"use client";

import { useProposalName } from "../ProposalNameContext";
import { useScrollReveal } from "../useScrollReveal";

export default function ReviewsGraphic() {
  const name = useProposalName();
  const businessName = name || "Your Business";
  const { ref, on } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`dom-panel dom-viz ${on ? "dom-on" : ""}`}>
      <div className="dom-rev dom-bad">
        <div className="dom-stars" aria-label="1 star">
          ★
        </div>
        <p>Terrible. Never been but avoid.</p>
        <span className="dom-stamp" data-a style={{ "--d": ".9s" } as React.CSSProperties}>
          Removed
        </span>
      </div>
      <div className="dom-rev">
        <div className="dom-stars" aria-label="5 stars">
          ★★★★★
        </div>
        <p>Quick, friendly and explained everything.</p>
        <p className="dom-reply" data-a style={{ "--d": "1.6s" } as React.CSSProperties}>
          <b>Reply from {businessName}</b>
          <br />
          Thank you. We&apos;re glad the team made it easy. See you next time.
        </p>
      </div>
      <div className="dom-rev dom-mood">
        <b>What customers talk about</b>
        <div>
          Service
          <span className="dom-bar" data-a style={{ "--w": "92%", "--d": "2.1s" } as React.CSSProperties} />
        </div>
        <div>
          Results
          <span className="dom-bar" data-a style={{ "--w": "74%", "--d": "2.25s" } as React.CSSProperties} />
        </div>
        <div>
          Waiting
          <span className="dom-bar dom-lo" data-a style={{ "--w": "34%", "--d": "2.4s" } as React.CSSProperties} />
        </div>
      </div>
      <p className="dom-note">Illustration with sample reviews.</p>
    </div>
  );
}
