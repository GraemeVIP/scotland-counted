"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { binCouncil } from "@/lib/data/binCouncils";
import { parseRepresentativePostcode } from "@/lib/representatives";
import { binDate } from "@/lib/binSchedule";
import { localCalendar, type LocalAnswer, type CollectionDay } from "@/lib/councilDates";
import { BinShare } from "./BinShare";
import BinFinder from "./BinFinder";
import styles from "./bins.module.css";

function saveDates(days: CollectionDay[], slug: string) {
  const href = URL.createObjectURL(new Blob([localCalendar(days,slug)], {type:"text/calendar;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = href;
  link.download = slug+"-bin-dates.ics";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href),30000);
}

function Result({ answer, slug, compact }: { answer: Extract<LocalAnswer,{kind:"dates"}>; slug:string; compact:boolean }) {
  const {days,links,note} = answer;
  const first = days[0]?.date;
  const next = days.filter(day => day.date === first);
  const rest = days.slice(next.length, next.length + (compact ? 2 : 6));
  return <>
    <div className={compact ? styles.mini : styles.summary}>
      {first && <div>
        <p className={compact ? undefined : styles.kicker}>Next collection · {binDate(first,true)}</p>
        <h3>{next.map(day => day.bin).join(" + ")}</h3>
      </div>}
      {note && <div><h3>{note}</h3><p>Check the calendar for holiday changes.</p></div>}
      <div className={styles.calendarLinks}>
        {!!days.length && <button type="button" onClick={() => saveDates(days,slug)}>Save dates to calendar</button>}
        {links.map(link => <a key={link.href} href={link.href} rel="noreferrer" target="_blank">{link.title} ↗</a>)}
      </div>
    </div>
    {compact && rest.length > 0 && <details className={styles.later}>
      <summary>Next dates</summary>
      {rest.map(d => <p key={d.date+d.bin}>{binDate(d.date)} · {d.bin}</p>)}
    </details>}
    {!compact && rest.length > 0 && <div className={styles.upcoming}>
      <h3>Coming up</h3>
      <ol>{rest.map(day => <li key={day.bin+day.date}><div><strong>{day.bin}</strong><time dateTime={day.date}>{binDate(day.date)}</time></div></li>)}</ol>
    </div>}
  </>;
}

function CouncilLink({slug,postcode}: {slug:string;postcode?:string}) {
  const c = binCouncil(slug);
  const [copied,setCopied] = useState("");
  if (slug === "na-h-eileanan-siar") return <div className={styles.isles}>
    <a href={c.url+"/waste-recycling-collections-lewis-and-harris"}>Lewis and Harris ↗</a>
    <a href={c.url+"/waste-recycling-collections-uist-and-barra"}>Uist and Barra ↗</a>
  </div>;
  return <div className={styles.direct}>
    <a href={c.url} target="_blank" rel="noreferrer">Open the council’s bin calendar ↗</a>
    {postcode && <button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(postcode); setCopied("Postcode copied"); }
      catch { setCopied(postcode); }
    }}>{copied || "Copy postcode"}</button>}
  </div>;
}

