"use client";

import { useState } from "react";
import { money, number } from "@/lib/electricity/engine";
import { regions, payments, ofgemUrl, type Region, type Payment } from "@/lib/electricity/rates";
import { compareElectricity } from "@/lib/winterCosts";
import { trackEvent } from "@/lib/analytics";
import s from "./tools.module.css";

const examples = {
  bill: ["Whole home", "Electricity used in 31 days (kWh)", 1, 250, 100000],
  heater: ["2 kW heater", "Hours each day at full power", 2 * 31, 2, 24],
  shower: ["8.5 kW electric shower", "Total minutes each day", 8.5 * 31 / 60, 10, 1440],
  dryer: ["Tumble dryer at 3.8 kWh a load", "Loads in 31 days", 3.8, 12, 500],
  oven: ["Oven averaging 1 kW", "Minutes each day", 31 / 60, 45, 1440],
} as const;
type Example = keyof typeof examples;
export default function PowerChange({ usage, area, method }: { usage?: number; area?: Region | ""; method?: Payment }) {
  const [region, setRegion] = useState<Region>(area || "south");
  const [payment, setPayment] = useState<Payment>(method || "debit");
  const [example, setExample] = useState<Example>("bill");
  const [amount, setAmount] = useState("250");
  const [, label, multiplier, , max] = examples[example];
  const whole = example === "bill";
  const kwh = usage ?? Number(amount) * multiplier;
  const valid = usage !== undefined || (amount.trim() !== "" && Number(amount) >= 0 && Number(amount) <= max);
  const result = valid ? compareElectricity(kwh, region, payment, whole) : null;
  return <section className={s.panel} id="january-cost" aria-labelledby="cost-heading">
    <h2 id="cost-heading">What changes on 1 January?</h2>
    <p>{usage === undefined ? "Try your own electricity use or pick one appliance. We compare the same 31 days of use at both prices." : "We’ve used the appliances you picked and your average daily use across the year. If you only run a heater in winter, a cold month can cost more."}</p>
    <div className={s.grid}>
      <label>Electricity region<select value={region} onChange={e => setRegion(e.target.value as Region)}>{Object.entries(regions).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>How you pay<select value={payment} onChange={e => setPayment(e.target.value as Payment)}>{Object.entries(payments).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      {usage === undefined && <>
        <label>What to compare<select value={example} onChange={e => {
          const key = e.target.value as Example;
          setExample(key); setAmount(String(examples[key][3])); trackEvent("electricity_comparison");
        }}>{Object.entries(examples).map(([k,v]) => <option key={k} value={k}>{v[0]}</option>)}</select></label>
        <label>{label}<input inputMode="decimal" type="number" min={0} max={max} step="any" value={amount} onChange={e => setAmount(e.target.value)}/></label>
      </>}
    </div>
    <div className={s.result} aria-live="polite">{result ? <>
      <strong>{money(Math.abs(result.change))} {result.change < 0 ? "less" : "more"} in January</strong>
      <div className={s.row}>December 2026 · {number(result.december.unit)}p per kWh <b>{money(result.december.total)}</b></div>
      <div className={s.row}>January 2027 · {number(result.january.unit)}p per kWh <b>{money(result.january.total)}</b></div>
      <p>{number(kwh)} kWh in each month. {whole ? "Includes the daily standing charge of " + number(result.december.standing) + "p in December and " + number(result.january.standing) + "p in January." : "We leave out the standing charge as you pay it even when this appliance is off."}</p>
    </> : "Enter a figure between 0 and " + max + "."}</div>
    <p>We use <a href={ofgemUrl}>Ofgem’s regional rates</a> for a standard variable tariff with one electricity price. Fixed deals and night rates can differ. Your supplier can tell you which region you’re in.</p>
  </section>;
}
