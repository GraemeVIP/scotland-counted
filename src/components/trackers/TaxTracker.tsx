"use client";

import { useState } from "react";
import { councils } from "@/lib/data/councils";
import { BAND_LETTERS } from "@/lib/data/councilTax";
import { plans, taxScenario, type Plan } from "@/lib/data/councilPlans";
import CouncilPicker, { useCouncilHash } from "./CouncilPicker";
import s from "./guide.module.css";

const money = (v: number) => v.toLocaleString("en-GB", {style:"currency",currency:"GBP"});
function Evidence({ plan }: {plan: Plan}) {
  return <p><a href={plan.source}>Council information</a>{plan.extra && <> · <a href={plan.extra}>Supporting paper or timetable</a></>}</p>;
}
export default function TaxTracker() {
  const [slug, choose] = useCouncilHash("tax-plan");
  const [band, setBand] = useState("D");
  const [custom, setCustom] = useState("");
  const [filter, setFilter] = useState("All");
  const council = councils.find(c => c.slug === slug);
  const local = plans[slug];
  const valid = !custom || (Number.isFinite(Number(custom)) && Number(custom) >= -100 && Number(custom) <= 100);
  const pct = custom && valid ? Number(custom) : local?.rate;
  const estimate = local && taxScenario(slug,band,pct);
  const rows = councils.filter(c => filter==="All" || plans[c.slug].stage===filter);
  return <section className={s.tool} id="tax-plan" aria-labelledby="tax-title">
    <div className={s.head}>
      <div className={s.eyebrow}>All 32 councils · Checked 16 December 2026</div>
      <h2 id="tax-title">What could my council tax cost from April 2027?</h2>
      <p>{Object.values(plans).filter(p=>p.stage==="Confirmed").length} of 32 final rates verified for 2027/28. A planning figure is the number the council used for its sums. It can still change.</p>
      <CouncilPicker value={slug} onPick={choose} />
      <div className={s.fields}>
        <label>Band on your bill<select value={band} onChange={e=>setBand(e.target.value)}>{BAND_LETTERS.map(b=><option key={b} value={b}>Band {b}</option>)}</select></label>
        <label>Try your own change (%)<input type="number" step="any" min="-100" max="100" placeholder="Optional, for example 5" value={custom} onChange={e=>setCustom(e.target.value)}/></label>
      </div>
      {!valid && <p role="alert">Enter a change between minus 100% and 100%.</p>}
      <p>{custom && valid ? "Your example replaces the published figures below. Clear it to go back." : "If we have no percentage for an area, we leave the cost blank until you enter one."}</p>
    </div>
    <div className={s.body}>
      {council && local && estimate && <div aria-live="polite">
        <h3>{council.name} · Band {band}</h3>
        <p><b>{local.stage}{local.rate !== undefined && " · " + local.rate + "%"}</b>. {local.note}</p>
        <p>Budget meeting · {local.meeting ?? "Date not verified"}</p>
        <div className={s.answer}>
          {valid && estimate.rise !== null && estimate.future !== null ? <>
            <strong>{custom ? "Your example" : local.stage} · {pct}%</strong>
            <span className={s.big}>{estimate.rise===0 ? "No change to council tax" : money(Math.abs(estimate.rise/12)) + (estimate.rise < 0 ? " less" : " extra") + " a month"}</span>
            <p>Annual council tax would go from {money(estimate.current)} to {money(estimate.future)}. That’s a change of {money(estimate.rise)} a year.</p>
          </> : <><strong>No estimate yet</strong><p>This year’s council tax is {money(estimate.current)}. Enter a percentage to try an example.</p></>}
          <p>Water and waste water are separate. This year they add {money(estimate.water)} for an unmetered Band {band} home. We have left next year’s water charges out.</p>
        </div>
        <Evidence plan={local} />
      </div>}
      <details key={slug || "all"} open={!slug}>
        <summary>Compare all councils for Band {band}</summary>
        <div className={s.fields}><label>Show by status<select value={filter} onChange={e=>setFilter(e.target.value)}>
          {["All","Confirmed","Proposed","Planning figure","Example only","No rate verified"].map(stage=><option key={stage}>{stage}</option>)}
        </select></label></div>
        {rows.length === 0 && <p>No councils in this category at the last check.</p>}
        <p>Changes below are monthly averages over 12 months, before discounts and water. {custom && valid && "All amounts use your example of " + custom + "%."}</p>
        <ul className={s.list}>{rows.map(c=>{
          const plan=plans[c.slug];
          const {rise}=taxScenario(c.slug,band,custom ? valid ? Number(custom) : undefined : plan.rate);
          return <li key={c.slug}>
            <div className={s.line}><b>{c.name}</b><span className={s.badge}>{plan.stage}{plan.rate !== undefined && " · " + plan.rate + "%"}</span></div>
            <p><strong>{rise === null ? "No estimate" : (rise>0?"+":"")+money(rise/12)+" a month"}</strong> · {plan.meeting ?? "Meeting date not verified"}</p>
            <p>{plan.note}</p><Evidence plan={plan}/>
          </li>;
        })}</ul>
      </details>
      <p>Use the full bill before any discounts. Your instalments can differ if you pay over ten months. See <a href="https://www.scottishwater.co.uk/Help-and-Resources/Document-Hub/Your-Home/Charges">Scottish Water’s charges</a>.</p>
    </div>
  </section>;
}
