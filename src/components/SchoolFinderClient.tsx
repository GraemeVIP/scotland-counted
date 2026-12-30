"use client";

import { useState, useId } from "react";
import Link from "@/components/IntentLink";

type CompactSchool = {
  seed: string;
  slug: string;
  name: string;
  council: string;
  councilName: string;
  sector: string;
  nursery: boolean;
  gaelic: boolean;
  specialUnit: boolean;
  denom: string;
  postcode: string;
  address: string;
  roll: number | null;
  ptr: number | null;
  classSize: number | null;
  asnPct: number | null;
  fsmPct: number | null;
};

type PostcodeResult = {
  postcode: string;
  council: { slug: string; name: string };
  termDates: {
    janReturn: string;
    febBreak: string;
    easterBreak: string;
    summerStarts: string;
    officialUrl: string;
  } | null;
  supportUrl: string | null;
  schools: CompactSchool[];
};

const UK_POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export default function SchoolFinderClient({
  councils,
}: {
  councils: Array<{ slug: string; name: string }>;
}) {
  const inputId = useId();
  const councilId = useId();
  const [query, setQuery] = useState("");
  const [council, setCouncil] = useState("all");
  const [sector, setSector] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [schools, setSchools] = useState<CompactSchool[] | null>(null);
  const [postcodeHit, setPostcodeHit] = useState<PostcodeResult | null>(null);

  async function runSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    setError(null);
    setLoading(true);
    setPostcodeHit(null);

    try {
      if (UK_POSTCODE_RE.test(trimmed)) {
        const res = await fetch("/api/schools/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ postcode: trimmed }),
        });
        const data = (await res.json()) as PostcodeResult & { error?: string };
        if (!res.ok) {
          setError(data.error ?? "We could not find that postcode.");
          setSchools(null);
        } else {
          setPostcodeHit(data);
          const filtered =
            sector === "all"
              ? data.schools
              : data.schools.filter((s) => s.sector.toLowerCase() === sector.toLowerCase());
          setSchools(filtered);
        }
      } else {
        const params = new URLSearchParams();
        if (trimmed) params.set("q", trimmed);
        if (council !== "all") params.set("council", council);
        if (sector !== "all") params.set("sector", sector);
        params.set("limit", "30");
        const res = await fetch(`/api/schools/search?${params.toString()}`);
        const data = (await res.json()) as { schools?: CompactSchool[]; error?: string };
        if (!res.ok) {
          setError(data.error ?? "Search did not work. Try again.");
          setSchools(null);
        } else {
          setSchools(data.schools ?? []);
        }
      }
    } catch {
      setError("Could not reach the school finder right now. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <form onSubmit={runSearch} className="grid gap-4">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] md:items-end">
          <div>
            <label htmlFor={inputId} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Postcode, school name or town
            </label>
            <input
              id={inputId}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. G12 8QQ, Jordanhill or Dundee"
              data-clarity-mask="true"
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[16px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--brand)] outline-none"
            />
          </div>

          <div>
            <label htmlFor={councilId} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Council area
            </label>
            <select
              id={councilId}
              value={council}
              onChange={(e) => setCouncil(e.target.value)}
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[15.5px] text-[var(--ink)] focus:border-[var(--brand)] outline-none"
            >
              <option value="all">All 32 councils</option>
              {councils.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${councilId}-sector`} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Stage
            </label>
            <select
              id={`${councilId}-sector`}
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[15.5px] text-[var(--ink)] focus:border-[var(--brand)] outline-none"
            >
              <option value="all">All schools</option>
              <option value="Primary">Primary</option>
              <option value="Secondary">Secondary</option>
              <option value="Special">Special</option>
              <option value="Primary & Secondary">Primary &amp; Secondary</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary min-h-12 justify-center px-6">
            {loading ? "Searching..." : "Find schools"}
          </button>
        </div>

        <p className="text-[14.5px] text-[var(--muted)]">
          Enter a full Scottish postcode to see nearby schools plus your council term dates and grant links.
        </p>
      </form>

      {error && (
        <p role="alert" className="mt-4 rounded-[var(--r-s)] border border-[var(--bad)] bg-[var(--surface-2)] px-4 py-3 text-[15px] text-[var(--bad-text)]">
          {error}
        </p>
      )}

      {postcodeHit && (
        <div className="mt-5 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="ui text-[13px] font-[700] uppercase tracking-[0.04em] text-[var(--brand)]">
                {postcodeHit.postcode} · {postcodeHit.council.name}
              </p>
              <p className="mt-1 text-[16px] text-[var(--ink)]">
                Showing schools in <strong>{postcodeHit.council.name}</strong> closest to your postcode area first.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/schools/council/${postcodeHit.council.slug}`} className="btn btn-secondary text-[14px]">
                All {postcodeHit.council.name} schools
              </Link>
              <Link href="/school-holidays-scotland" className="btn btn-secondary text-[14px]">
                2026/27 term dates
              </Link>
            </div>
          </div>

          {postcodeHit.termDates && (
            <div className="mt-4 grid gap-3 border-t border-[var(--rule)] pt-4 sm:grid-cols-3 text-[14.5px]">
              <div>
                <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">January return</span>
                <span className="text-[var(--ink)]">{postcodeHit.termDates.janReturn}</span>
              </div>
              <div>
                <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Easter 2027</span>
                <span className="text-[var(--ink)]">{postcodeHit.termDates.easterBreak}</span>
              </div>
              <div>
                <span className="ui block text-[12.5px] font-[700] uppercase text-[var(--muted)]">Summer starts</span>
                <span className="text-[var(--ink)]">{postcodeHit.termDates.summerStarts}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {schools && (
        <div className="mt-6">
          <p className="ui text-[14px] font-[600] text-[var(--ink-2)] mb-3">
            {schools.length === 0
              ? "No matching schools found. Try a shorter name, a postcode, or pick a council."
              : `Showing ${schools.length} school${schools.length === 1 ? "" : "s"}`}
          </p>

          {schools.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {schools.map((s) => (
                <li
                  key={s.seed}
                  className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4 transition-colors hover:border-[var(--brand)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/schools/${s.slug}`}
                      className="text-[17.5px] font-[650] leading-snug text-[var(--ink)] hover:text-[var(--brand)] no-underline"
                    >
                      {s.name}
                    </Link>
                    <span className="shrink-0 rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[12.5px] font-[650] text-[var(--ink-2)] border border-[var(--rule)]">
                      {s.sector}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    {s.councilName} · {s.postcode}
                    {s.gaelic ? " · Gaelic" : ""}
                    {s.nursery ? " · Nursery" : ""}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-[var(--ink-2)] tnum">
                    {s.roll !== null && <span>Pupils: <strong>{s.roll.toLocaleString("en-GB")}</strong></span>}
                    {s.classSize !== null && <span>Avg class: <strong>{s.classSize}</strong></span>}
                    {s.ptr !== null && <span>Pupils per teacher: <strong>{s.ptr}</strong></span>}
                    {s.asnPct !== null && <span>Support needs: <strong>{s.asnPct}%</strong></span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
