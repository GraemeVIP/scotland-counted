"use client";

import { useState } from "react";
import { CRISIS_GRANT_LINES, telHref } from "@/lib/data/benefits";

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

export default function CrisisGrantDirectory() {
  const [search, setSearch] = useState("");
  const query = normalise(search);
  const lines = CRISIS_GRANT_LINES.filter((line) =>
    [line.council, line.councilSlug, line.phone, line.councilSlug === "na-h-eileanan-siar" && "Comhairle nan Eilean Siar"]
      .some((name) => name && normalise(name).includes(query)),
  );

  return (
    <div className="not-prose rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] text-base">
      <div className="space-y-2 border-b border-[var(--rule)] p-4">
        <label htmlFor="grant-phone-search" className="block font-semibold">Find your council’s number</label>
        <div className="flex items-center gap-3">
          <input id="grant-phone-search" type="search" placeholder="Council name, e.g. North Ayrshire"
            className="min-w-0 flex-1 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-3 text-base"
            value={search} autoComplete="off" onChange={(event) => setSearch(event.target.value)} />
          {search && <button type="button" className="font-semibold text-[var(--action-text)] underline" onClick={() => setSearch("")}>Clear</button>}
        </div>
        <p role="status" className="text-[15px] text-[var(--ink-2)]">
          {lines.length ? `Showing ${lines.length} of ${CRISIS_GRANT_LINES.length} councils` : "No council found. Try part of the council name or use the postcode finder below."}
        </p>
      </div>
      {lines.length > 0 && (
        <ul aria-label="Council phone numbers and grant pages" tabIndex={0}
          className="max-h-[min(52dvh,30rem)] divide-y divide-[var(--rule)] overflow-y-auto rounded-b-2xl focus-visible:outline-2 focus-visible:outline-[var(--brand)]">
          {lines.map((line) => (
            <li key={line.councilSlug} className="grid items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto]">
              <strong className="text-[17px]">{line.council}</strong>
              {line.phone && (
                <a className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--surface-2)] px-3 font-semibold text-[var(--action-text)] underline underline-offset-4 sm:row-span-2 sm:col-start-2 sm:row-start-1"
                  href={telHref(line.phone)} aria-label={`Call ${line.council} on ${line.phone}`}>Call {line.phone}</a>
              )}
              <a href={line.url} target="_blank" rel="noopener noreferrer" aria-label={`${line.council} grant page (opens in a new tab)`}
                className="w-fit py-1 font-medium text-[var(--action-text)] underline underline-offset-4 sm:col-start-1">Council grant page ↗</a>
              {(line.hours || line.note) && <p className="text-[15px] leading-relaxed text-[var(--ink-2)] sm:col-span-2">{[line.hours, line.note].filter(Boolean).join(". ")}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
