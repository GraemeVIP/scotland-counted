"use client";

import {useRef,useState,type ReactNode} from "react";
import {highlandCalendar,highlandRounds} from "@/lib/highlandRounds";
import type {LocalAnswer} from "@/lib/councilDates";
import styles from "./bins.module.css";

export function HighlandPicker({choose,fallback}:{choose:(value:LocalAnswer)=>void;fallback?:ReactNode}){
  const [error,setError]=useState("");
  const request=useRef(0);
  async function identify(file?:File){
    const version=++request.current;
    if(!file)return;
    setError("");
    try{
      if(file.size>3_000_000 || !file.name.toLowerCase().endsWith(".pdf"))throw Error();
      const hash=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
      const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
      if(request.current!==version)return;
      const hit=highlandRounds.find(r=>r.hash===hex);
      if(!hit)throw Error();
      choose(highlandCalendar(hit.code));
    } catch {
      if(request.current===version)setError("This file doesn’t match a published Highland calendar. Choose the reference printed on it instead.");
    }
  }
  return <div className={styles.form}>
    <label>Choose your calendar reference
      <select value="" onChange={e=>{request.current++;if(e.target.value)choose(highlandCalendar(e.target.value))}}>
        <option value="">Select the number at the foot of your Highland calendar</option>
        {highlandRounds.map(r=><option key={r.code} value={r.code}>{r.label}</option>)}
      </select>
    </label>
    <p className={styles.cardNote}>Or upload your Highland calendar PDF below. Your file stays on your device.</p>
    <input type="file" accept=".pdf,application/pdf" aria-label="Upload your Highland calendar PDF" onChange={e=>{const f=e.target.files?.[0];e.target.value="";void identify(f)}} />
    {error && <p className={styles.error} role="alert">{error}</p>}
    {fallback && <details className={styles.cardFallback}><summary>Don’t have the reference?</summary>{fallback}</details>}
  </div>;
}
