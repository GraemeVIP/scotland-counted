"use client";

import { ExplainText } from "@/components/Glossary";
import { useState } from "react";
import { monthlyGap } from "@/lib/casework/tools";
import s from "./casework.module.css";

export default function RentGap() {
  const [rent, setRent] = useState("");
  const [support, setSupport] = useState("");
  const [rentPeriod, setRentPeriod] = useState("12");
  const [supportPeriod, setSupportPeriod] = useState("12");
  const gap = monthlyGap(rent, rentPeriod, support, supportPeriod);
  const money = (n: number) => n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
  const periods = <><option value="12">Monthly</option><option value="52">Weekly</option><option value="26">Every two weeks</option><option value="13">Every four weeks</option></>;
  return <section className={s.tool} data-clarity-mask="true">
    <h2 className="h2">Check your monthly rent shortfall</h2>
    <p><ExplainText>Use the housing part of your award. If you don’t get help, enter zero. The figures stay on this device.</ExplainText></p>
    <div className="grid gap-x-4 sm:grid-cols-2">
      <label>Rent (£)<input type="number" inputMode="decimal" min="0" step="0.01" value={rent} onChange={e => setRent(e.target.value)} /></label>
      <label>How often is rent due?<select value={rentPeriod} onChange={e => setRentPeriod(e.target.value)}>{periods}</select></label>
      <label>Housing support (£)<input type="number" inputMode="decimal" min="0" step="0.01" value={support} onChange={e => setSupport(e.target.value)} /></label>
      <label>How often is it paid?<select value={supportPeriod} onChange={e => setSupportPeriod(e.target.value)}>{periods}</select></label>
    </div>
    <div aria-live="polite">
      {gap !== null ? <p className={s.result}><ExplainText>Average monthly shortfall <strong>{money(gap)}</strong>. {gap > 0 ? "Use this figure in your letter below. For a rent free week or a change in your award, check the actual period on your statement." : "There’s no gap on these figures. Check earlier arrears separately."}</ExplainText></p> : rent && support ? <p><ExplainText>Enter positive rent and a payment of zero or more, to the nearest penny.</ExplainText></p> : null}
    </div>
  </section>;
}
