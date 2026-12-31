"use client";

import { ExplainText } from "@/components/Glossary";
import { useState } from "react";
import { communityCouncils } from "@/lib/casework/community";
import s from "./casework.module.css";

export default function CommunityFinder() {
  const [name, setName] = useState("");
  const council = communityCouncils.find(c => c.council === name);
  return <section id="apply" className={s.tool}>
    <h2 className="h2">Find your council’s application</h2>
    <p><ExplainText>Choose where you live or are moving to. On the Scottish Welfare Fund page, choose Community Care Grant.</ExplainText></p>
    <label className={s.choice}>Your council
      <select value={name} onChange={e => setName(e.target.value)}>
        <option value="">Select a council</option>
        {communityCouncils.map(c => <option key={c.council}>{c.council}</option>)}
      </select>
    </label>
    <div aria-live="polite">
      {council && <div className={s.result}>
        <h3 className="h3">{council.council}</h3>
        <p><ExplainText><strong>{council.awarded}%</strong> of decisions resulted in an award in 2025/26, compared with 53% across Scotland.</ExplainText></p>
        <p><ExplainText><strong>{council.onTime}%</strong> were decided within 15 working days from January to March 2026. The Scottish figure was 90%.</ExplainText></p>
        <a className="btn btn-primary" href={council.url}>Application and contact details ↗</a>
      </div>}
    </div>
    <details><summary>All 32 council application links</summary>
      <ul>{communityCouncils.map(c => <li key={c.council}><a href={c.url}>{c.council}</a></li>)}</ul>
    </details>
    <p><ExplainText>If you can’t get the form to work, use the <a href="https://www.mygov.scot/scottish-welfare-fund/community-care-grants">national council directory</a> or ask your council’s Scottish Welfare Fund team for help applying.</ExplainText></p>
  </section>;
}
