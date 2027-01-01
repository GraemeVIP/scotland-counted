"use client";

import { useMemo, useState } from "react";
import { COUNCIL_DMARC_ROWS, type DmarcPolicy } from "@/lib/data/councilDmarc";

type Filter = "all" | DmarcPolicy;

const INITIAL_ROWS = 8;

const POLICY_META: Record<DmarcPolicy, { label: string; short: string; pill: string }> = {
  reject: {
    label: "Block fake mail",
    short: "p=reject",
    pill: "bg-[color-mix(in_srgb,var(--good)_14%,var(--surface))] text-[var(--good-text)] border-[color-mix(in_srgb,var(--good)_45%,var(--surface))] font-semibold",
  },
  quarantine: {
    label: "Send to spam",
    short: "p=quarantine",
    pill: "bg-[color-mix(in_srgb,var(--warn)_16%,var(--surface))] text-[var(--warn-text)] border-[color-mix(in_srgb,var(--warn)_48%,var(--surface))] font-semibold",
  },
  none: {
    label: "No block",
    short: "p=none",
    pill: "bg-[color-mix(in_srgb,var(--bad)_16%,var(--surface))] text-[var(--bad-text)] border-[color-mix(in_srgb,var(--bad)_50%,var(--surface))] font-bold",
  },
};

export default function ScotlandCouncilsDmarc() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const counts = useMemo(() => {
    let reject = 0;
    let quarantine = 0;
    let none = 0;
    for (const row of COUNCIL_DMARC_ROWS) {
      if (row.policy === "reject") reject += 1;
      else if (row.policy === "quarantine") quarantine += 1;
      else none += 1;
    }
    return { reject, quarantine, none };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNCIL_DMARC_ROWS.filter((row) => {
      if (filter !== "all" && row.policy !== filter) return false;
      if (!q) return true;
      return row.name.toLowerCase().includes(q) || row.domain.toLowerCase().includes(q);
    });
  }, [filter, query]);

  const isSearching = query.trim().length > 0;
  const canCollapse = !isSearching && filtered.length > INITIAL_ROWS;
  const visible = canCollapse && !expanded ? filtered.slice(0, INITIAL_ROWS) : filtered;
  const remaining = filtered.length - visible.length;

  function selectFilter(next: Filter) {
    setFilter(next);
    setExpanded(false);
  }

  return (
    <section
      aria-labelledby="dmarc-checker-title"
      className="my-8 overflow-hidden rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)]"
    >
      <div className="bg-[#071b3b] px-5 py-6 text-white sm:px-7">
        <p className="text-[14px] font-bold uppercase tracking-wider text-[#9ec5ff]">
          Checked live on 1 January 2027
        </p>
        <h3 id="dmarc-checker-title" className="mt-1 text-[22px] font-bold leading-snug sm:text-[26px]">
          31 Scottish councils protect their email. Glasgow does not.
        </h3>
        <p className="mt-2 text-[16px] text-[#d5e1f7]">
          Every council publishes a public rule telling mail apps what to do with fake emails.
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center tabular-nums">
          <div className="rounded-lg bg-white/10 px-3 py-3">
            <p className="text-[28px] font-bold leading-none text-[#72e4c2] sm:text-[34px]">{counts.reject}</p>
            <p className="mt-1.5 text-[14px] font-semibold text-white">Block fake mail</p>
            <p className="text-[13px] text-[#d5e1f7]" data-verbatim="true">p=reject</p>
          </div>
          <div className="rounded-lg bg-white/10 px-3 py-3">
            <p className="text-[28px] font-bold leading-none text-[#ffca74] sm:text-[34px]">{counts.quarantine}</p>
            <p className="mt-1.5 text-[14px] font-semibold text-white">Send to spam</p>
            <p className="text-[13px] text-[#d5e1f7]" data-verbatim="true">p=quarantine</p>
          </div>
          <div className="rounded-lg border border-red-400/50 bg-red-500/20 px-3 py-3">
            <p className="text-[28px] font-bold leading-none text-[#ff9b9b] sm:text-[34px]">{counts.none}</p>
            <p className="mt-1.5 text-[14px] font-semibold text-white">No block</p>
            <p className="text-[13px] text-[#ffd6d6]" data-verbatim="true">p=none</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-4 flex h-3.5 overflow-hidden rounded-full bg-white/15"
        >
          <div style={{ width: `${(counts.reject / 32) * 100}%` }} className="bg-[#72e4c2]" />
          <div style={{ width: `${(counts.quarantine / 32) * 100}%` }} className="bg-[#ffca74]" />
          <div style={{ width: `${(counts.none / 32) * 100}%` }} className="bg-[#ff6b6b]" />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter councils by email rule">
            {(
              [
                ["all", "All 32"],
                ["none", "No block (1)"],
                ["quarantine", "Spam (15)"],
                ["reject", "Block (16)"],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectFilter(key)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[15px] font-semibold transition ${
                    active
                      ? "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]"
                      : "border-[var(--rule-strong)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--action)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <label className="w-full sm:w-56">
            <span className="sr-only">Find a council</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find your council..."
              className="w-full rounded-lg border border-[var(--rule-strong)] bg-[var(--surface-2)] px-3 py-2 text-[15px] text-[var(--ink)] placeholder:text-[var(--muted)]"
            />
          </label>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15.5px]">
            <caption className="sr-only">Email protection rules for all 32 Scottish councils on 1 January 2027</caption>
            <thead>
              <tr className="border-y border-[var(--rule-strong)] bg-[var(--surface-2)] text-[var(--ink)]">
                <th scope="col" className="px-3 py-3 font-semibold">Council</th>
                <th scope="col" className="px-3 py-3 font-semibold">Email ending</th>
                <th scope="col" className="px-3 py-3 font-semibold">Action on fake mail</th>
                <th scope="col" className="px-3 py-3 font-semibold">Setting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--rule)]">
              {visible.map((row) => {
                const meta = POLICY_META[row.policy];
                const isGlasgow = row.policy === "none";
                return (
                  <tr
                    key={row.slug}
                    className={
                      isGlasgow
                        ? "bg-[color-mix(in_srgb,var(--bad)_10%,var(--surface))]"
                        : "even:bg-[var(--surface-2)]/60"
                    }
                  >
                    <th scope="row" className="px-3 py-3 font-semibold text-[var(--ink)]">
                      {row.name}
                    </th>
                    <td className="px-3 py-3 text-[var(--ink-2)]" data-verbatim="true">
                      @{row.domain}
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-block whitespace-nowrap rounded-full border px-3 py-0.5 text-[14.5px] ${meta.pill}`}>
                        {meta.label}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-[14.5px] font-medium text-[var(--ink-2)] tabular-nums" data-verbatim="true">
                      {meta.short}
                    </td>
                  </tr>
                );
              })}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-5 text-center text-[var(--ink-2)]">
                    No council matches that search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {canCollapse && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] pt-4">
            <p className="text-[15px] text-[var(--ink-2)]">
              Showing {visible.length} of {filtered.length} councils.
            </p>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="cursor-pointer rounded-full border border-[var(--action)] bg-[var(--action-tint)] px-4 py-2 text-[15px] font-semibold text-[var(--action-text)] transition hover:bg-[var(--action)] hover:text-[var(--action-ink)]"
            >
              {expanded ? "Show fewer councils" : `Show all ${filtered.length} councils (${remaining} more)`}
            </button>
          </div>
        )}

        <p className="mt-4 text-[15px] text-[var(--ink-2)]">
          All 32 records were pulled straight from public mail rules on 1 January 2027.
        </p>
      </div>
    </section>
  );
}
