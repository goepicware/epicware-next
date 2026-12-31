"use client";

import { useEffect, useRef, useState } from "react";
import { useProposalName } from "../ProposalNameContext";

const CHANNELS = ["WhatsApp", "Web chat", "Web form"] as const;
// Timings match the approved reference exactly: a lead "lands" 6.2s into its
// own scene, and the scene ends (or auto-advances to the next channel) 8.6s in.
const LAND_AT_MS = 6200;
const RUN_LENGTH_MS = 8600;

export default function FrontDeskGraphic() {
  const name = useProposalName();
  const businessName = name || "Your Business";

  const flowRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([null, null, null]);
  const leadRefs = useRef<Array<HTMLLIElement | null>>([null, null, null]);
  const countRef = useRef<HTMLSpanElement>(null);
  const replayRef = useRef<HTMLButtonElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Stable (created once, not on every render) ref-callback setters for the
  // three fixed-length arrays above. An inline `ref={(el) => ...}` is a new
  // function on every render, which makes React detach and reattach the ref
  // on every re-render — needless churn this effect's setTimeout closures
  // shouldn't have to tolerate.
  const setSceneRefs = useRef([0, 1, 2].map((k) => (el: HTMLDivElement | null) => {
    sceneRefs.current[k] = el;
  })).current;
  const setTabRefs = useRef([0, 1, 2].map((k) => (el: HTMLButtonElement | null) => {
    tabRefs.current[k] = el;
  })).current;
  const setLeadRefs = useRef([0, 1, 2].map((k) => (el: HTMLLIElement | null) => {
    leadRefs.current[k] = el;
  })).current;

  // Ported close to 1:1 from the reference's own vanilla-JS controller
  // (domination-page/reference/index.html) rather than modelled through React
  // state: the pause/replay/auto-advance timeline is easiest to get right, and
  // to keep right under a Pause mid-animation, as a direct port of behaviour
  // that's already been tuned and tested, driven by refs instead of
  // querySelector. Only the Replay/Pause button's label is plain React state,
  // since it's the one piece of UI text this logic needs to update.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduceMotion(still);

    const scenes = sceneRefs.current;
    const tabs = tabRefs.current;
    const leads = leadRefs.current;
    if (scenes.some((s) => !s) || tabs.some((t) => !t) || leads.some((l) => !l)) return;

    let timeouts: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timeouts.push(window.setTimeout(fn, ms));
    };
    const stop = () => {
      timeouts.forEach(window.clearTimeout);
      timeouts = [];
    };
    const updateCount = () => {
      if (countRef.current) {
        countRef.current.textContent = String(leads.filter((l) => !l?.classList.contains("dom-fd-wait")).length);
      }
    };
    const show = (k: number, play: boolean) => {
      scenes.forEach((s, n) => {
        s?.classList.toggle("dom-fd-now", n === k);
        s?.classList.remove("dom-fd-play");
      });
      tabs.forEach((b, n) => b?.setAttribute("aria-pressed", String(n === k)));
      if (play) {
        // Forces a reflow so the animation restarts even on repeat plays of
        // the same scene (e.g. clicking the same channel tab twice).
        void scenes[k]?.offsetWidth;
        scenes[k]?.classList.add("dom-fd-play");
      }
    };
    const setReplayText = (text: "Replay" | "Pause") => {
      if (replayRef.current) replayRef.current.textContent = text;
    };
    const end = () => {
      stop();
      leads.forEach((l) => l?.classList.remove("dom-fd-wait"));
      updateCount();
      setReplayText("Replay");
    };
    const run = (k: number, auto: boolean) => {
      leads[k]?.classList.remove("dom-fd-land");
      leads[k]?.classList.add("dom-fd-wait");
      updateCount();
      show(k, true);
      setReplayText("Pause");
      later(() => {
        leads[k]?.classList.remove("dom-fd-wait");
        leads[k]?.classList.add("dom-fd-land");
        updateCount();
      }, LAND_AT_MS);
      later(() => (auto && k < 2 ? run(k + 1, true) : end()), RUN_LENGTH_MS);
    };
    const playAll = () => {
      stop();
      leads.forEach((l) => {
        l?.classList.remove("dom-fd-land");
        l?.classList.add("dom-fd-wait");
      });
      run(0, true);
    };

    // Each handler is wrapped in a null check — not just trusting the guard
    // above — because these assignments can also run from the effect's own
    // cleanup/re-setup (e.g. React Strict Mode's dev-only double-invoke, or
    // Fast Refresh), by which point a ref callback may have briefly detached.
    tabs.forEach((b, k) => {
      if (!b) return;
      b.onclick = () => {
        end();
        if (still) show(k, false);
        else run(k, false);
      };
    });

    let observer: IntersectionObserver | null = null;
    if (!still) {
      if (replayRef.current) {
        replayRef.current.onclick = () => {
          if (replayRef.current?.textContent === "Pause") {
            end();
            scenes.forEach((s) => s?.classList.remove("dom-fd-play"));
          } else {
            playAll();
          }
        };
      }
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            observer?.disconnect();
            playAll();
          }
        },
        { threshold: 0.35 }
      );
      if (flowRef.current) observer.observe(flowRef.current);
    }

    const replayBtn = replayRef.current;
    return () => {
      stop();
      observer?.disconnect();
      tabs.forEach((b) => {
        if (b) b.onclick = null;
      });
      if (replayBtn) replayBtn.onclick = null;
    };
  }, []);

  return (
    <div className="dom-fd">
      <div className="dom-fd-bar">
        {CHANNELS.map((label, k) => (
          <button key={label} type="button" ref={setTabRefs[k]} aria-pressed={k === 0}>
            {label}
          </button>
        ))}
        {/* Reduced motion never auto-plays or lets a channel button play an
            animated run (see `still` above), so there's nothing to pause or
            replay — matches the reference's `rp.hidden = true`. */}
        {!reduceMotion && (
          <button type="button" ref={replayRef} className="dom-fd-replay">
            Replay
          </button>
        )}
      </div>

      <div className="dom-fd-flow" ref={flowRef}>
        <div className="dom-fd-scenes">
          <div className="dom-fd-scene dom-fd-now" ref={setSceneRefs[0]}>
            <p className="dom-fd-when">11:42 PM. You&apos;re asleep.</p>
            <div className="dom-fd-win">
              <header>
                WhatsApp
                <span>AI Front Desk is on</span>
              </header>
              <div className="dom-fd-msgs">
                <p className="dom-fd-m" style={{ "--d": ".4s" } as React.CSSProperties}>
                  Hi, do you have anything this Saturday?
                </p>
                <div className="dom-fd-dots" style={{ "--d": "1.2s" } as React.CSSProperties}>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dom-fd-m dom-fd-us" style={{ "--d": "2.2s" } as React.CSSProperties}>
                  Hi! Thanks for messaging <span>{businessName}</span>. Is this your first visit, and how many
                  people?
                </p>
                <p className="dom-fd-m" style={{ "--d": "3.6s" } as React.CSSProperties}>
                  First visit, for two. I&apos;m Mei.
                </p>
                <div className="dom-fd-dots" style={{ "--d": "4.2s" } as React.CSSProperties}>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dom-fd-m dom-fd-us" style={{ "--d": "5.2s" } as React.CSSProperties}>
                  Thanks, Mei. I&apos;ve passed this to the team to confirm your Saturday visit.
                </p>
              </div>
            </div>
          </div>

          <div className="dom-fd-scene" ref={setSceneRefs[1]}>
            <p className="dom-fd-when">1:15 PM. You&apos;re with a customer.</p>
            <div className="dom-fd-win dom-fd-dark">
              <header>
                Chat on your website
                <span>AI Front Desk is on</span>
              </header>
              <div className="dom-fd-msgs">
                <p className="dom-fd-m" style={{ "--d": ".4s" } as React.CSSProperties}>
                  How much is a first visit?
                </p>
                <div className="dom-fd-dots" style={{ "--d": "1.2s" } as React.CSSProperties}>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dom-fd-m dom-fd-us" style={{ "--d": "2.2s" } as React.CSSProperties}>
                  Happy to help. What are you looking to get done, and what&apos;s your name?
                </p>
                <p className="dom-fd-m" style={{ "--d": "3.6s" } as React.CSSProperties}>
                  Arun. Just a check-up for now.
                </p>
                <div className="dom-fd-dots" style={{ "--d": "4.2s" } as React.CSSProperties}>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dom-fd-m dom-fd-us" style={{ "--d": "5.2s" } as React.CSSProperties}>
                  Thanks, Arun. The team will send you the price for a check-up.
                </p>
              </div>
            </div>
          </div>

          <div className="dom-fd-scene" ref={setSceneRefs[2]}>
            <p className="dom-fd-when">Sunday. You&apos;re closed.</p>
            <div className="dom-fd-win dom-fd-light">
              <header>Form on your website</header>
              <div className="dom-fd-msgs">
                <div className="dom-fd-fld">
                  <small>Name</small>
                  <span style={{ "--d": ".4s" } as React.CSSProperties}>Daniel</span>
                </div>
                <div className="dom-fd-fld">
                  <small>What do you need?</small>
                  <span style={{ "--d": "1.4s" } as React.CSSProperties}>A visit for a team of 10</span>
                </div>
                <p className="dom-fd-sub" style={{ "--d": "2.8s" } as React.CSSProperties}>
                  Send enquiry
                </p>
                <div className="dom-fd-dots" style={{ "--d": "3.4s" } as React.CSSProperties}>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dom-fd-m dom-fd-us" style={{ "--d": "4.6s" } as React.CSSProperties}>
                  Hi Daniel, thanks for asking <span>{businessName}</span> about a team of 10. Which day suits you
                  best?
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="dom-fd-inbox">
          <h4>
            Your leads<span ref={countRef}>3</span>
          </h4>
          <ul>
            <li className="dom-fd-lead" ref={setLeadRefs[0]}>
              <div>
                Mei<span>WhatsApp</span>
              </div>
              <p>Asked: Saturday, first visit, for two</p>
              <p>
                <b>Next: confirm the time</b>
              </p>
            </li>
            <li className="dom-fd-lead" ref={setLeadRefs[1]}>
              <div>
                Arun<span>Web chat</span>
              </div>
              <p>Asked: price of a check-up</p>
              <p>
                <b>Next: send the price</b>
              </p>
            </li>
            <li className="dom-fd-lead" ref={setLeadRefs[2]}>
              <div>
                Daniel<span>Web form</span>
              </div>
              <p>Asked: visit for a team of 10</p>
              <p>
                <b>Next: agree a day</b>
              </p>
            </li>
          </ul>
        </div>
      </div>
      <p className="dom-note">Illustration with sample enquiries.</p>
    </div>
  );
}
