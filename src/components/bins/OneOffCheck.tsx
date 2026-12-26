"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CheckResult } from "@/lib/singleBinLookup";
import type { LocalAnswer } from "@/lib/councilDates";
import { binDate } from "@/lib/binSchedule";
import styles from "./bins.module.css";

export function OneOffCheck({slug,postcode,choose,fallback}:{slug:string;postcode?:string;choose:(answer:LocalAnswer)=>void;fallback?:ReactNode}){
  const [code,setCode]=useState(postcode??"");
  const [entry,setEntry]=useState("");
  const [data,setData]=useState<CheckResult>();
  const [busy,setBusy]=useState(false);
  const controller=useRef<AbortController | null>(null);
  const timer=useRef<number|undefined>(undefined);
  const key=useRef("");
  useEffect(()=>()=>{controller.current?.abort();window.clearTimeout(timer.current);},[]);
  function reset(){
    controller.current?.abort();window.clearTimeout(timer.current);
    setBusy(false);setEntry("");setData(undefined);key.current="";
  }
  async function check(consent:boolean){
    if(!consent||busy)return;
    setBusy(true);
    const active=new AbortController();
    controller.current=active;
    const address=data?.kind==="entry";
    const continuation=data?.kind==="checking";
    if(!key.current)key.current=crypto.randomUUID();
    const started=Date.now();
    async function run(step:string,id?:string){
      try{
        const answer=await fetch("/api/bin-once",{method:"POST",cache:"no-store",signal:active.signal,
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({slug,postcode:code,consent,step,id,requestId:key.current,...(step==="lookup"?{[data?.kind==="entry"&&data.matches.length?"property_id":"property"]:entry}:{})})});
        const result:CheckResult=await answer.json();
        if(active.signal.aborted)return;
        setData(result);
        if(result.kind==="checking" && Date.now()-started<120000){
          timer.current=window.setTimeout(()=>void run("status",result.id),result.delay*1000);
          return;
        }
        if(result.kind==="confirmed" && result.canSave){
          choose({kind:"dates",days:result.days,note:result.note,links:[{title:"Council source",href:result.source}]});
        }
        setBusy(false);
      }catch{if(!active.signal.aborted){setBusy(false);setData({kind:"problem",message:"The date check didn’t finish. Please try later."});}}
    }
    await run(continuation?"status":address?"lookup":"discover",continuation?data.id:undefined);
  }
  if(data?.kind==="confirmed")return <section className={styles.match}>
    <h3>Collection information</h3><p>{data.note}</p>
    {data.days.slice(0,4).map(d=><p key={d.date+d.bin}>{d.bin} · {binDate(d.date,true)}</p>)}
    <a className="cta-link" href={data.source} rel="noreferrer" target="_blank">Council source ↗</a>
    <button className={styles.reset} type="button" onClick={reset}>New search</button>
  </section>;
  const address=data?.kind==="entry";
  return <form className={styles.form} data-clarity-mask="true" onSubmit={event=>{
    event.preventDefault();
    const button=(event.nativeEvent as SubmitEvent).submitter;
    void check(button instanceof HTMLButtonElement && button.value==="whenisbins");
  }}>
    {!busy && !data && <>
      <label htmlFor={"once-"+slug}>Postcode</label>
      <div>
        <input id={"once-"+slug} autoComplete="off" spellCheck={false} required value={code} maxLength={10} placeholder="Enter your postcode" onChange={e=>setCode(e.target.value)}/>
        <button type="submit" value="whenisbins" className={styles.primary}>Check with WhenIsBins</button>
      </div>
    </>}
    {!busy && address && <>
      {data.notice&&<p className={styles.cardNote}>{data.notice}</p>}
      <label htmlFor={"once-addr-"+slug}>{data.matches.length ? "Choose your address" : "House number or name, flat and street"}</label>
      <div>
        {data.matches.length ? <select id={"once-addr-"+slug} required value={entry} onChange={e=>setEntry(e.target.value)}>
          <option value="">Select your home</option>
          {data.matches.map(row=><option key={row.id} value={row.id}>{row.label}</option>)}
        </select> : <input id={"once-addr-"+slug} required autoComplete="off" maxLength={200} value={entry} onChange={e=>setEntry(e.target.value)}/>}
        <button type="submit" value="whenisbins" className={styles.primary}>Check with WhenIsBins</button>
      </div>
    </>}
    <div role="status" className={styles.onceStatus}>{busy?"Checking your collection dates…":data?.kind==="problem"?data.message:data?.kind==="checking"?"The same check is still in progress.":""}</div>
    {!busy && data?.kind==="checking" && <button type="submit" value="whenisbins" className={styles.primary}>Continue checking</button>}
    {(busy || data) && <button className={styles.reset} type="button" onClick={reset}>{busy?"Cancel":"Start over"}</button>}
    {fallback && !busy && !data && <details className={styles.cardFallback}><summary>Or check on the council website</summary>{fallback}</details>}
  </form>;
}
