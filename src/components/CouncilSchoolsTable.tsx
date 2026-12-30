"use client";

import { useMemo, useState } from "react";
import Link from "@/components/IntentLink";

type RowSchool = {
  seed: string;
  slug: string;
  name: string;
  sector: string;
  postcode: string;
  nursery: boolean;
  gaelic: boolean;
  roll: number | null;
  classSize: number | null;
  ptr: number | null;
  asnPct: number | null;
  fsmPct: number | null;
};

export default function CouncilSchoolsTable({
  councilName,
  schools,
}: {
  councilName: string;
  schools: RowSchool[];
}) {
  const [filter, setFilter] = useState("");
  const [sector, setSector] = useState("all");
  const [gaelicOnly, setGaelicOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"name" | "roll" | "classSize" | "ptr" | "asnPct" | "fsmPct">("name");

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = schools.filter((s) => {
      if (sector !== "all" && s.sector !== sector) return false;
      if (gaelicOnly && !s.gaelic) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.postcode.toLowerCase().includes(q)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      const av = a[sortBy] ?? -1;
      const bv = b[sortBy] ?? -1;
      if (sortBy === "classSize" || sortBy === "ptr") {
        // Ascending for smaller classes / lower ratios when sorting, nulls last
        const aVal = a[sortBy] ?? 999;
        const bVal = b[sortBy] ?? 999;
        return aVal - bVal || a.name.localeCompare(b.name);
      }
      return bv - av || a.name.localeCompare(b.name);
    });
  }, [schools, filter, sector, gaelicOnly, sortBy]);

  return (
    <div>
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
        <div>
          <label htmlFor="school-filter" className="ui block text-[14px] font-[600] text-[var(--ink-2)] mb-1">
            Filter {councilName} schools
          </label>
          <input
            id="school-filter"
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="School name or postcode"
            className="ui w-full min-h-11 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[15.5px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
          />
        </div>

        <div>
          <label htmlFor="school-sector" className="ui block text-[14px] font-[600] text-[var(--ink-2)] mb-1">
            Stage
          </label>
          <select
            id="school-sector"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="ui w-full min-h-11 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 text-[15px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
          >
            <option value="all">All stages ({schools.length})</option>
            <option value="Primary">Primary</option>
            <option value="Secondary">Secondary</option>
            <option value="Special">Special</option>
            <option value="Primary & Secondary">Primary &amp; Secondary</option>
          </select>
        </div>

        <div>
          <label htmlFor="school-sort" className="ui block text-[14px] font-[600] text-[var(--ink-2)] mb-1">
            Sort by
          </label>
          <select
            id="school-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="ui w-full min-h-11 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 text-[15px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
          >
            <option value="name">Name (A to Z)</option>
            <option value="roll">Largest pupil roll</option>
            <option value="classSize">Smallest average class</option>
            <option value="ptr">Lowest pupils per teacher</option>
            <option value="asnPct">Highest support needs %</option>
            <option value="fsmPct">Highest free school meals %</option>
          </select>
        </div>

        <label className="ui inline-flex min-h-11 items-center gap-2 rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] px-3.5 text-[14.5px] font-[600] text-[var(--ink)] cursor-pointer">
          <input
            type="checkbox"
            checked={gaelicOnly}
            onChange={(e) => setGaelicOnly(e.target.checked)}
            className="h-4 w-4"
          />
          Gaelic only
        </label>
      </div>

      <p className="ui mb-3 text-[14px] text-[var(--muted)]">
        Showing {visible.length} of {schools.length} schools in {councilName}
      </p>

      <div className="overflow-x-auto rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)]">
        <table className="w-full border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b border-[var(--rule)] bg-[var(--surface-2)] text-[13px] uppercase tracking-[0.03em] text-[var(--muted)]">
              <th className="px-4 py-3 font-[700]">School</th>
              <th className="px-3 py-3 font-[700]">Stage</th>
              <th className="px-3 py-3 text-right font-[700]">Pupils</th>
              <th className="px-3 py-3 text-right font-[700]">Avg class</th>
              <th className="px-3 py-3 text-right font-[700]">Ratio</th>
              <th className="px-3 py-3 text-right font-[700]">Support needs</th>
              <th className="px-4 py-3 text-right font-[700]">Free meals</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--rule)] tnum">
            {visible.map((s) => (
              <tr key={s.seed} className="hover:bg-[var(--surface-2)]">
                <td className="px-4 py-3">
                  <Link href={`/schools/${s.slug}`} className="font-[650] text-[var(--ink)] hover:text-[var(--brand)] no-underline">
                    {s.name}
                  </Link>
                  <span className="block text-[13px] text-[var(--muted)]">
                    {s.postcode}
                    {s.gaelic ? " · Gaelic" : ""}
                    {s.nursery ? " · Nursery" : ""}
                  </span>
                </td>
                <td className="px-3 py-3 text-[var(--ink-2)]">{s.sector}</td>
                <td className="px-3 py-3 text-right text-[var(--ink)]">
                  {s.roll !== null ? s.roll.toLocaleString("en-GB") : "n/a"}
                </td>
                <td className="px-3 py-3 text-right text-[var(--ink)]">{s.classSize ?? "n/a"}</td>
                <td className="px-3 py-3 text-right text-[var(--ink)]">{s.ptr ?? "n/a"}</td>
                <td className="px-3 py-3 text-right text-[var(--ink)]">{s.asnPct !== null ? `${s.asnPct}%` : "n/a"}</td>
                <td className="px-4 py-3 text-right text-[var(--ink)]">{s.fsmPct !== null ? `${s.fsmPct}%` : "n/a"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
