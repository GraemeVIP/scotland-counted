"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collectionChange } from "@/lib/data/binChanges";
import { localRecycling } from "@/lib/data/localRecycling";
import { BinIcon } from "./BinArtwork";
import styles from "./bins.module.css";

function searchText(value:string) {
  return value.toLowerCase().replace(/\b(?:cardboard|boxes)\b/g,"card")
    .replace(/\b(?:tins?|cans?)\b/g,"can").replace(/\b(?:rubbish|refuse|non-recyclable)\b/g,"general")
    .replace(/\b(plastic|carton|bottle|bag|jar|pot|tray|tub)s\b/g,"$1").replace(/[^a-z0-9]+/g," ").trim();
}

export function BinSorting({slug}:{slug:string}) {
  const local=localRecycling[slug]!;
  const [query,setQuery]=useState("");
  const [notice,setNotice]=useState<ReturnType<typeof collectionChange>>(null);
  useEffect(()=>{
    const timer=window.setTimeout(()=>setNotice(collectionChange(slug)),0);
    return ()=>window.clearTimeout(timer);
  },[slug]);
  const words=searchText(query).split(" ").filter(Boolean);
  const matches=local.bins.filter(([colour,description])=>{
    const terms=searchText(colour+" "+description).split(" ");
    return words.every(word=>terms.some(term=>term.startsWith(word)));
  });
  return <section className={styles.sorting} aria-labelledby="sorting-title">
    {notice && <aside className={styles.festive}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v2m0 3h.01"/>
      </svg>
      <div><strong>{notice.title}</strong><p>{notice.detail}</p></div>
    </aside>}
    <div className={styles.sortTop}>
      <h2 id="sorting-title">What goes in each bin?</h2>
      <label><span className="sr-only">Filter the bin guide by item or colour</span>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
        </svg>
        <input type="search" placeholder="Try paper, cans or a colour" autoComplete="off" value={query} onChange={e=>setQuery(e.target.value)} maxLength={45}/>
      </label>
    </div>
    <p>{local.tip}</p>
    <div role="status" className="sr-only">{matches.length} matching entries</div>
    {matches.length ? <dl>
      {matches.map(([name,contents])=><div key={name} data-colour={name.toLowerCase().match(/grey|black|blue|green|brown|purple|burgundy|red|orange|white/)?.[0]??"neutral"}>
        <dt><span aria-hidden="true"><BinIcon name={name}/></span>{name}</dt>
        <dd>{contents}</dd>
      </div>)}
    </dl> : <p>That item isn’t listed. <button type="button" onClick={()=>setQuery("")}>See all bins</button></p>}
    <div className={styles.planner}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="3" width="26" height="34" rx="4"/><path d="M7 15h26m-21-7v3m0 9v7"/>
        <path d="m18 22 10-2 2 10-10 2Z" fill="var(--surface)"/><circle cx="23" cy="22" r="1"/>
      </svg>
      <Link className="btn btn-primary" href={"/local-guides?council="+slug+"&for=home"}>Make a fridge guide →</Link>
      <Link className="cta-link" href={"/local-guides?council="+slug}>All local guides</Link>
    </div>
    <details><summary>Missed bins, bulky items and sources</summary>
      <nav className={styles.serviceLinks} aria-label="Collection help">
        <a href={local.missed}>{local.missedLabel ?? "Report a missed bin"} <span aria-hidden="true">↗</span></a>
        <a href={local.uplift}>Book a bulky uplift <span aria-hidden="true">↗</span></a>
      </nav>
      <div className={styles.serviceLinks}>
        <a href={local.recycling}>{slug==="na-h-eileanan-siar" ? "Lewis and Harris guide" : "Council recycling guide"}{local.recycling.includes(".pdf")?" (PDF)":""} <span aria-hidden="true">↗</span></a>
        {local.more && <a href={local.more[1]}>{local.more[0]} <span aria-hidden="true">↗</span></a>}
      </div>
    </details>
  </section>;
}
