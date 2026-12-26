"use client";

import { useState } from "react";
import hospitals from "@/lib/data/aeDecember2026.json";

const fmt = (n: number) => n.toLocaleString("en-GB");
const choices = [...hospitals].sort((a, b) => a.name.localeCompare(b.name, "en-GB"));
const five = hospitals.slice(0, 5).reduce((sum, row) => sum + row.long, 0);
const total = hospitals.reduce((sum, row) => sum + row.long, 0);

export function HospitalWaits() {
  const [name, setName] = useState(hospitals[0].name);
  const hospital = hospitals.find((row) => row.name === name)!;
  const rows = [
    { year: 2025, visits: hospital.previousVisits, long: hospital.previousLong },
    { year: 2026, visits: hospital.visits, long: hospital.long },
  ];
  return (
    <figure className="ui my-8 rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] p-5 sm:p-7">
      <label className="block font-semibold text-[17px]" htmlFor="ae-site">Choose one of the 30 departments</label>
      <select id="ae-site" value={name} onChange={(event) => setName(event.target.value)}
        className="mt-3 w-full min-w-0 rounded-lg border border-[var(--ink-3)] bg-[var(--surface-2)] p-3 text-[16px] text-[var(--ink)]">
        {choices.map(({ name }) => <option key={name}>{name}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true" className="tnum">
        <h3 className="mt-6 text-[23px] leading-tight font-semibold">{name}</h3>
        <p className="mt-2 text-[16px] text-[var(--ink-2)]">Share of visits lasting over 12 hours</p>
        {rows.map(({ year, visits, long }) => (
          <div className="mt-5" key={year}>
            <div className="flex justify-between items-baseline gap-3">
              <strong>{year}</strong>
              <span className="text-[21px] font-semibold">{(100 * long / visits).toFixed(2)}%</span>
            </div>
            <div className="my-1.5 h-4 rounded bg-[var(--surface-2)]" aria-hidden="true">
              <div className="h-full rounded" style={{ width: `${500 * long / visits}%`, background: year === 2026 ? "var(--brand)" : "var(--ink-3)" }} />
            </div>
            <p className="text-[16px] text-[var(--ink-2)]">{fmt(long)} out of {fmt(visits)} visits</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 border-t border-[var(--rule)] pt-4 text-[15px] leading-relaxed text-[var(--ink-2)]">
        Each bar runs from 0% to 20%. The 13 weeks ended on 14 December 2025 and 13 December 2026. Public Health Scotland, weekly figures.
      </figcaption>
    </figure>
  );
}

export function WaitScenario() {
  const [cut, setCut] = useState(20);
  const fewer = Math.round(five * cut / 100);
  return (
    <figure className="ui my-8 rounded-2xl bg-[#082c3c] p-5 text-white sm:p-8">
      <figcaption className="font-semibold text-[23px] leading-tight">How much could five hospitals change?</figcaption>
      <p className="mt-3 text-[16px] leading-relaxed text-[#d2e6ed]">
        Try a cut in stays over 12 hours at the five sites. Keep visits and the other 25 hospitals unchanged.
      </p>
      <label htmlFor="ae-cut" className="mt-5 flex items-center justify-between gap-4 text-[16px]">
        Cut at the five sites <strong className="text-[30px] text-[#ffc88f] tnum">{cut}%</strong>
      </label>
      <input type="range" min="0" max="50" step="5" id="ae-cut" value={cut} aria-valuetext={`${cut} per cent`}
        onChange={(event) => setCut(Number(event.target.value))} className="block h-10 w-full cursor-pointer accent-[#ffc88f]" />
      <div className="flex justify-between text-[15px] text-[#d2e6ed]" aria-hidden="true"><span>0%</span><span>50%</span></div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 border-t border-[#507480] pt-5 tnum">
        <p className="text-[42px] font-semibold leading-none text-[#ffc88f]">{fmt(fewer)}</p>
        <p className="mt-2 text-[18px]">fewer stays over 12 hours in 13 weeks across Scotland</p>
        <p className="mt-3 text-[16px] leading-relaxed text-[#d2e6ed]">
          That takes the total from {fmt(total)} to {fmt(total - fewer)}, a national fall of {(100 * fewer / total).toFixed(1)}%.
        </p>
      </div>
      <p className="mt-4 text-[15px] text-[#d2e6ed]">An example using the autumn figures. We don’t know how many stays the trial would shorten.</p>
    </figure>
  );
}
