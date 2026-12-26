"use client";

import { useState } from "react";
import { ExplainText } from "@/components/Glossary";
import { quietReasons, reportSteps, tracedDrugs } from "@/lib/data/drugDeathsSupply";
import { sourcesById } from "@/lib/data/sources";

const dark = "ui min-w-0 rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const title = "text-xl font-bold leading-snug sm:text-2xl";
const small = "text-[15px] leading-relaxed text-[#cfdef4]";
const chip = (on: boolean) => `min-h-11 rounded-full border px-4 py-2 text-left text-[16px] font-semibold transition-colors ${on ? "border-[#7be3cf] bg-[#7be3cf] text-[#071b3b]" : "border-[#8aa3c8] text-white hover:bg-white/10"}`;

function Bar({ label, value, share, main }: { label: string; value: string; share: number; main: boolean }) {
  return (
    <div>
      <div className="flex justify-between gap-3"><dt className={main ? "font-bold" : ""}>{label}</dt><dd className="font-bold tabular-nums">{value}</dd></div>
      <dd aria-hidden="true" className="mt-1 h-4 rounded-[4px] bg-white/15"><div className={`h-full min-w-[3px] rounded-[4px] transition-[width] duration-300 motion-reduce:transition-none ${main ? "bg-[#7be3cf]" : "bg-[#8ac4ff]"}`} style={{ width: `${100 * share}%` }} /></dd>
    </div>
  );
}

/** Pick a drug, see how many deaths it played a part in and follow it back to where it starts. */
export function TraceDrug() {
  const [i, setI] = useState(0);
  const drug = tracedDrugs[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>Follow the drug back to where it starts</figcaption>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pick a drug">
        {tracedDrugs.map((d, n) => <button key={d.name} type="button" aria-pressed={n === i} className={chip(n === i)} onClick={() => setI(n)}>{d.name}</button>)}
      </div>
      <dl className="mt-5 space-y-3">
        {tracedDrugs.map((d, n) => <Bar key={d.name} main={n === i} label={d.name} value={`${d.deaths} deaths`} share={d.deaths / tracedDrugs[0].deaths} />)}
      </dl>
      <div aria-live="polite" aria-atomic="true" className="mt-6">
        <p className="text-[22px] font-bold leading-snug text-[#7be3cf]">{drug.name}</p>
        <dl className="mt-3 grid gap-5 text-[17px] md:grid-cols-3">
          <div><dt className="font-bold">Where does it come from?</dt><dd className="mt-1"><ExplainText>{drug.from}</ExplainText></dd></div>
          <div><dt className="font-bold">What’s changed?</dt><dd className="mt-1"><ExplainText>{drug.lately}</ExplainText></dd></div>
          <div><dt className="font-bold">Where could we stop it?</dt><dd className="mt-1"><ExplainText>{drug.stop}</ExplainText></dd></div>
        </dl>
        <p className="mt-4 text-[15px]"><a className="underline underline-offset-4" href={sourcesById[drug.source].url} target="_blank" rel="noopener noreferrer">See where this comes from</a></p>
      </div>
      <p className={`mt-4 ${small}`}>These are deaths in Scotland in 2025. Most people had taken more than one drug, so one death can be counted more than once. Heroin includes morphine, because tests can’t always tell them apart.</p>
    </figure>
  );
}

/** Pick the reason you would keep quiet and see what we would change to fix it. */
export function WhyQuiet() {
  const [i, setI] = useState(0);
  const r = quietReasons[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>What would stop you reporting a dealer?</figcaption>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pick a reason">
        {quietReasons.map((q, n) => <button key={q.say} type="button" aria-pressed={n === i} className={chip(n === i)} onClick={() => setI(n)}>{q.say}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-6">
        <p className="text-[24px] font-bold leading-snug text-[#7be3cf]">“{r.say}”</p>
        <dl className="mt-4 grid gap-5 text-[17px] md:grid-cols-3">
          <div><dt className="font-bold">What’s it like now?</dt><dd className="mt-1">{r.today}</dd></div>
          <div><dt className="font-bold">What we’d do</dt><dd className="mt-1">{r.build}</dd></div>
          <div><dt className="font-bold">Why it should help</dt><dd className="mt-1">{r.trick}</dd></div>
        </dl>
        <p className={`mt-4 ${small}`}>{r.tested ? <>The <a className="underline underline-offset-4" href={sourcesById["drugs-supply-visits"].url} target="_blank" rel="noopener noreferrer">friendly visits were tested in a trial</a>. The random checks are our idea. The number about trust is from a <a className="underline underline-offset-4" href={sourcesById["drugs-supply-confidence"].url} target="_blank" rel="noopener noreferrer">government survey</a>.</> : "This is our idea. It needs to be tried and checked."}</p>
      </div>
    </figure>
  );
}

/** Walk through one report, from sending it to seeing the results for the area. */
export function ReportTracker() {
  const [i, setI] = useState(0);
  const step = reportSteps[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>What should happen when you report a dealer</figcaption>
      <p className="mt-2 text-[17px]">Tap each step. This is the system we’d build. It doesn’t exist yet.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pick a step">
        {reportSteps.map((s, n) => <button key={s.day} type="button" aria-pressed={n === i} className={chip(n === i)} onClick={() => setI(n)}>{s.day}</button>)}
      </div>
      <div aria-hidden="true" className="mt-5 flex gap-1">{reportSteps.map((s, n) => <span key={s.day} className={`h-2 flex-1 rounded-full ${n <= i ? "bg-[#7be3cf]" : "bg-white/20"}`} />)}</div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 grid items-center gap-5 md:min-h-[190px] md:grid-cols-[260px_1fr] md:gap-8">
        <div className="rounded-2xl bg-white p-5 text-center text-[#071b3b]">
          <p className="text-[15px]">Your secret code</p>
          <p className="mt-1 text-[24px] font-bold tracking-wide">RIVER 4821</p>
          <p className="mt-3 rounded-lg bg-[#d8f5ee] px-3 py-2 text-[17px] font-bold">{step.code}</p>
        </div>
        <div>
          <p className="text-[22px] font-bold leading-snug text-[#7be3cf]">{step.day}</p>
          <p className="mt-2 text-lg">{step.next}</p>
        </div>
      </div>
      <p className={`mt-5 ${small}`}>The code would never show an address, a name or a police plan. If it did, a dealer could report their own house to find out what police know.</p>
    </figure>
  );
}
