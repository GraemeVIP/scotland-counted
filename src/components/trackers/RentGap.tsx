"use client";

import { useState } from "react";
import Link from "@/components/IntentLink";
import { rentAreas, sizes } from "@/lib/data/rentAreas";
import { gapRanking, pounds, rentGap, rentalArea, roundedPounds } from "@/lib/housing";
import s from "./guide.module.css";

function SizePicker({ value, onChange, label }: {value: number; onChange: (i: number) => void; label: string}) {
  return <label>{label}<select value={value} onChange={e => onChange(Number(e.target.value))}>
    {sizes.map((size,i) => <option key={size} value={i}>{size}</option>)}
  </select></label>;
}

export function RentGap() {
  const [area, setArea] = useState("");
  const [size, setSize] = useState(2);
  const [input, setInput] = useState("");
  const [award, setAward] = useState("");
  const [weekly, setWeekly] = useState(false);
  const row = area ? rentalArea(area) : undefined;
  const cap = row?.cap[size];
  const rent = Math.round(Number(input) * (weekly ? 52 / 12 : 1) * 100) / 100;
  const result = cap === undefined || !input.trim() || rent <= 0 || rent > 1000000 ? null : rentGap(rent,cap,award.trim() ? Number(award) : undefined);
  return <section className={s.tool} id="rent-check" aria-labelledby="rent-title" data-clarity-mask="true">
    <div className={s.head}>
      <div className={s.eyebrow}>Private tenants · Universal Credit · April 2026 to March 2027</div>
      <h2 id="rent-title">How much of my rent will I have to find?</h2>
      <p>Use the bedroom rate you qualify for, even if your home has more rooms. If you’re single and under 35, you may only get the shared rate. <a href="https://lha-direct.voa.gov.uk/">Check your area and bedroom rate</a>.</p>
      <div className={s.fields}>
        <label>Rental area<select value={area} onChange={e => {setArea(e.target.value);setAward("");}}>
          <option value="">Choose your area</option>{rentAreas.map(r => <option key={r.area}>{r.area}</option>)}
        </select></label>
        <SizePicker value={size} onChange={i=>{setSize(i);setAward("");}} label="Your allowance rate"/>
        <label>Rent in pounds, excluding bills<input type="number" min="0" step="0.01" inputMode="decimal" value={input} placeholder="For example, 850" onChange={e=>setInput(e.target.value)}/></label>
        <label>How often?<select value={weekly ? "week" : "month"} onChange={e=>setWeekly(e.target.value==="week")}><option value="month">Monthly</option><option value="week">Weekly</option></select></label>
      </div>
      <div className={s.fields}><label>Monthly help towards rent (£), if you know it
        <input type="number" step="0.01" min={0} inputMode="decimal" placeholder="Leave blank to use the maximum" value={award} onChange={e=>setAward(e.target.value)}/>
      </label></div>
    </div>
    <div className={s.body}>
      <div aria-live="polite">
        {row && cap !== undefined ? <>
          <h3>{area} · {sizes[size]}</h3>
          <div className={s.stats}>
            <div>Monthly rent limit<strong className={s.big}>{pounds(cap)}</strong></div>
            <div>Local average rent<strong className={s.big}>{roundedPounds(row.mean[size])}</strong></div>
          </div>
          {row.records[size]<40 && <p>Only {row.records[size]} rent records here. Treat this average with care.</p>}
          {result ? <div className={s.answer}>
            <strong className={s.big}>{pounds(result.gap)} a month to find</strong>
            <p>{pounds(rent)} monthly rent less {pounds(result.paid)} {award.trim() ? "from the amount you entered" : "at most towards rent"}. That leaves {pounds(result.annual)} over 12 months at these rates.</p>
            <p>{award.trim() ? "This uses your own figure for housing support." : "Your actual payment can be lower. A zero gap here means the cap alone would not leave a shortfall."}</p>
          </div> : <p>{input && rent>0 && rent<=1000000 ? "Enter monthly housing help between £0 and " + pounds(Math.min(cap,rent)) + ", or leave it blank." : "Enter a rent above £0 to see your monthly and yearly gap."}</p>}
        </> : <p>Select a rental area to see the monthly cap. Edinburgh is in Lothian. West Lothian has its own rate.</p>}
      </div>
      <p>We multiply weekly rent by 52 and divide by 12. This checks the rent limit only. It doesn’t work out your full benefit award. <Link href="/blog/discretionary-housing-payment-scotland">See what help your council can give</Link>.</p>
    </div>
  </section>;
}

export function RentChart() {
  const [size,setSize] = useState(2);
  const [basis,setBasis] = useState<"mean"|"lower">("mean");
  const rows = gapRanking(size,basis);
  const count = rows.filter(r => r.gap > 0).length;
  return <section className={s.tool} aria-labelledby="rent-comparison">
    <div className={s.head}>
      <div className={s.eyebrow}>All 18 rental areas · Monthly amounts</div>
      <h2 id="rent-comparison">Where does the allowance fall short?</h2>
      <div className={s.fields}>
        <SizePicker value={size} onChange={setSize} label="Home size"/>
        <label>Which rents?<select value={basis} onChange={e=>setBasis(e.target.value as "mean"|"lower")}>
          <option value="mean">Average rent</option><option value="lower">Cheaper end, lower quarter</option>
        </select></label>
      </div>
      <p aria-live="polite"><b>{count} of 18 areas</b> have a {basis === "mean" ? "mean rent" : "lower quarter rent"} above the limit for {size===0 ? "a shared room" : sizes[size].toLowerCase()}. Longer bars mean a bigger monthly gap.</p>
    </div>
    <div className={s.body}>
      <p>The lower quarter is the point a quarter of the way up the list of rents, from cheapest to dearest. Amounts shown to the nearest pound.</p>
      <ol className={s.list}>{rows.map(r => <li key={r.area}>
        <div className={s.line}><b>{r.area}</b><strong>{r.gap > 0 ? roundedPounds(r.gap) + " short" : r.gap === 0 ? "Matches the limit" : roundedPounds(-r.gap) + " below the limit"}</strong></div>
        <div className={s.track} aria-hidden="true"><div style={{width: (100 * Math.max(0,r.gap) / rows[0].gap)+"%"}}/></div>
        <div className={s.line}><span>Rent {roundedPounds(r.rent)} · Limit {roundedPounds(r.cap[size])}</span><span>{r.records[size].toLocaleString("en-GB")} records{r.records[size] < 40 ? " · Small sample" : ""}</span></div>
      </li>)}</ol>
      <a download href="/data/scotland-rent-gaps-2026.csv">Download all 90 comparisons (CSV)</a>
    </div>
  </section>;
}
