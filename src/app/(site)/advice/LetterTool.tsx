"use client";

import { ExplainText } from "@/components/Glossary";
import { useRef, useState } from "react";
import type { Scenario } from "@/lib/casework/guides";
import { buildDraft, checkDate, dampDates, displayDay } from "@/lib/casework/tools";
import { countTool } from "@/lib/toolCount";
import s from "./casework.module.css";

const todayUK = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });

function Due({ day, label }: { day: string; label: string }) {
  const today = todayUK();
  return <p><ExplainText>{label} <strong>{displayDay(day)}</strong>. {day < today ? "This date has passed. Act now and explain any delay." : day === today ? "That’s today." : ""}</ExplainText></p>;
}

function DampCheck({ social, onStart }: { social: boolean; onStart: () => void }) {
  const [known, setKnown] = useState("");
  const [end, setEnd] = useState("");
  const [needed, setNeeded] = useState("unknown");
  const [started, setStarted] = useState("");
  const today = todayUK();
  const dates = dampDates(known, end, today);
  const finish = started && end && dates && social && needed === "yes"
    ? checkDate(started, { workingDays: 20 }, today, end) : null;
  return <div className={s.inputs}>
    <label>When did your landlord first know?
      <input type="date" min="2026-10-06" max={today} value={known} onChange={e => { onStart(); setKnown(e.target.value); }} />
    </label>
    {known && <label>When did the investigation finish? <span>Leave blank if it hasn’t.</span>
      <input type="date" min={known} max={today} value={end} onChange={e => { setEnd(e.target.value); setStarted(""); setNeeded("unknown"); }} />
    </label>}
    {known && end && <label>Did the report say repairs were needed?
      <select value={needed} onChange={e => setNeeded(e.target.value)}>
        <option value="unknown">I’m not sure</option><option value="yes">Yes</option><option value="no">No</option>
      </select>
    </label>}
    {known && end && social && needed === "yes" && <label>When did repairs start? <span>Leave blank if still waiting.</span>
      <input type="date" min={end} max={today} value={started} onChange={e => setStarted(e.target.value)} />
    </label>}
    <div aria-live="polite">
      {known && (!dates ? <p><ExplainText>Check the dates are in order, from 6 October 2026 to today. Earlier reports need individual advice.</ExplainText></p> :
        <div className={s.result}>
          <p><ExplainText>Investigation due by <strong>{displayDay(dates.investigation)}</strong>. {end ? (end > dates.investigation ? "It finished after the usual deadline." : "It finished within the usual time.") : today > dates.investigation ? "If you’re still waiting, ask for a written explanation now." : ""}</ExplainText></p>
          {dates.summary && <p><ExplainText>Written summary due by <strong>{displayDay(dates.summary)}</strong>.</ExplainText></p>}
          {dates.start && needed === "yes" && <p><ExplainText>Qualifying repairs should start by <strong>{displayDay(dates.start)}</strong>. {social && started && started > dates.start ? "Check why the work started late." : ""}</ExplainText></p>}
          {dates.start && needed === "yes" && social && started && <p><ExplainText>{finish ? <>Usual completion date <strong>{displayDay(finish)}</strong>.</> : "Check that the repair start date is between the investigation and today."}</ExplainText></p>}
          {dates.summary && needed !== "yes" && <p><ExplainText>If the findings don’t explain how the problem will be dealt with, ask for reasons and provide any new evidence.</ExplainText></p>}
          <p><ExplainText>These are the usual dates. Check any written notice explaining a delay beyond the landlord’s control.</ExplainText></p>
        </div>)}
    </div>
  </div>;
}

