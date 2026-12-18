"use client";

import { useEffect, useRef, useState } from "react";
import { CRISIS_GRANT_LINES, telHref } from "@/lib/data/benefits";
import { GRANT_RULES } from "@/lib/crisisGrantCheck";

const field = "w-full min-w-0 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-3 text-base text-[var(--ink)]";
const link = "font-semibold text-[var(--action-text)] underline underline-offset-2";

export function GrantContact({ slug }: { slug: string }) {
  const line = CRISIS_GRANT_LINES.find((item) => item.councilSlug === slug);
  return (
    <div className="space-y-2 text-base">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a className="btn btn-primary" href={line?.url ?? GRANT_RULES.councilFinder} target="_blank" rel="noopener noreferrer">
          {line ? `Apply through ${line.council}` : "Find your council and apply"}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        {line?.phone && <a className={link} href={telHref(line.phone)}>Call {line.phone}</a>}
      </div>
      {line && (line.note || line.hours) && <p className="text-[15px] text-[var(--ink-2)]">{[line.hours, line.note].filter(Boolean).join(". ")}</p>}
    </div>
  );
}

export default function CrisisGrantCouncil({ slug, onChange }: { slug: string; onChange: (slug: string) => void }) {
  const [postcode, setPostcode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  function changeSelection(value: string, input: string) {
    pending.current?.abort();
    setBusy(false);
    setError("");
    setPostcode(input);
    onChange(value);
  }

  async function lookup() {
    if (busy) return;
    changeSelection("", postcode);
    if (!postcode.trim()) {
      setError("Enter a full postcode or choose your council below.");
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    try {
      const response = await fetch("/api/postcode-area", {
        method: "POST", cache: "no-store", signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: postcode.trim() }),
      });
      const data = await response.json() as { council?: { slug: string }; error?: string };
      if (controller.signal.aborted) return;
      if (response.ok && data.council && CRISIS_GRANT_LINES.some((line) => line.councilSlug === data.council?.slug)) {
        onChange(data.council.slug);
        setPostcode("");
      } else {
        setError(data.error || "We couldn’t match that postcode. Choose your council below.");
      }
    } catch {
      if (!controller.signal.aborted) setError("We can’t look up postcodes just now. Choose your council below.");
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <form onSubmit={(event) => { event.preventDefault(); void lookup(); }} className="space-y-2">
        <label className="block text-base font-semibold" htmlFor="grant-postcode">Your postcode</label>
        <div className="flex flex-wrap items-center gap-3">
          <input id="grant-postcode" className={`${field} flex-1 basis-40 uppercase`} placeholder="G12 8QQ" maxLength={10}
            autoComplete="off" autoCapitalize="characters" spellCheck={false} value={postcode}
            aria-describedby="grant-privacy grant-error" aria-invalid={!!error}
            onChange={(event) => changeSelection("", event.target.value)} />
          <button className="btn btn-primary" disabled={busy} type="submit">{busy ? "Looking up…" : "Find my council"}</button>
        </div>
        <p id="grant-privacy" className="text-[15px] leading-relaxed text-[var(--ink-2)]">
          Only your postcode goes to the lookup service.
        </p>
        <p id="grant-error" role="alert" className="text-base font-medium text-[var(--warn-text)]">{error}</p>
      </form>
      <label className="block space-y-2 text-base font-medium">
        <span className="block">Or choose your council</span>
        <select className={field} value={slug} onChange={(event) => changeSelection(event.target.value, "")}>
          <option value="">Choose a council</option>
          {CRISIS_GRANT_LINES.map((line) => <option key={line.councilSlug} value={line.councilSlug}>{line.council}</option>)}
        </select>
      </label>
      <span role="status" className="sr-only">{slug && `${CRISIS_GRANT_LINES.find((line) => line.councilSlug === slug)?.council} selected`}</span>
    </div>
  );
}
