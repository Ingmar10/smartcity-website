"use client";

import { useState } from "react";

export default function CopyPrompt({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }
  return (
    <div className="mt-4 rounded-2xl border border-black/10 bg-canvas p-5">
      <pre className="whitespace-pre-wrap break-words font-sans text-base leading-relaxed text-ink">{text}</pre>
      <button type="button" onClick={copy} aria-live="polite" className="mt-4 min-h-[44px] rounded-full bg-ink px-6 text-sm font-semibold text-white hover:bg-brand print:hidden">
        {state === "copied" ? "Copied" : state === "failed" ? "Select the text and copy it" : "Copy prompt"}
      </button>
    </div>
  );
}
