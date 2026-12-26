"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  alerts, binDate, binPage, calendarFile, councilCalendar, handoffKey,
  type BinRequest, type BinResult, type Colour, type Schedule, type Street,
} from "@/lib/binSchedule";
import { BinShare } from "./BinShare";
import styles from "./bins.module.css";

const palette: Record<Colour,string> = { Blue:"#095aca", Grey:"#4c596b", Purple:"#79349b", Brown:"#884a20" };
const notes: Record<Colour,string> = {
  Blue:"Paper and cardboard", Purple:"Glass bottles, cans, cartons and plastic pots",
  Grey:"Rubbish you can’t recycle", Brown:"Food and garden waste",
};

function streetName(street:Street) {
  return [street.name,street.place].filter(Boolean).join(", ");
}

function Bin({ colour }: {colour:Colour}) {
  return <svg className={styles.bin} style={{color:palette[colour]}} viewBox="0 0 56 70" aria-hidden="true">
    <path d="M8 17h40l-4 43H12z" fill="currentColor" />
    <path d="M5 15h46M18 10h20l-2-4H20z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    <path d="m17 24 2 29m9-29v29m11-29-2 29" stroke="#fff" strokeOpacity=".36" strokeWidth="3" strokeLinecap="round" />
    <circle cx="16" cy="62" r="4" fill="#172940"/><circle cx="40" cy="62" r="4" fill="#172940"/>
  </svg>;
}

function downloadDates(schedule:Schedule) {
  const url=URL.createObjectURL(new Blob([calendarFile(schedule)],{type:"text/calendar;charset=utf-8"}));
  const a=document.createElement("a");
  a.href=url;
  a.download="north-ayrshire-bin-days.ics";
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}

function ScheduleCard({ schedule, compact, reset, fromHome }: { schedule:Schedule; compact:boolean; reset:()=>void; fromHome:boolean }) {
  const {street,days,arran}=schedule;
  const name=streetName(street);
  const path=binPage+"?street="+street.id;
  const first=days[0];
  const next=days.filter(d=>d.date===first.date);
  const guide="/local-guides?for=home&street="+street.id;
  function handoff(){
    // Never transfer an address, postcode or property identifier into a guide.
    try { sessionStorage.setItem(handoffKey,JSON.stringify({at:Date.now(),schedule})); } catch { /* Reload via street ID. */ }
  }
  if(compact)return <div className={styles.mini}>
    <strong>{name}</strong>
    <p>Next up · {next.map(d=>d.colour).join(" + ")} · {binDate(first.date)}</p>
    <div className={styles.links}><button type="button" onClick={reset}>Change</button>
      <Link href={path}>Full calendar</Link><button type="button" onClick={()=>downloadDates(schedule)}>Save dates</button>
      {fromHome && <Link href={guide} prefetch={false} onClick={handoff}>Make my fridge guide →</Link>}</div>
  </div>;
  return <section className={styles.results} aria-label="Your bin collections">
    <div className={styles.resultTitle}><h2>{name}</h2><button type="button" onClick={reset}>New search</button></div>
    <div className={styles.summary}>
      <div>
        <p className={styles.kicker}>Next collection · {binDate(first.date,true)}</p>
        <h3>{next.map(x=>x.colour).join(" and ")} {next.length>1?"bins":"bin"} out by 7am</h3>
        {next.map(d=><div key={d.colour} className={styles.highlight}>
          <Bin colour={d.colour}/><span>{arran && d.colour==="Blue"?"Paper, card, glass jars, cans, plastic pots and cartons":notes[d.colour]}</span>
        </div>)}
        {next.some(d=>d.moved)&&<p className={styles.notice}>Holiday collection date</p>}
      </div>
      <div className={styles.calendarLinks}>
        <button type="button" onClick={()=>downloadDates(schedule)}>Add dates to calendar</button>
      </div>
    </div>
    <BinShare path={path} title={"Bin days for "+name} street />
    <div className={styles.upcoming}>
      <div className={styles.resultTitle}><h3>Coming up</h3></div>
      <ol>{days.slice(next.length,next.length+6).map(day=><li key={day.colour+day.date}>
        <Bin colour={day.colour}/><div><strong>{day.colour} bin</strong><time dateTime={day.date}>{binDate(day.date)}</time>{day.moved&&<small>Holiday change</small>}</div>
      </li>)}</ol>
      <p>Calendar reminders cover the dates listed up to {new Date(schedule.until).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}. Check <a href={alerts}>council alerts</a> for late changes.</p>
    </div>
    <div className={styles.guide}>
      <div><h3>Put your dates on the fridge</h3><p>Get a free one page guide with your next bin dates, school breaks and useful numbers.</p></div>
      <Link href={guide} prefetch={false} onClick={handoff}>Make my guide →</Link>
    </div>
  </section>;
}