export function CouncilFinder({slug, postcode}: {slug:string;postcode?:string}) {
  const c = binCouncil(slug);
  const compact = !!postcode;
  const external = c.provider === "council";
  const address = c.provider === "stirling" || c.provider === "eastAyrshire";
  const streetOnly = c.provider === "edinburgh" || address;
  const street = ["glasgow","eastDun","falkirk","moray","orkney"].includes(c.provider);
  const [query,setQuery] = useState(streetOnly ? "" : postcode ?? "");
  const [answer,setAnswer] = useState<LocalAnswer | null>(null);
  const [busy,setBusy] = useState(!!postcode && !streetOnly && !external);
  const [selected,setSelected] = useState<string[]>([]);
  const request = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const label = address ? "House number and street" : streetOnly ? "Street name" : street ? "Postcode or street" : "Postcode";

  useEffect(() => {
    if (!postcode || external || streetOnly) return;
    const controller = new AbortController();
    request.current = controller;
    void fetchDates(slug, postcode, [], controller).then(result => {
      if (!controller.signal.aborted) { setAnswer(result); setBusy(false); }
    });
    return () => controller.abort();
  }, [postcode,external,streetOnly,slug]);
  useEffect(() => () => request.current?.abort(), []);
  async function submit(choices: string[]) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setSelected(choices);
    setBusy(true);
    const result = await fetchDates(slug,query,choices,controller);
    if (!controller.signal.aborted) { setAnswer(result); setBusy(false); }
  }
  function reset() {
    request.current?.abort();
    setBusy(false); setAnswer(null); setSelected([]); setQuery("");
    requestAnimationFrame(() => input.current?.focus());
  }
  const different = answer?.kind === "council" && answer.slug !== slug ? binCouncil(answer.slug) : null;
  return <div className={compact ? styles.compact : styles.finder} data-clarity-mask="true">
    {external ? <div className={styles.form}>
      {compact && <p>{c.tip}</p>}
      <CouncilLink slug={slug} postcode={postcode}/>
    </div> : <>
      {!busy && (!answer || answer.kind==="error") && <form className={styles.form} onSubmit={e => {e.preventDefault(); void submit([]);}}>
        <label htmlFor={"bin-"+slug}>{label}</label>
        <div>
          <input id={"bin-"+slug} ref={input} autoComplete="off" spellCheck={false} required minLength={3} maxLength={street || streetOnly ? 55 : 10}
            placeholder={address ? "e.g. 1 King Street" : streetOnly ? "e.g. Princes Street" : "Enter your "+label.toLowerCase()} value={query}
            onChange={event => {setAnswer(null);setQuery(event.target.value);}}/>
          <button type="submit" className={styles.primary}>Find bin days</button>
        </div>
      </form>}
      <div role="status" aria-live="polite">
        {busy && <p>Checking the council calendar…</p>}
        {!busy && answer?.kind==="error" && <p className={styles.error}>{answer.message}</p>}
      </div>
      {!busy && answer?.kind === "choose" && <div className={styles.match}>
        <label>{answer.label}
          <select value="" onChange={event => { if(event.target.value) void submit([...selected,event.target.value]); }}>
            <option value="">Select from the list</option>
            {answer.choices.map(label => <option key={label}>{label}</option>)}
          </select>
        </label>
      </div>}
      {!busy && different && <div className={styles.match}><p>This postcode is in {different.name}.</p>
        {compact ? <Link href={different.path}>Check {different.name} dates →</Link> : <HomeBins slug={different.slug} postcode={query}/>}
      </div>}
      {!busy && answer?.kind==="dates" && <Result answer={answer} slug={slug} compact={compact}/>}
      {!busy && answer?.kind==="error" && <CouncilLink slug={slug} postcode={parseRepresentativePostcode(query)?.formatted}/>}
      {(busy || (answer && answer.kind!=="error")) && <button className={styles.reset} type="button" onClick={reset}>{busy ? "Cancel" : "New search"}</button>}
    </>}
    {!compact && <BinShare path={c.path} title={c.title}/>}
  </div>;
}

async function fetchDates(slug:string,query:string,selections:string[],controller:AbortController): Promise<LocalAnswer> {
  try {
    const response = await fetch("/api/council-bins", {method:"POST",cache:"no-store",signal:controller.signal,
      headers:{"Content-Type":"application/json"},body:JSON.stringify({slug,query,selections})});
    return await response.json();
  } catch { return {kind:"error", message:"The calendar didn’t load. Please try again."}; }
}

export function HomeBins({slug,postcode}:{slug:string;postcode:string}) {
  const c = binCouncil(slug);
  return <section className={styles.home} aria-label="Your bin collections">
    <div className={styles.resultTitle}><h3>Your bin collections</h3><Link href={c.path}>{c.title} →</Link></div>
    {c.provider==="ayrshire" ? <BinFinder compact postcode={postcode}/> : <CouncilFinder slug={slug} postcode={postcode}/>}
  </section>;
}
