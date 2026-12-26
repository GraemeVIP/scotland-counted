"use client";

import { CountAfterResult } from "@/components/NewsletterSignup";
import { useState, type ReactNode } from "react";
import { BudgetLink, useBudgetStart } from "./BudgetLink";
import Link from "@/components/IntentLink";
import { BAND_LETTERS, chargesFor } from "@/lib/data/councilTax";
import { COUNCIL_SEARCH_NAMES, councilTaxPath } from "@/lib/routeMap";
import { buyingExample, purchase, registration, repayment } from "@/lib/lbtt/purchase";
import type { BuyerType } from "@/lib/lbtt/engine";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const pennies = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const money = (n: number) => (Number.isInteger(n) ? gbp : pennies).format(n);
const input = "mt-1.5 block min-h-12 w-full min-w-0 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 text-[17px] font-semibold text-[var(--ink)]";
const grid = "grid gap-4 sm:grid-cols-2";
const panel = "grid items-start gap-6 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-4 text-[16px] sm:p-7 lg:grid-cols-[1.4fr_1fr]";
const dark = "rounded-[var(--r-m)] bg-[var(--deep)] p-5 text-white sm:p-6 lg:sticky lg:top-24";
const action = "mt-5 block rounded-[var(--r-s)] bg-white px-4 py-3 text-center text-[16px] font-semibold !text-[var(--deep)] no-underline hover:underline";
const two = (v: number) => Math.round(v * 100) / 100;

function Row({ label, value }: { label: string; value: number }) {
  return <div className="flex justify-between gap-3 border-b border-white/20 py-2.5">
    <dt className="text-white/90">{label}</dt><dd className="tnum m-0 break-words font-semibold">{money(value)}</dd>
  </div>;
}

function Total({ label, value }: { label: string; value: number }) {
  return <div className="mb-3">
    <p className="font-semibold text-white/90">{label}</p>
    <p className="tnum mt-1 break-words text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-tight">{money(value)}</p>
  </div>;
}

function cleanNumber(raw: string) {
  const value = raw.trim().replace(/^£/, "");
  return /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(value) ? value.replaceAll(",", "") : value;
}

function useFields<T extends Record<string, string>>(defaults: T) {
  const [fields, set] = useState(defaults);
  function field(key: keyof T, label: string, min = 0, max = 99999999, integer = false) {
    const raw = fields[key];
    const invalid = !valid(raw, min, max, integer);
    const errorId = `buying-error-${String(key)}`;
    return <label className="block min-w-0 font-medium">
      {label}
      <input className={input} inputMode={integer ? "numeric" : "decimal"} value={raw}
        aria-label={label} aria-describedby={invalid ? errorId : undefined} aria-invalid={invalid}
        onChange={e => set({ ...fields, [key]: cleanNumber(e.target.value) })} />
      {invalid && <span id={errorId} className="mt-1 block text-[15px] text-[var(--bad-text)]">Enter {integer ? "a whole number" : "a number"} from {min} to {max.toLocaleString("en-GB")}.</span>}
    </label>;
  }
  return { fields, field };
}

function valid(raw: string, min: number, max: number, integer: boolean) {
  return (integer ? /^\d+$/ : /^\d+(\.\d{0,2})?$/).test(raw) && +raw >= min && +raw <= max;
}

function Results({ children }: { children: ReactNode }) {
  return <aside className={dark} aria-live="polite">{children}</aside>;
}

const invalidMessage = <p>Check the highlighted amounts to see your estimate.</p>;

