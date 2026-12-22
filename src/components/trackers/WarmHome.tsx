"use client";

import { CountAfterResult } from "@/components/NewsletterSignup";
import { useState } from "react";
import { suppliers, type Supplier } from "@/lib/data/warmHome";
import s from "./guide.module.css";

function SupplierLink({ supplier }: { supplier: Supplier }) {
  return <a href={supplier.url}>{supplier.url.startsWith("https://www.gov.uk") ? "Check the government supplier list" :
    supplier.status === "Open" ? "Apply through " + (supplier.name === "EnergyCoop" ? "Octopus Energy" : supplier.name) : "Check " + supplier.name + " guidance"}</a>;
}

export default function WarmHome() {
  const [name, setName] = useState("");
  const [route, setRoute] = useState("unsure");
  const supplier = suppliers.find(item => item.name === name);
  const automatic = route === "auto";
  return <><section id="supplier-check" className={s.tool} aria-labelledby="supplier-title">
    <div className={s.head}>
      <div className={s.eyebrow}>Scotland · Winter 2026/27 · Checked 16 December</div>
      <h2 id="supplier-title">Can I still apply for the £150?</h2>
      <p>Check the name on your electricity bill. We show when a supplier is taking applications. An automatic award follows different rules.</p>
      <div className={s.fields} data-clarity-mask="true">
        <label>Electricity supplier<select value={name} onChange={e => setName(e.target.value)}>
          <option value="">Choose a supplier</option>
          {suppliers.map(item => <option key={item.name}>{item.name}</option>)}
        </select></label>
        <label>Which applies to you?<select value={route} onChange={e => setRoute(e.target.value)}>
          <option value="unsure">I’m not sure</option>
          <option value="auto">I expect an automatic award</option>
          <option value="apply">I need to apply</option>
          <option value="sent">I’ve applied to my supplier</option>
        </select></label>
      </div>
    </div>
    <div className={s.body}>
      <div aria-live="polite">
        {route === "unsure" && <p><a href="#who-qualifies">Check the two routes</a> before applying. If you qualify automatically you normally get a letter and do not need the supplier form.</p>}
        {automatic ? <div className={s.answer}>
          <strong className={s.big}>Automatic award · Core Group</strong>
          <p>Check your letter. If it asks for more details, call by 26 February 2027. If you think you qualify and still have no letter by early January, call <a href="tel:08000309322">0800 030 9322</a> before 26 February.</p>
          <p>The supplier you had on 23 August 2026 normally applies the discount by 31 March 2027. A closed application window does not cancel this route.</p>
        </div> : route === "sent" ? <div className={s.answer}>
          <strong className={s.big}>Check with {supplier?.name ?? "your supplier"}</strong>
          <p>Keep your reference and check your inbox for requests for evidence. You won’t get a government letter for a supplier application. If you’re approved, check your bill, meter or voucher by 31 March 2027.</p>
          {supplier && <p>{supplier.how} <a href={supplier.url}>Check the scheme details</a>.</p>}
        </div> : supplier && <div className={s.answer}>
          <div className={s.line}><h3>{supplier.name}</h3><span className={s.badge} data-status={supplier.status}>{supplier.status}</span></div>
          <p>{supplier.how}</p>
          {supplier.status === "Open" && <p>No firm closing date verified. Apply early as funding is limited. Stay with the supplier until you receive the credit.</p>}
          <p><SupplierLink supplier={supplier}/></p>
        </div>}
      </div>
      <details key={name || route} open={!name && !automatic && route !== "sent"}>
        <summary>Scottish applications across all 24 supplier names</summary>
        <p>These checks cover the Broader Group only. Some brands share an application form. Where sources differ or the year is unclear, check with the supplier.</p>
        <ul className={s.list}>{suppliers.map(item => <li key={item.name}>
          <div className={s.line}><b>{item.name}</b><span className={s.badge} data-status={item.status}>{item.status}</span></div>
          <p>{item.how} <SupplierLink supplier={item}/></p>
        </li>)}</ul>
      </details>
      <p><a href="https://www.gov.uk/the-warm-home-discount-scheme/energy-suppliers">GOV.UK supplier list</a> · <a href="https://www.changeworks.org.uk/energy-advice/financial-support/warm-home-discount/">Changeworks application updates</a></p>
    </div>
  </section>
    {(supplier || automatic || route === "sent") && <CountAfterResult />}
  </>;
}
