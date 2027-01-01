"use client";

import { useState } from "react";
import { RT2_NIGHT_BEFORE, RT2_THREE_MONTHS } from "@/lib/data/homelessnessStatsAudit";

type Tab = "night" | "three-months";

const fmt = (n: number) => n.toLocaleString("en-GB");

export default function HomelessnessSpreadsheetDiff() {
  const [tab, setTab] = useState<Tab>("night");
  const rows = tab === "night" ? RT2_NIGHT_BEFORE : RT2_THREE_MONTHS;
  const maxPct = 35;

  return (
    <figure className="my-8 rounded-[var(--r-m)] bg-[#071b3b] p-5 text-base text-white sm:p-7">
      <figcaption className="text-[20px] font-bold leading-snug sm:text-[24px]">
        Published for 90 days vs what the counts actually show
      </figcaption>
      <p className="mt-2 text-[16px] text-[#d5e1f7]">
        Every percentage in sheet RT2 was pasted in wrong. Pick a table to compare the published rate with the corrected rate.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose table in sheet RT2">
        <button
          type="button"
          onClick={() => setTab("night")}
          aria-pressed={tab === "night"}
          className={`rounded-full border px-4 py-1.5 text-[15px] font-semibold transition ${
            tab === "night"
              ? "border-white bg-white text-[#071b3b]"
              : "border-white/30 bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          Table 2a: Night before
        </button>
        <button
          type="button"
          onClick={() => setTab("three-months")}
          aria-pressed={tab === "three-months"}
          className={`rounded-full border px-4 py-1.5 text-[15px] font-semibold transition ${
            tab === "three-months"
              ? "border-white bg-white text-[#071b3b]"
              : "border-white/30 bg-white/10 text-white hover:bg-white/20"
          }`}
        >
          Table 2b: Last 3 months
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-sm bg-[#ff9b9b]" />
          Wrong figure on gov.scot (Sep to Dec)
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-sm bg-[#72e4c2]" />
          Corrected figure (from 21 Dec)
        </span>
      </div>

      <ol className="mt-4 divide-y divide-white/20 tabular-nums">
        {rows.map((row) => {
          const factor = (row.publishedPct / row.correctedPct).toFixed(1);
          return (
            <li key={row.year} className="grid items-center gap-2.5 py-3.5 sm:grid-cols-[10rem_1fr]">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 sm:block">
                <strong className="text-[17px] sm:block">{row.year}</strong>
                <span className="text-[14.5px] text-[#d5e1f7]">
                  {fmt(row.roughCount)} of {fmt(row.total)}
                </span>
                <span className="block text-[13.5px] font-semibold text-[#ffca74]">
                  {factor}x too high
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div aria-hidden="true" className="h-3.5 flex-1 rounded-sm bg-white/10">
                    <div
                      className="h-full rounded-sm bg-[#ff9b9b]"
                      style={{ width: `${(row.publishedPct / maxPct) * 100}%` }}
                    />
                  </div>
                  <strong className="w-[6ch] text-right text-[#ff9b9b]">
                    <span className="sr-only">Wrong published rate </span>
                    {row.publishedPct.toFixed(1)}%
                  </strong>
                </div>
                <div className="flex items-center gap-2">
                  <div aria-hidden="true" className="h-3.5 flex-1 rounded-sm bg-white/10">
                    <div
                      className="h-full rounded-sm bg-[#72e4c2]"
                      style={{ width: `${(row.correctedPct / maxPct) * 100}%` }}
                    />
                  </div>
                  <strong className="w-[6ch] text-right text-[#72e4c2]">
                    <span className="sr-only">Corrected rate </span>
                    {row.correctedPct.toFixed(1)}%
                  </strong>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-3 border-t border-white/20 pt-4 text-[15px] text-[#d5e1f7]">
        Bars run from 0% to 35%. Counts round to five. On 21 December the Scottish Government replaced the pasted numbers with live maths formulas.
      </p>
    </figure>
  );
}
