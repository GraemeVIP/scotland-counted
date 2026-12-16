"use client";

import { useState } from "react";
import Link from "@/components/IntentLink";
import { BAND_LETTERS } from "@/lib/data/councilTax";
import { sizes } from "@/lib/data/rentAreas";
import { councils } from "@/lib/data/councils";
import { budgetRanking, roundedPounds as gbp, pounds } from "@/lib/housing";
import s from "./guide.module.css";
import styles from "./budget.module.css";

const initial = { salary:"30000", otherSalary:"0", extraIncome:"0", monthlyCosts:"0", deposit:"20000", interest:"5", years:"25" };
type Input = keyof typeof initial;
const formLabels: Record<Input,string> = {
  salary:"Your yearly pay before tax (£)", otherSalary:"Second yearly pay before tax (£)",
  extraIncome:"Other monthly income after tax (£)", monthlyCosts:"Other monthly costs (£)",
  deposit:"Cash deposit (£)", interest:"Annual interest rate (%)", years:"Mortgage term in years",
};
type LocalFacts = Record<string,{crime: number | null; employment: number | null; unemployment: number | null}>;

export default function Affordability({facts}: {facts: LocalFacts}) {
  const [values,setValues] = useState(initial);
  const [base,setBase] = useState("");
  const [band,setBand] = useState("D");
  const [single,setSingle] = useState(false);
  const [size,setSize] = useState(2);
  const [buy,setBuy] = useState(false);
  const [focus,setFocus] = useState("");
  const keys: Input[] = ["salary","extraIncome","monthlyCosts"];
  if (!single) keys.push("otherSalary");
  if (buy) keys.push("deposit","interest","years");
  function limits(k: Input) {
    return k==="years" ? {min:1,max:50,step:1} : {min:0,max:k==="interest" ? 100 : 10000000,step:0.01};
  }
  const invalid = keys.find(k => {
    const n = Number(values[k]);
    return !values[k].trim() || !Number.isFinite(n) || n<limits(k).min || n>limits(k).max || (k==="years" && !Number.isInteger(n));
  });
  function field(key: Input) {
    return <label>{formLabels[key]}<input type="number" {...limits(key)} inputMode={key==="years" ? "numeric" : "decimal"} value={values[key]} aria-invalid={invalid===key}
      onChange={e=>setValues({...values,[key]:e.target.value})}/></label>;
  }
  const rows=budgetRanking({
    salary:+values.salary,otherSalary:+values.otherSalary,extraIncome:+values.extraIncome,monthlyCosts:+values.monthlyCosts,
    deposit:+values.deposit,interest:+values.interest,years:+values.years,single,band,buy,size
  });
  const current=rows.find(r=>r.slug===base);
  const selected=rows.find(r=>r.slug===focus) ?? rows[0];
  const stats=facts[selected.slug];
  const delta=(amount:number)=>Math.abs(amount)<0.005 ? "Same monthly cost" : gbp(Math.abs(amount))+(amount>0 ? " more left" : " less left");
  return <section id="budget" className={s.tool+" "+styles.outer} aria-label="Compare your housing budget" data-clarity-mask="true">
    <div className={styles.layout}>
      <div className={s.head}>
        <h2>Your household</h2>
        <p>Start with our example or enter your figures. They stay on this device.</p>
        <div className={styles.controls}>
          <label>Housing<select value={buy?"buy":"rent"} onChange={e=>setBuy(e.target.value==="buy")}>
            <option value="rent">Renting</option><option value="buy">Buying with a mortgage</option>
          </select></label>
          <label>Adults who count for council tax<select value={single?"one":"other"} onChange={e=>setSingle(e.target.value==="one")}>
            <option value="other">Two or more adults</option><option value="one">One adult with 25% discount</option>
          </select></label>
          {field("salary")}{!single && field("otherSalary")}
          {!buy ? <label>Home size<select value={size} onChange={e=>setSize(Number(e.target.value))}>
            {sizes.slice(1).map((label,i)=><option key={label} value={i+1}>{label}</option>)}
          </select></label> : <>
            {field("deposit")}{field("interest")}{field("years")}
            <p>We use the local average price across all home sizes. The rate is an example. Enter your own quote.</p>
          </>}
          <label>Council tax band<select value={band} onChange={e=>setBand(e.target.value)}>{BAND_LETTERS.map(b=><option key={b} value={b}>Band {b}</option>)}</select></label>
          {field("extraIncome")}{field("monthlyCosts")}
          <p>Include regular money coming in and costs such as food, travel, energy and childcare. Leave out rent, mortgage payments, council tax and water.</p>
          <label>Compare with where you live<select value={base} onChange={e=>setBase(e.target.value)}>
            <option value="">Choose an area</option>{councils.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select></label>
        </div>
      </div>
      <div className={s.body}>
        {invalid ? <p role="alert">Check {formLabels[invalid].toLowerCase()}. Enter {invalid==="years"?"a whole number":"a number"} from {limits(invalid).min} to {limits(invalid).max.toLocaleString("en-GB")}.</p> : <>
          <div className={s.eyebrow}>2026 comparison · Monthly estimates</div>
          <h2>What would you have left?</h2>
          <div className={s.answer} aria-live="polite">
            <strong className={s.big}>{gbp(Math.abs(rows[0].left))} {rows[0].left<0?"short":"left"} in {rows[0].name}</strong>
            <p>{rows.filter(r=>r.left>=0).length} of 32 areas fit the costs entered. {current && "Compared with "+current.name+" that’s "+delta(rows[0].left-current.left)+"."}</p>
          </div>
          <p>This is what remains after the costs shown. Allow for any household bills you haven’t included.</p>
          <div className={s.fields}><label>See a full breakdown<select value={focus} onChange={e=>setFocus(e.target.value)}>
            <option value="">Lowest cost area</option>{councils.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select></label></div>
          <div id="budget-detail" className={styles.breakdown}>
            <h3>{selected.name}</h3>
            <p>{buy ? "Average home " + gbp(selected.price) + " · Loan " + gbp(Math.max(0,selected.price-Number(values.deposit))) :
              selected.area + " rental area · " + sizes[size] + (selected.records<40 ? " · Only "+selected.records+" records. Treat with care." : "")}</p>
            {([["Income after tax and NI",selected.net],[buy?"Mortgage":"Rent",selected.housing],["Council tax",selected.tax],["Water and waste water",selected.water],["Other costs",+values.monthlyCosts],["Money left",selected.left]] as const).map(([title,v])=>
              <div key={title} className={s.line}>{title}<b>{pounds(Math.round(v*100)/100)}</b></div>)}
            <p>{stats.crime ?? "No figure for"} recorded crimes per 10,000 people · {stats.employment == null ? "Employment rate withheld by ONS" : stats.employment.toFixed(1)+"% of people aged 16 to 64 in work"} · {stats.unemployment == null ? "Unemployment figure unavailable" : stats.unemployment+"% unemployment"}.</p>
            <p><Link href={"/areas/"+selected.slug}>Read the local figures for {selected.name}</Link></p>
          </div>
        </>}
      </div>
    </div>
    {!invalid && <div className={s.body}>
      <h2>All 32 council areas, lowest cost first</h2>
      <p>Monthly figures rounded to the nearest pound. The bars show housing, council tax and water together. Choose a council name to see jobs, crime and the full monthly calculation above.</p>
      <ol className={styles.ranking}>{rows.map((r,index)=><li key={r.slug} data-base={r.slug===base}>
        <div className={s.line}>
          <a href="#budget-detail" onClick={()=>setFocus(r.slug)}>{index+1}. {r.name}</a>
          <strong>{gbp(Math.abs(r.left))} {r.left<0?"short":"left"}</strong>
        </div>
        <div className={s.track} aria-hidden="true"><div style={{width:(r.cost/rows[rows.length-1].cost*100)+"%"}}/></div>
        <div className={s.line}>
          <span>{buy?"Mortgage":"Rent"} {gbp(r.housing)} · Tax {gbp(r.tax)} · Water {gbp(r.water)}</span>
          <b>{gbp(r.cost)} total</b>
        </div>
        {!buy && r.records<40 && <p>Small rent sample · {r.records} records</p>}
        {current && <p>{r.slug===base ? "Your comparison area" : delta(r.left-current.left)+" than in "+current.name}</p>}
      </li>)}</ol>
    </div>}
  </section>;
}
