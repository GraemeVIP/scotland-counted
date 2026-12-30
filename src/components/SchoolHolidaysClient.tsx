"use client";

import { useState, useId } from "react";
import Link from "@/components/IntentLink";
import type { CouncilTermDates } from "@/lib/data/schoolTermDates";

export default function SchoolHolidaysClient({
  councils,
}: {
  councils: CouncilTermDates[];
}) {
  const pcId = useId();
  const selId = useId();
  const [postcode, setPostcode] = useState("");
  const [selectedSlug, setSelectedSlug] = useState("glasgow-city");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matchedPostcode, setMatchedPostcode] = useState<string | null>(null);

  const active = councils.find((c) => c.slug === selectedSlug) ?? councils[0];

  async function lookupPostcode(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = postcode.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setMatchedPostcode(null);

    try {
      const res = await fetch("/api/postcode-area", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: cleaned }),
      });
      const data = (await res.json()) as {
        postcode?: string;
        council?: { slug?: string; name?: string };
        error?: string;
      };
      if (!res.ok || !data.council?.slug) {
        setError(data.error ?? "Could not match that postcode to a Scottish council.");
      } else {
        setSelectedSlug(data.council.slug);
        setMatchedPostcode(data.postcode ?? cleaned);
      }
    } catch {
      setError("Could not look up that postcode right now. Pick your council from the list instead.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
        <form onSubmit={lookupPostcode} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div>
            <label htmlFor={pcId} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Enter your postcode
            </label>
            <input
              id={pcId}
              type="text"
              autoComplete="postal-code"
              data-clarity-mask="true"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value.toUpperCase())}
              placeholder="e.g. EH1 1RE or G12 8QQ"
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[16px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
            />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary min-h-12 justify-center px-5">
            {loading ? "Checking..." : "Check dates"}
          </button>
        </form>

        <div>
          <label htmlFor={selId} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
            Or pick your Scottish council
          </label>
          <select
            id={selId}
            value={selectedSlug}
            onChange={(e) => {
              setSelectedSlug(e.target.value);
              setMatchedPostcode(null);
              setError(null);
            }}
            className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[16px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
          >
            {councils.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[15px] text-[var(--bad-text)]">
          {error}
        </p>
      )}

      {active && (
        <div className="mt-6 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="ui text-[13px] font-[700] uppercase tracking-[0.04em] text-[var(--brand)]">
                {matchedPostcode ? `${matchedPostcode} · ` : ""}
                {active.name} 2026/27 school dates
              </p>
              <h3 className="mt-1 text-[22px] font-[700] text-[var(--ink)]">
                {active.name} school holidays
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/schools/council/${active.slug}`} className="btn btn-secondary text-[14px]">
                {active.name} schools
              </Link>
              <a
                href={active.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary text-[14px]"
              >
                Official council page ↗
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Back after Christmas</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.janReturn}</span>
            </div>
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">February break</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.febBreak}</span>
            </div>
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Easter / Spring 2027</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.easterBreak}</span>
            </div>
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">May holidays</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.mayHolidays}</span>
            </div>
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Summer holidays start</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.summerStarts}</span>
            </div>
            <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
              <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">October break 2026</span>
              <span className="mt-1 block text-[16px] font-[650] text-[var(--ink)]">{active.october2026}</span>
            </div>
          </div>

          {active.note && (
            <p className="mt-4 text-[14.5px] text-[var(--ink-2)]">
              <strong>Local note:</strong> {active.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
