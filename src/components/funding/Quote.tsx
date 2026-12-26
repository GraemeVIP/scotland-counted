"use client";

import { useState } from "react";

const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function Quote() {
  const [fee, setFee] = useState("350");
  const [included, setIncluded] = useState(false);
  const value = Number(fee);
  const valid = /^\d{1,6}(\.\d{1,2})?$/.test(fee) && value > 0;
  const vat = Math.round(value * 20) / 100;
  return <section id="quote" className="mb-8 grid scroll-mt-24 gap-6 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-8 md:grid-cols-2">
    <div className="space-y-4">
      <h2 className="h3">Check your Home Report quote</h2>
      <label className="block text-base font-semibold">Survey fee in pounds
        <input className="mt-2 block min-h-12 w-full rounded-lg border border-[var(--rule-strong)] bg-[var(--paper)] px-3 text-[18px]" inputMode="decimal" value={fee}
          aria-invalid={!valid} onChange={e => setFee(e.target.value.trim().replace(/^£/, ""))} />
      </label>
      <label className="flex items-center gap-3 text-base"><input className="size-5" type="checkbox" checked={included} onChange={e => setIncluded(e.target.checked)} />No VAT to add</label>
    </div>
    <div className="rounded-xl bg-[var(--deep)] p-6 text-[17px] text-white" aria-live="polite">
      {valid ? <>
        <p>Price to pay</p>
        <p className="tnum my-2 text-[clamp(26px,4vw,44px)] font-semibold">{pounds.format(included ? value : value + vat)}</p>
        <p>{included ? "We’ve kept the price on your quote." : `We’ve added ${pounds.format(vat)} in VAT at 20%.`}</p>
      </> : <p>Enter a fee above £0. Use up to six digits and two places for pence.</p>}
    </div>
  </section>;
}