type Props = { compact?:boolean; initial?:BinResult; postcode?:string; allowHandoff?:boolean; onResult?:(result:Schedule|null)=>void };
export default function BinFinder({compact=false,initial,postcode,allowHandoff,onResult}:Props){
  const [value,setValue]=useState("");
  const [result,setResult]=useState<BinResult|null>(initial??null);
  const [busy,setBusy]=useState(false);
  const input=useRef<HTMLInputElement>(null);
  const live=useRef<AbortController|null>(null);
  const notify=useRef(onResult);
  useEffect(()=>{notify.current=onResult},[onResult]);
  useEffect(()=>{
    notify.current?.(result?.kind==="schedule"?result.schedule:null);
  },[result]);

  function stop(){
    live.current?.abort();live.current=null;
  }
  function reset(){
    stop();setBusy(false);setResult(null);setValue("");
    if(!compact&&location.search.includes("street="))history.replaceState(null,"",binPage);
    requestAnimationFrame(()=>input.current?.focus());
  }
  const search=useCallback(async (body:BinRequest) => {
    stop();
    const controller=new AbortController();
    live.current=controller;
    setBusy(true);setResult(null);
    try{
      const response=await fetch("/api/bin-days",{method:"POST",cache:"no-store",signal:controller.signal,
        headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      const answer:BinResult=await response.json();
      if(controller.signal.aborted)return;
      setResult(answer);
      if(answer.kind!=="error")setValue("");
      if(!compact){
        const road=answer.kind==="schedule"?answer.schedule.street:"street" in answer?answer.street:null;
        history.replaceState(null,"",road?binPage+"?street="+road.id:binPage);
      }
    }catch{
      if(!controller.signal.aborted)setResult({kind:"error",message:"The calendar didn’t load. Please try again."});
    }finally{
      if(!controller.signal.aborted)setBusy(false);
    }
  },[compact]);
  useEffect(()=>{
    if(!compact)return stop;
    const task=window.setTimeout(()=>{
    if(postcode)void search({query:postcode});
    else if(allowHandoff){
      const id=Number(new URLSearchParams(location.search).get("street"));
      if(Number.isSafeInteger(id)&&id>0){
        let restored=false;
        try {
          const raw=sessionStorage.getItem(handoffKey);
          sessionStorage.removeItem(handoffKey);
          if(raw){
            const {at,schedule}=JSON.parse(raw);
            if(schedule?.street?.id===id && Date.now()-at<60000 && Array.isArray(schedule.days) && schedule.days.length){
              restored=true;
              setResult({kind:"schedule",schedule});
            }
          }
        } catch { /* Use the public street lookup instead. */ }
        if(!restored)void search({street:id});
      }
    }
    },0);
    return ()=>{window.clearTimeout(task);stop()};
  },[compact,postcode,allowHandoff,search]);

  function submit(event:FormEvent){
    event.preventDefault();
    if(!value.trim()){input.current?.focus();return}
    void search({query:value.trim()});
  }
  return <div className={compact?styles.compact:styles.finder} data-clarity-mask="true">
    {(!result || result.kind==="error" || result.kind==="streets")&&<form className={styles.form} onSubmit={submit}>
      <label htmlFor="bin-search">{compact?"Find my bin days":"Enter a postcode or street"}</label>
      <div><input id="bin-search" ref={input} value={value} maxLength={75} autoComplete="off" spellCheck={false}
        placeholder={compact?"Postcode or street":"KA13 6SL or Main Street, Largs"} onChange={e=>{stop();setBusy(false);setValue(e.target.value);setResult(null)}}/>
        <button className={styles.primary} type="submit" disabled={busy}>{compact?"Find":"Find bin days"}</button></div>
    </form>}
    <div role="status" aria-live="polite">
      {busy&&<p>Checking North Ayrshire Council’s calendar…</p>}
      {result?.kind==="error"&&<p className={styles.error}>{result.message} <a href={councilCalendar}>Check with the council</a></p>}
    </div>
    {result?.kind==="streets"&&<div className={styles.match}>
      <label>Which street?
        <select value="" onChange={e=>{if(e.target.value)void search({street:Number(e.target.value)})}}>
          <option value="">Choose a street</option>
          {result.streets.map(s=><option key={s.id} value={s.id}>{streetName(s)}</option>)}
        </select>
      </label>{result.more&&<p>Enter more of the name to narrow the list.</p>}
    </div>}
    {result?.kind==="postcode"&&<div className={styles.match}>
      <label>{streetName(result.street)} has different rounds. Choose your postcode.
        <select value="" onChange={e=>{if(e.target.value)void search({street:result.street.id,query:e.target.value})}}>
          <option value="">Choose your postcode</option>
          {result.postcodes.map(code=><option key={code}>{code}</option>)}
        </select>
      </label>
    </div>}
    {result?.kind==="addresses"&&<div className={styles.match}>
      <label>Which home? Collection days vary here.
        <select value="" onChange={e=>{if(e.target.value) setResult({kind:"schedule",schedule:result.rounds[Number(e.target.value)]})}}>
          <option value="">Choose your address</option>
          {result.addresses.map((item,i)=><option key={i} value={item.round}>{item.label}</option>)}
        </select>
      </label>
    </div>}
    {result&&result.kind!=="schedule"&&result.kind!=="error"&&<button type="button" className={styles.reset} onClick={reset}>Start again</button>}
    {result?.kind==="schedule"&&<ScheduleCard fromHome={!onResult} schedule={result.schedule} compact={compact} reset={reset}/>}
    {!compact&&result?.kind!=="schedule"&&<BinShare path={binPage} title="North Ayrshire bin collection dates"/>}
    {compact&&!result&&!busy&&<Link href={binPage} className={styles.full}>View the bin calendar and share your street →</Link>}
  </div>
}
