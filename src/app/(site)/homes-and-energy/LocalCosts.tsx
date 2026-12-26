"use client";

import { useState } from "react";
import Link from "@/components/IntentLink";
import { BudgetLink } from "@/components/property/BudgetLink";
import { councilTaxPath } from "@/lib/routeMap";

type Area = {
  slug: string;
  name: string;
  price: number | null;
  rent: number | null;
  rentalArea: string | null;
  bill: number;
};

const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";

export default function LocalCosts({ areas, periods }: {
  areas: Area[];
  periods: { price: string; rent: string; bill: string };
}) {
  const [slug, setSlug] = useState("");
  const area = areas.find(row => row.slug === slug);
  return (
    <section id="local-costs" className="scroll-mt-24 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-8">
      <div className="grid items-center gap-5 md:grid-cols-[1fr_minmax(280px,36%)]">
        <div>
          <h2 className="h3">What does it cost to live in your area?</h2>
          <p className="mt-2 text-[17px] leading-relaxed text-[var(--ink-2)]">
            Choose one of Scotland’s 32 councils to see house prices, private rent and a Band D bill.
          </p>
        </div>
        <label className="ui text-base font-semibold">
          Council area
          <select className="mt-2 block min-h-12 w-full rounded-lg border border-[var(--rule-strong)] bg-[var(--paper)] px-3 text-base text-[var(--ink)]"
            value={slug} onChange={event => setSlug(event.target.value)}>
            <option value="">Choose a council</option>
            {areas.map(row => <option value={row.slug} key={row.slug}>{row.name}</option>)}
          </select>
        </label>
      </div>
      <div aria-live="polite">
        {area && <>
          <dl className="mt-6 grid gap-5 border-t border-[var(--rule)] pt-5 sm:grid-cols-3">
            {[
              { label: "Average house price", value: area.price, period: periods.price },
              { label: "Average rent per month", value: area.rent, period: periods.rent },
              { label: "Band D bill per year", value: area.bill, period: periods.bill },
            ].map(row => (
              <div key={row.label}>
                <dt className="text-base font-medium">{row.label}</dt>
                <dd className="tnum mt-1 text-3xl font-semibold">{row.value == null ? "No figure" : pounds.format(row.value)}</dd>
                <dd className="mt-1 text-[15px] text-[var(--ink-2)]">{row.period}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-2)]">
            {area.rentalArea && `Rent covers the wider ${area.rentalArea} rental area. `}
            The full Band D bill includes water and waste water before discounts. We round to the nearest pound.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4 text-base">
            {area.price != null && <BudgetLink className={link} start={{ area: slug, price: Math.round(area.price) }}>Use this price in the buying calculator</BudgetLink>}
            <Link className={link} href={councilTaxPath(slug)}>See all council tax bands</Link>
            <Link className={link} href={`/areas/${slug}`}>{area.name} area guide</Link>
          </div>
        </>}
      </div>
    </section>
  );
}
