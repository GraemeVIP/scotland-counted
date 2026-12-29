"use client";

import { useSyncExternalStore } from "react";
import { billPayments } from "@/lib/data/councilTax";

// Keep the choice across client-side navigation only. A fresh visit starts at full price.
let discounted = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function useSinglePerson() {
  return useSyncExternalStore(subscribe, () => discounted, () => false);
}

function setSinglePerson(value: boolean) {
  discounted = value;
  for (const listener of listeners) listener();
}

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export function DiscountOption() {
  const single = useSinglePerson();

  return (
    <div className="mb-4 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface-2)] px-4 py-3 sm:px-5">
      <label className="ui flex min-h-11 cursor-pointer items-center gap-3 text-[17px] font-semibold text-[var(--ink)]">
        <input
          type="checkbox"
          checked={single}
          onChange={(event) => setSinglePerson(event.target.checked)}
          className="size-5 shrink-0 cursor-pointer accent-[var(--brand)]"
        />
        Apply the 25% single person discount
      </label>
      <p role="status" className="text-[15px] leading-relaxed text-[var(--ink-2)]">
        {single
          ? "We’ve taken 25% off council tax, water and waste water."
          : "The full bill includes council tax, water and waste water."}{" "}
        Check your bill for the number of instalments. Your council may round individual payments.
      </p>
    </div>
  );
}

export function PaymentAmounts({ total, weekly = false }: { total: number; weekly?: boolean }) {
  const single = useSinglePerson();
  const bill = billPayments(total, single);
  return (
    <span className="grid grid-cols-2 gap-x-3 gap-y-2 text-left sm:grid-cols-3 sm:gap-x-6">
      <span className="col-span-2 flex flex-wrap items-baseline gap-x-2 sm:col-span-1 sm:block">
        <span className="ui text-[15px] font-medium text-[var(--ink-2)] sm:block">
          {single ? "Annual bill (25% off)" : "Annual bill"}
        </span>
        <span className="display-stat tnum text-[20px] text-[var(--ink)] sm:block">
          {money.format(bill.annual)}
        </span>
      </span>
      {([10, 12] as const).map((count) => (
        <span key={count}>
          <span className="ui block text-[15px] font-medium text-[var(--ink-2)]">{count} instalments</span>
          <span className="display-stat tnum text-[20px] text-[var(--brand)]">
            {money.format(count === 10 ? bill.ten : bill.twelve)}
          </span>{" "}
          <span className="ui text-[15px] text-[var(--ink-2)]">each</span>
        </span>
      ))}
      {(single || weekly) && (
        <span className="ui col-span-full flex flex-wrap gap-x-4 text-[15px] text-[var(--ink-2)]">
          {single && <span>You save {money.format(bill.saving)} a year</span>}
          {weekly && <span>Weekly average {money.format(bill.weekly)}</span>}
        </span>
      )}
    </span>
  );
}
