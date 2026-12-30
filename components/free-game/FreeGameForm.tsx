"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { COMPANY } from "@/lib/brand";

// Email sign-up for the free starter guide. Stores through /api/waitlist, then
// opens the guide right away, so delivery never depends on an email arriving.
export default function FreeGameForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, source: "free-game" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        setSending(false);
        return;
      }
      router.push("/free-game/guide");
    } catch {
      setError("Couldn't send that. Check your connection and try again.");
      setSending(false);
    }
  }

  const field =
    "w-full rounded-xl border border-black/20 bg-white px-4 py-3.5 text-base text-ink outline-none placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/30";

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input required aria-label="First name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="First name" />
      <input required type="email" aria-label="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@company.com" />
      {error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={sending} className="w-full rounded-full bg-brand px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60">
        {sending ? "Opening your guide…" : "Get the free guide"}
      </button>
      <p className="text-sm text-subtle">
        It opens right away. You&apos;ll also be on the list for new Free Game
        guides, about one a month. To come off the list, email{" "}
        <a href={`mailto:${COMPANY.generalEmail}`} className="text-brand underline">
          {COMPANY.generalEmail}
        </a>
        .
      </p>
    </form>
  );
}