export function BuyingCosts() {
  const start = useBudgetStart();
  const initialPrice = String(start.price ?? buyingExample.price);
  // A price carried over from another page has no valuation yet, so match it. Otherwise open on the worked example.
  const initialValue = String(start.price ?? buyingExample.value);
  const initialDeposit = String(start.deposit ?? buyingExample.deposit);
  const [buyer, setBuyer] = useState<BuyerType>(start.buyer ?? "standard");
  const [area, setArea] = useState(start.area ?? "");
  const [band, setBand] = useState(start.band ?? "D");
  const [cash, setCash] = useState(+initialDeposit === 100);
  const { fields: f, field } = useFields({
    price: initialPrice, value: initialValue, deposit: +initialDeposit === 100 ? "10" : initialDeposit, interest: "5", years: "25",
    legal: String(start.legal ?? buyingExample.legal), outlays: String(start.outlays ?? buyingExample.outlays), extras: "0", moving: String(buyingExample.moving), mortgage: "0", bills: "0", ...start.budget,
  });
  const ok = valid(f.price, 1, 99999999, true) && valid(f.value, 1, 99999999, true)
    && [f.legal, f.outlays, f.extras, f.moving, f.bills].every(x => valid(x, 0, 99999999, false))
    && (cash || (valid(f.deposit, 0, 99.99, false) && valid(f.interest, 0, 100, false)
      && valid(f.years, 1, 50, true) && valid(f.mortgage, 0, 99999999, false)));
  const r = purchase(ok ? +f.price : 0, ok ? +f.value : 0, cash || !ok ? 100 : +f.deposit, buyer);
  const monthly = cash || !ok ? 0 : repayment(r.loan, +f.interest, +f.years);
  const local = area ? chargesFor(area)?.find(x => x.band === band) : null;
  const upfront = r.upfront + +f.legal + +f.outlays + +f.extras + +f.moving + (cash ? 0 : +f.mortgage);


  return <div className={panel}>
    <div className="min-w-0 space-y-5">
      <h2 className="h3">Your offer and mortgage</h2>
      <p>{start.area && !start.budget ? `We’ve used the average house price in ${COUNCIL_SEARCH_NAMES[start.area]} and Band D as an example. ` : start.price ? "Change any figure to match your purchase. " : "This starts with an offer £20,000 above the valuation. Change any figure to match your purchase. "}
        Enter the same amount twice if the price matches the valuation.</p>
      <div className={grid}>
        {field("price", "Your offer (£)", 1, 99999999, true)}
        {field("value", "Property valuation (£)", 1, 99999999, true)}
      </div>
      <label className="block">Which applies to you?
        <select className={input} value={buyer} onChange={e => setBuyer(e.target.value as BuyerType)}>
          <option value="standard">Standard LBTT</option>
          <option value="first-time">I qualify for first time buyer relief</option>
          <option value="additional">I have to pay the 8% supplement</option>
        </select>
      </label>
      <label className="flex items-center gap-3"><input type="checkbox" className="size-5" checked={cash} onChange={e => setCash(e.target.checked)} /> I’m buying without a mortgage</label>
      {!cash && <div className={grid}>
        {field("deposit", "Deposit (%)", 0, 99.99)}
        {field("interest", "Annual interest (%)", 0, 100)}
        {field("years", "Mortgage term (years)", 1, 50, true)}
        {field("mortgage", "Mortgage fees paid upfront (£)")}
      </div>}
      <h3 className="border-t border-[var(--rule)] pt-5 text-xl font-semibold">Other costs</h3>
      <p>Use your own quotes. Leave out registration and tax as we add those separately.</p>
      <div className={grid}>
        {field("legal", "Solicitor fee with VAT (£)")}
        {field("outlays", "Solicitor’s other outlays (£)")}
        {field("extras", "Other upfront costs (£)")}
        {field("moving", "Moving costs (£)")}
        {field("bills", "Other monthly bills (£)")}
        <label>Council area<select className={input} value={area} onChange={e => setArea(e.target.value)}>
          <option value="">Leave out council tax</option>
          {Object.entries(COUNCIL_SEARCH_NAMES).map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
        </select></label>
        {area && <label>Council tax band<select className={input} value={band} onChange={e => setBand(e.target.value)}>
          {BAND_LETTERS.map(b => <option key={b}>{b}</option>)}
        </select></label>}
      </div>
      <Link className="underline" href={area ? councilTaxPath(area) : "/check-council-tax-band"}>{area ? "See charges for every band in " + COUNCIL_SEARCH_NAMES[area] : "Check your council tax band"}</Link>
    </div>
    <Results>{!ok ? invalidMessage : <>
      <Total label="Cash needed upfront" value={upfront} />
      <dl>
        {cash ? <Row label="Purchase price" value={+f.price} /> : <>
          <Row label="Deposit" value={r.deposit} />
          <Row label="Extra cash above valuation" value={r.gap} />
        </>}
        <Row label="LBTT before supplement" value={r.tax.baseTax} />
        {buyer === "additional" && <Row label="Additional Dwelling Supplement" value={r.tax.adsTax} />}
        <Row label="Title and mortgage registration" value={r.title + r.security} />
        <Row label="Solicitor with VAT and outlays" value={+f.legal + +f.outlays} />
        <Row label="Moving and other fees" value={+f.extras + +f.moving + (cash ? 0 : +f.mortgage)} />
      </dl>
      <div className="mt-6"><Total label="Monthly cost of the items below" value={monthly + (local?.total ?? 0) / 12 + +f.bills} /></div>
      <dl>
        {!cash && <Row label={`Repayment on ${money(r.loan)}`} value={monthly} />}
        {local && <Row label={`Band ${band} including water`} value={local.total / 12} />}
        <Row label="Other monthly bills" value={+f.bills} />
      </dl>
      <p className="mt-4 text-[15px]">{local ? "Full 2026/27 council tax and unmetered water charges spread over 12 months." : "Council tax and water are excluded. Choose a council to add them."}</p>
      <BudgetLink compare className={action} start={{
        price: +f.price, deposit: cash ? 100 : +f.deposit, buyer, area, band, legal: +f.legal, outlays: +f.outlays,
        budget: { value: f.value, interest: f.interest, years: f.years, extras: f.extras, moving: f.moving, mortgage: f.mortgage, bills: f.bills },
      }}>Compare solicitor quotes →</BudgetLink>
    </>}</Results>
    {ok && <CountAfterResult />}
  </div>;
}

export function QuoteComparison() {
  const start = useBudgetStart();
  const { fields: f, field } = useFields({
    price: String(start.price ?? 200000), value: start.budget?.value ?? "200000",
    a: String(start.legal ?? 895), b: "950", extraA: String(start.outlays ?? 150), extraB: "50",
  });
  const [mortgage, setMortgage] = useState(start.deposit !== 100);
  const [vatA, setVatA] = useState(start.legal != null);
  const [vatB, setVatB] = useState(false);
  const ok = valid(f.price, 1, 99999999, true) && valid(f.value, 1, 99999999, true) && [f.a, f.b, f.extraA, f.extraB].every(x => valid(x, 0, 99999999, false));
  const { title, security } = registration(ok ? +f.price : 0, ok ? +f.value : 0, mortgage);
  const a = two(+f.a * (vatA ? 1 : 1.2) + +f.extraA + title + security);
  const b = two(+f.b * (vatB ? 1 : 1.2) + +f.extraB + title + security);

  return <div className={panel}>
    <div className="min-w-0 space-y-5">
      <h2 className="h3">Compare two conveyancing quotes</h2>
      <p>Replace the examples with your quotes. Put any extra charges, including VAT where due, in outlays. Leave out LBTT and registration.</p>
      {start.budget && <p>Quote A uses your budget figures. Quote B is an example until you change it.</p>}
      {field("price", "Purchase price (£)", 1, 99999999, true)}
      {field("value", "Property valuation (£)", 1, 99999999, true)}
      <label className="flex items-center gap-3"><input type="checkbox" className="size-5" checked={mortgage} onChange={e => setMortgage(e.target.checked)} /> Register a mortgage</label>
      <div className={grid}>
        {(["A", "B"] as const).map(letter => <fieldset key={letter} className="min-w-0 space-y-4">
          <legend className="mb-2 text-xl font-semibold">Quote {letter}</legend>
          {field(letter === "A" ? "a" : "b", "Legal fee (£)")}
          <label className="flex items-center gap-2"><input className="size-5" type="checkbox" checked={letter === "A" ? vatA : vatB}
            onChange={e => (letter === "A" ? setVatA : setVatB)(e.target.checked)} /> VAT included</label>
          {field(letter === "A" ? "extraA" : "extraB", "Other outlays (£)")}
        </fieldset>)}
      </div>
    </div>
    <Results>{!ok ? invalidMessage : <>
      <Total label={a === b ? "Both quotes cost the same" : `Quote ${a < b ? "A" : "B"} costs less by`} value={Math.abs(a - b)} />
      <dl>
        <Row label="Quote A with outlays" value={a} />
        <Row label="Quote B with outlays" value={b} />
      </dl>
      <p className="mt-5 font-semibold">Included in each total</p>
      <dl>
        <Row label="Title registration" value={title} />
        <Row label="Mortgage registration" value={security} />
      </dl>
      <p className="mt-4">We add 20% to any legal fee that excludes VAT. Both totals exclude purchase tax.</p>
      {(["A", "B"] as const).map(letter => (
        <BudgetLink key={letter} className={action} start={{
          ...start, price: +f.price, deposit: mortgage ? (start.deposit === 100 ? 10 : start.deposit) : 100,
          budget: { interest: "5", years: "25", extras: "0", moving: "500", mortgage: "0", bills: "0", ...start.budget, value: f.value },
          legal: letter === "A" ? two(+f.a * (vatA ? 1 : 1.2)) : two(+f.b * (vatB ? 1 : 1.2)),
          outlays: letter === "A" ? +f.extraA : +f.extraB,
        }}>Budget with quote {letter} →</BudgetLink>
      ))}
    </>}</Results>
  </div>;
}

export function BuyerScenario({ first }: { first: boolean }) {
  const { fields: f, field } = useFields({ price: "200000", deposit: "10" });
  const [eligible, setEligible] = useState(true);
  const buyer = eligible ? (first ? "first-time" : "additional") : "standard";
  const ok = valid(f.price, 1, 99999999, true) && valid(f.deposit, 0, 100, false);
  const r = purchase(ok ? +f.price : 0, ok ? +f.price : 0, ok ? +f.deposit : 0, buyer);

  return <div className={panel}>
    <div className="min-w-0 space-y-5">
      <h2 className="h3">{first ? "Your deposit and tax relief" : "Your bill with and without ADS"}</h2>
      <div className={grid}>
        {field("price", "Purchase price (£)", 1, 99999999, true)}
        {field("deposit", "Deposit (%)", 0, 100)}
      </div>
      <label className="flex items-start gap-3 font-semibold">
        <input type="checkbox" className="mt-0.5 size-5 shrink-0" checked={eligible} onChange={e => setEligible(e.target.checked)} />
        {first ? "All buyers qualify for first time buyer relief" : "The Additional Dwelling Supplement applies"}
      </label>
      <p>{first ? "Untick the box to see the ordinary bill if someone buying with you has owned a home before." : "Untick the box to compare with a purchase where no supplement is due."}</p>
      <p>We assume the lender accepts the full price. If you’re paying more than the valuation, use the full buying calculator below.</p>
    </div>
    <Results>{!ok ? invalidMessage : <>
      <Total label="Total purchase tax" value={r.tax.totalTax} />
      <dl>
        <Row label={first ? "LBTT before relief" : "Ordinary LBTT"} value={r.tax.baseTax + r.tax.ftbSaving} />
        {first ? <Row label="Tax saved" value={r.tax.ftbSaving} /> : <Row label="Extra tax (ADS)" value={r.tax.adsTax} />}
        <Row label="Deposit" value={r.deposit} />
        <Row label="Deposit and tax before fees" value={r.deposit + r.tax.totalTax} />
      </dl>
      <BudgetLink className={action} start={{ price: r.tax.price, buyer, deposit: +f.deposit }}>Add fees and monthly bills →</BudgetLink>
    </>}</Results>
  </div>;
}
