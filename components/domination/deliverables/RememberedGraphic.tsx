"use client";

import { useProposalName } from "../ProposalNameContext";
import { useScrollReveal } from "../useScrollReveal";

export default function RememberedGraphic() {
  const name = useProposalName();
  const businessName = name || "Your Business";
  const { ref, on } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`dom-panel dom-plum dom-viz ${on ? "dom-on" : ""}`}>
      <div className="dom-posts">
        <div data-a style={{ background: "var(--lime)", color: "#17101a" }}>
          3 things to ask before you book
          <small>Instagram</small>
        </div>
        <div data-a style={{ "--d": ".2s", background: "#fff", color: "var(--plum)" } as React.CSSProperties}>
          Meet the team behind the counter
          <small>Facebook</small>
        </div>
        <div data-a style={{ "--d": ".4s", background: "#0c080d" } as React.CSSProperties}>
          What a first visit looks like
          <small>TikTok</small>
        </div>
      </div>
      <div className="dom-send" data-a style={{ "--d": ".9s" } as React.CSSProperties}>
        <b>It&apos;s been a while. Come back this week?</b>
        <p>A message from {businessName} to past customers.</p>
        <ul>
          <li>WhatsApp</li>
          <li>SMS</li>
          <li>Email</li>
        </ul>
      </div>
      <p className="dom-note">Sample posts and message.</p>
    </div>
  );
}
