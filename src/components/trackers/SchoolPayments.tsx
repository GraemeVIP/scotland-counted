"use client";

import { useState } from "react";
import { councils } from "@/lib/data/councils";
import { holidays, schoolSupport, schoolTotal, type Holiday, type HolidayPayment } from "@/lib/data/schoolHolidayPayments";
import CouncilPicker, { useCouncilHash } from "./CouncilPicker";
import s from "./guide.module.css";

const cash = (v: number) => "£" + v.toFixed(2);
function rate(row?: HolidayPayment) {
  if (!row?.rates) return "Amount not verified";
  const [p, q] = row.rates;
  return p === q ? cash(p) + " per pupil" : cash(p) + " primary · " + cash(q) + " secondary";
}
export default function SchoolPayments() {
  const [slug, pick] = useCouncilHash("holiday-payments");
  const [holiday, setHoliday] = useState<Holiday>("Christmas 2026");
  const [primary, setPrimary] = useState("1");
  const [secondary, setSecondary] = useState("0");
  const council = councils.find(c => c.slug === slug);
  const local = schoolSupport[slug];
  const row = local?.breaks[holiday];
  const total = primary.trim() && secondary.trim() ? schoolTotal(row, Number(primary), Number(secondary)) : null;
  const published = councils.filter(c => schoolSupport[c.slug].breaks[holiday]?.when);
  const others = councils.filter(c => !schoolSupport[c.slug].breaks[holiday]?.when);
  return <section id="holiday-payments" className={s.tool} aria-labelledby="school-check-title">
    <div className={s.head}>
      <div className={s.eyebrow}>School holiday payments · Checked 16 December 2026</div>
      <h2 id="school-check-title">When will I get my school meal payment?</h2>
      <p>Choose the council that deals with your school meals. If your child gets a free lunch because of their age, you may still need to apply for holiday support.</p>
      <CouncilPicker value={slug} onPick={pick}/>
      <div className={s.fields}>
        <label>School holiday<select value={holiday} onChange={e => setHoliday(e.target.value as Holiday)}>
          {holidays.map(h => <option key={h}>{h}</option>)}
        </select></label>
      </div>
    </div>
    <div className={s.body}>
      {council && local && <>
        <div aria-live="polite">
          <h3>{council.name} · {holiday}</h3>
          <div className={s.answer}>
            <strong className={s.big}>{row?.when ?? "Payment date not verified"}</strong>
            <p><b>{rate(row)}</b></p>
            {row?.note && <p>{row.note}</p>}
          </div>
          <p>{local.note}</p>
          {!row?.when && <p>A missing date does not mean there is no help. Check the council’s latest notice before making plans.</p>}
        </div>
        {row?.rates && <>
          <p>How many children in your family qualify for holiday payments?</p>
          <div className={s.fields}>
            <label>Primary pupils<input type="number" min={0} max={99} value={primary} onChange={e => setPrimary(e.target.value)} /></label>
            <label>Secondary pupils<input type="number" min={0} max={99} value={secondary} onChange={e => setSecondary(e.target.value)} /></label>
          </div>
          <p aria-live="polite"><b>{total === null ? "Enter whole numbers from 0 to 99 and include at least one pupil." : "Family total for this break · " + cash(total)}</b></p>
        </>}
        <p><a href={local.apply}>Check the rules and apply in {council.name}</a>{local.apply !== local.guide && <> · <a href={local.guide}>Council notice</a></>}</p>
        <p>If a payment is late, check the council’s waiting time and the details on your award. Contact the school meals team through the council link above.</p>
      </>}
      <details key={slug || "all"} open={!slug}>
        <summary>Compare all 32 councils for {holiday}</summary>
        <p>{published.length ? "We found payment dates for " + published.length + " councils." : "We could not verify an exact payment date for this break yet."} Issue dates can be earlier than the day your bank shows the money. Select a council above to check deadlines and exceptions.</p>
        <ul className={s.list}>{[...published,...others].map(c => {
          const info = schoolSupport[c.slug];
          const term = info.breaks[holiday];
          return <li key={c.slug}><div className={s.line}><a href={info.guide}>{c.name}</a><span>{term?.when ?? "Date not verified"}</span></div>
            {term?.rates && <p>{rate(term)}</p>}{term?.note && <p>{term.note}</p>}</li>;
        })}</ul>
      </details>
    </div>
  </section>;
}
