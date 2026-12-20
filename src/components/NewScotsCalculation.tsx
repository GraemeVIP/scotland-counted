"use client";

import { useState } from "react";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function NewScotsCalculation() {
  const [useCost, setUseCost] = useState(false);
  const [omitGrant, setOmitGrant] = useState(false);
  // Work in pence so the published bill can be compared down to the penny.
  const total = 506880300 + (useCost ? 104228553 : 200000000) - (omitGrant ? 40000000 : 0);
  const difference = total - 670000000;

  return (
    <fieldset className="min-w-0 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base">
      <legend className="px-2 text-xl font-bold">Can you reach £6.7 million?</legend>
      <p>Start with all the awards, six months of the new deal and the full £2 million bus budget. Tick either box to see the sum move.</p>
      <div className="my-4 divide-y divide-[var(--rule)]">
        <label className="flex cursor-pointer items-start gap-3 py-3">
          <input type="checkbox" checked={useCost} onChange={e => setUseCost(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--action)]" />
          Use the real bus bill of £1,042,285.53 instead of £2 million.
        </label>
        <label className="flex cursor-pointer items-start gap-3 py-3">
          <input type="checkbox" checked={omitGrant} onChange={e => setOmitGrant(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-[var(--action)]" />
          Drop the £400,000 New Scots grant to see what happens.
        </label>
      </div>
      <output aria-live="polite" className="block rounded-lg bg-[var(--action-tint)] p-4 tabular-nums">
        <strong className="block text-[clamp(21px,5vw,32px)] leading-tight">{gbp.format(total / 100)}</strong>
        <span className="mt-2 block">{gbp.format(Math.abs(difference) / 100)} {difference < 0 ? "below" : "above"} £6.7 million.</span>
        {omitGrant && !useCost && <span className="mt-2 block font-semibold">This rounds to £6.7 million. That grant is listed on its own in the files, so there is no clear reason to drop it.</span>}
      </output>
      <p className="mt-3">This tests possible sums. It still uses rough shares, and we do not know which numbers Reform picked.</p>
    </fieldset>
  );
}
