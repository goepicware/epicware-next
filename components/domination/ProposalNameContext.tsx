"use client";

import { createContext, useContext, useLayoutEffect, useState } from "react";
import { sanitizeProposalName } from "./constants";

const ProposalNameContext = createContext("");

/**
 * Reads ?for= client-side only — never the `searchParams` page prop or
 * `useSearchParams()`, both of which would make this otherwise-static
 * route dynamic (or need a Suspense boundary). Stripping the query with
 * `history.replaceState` happens inside `useLayoutEffect`, which React
 * runs synchronously right after this component mounts, before the
 * browser paints and before every analytics script in app/layout.tsx
 * (GA4, Clarity, both Meta pixels, the OpenAI pixel) — all loaded with
 * `strategy="afterInteractive"`, i.e. after hydration. So by the time any
 * of them reads `location.href` for its own pageview, the name is already
 * gone from the URL. This only covers automatic pageview calls; it can't
 * stop a tool from recording the name if something reads the URL before
 * React hydrates. The address bar also loses `?for=` once this runs, and
 * a client-side navigation (someone arriving via the new /pricing link
 * clicks through) only has `location.search` to read in the first place —
 * there is no server-rendered variant of this value.
 */
export function ProposalNameProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState("");

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("for") ?? "";
    const clean = sanitizeProposalName(raw);
    if (clean) {
      setName(clean);
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  return <ProposalNameContext.Provider value={name}>{children}</ProposalNameContext.Provider>;
}

/** "" when there is no proposal name (or before the client-side read above runs). */
export function useProposalName(): string {
  return useContext(ProposalNameContext);
}