function Draft({ route, damp, start, finish }: { route: Scenario; damp: boolean; start: () => void; finish: () => void }) {
  const [date, setDate] = useState("");
  const [detail, setDetail] = useState("");
  const [request, setRequest] = useState(route.request);
  const [message, setMessage] = useState("");
  const text = useRef<HTMLTextAreaElement>(null);
  const today = todayUK();
  const due = route.date && checkDate(date, route.date[1], today, "workingDays" in route.date[1] ? "2026-01-01" : "1900-01-01");
  const draft = buildDraft(route, due ? date : "", detail, request);
  function save() {
    const url = URL.createObjectURL(new Blob([draft], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    finish();
    setMessage("Download requested. Keep the file somewhere private.");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setMessage("Copied. Check the wording and add your reference before sending.");
      finish();
    } catch {
      text.current?.focus();
      text.current?.select();
      setMessage("Select Copy on your device to copy the highlighted text.");
    }
  }
  return <div onInput={() => { start(); setMessage(""); }}>
    <p className={s.result}><ExplainText>{route.action}</ExplainText></p>
    {damp && <DampCheck social={route.label === "Council or housing association"} onStart={start} />}
    {route.date && <div className={s.inputs}>
      <label>{route.date[0]} <span>Optional</span>
        <input type="date" min={route.date && "workingDays" in route.date[1] ? "2026-01-01" : "1900-01-01"} max={today} value={date} onChange={e => setDate(e.target.value)} />
      </label>
      <div aria-live="polite">{date && (due ? <div className={s.result}>
        <Due day={due} label={route.date[2]} />
        <p><ExplainText>Check the date on your letter. Send early and keep proof. {("workingDays" in route.date[1]) && "We skip weekends and Scottish bank holidays. Local closures can affect dates."}</ExplainText></p>
      </div> : <p><ExplainText>Enter a valid past date or today. Working day estimates cover 2026 to 2028.</ExplainText></p>)}</div>
    </div>}
    <div className={s.inputs}>
      <label>What happened? <span>Use your own words or leave blank for a template.</span>
        <textarea placeholder={route.detail} value={detail} rows={4} maxLength={3000} onChange={e => setDetail(e.target.value)} />
      </label>
      <label>What do you want them to do?
        <textarea value={request} rows={3} maxLength={1400} onChange={e => setRequest(e.target.value)} />
      </label>
      <label>Your draft <span>Replace any words in brackets before using it. Add names and references in the copy you send.</span>
        <textarea readOnly ref={text} rows={8} value={draft} />
      </label>
    </div>
    <div className={s.actions}>
      <button type="button" className="btn btn-primary" onClick={copy}>Copy my draft</button>
      <button type="button" className={s.clear} onClick={save}>Save as text</button>
    </div>
    <p role="status">{message}</p>
  </div>;
}

export default function LetterTool({ routes, damp = false, heading = "Prepare your letter" }: { routes: Scenario[]; damp?: boolean; heading?: string }) {
  const [index, setIndex] = useState(damp ? 1 : 0);
  const [reset, setReset] = useState(0);
  const started = useRef(false);
  const completed = useRef(false);
  function start() {
    if (!started.current) countTool("draft_started");
    started.current = true;
  }
  function finish() {
    start();
    if (!completed.current) countTool("draft_exported");
    completed.current = true;
  }
  return <section className={s.tool} id="letter" aria-labelledby="letter-title" data-clarity-mask="true">
    <h2 id="letter-title" className="h2">{heading}</h2>
    <p><ExplainText>Your draft stays on this device. You choose who sees it. We don’t send it to anyone.</ExplainText></p>
    <label className={s.choice}>{damp ? "Who is your landlord, or is this your first report?" : "Which situation fits?"}
      <select value={index} onChange={e => { start(); setIndex(Number(e.target.value)); }}>
        {routes.map((r, i) => <option key={r.label} value={i}>{r.label}</option>)}
      </select>
    </label>
    {routes.map((r, i) => <div hidden={i !== index} key={reset + "-" + r.label}>
      <Draft route={r} damp={damp && i > 0} start={start} finish={finish} />
    </div>)}
    <button type="button" className={s.clear} onClick={() => {
      if (!window.confirm("Clear the drafts and dates for every option on this page?")) return;
      setReset(r => r + 1);
      started.current = completed.current = false;
    }}>Clear all drafts on this page</button>
  </section>;
}
