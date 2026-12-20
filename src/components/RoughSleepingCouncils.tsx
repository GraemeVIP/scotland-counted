"use client";

import { useState } from "react";

type Council = readonly [name: string, before: number, after: number, ...other: unknown[]];

// T3a has the national count. The rounded council rows in T3b add up to 2,950.
const scotland = 2949;
const number = (n: number) => n.toLocaleString("en-GB");
const percent = (n: number) => `${number(Math.round(n * 1000) / 10)}%`;
const colours = ["#83baff", "#63e1ca", "#ffcf73", "#98a6c1"];

function Change({ before, after }: { before: number; after: number }) {
  const delta = after - before;
  const tone = delta > 0
    ? "bg-[var(--bad)]/10 text-[var(--bad-text)]"
    : delta < 0
      ? "bg-[var(--good)]/10 text-[var(--good-text)]"
      : "bg-[var(--surface-2)] text-[var(--ink-2)]";
  const label = !before ? "From 0" : !after ? "To 0" : percent(Math.abs(delta) / before);
  return (
    <span className={`inline-flex min-w-[5.5rem] items-center justify-center gap-1 rounded-full px-2 py-1 text-[15px] font-bold ${tone}`}>
      {delta !== 0 && (
        <>
          <span aria-hidden="true">{delta > 0 ? "↑" : "↓"}</span>
          <span className="sr-only">{delta > 0 ? "Up " : "Down "}</span>
        </>
      )}
      {label}
    </span>
  );
}

export default function RoughSleepingCouncils({ councils }: { councils: readonly Council[] }) {
  const [order, setOrder] = useState("latest");
  const ranked = councils.map(([name, before, after]) => ({ name, before, after, change: after - before }))
    .sort((a, b) => b.after - a.after || a.name.localeCompare(b.name, "en-GB"));
  const top = ranked.slice(0, 3);
  const subtotal = top.reduce((sum, row) => sum + row.after, 0);
  const shares = [...top, { name: "Other 29 councils", after: scotland - subtotal }];
  const changes = ranked.map(row => row.change);
  const largestRise = Math.max(...changes);
  const largestFall = Math.min(...changes);
  const rows = order === "latest" ? ranked : [...ranked].sort((a, b) => {
    if (order === "name") return a.name.localeCompare(b.name, "en-GB");
    return order === "rise" ? b.change - a.change : a.change - b.change;
  });

  return (
    <details id="rough-sleeping-councils" className="group @container scroll-mt-28 rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface)] text-base text-[var(--ink)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 hover:bg-[var(--surface-2)] @lg:p-6 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-[15px] font-semibold text-[var(--action-text)]">All 32 councils</span>
          <span className="mt-1 block text-xl font-bold leading-tight @lg:text-2xl">Rough sleeping before asking for help</span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--action-tint)] text-[var(--action-text)]">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 7 6 6 6-6" /></svg>
        </span>
      </summary>
      <figure className="mx-3 rounded-xl bg-[#081d3e] p-4 text-white @lg:mx-5 @lg:p-5">
        <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <strong className="text-[36px] leading-tight tracking-tight text-[#83baff]">{percent(subtotal / scotland)}</strong>
          <span className="min-w-[12rem] flex-1 font-medium leading-snug">of Scotland’s {number(scotland)} reports came from Glasgow, Edinburgh and Aberdeen in 2025/26.</span>
        </figcaption>
        <div aria-hidden="true" className="my-4 flex h-4 gap-0.5 overflow-hidden rounded-md">
          {shares.map(({ name, after }, i) => <span key={name} style={{ flex: after, backgroundColor: colours[i] }} />)}
        </div>
        <dl className="grid gap-x-8 gap-y-2 @lg:grid-cols-2">
          {shares.map(({ name, after }, i) => (
            <div key={name} className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm" style={{ backgroundColor: colours[i] }} />{name}</dt>
              <dd className="font-bold tabular-nums">{percent(after / scotland)}</dd>
            </div>
          ))}
        </dl>
      </figure>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 @lg:px-5">
        <p className="min-w-[12rem] flex-1 leading-snug text-[var(--ink-2)]">Applications where someone slept rough the night before applying.</p>
        <label className="flex items-center gap-2 font-medium">
          Sort by
          <select className="rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] p-2 text-base" value={order} onChange={event => setOrder(event.target.value)}>
            <option value="latest">Most reports</option>
            <option value="rise">Biggest rise</option>
            <option value="fall">Biggest fall</option>
            <option value="name">Council name</option>
          </select>
        </label>
      </div>
      <table className="w-full text-right tabular-nums">
        <caption className="sr-only">Rough sleeping reports by council. Changes are calculated from rounded counts.</caption>
        <thead className="border-y border-[var(--rule)] bg-[var(--surface-2)] text-[15px] text-[var(--ink-2)]">
          <tr>
            <th scope="col" className="py-3 pl-4 text-left @lg:pl-5">Council<span className="block font-medium @lg:hidden">2024/25 → 2025/26</span></th>
            <th scope="col" className="hidden px-2 @lg:table-cell">2024/25</th>
            <th scope="col" className="hidden px-2 @lg:table-cell">2025/26</th>
            <th scope="col" className="hidden px-2 @lg:table-cell">Change</th>
            <th scope="col" className="pr-4 @lg:pr-5"><span className="@lg:hidden">Change</span><span className="hidden @lg:inline">% change</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--rule)]">
          {rows.map(({ name, before, after, change }) => {
            const note = change === largestRise ? "Biggest rise" : change === largestFall ? "Biggest fall" : null;
            const difference = change > 0 ? `+${change}` : number(change);
            return (
              <tr key={name} className={note ? "bg-[var(--brand-wash)]" : "even:bg-[var(--surface-2)]/50"}>
                <th scope="row" className="py-3 pl-4 text-left font-medium leading-snug [overflow-wrap:anywhere] @lg:pl-5">
                  {name}
                  {note && <span className="block text-[15px] font-semibold text-[var(--action-text)]">{note} by count</span>}
                  <span className="mt-1 block text-[var(--ink-2)] @lg:hidden">{number(before)} → <strong className="text-[var(--ink)]">{number(after)}</strong></span>
                </th>
                <td className="hidden px-2 text-[var(--ink-2)] @lg:table-cell">{number(before)}</td>
                <td className="hidden px-2 font-bold @lg:table-cell">{number(after)}</td>
                <td className="hidden px-2 @lg:table-cell">{difference}</td>
                <td className="py-2 pr-4 @lg:pr-5">
                  <span className="mb-1 block pr-1 font-semibold @lg:hidden">{difference}</span>
                  <Change before={before} after={after} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="rounded-b-2xl border-t border-[var(--rule)] p-4 text-[15px] leading-relaxed text-[var(--ink-2)] @lg:p-5">
        Council counts round to the nearest five, so changes are approximate. A zero can mean one or two reports. We leave out percentages where either count rounds to zero. East Dunbartonshire flagged errors in its 2024/25 figures.
      </p>
    </details>
  );
}
