"use client";

import { countGuide } from "@/lib/toolCount";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { passDates, takeDates } from "@/lib/guides/collection";
import { binDate } from "@/lib/binSchedule";
import { binCouncil } from "@/lib/data/binCouncils";
import { parseRepresentativePostcode } from "@/lib/representatives";
import { OneOffCheck } from "./OneOffCheck";
import { HighlandPicker } from "./HighlandPicker";
import { CollectionPanel } from "./CollectionPanel";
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
  countGuide("bins", slug, "calendar");
  setTimeout(() => URL.revokeObjectURL(href),30000);
}

function Result({answer,slug,compact,reset}:{answer:Extract<LocalAnswer,{kind:"dates"}>;slug:string;compact:boolean;reset:()=>void}){
  const {days,links,note}=answer;
  const c = binCouncil(slug);
  if (days.length) return <CollectionPanel days={days} detail={note} links={links}
    guide={{href:"/local-guides?for=home&council="+slug,prepare:()=>passDates(slug,days)}}
    share={!compact && c.provider!=="council" ? <BinShare path={c.path} title={c.title} /> : undefined}
    save={()=>saveDates(days,slug)} change={reset} showAll={!compact}/>;
  return <section className={styles.usual}>
    <h3>{note ?? "Your collection calendar"}</h3>
    <p>Check the council calendar for holiday changes.</p>
    <div>{links.map(link=><a className="btn btn-primary" key={link.href} href={link.href} rel="noreferrer" target="_blank">{link.title} ↗</a>)}
      <button type="button" onClick={reset} className={styles.reset}>New search</button>
    </div>
  </section>;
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

type FinderProps={slug:string; postcode?:string; onDates?:(days:CollectionDay[])=>void; restore?:boolean};
export function CouncilFinder({slug, postcode, onDates, restore=false}: FinderProps) {
  const c = binCouncil(slug);
  const compact = !!postcode || !!onDates;
  const notify = useRef(onDates);
  useEffect(()=>{notify.current=onDates},[onDates]);
  const external = c.provider === "council";
  const address = c.provider === "stirling" || c.provider === "eastAyrshire";
  const highland=c.provider==="highland";
  const island = c.provider === "islands";
  const streetOnly = address || island || highland;
  const street = ["edinburgh","glasgow","eastDun","falkirk","moray","orkney","inverclyde"].includes(c.provider);
  const [query,setQuery] = useState(streetOnly ? "" : postcode ?? "");
  const [answer,setAnswer] = useState<LocalAnswer | null>(null);
  const [busy,setBusy] = useState(!!postcode && !streetOnly && !external);
  const [selected,setSelected] = useState<string[]>([]);
  const request = useRef<AbortController | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const label = island ? "Village or street" : address ? "House number and street" : streetOnly ? "Street name" : street ? "Postcode or street" : "Postcode";

  useEffect(()=>{
    notify.current?.(!busy && answer?.kind==="dates" ? answer.days : []);
  },[busy,answer]);
  useEffect(()=>{
    if(!restore || postcode)return;
    const timer=window.setTimeout(()=>{
      const days=takeDates(slug);
      if(days.length)setAnswer({kind:"dates",days,links:[]});
    },0);
    return ()=>window.clearTimeout(timer);
  },[restore,slug,postcode]);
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
    requestAnimationFrame(() => (onDates && !streetOnly ? document.getElementById("guide-postcode") : input.current)?.focus());
  }
  const different = answer?.kind === "council" && answer.slug !== slug ? binCouncil(answer.slug) : null;
  const once=process.env.NODE_ENV==="development" && (external||highland||c.provider==="dundee"||c.provider==="fife");
  if (onDates && external && !answer && !once) return null;
  if (onDates && !answer && !busy && !streetOnly && !external) return null;
  if (onDates && answer?.kind==="dates" && answer.days.length && !busy) return <div className={styles.guideResult}>
    <strong>{answer.days[0].bin}</strong><span>{binDate(answer.days[0].date,true)}</span>
    <button type="button" onClick={reset}>Change</button>
  </div>;
  if (external && !answer && once) return <div className={compact ? styles.homeSearch : styles.finder}>
    <OneOffCheck slug={slug} postcode={postcode} choose={setAnswer} fallback={!onDates ? <CouncilLink slug={slug} postcode={postcode}/> : undefined}/>
    {!compact && <BinShare path={c.path} title={c.title}/>}
  </div>;
  if (external && !answer) return compact ? <div className={styles.planner}>
    <Link className="btn btn-primary" href={c.path}>What goes in each bin?</Link>
    <Link className="cta-link" href={"/local-guides?council="+slug}>Printable local guides</Link>
  </div> : <div className={styles.finder}>
    <div className={styles.form}>
      <p className={styles.cardLabel}>Check your collection dates</p>
      <p className={styles.cardNote}>{c.name} publishes street dates on its own calendar. Open it below, or check what goes in each bin on this page.</p>
      <CouncilLink slug={slug} postcode={postcode}/>
    </div>
    <BinShare path={c.path} title={c.title}/>
  </div>;
  return <div className={compact ? styles.homeSearch : styles.finder} data-clarity-mask="true">
      {highland && (!answer||answer.kind==="error") && <>
        {once ? <>
          <OneOffCheck slug={slug} postcode={postcode} choose={setAnswer} fallback={<CouncilLink slug={slug} postcode={postcode}/>}/>
          <details className={styles.official}><summary>Or match your Highland PDF calendar</summary><HighlandPicker choose={setAnswer}/></details>
        </> : <>
          <HighlandPicker choose={setAnswer} fallback={<CouncilLink slug={slug} postcode={postcode}/>}/>
        </>}
      </>}
      {!highland && (!onDates || streetOnly) && !busy && (!answer || answer.kind==="error") && <form className={styles.form} onSubmit={e => {e.preventDefault(); void submit([]);}}>
        <label htmlFor={"bin-"+slug}>{label}</label>
        <div>
          <input id={"bin-"+slug} ref={input} autoComplete="off" spellCheck={false} required minLength={3} maxLength={street || streetOnly ? 55 : 10}
            placeholder={island ? "e.g. Balallan" : address ? "e.g. 1 King Street" : streetOnly ? "e.g. Princes Street" : "Enter your "+label.toLowerCase()} value={query}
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
        {compact ? <Link className="cta-link" href={different.path}>Check {different.name} dates →</Link> : <HomeBins slug={different.slug} postcode={query}/>}
      </div>}
      {!busy && answer?.kind==="dates" && <Result answer={answer} slug={slug} compact={compact} reset={reset}/>}
      {!busy && answer?.kind==="error" && once && !highland && <OneOffCheck slug={slug} postcode={query} choose={setAnswer}/>}
      {!busy && answer?.kind==="error" && <details className={styles.official}>
        <summary>More ways to check</summary>
        <CouncilLink slug={slug} postcode={parseRepresentativePostcode(query)?.formatted}/>
      </details>}
      {(busy || (answer && answer.kind!=="error" && answer.kind!=="dates")) && <button className={styles.reset} type="button" onClick={reset}>{busy ? "Cancel" : "New search"}</button>}
    {!compact && !(answer?.kind==="dates" && answer.days.length) && <BinShare path={c.path} title={c.title}/>}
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
    <div className={styles.homeHeading}><h3>Bin collections</h3>{c.provider!=="council" && <Link className="cta-link" href={c.path}>Bin guide →</Link>}</div>
    {c.provider==="ayrshire" ? <BinFinder compact postcode={postcode}/> : <CouncilFinder slug={slug} postcode={postcode}/>}
  </section>;
}
