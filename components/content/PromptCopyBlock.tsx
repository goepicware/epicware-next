"use client";

import { useState } from "react";

export default function PromptCopyBlock({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard access denied — the text is still selectable, nothing more to do
    }
  };

  return (
    <div className="relative bg-muted/50 rounded-lg p-4 my-4 not-prose">
      <pre className="text-xs text-foreground whitespace-pre-wrap font-mono leading-relaxed pr-16">
        {prompt}
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
          copied
            ? "border-green-400 text-green-600 bg-green-50"
            : "border-border text-muted-foreground hover:bg-muted bg-background"
        }`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
