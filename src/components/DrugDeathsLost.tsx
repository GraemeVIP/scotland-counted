"use client";

import { useState } from "react";
import { ExplainText } from "@/components/Glossary";
import { fewerDeaths, impact, passMark, promiseGap, score, teams } from "@/lib/data/drugDeathsLost";

const fmt = (n: number) => n.toLocaleString("en-GB");
const dark = "ui min-w-0 rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const title = "text-xl font-bold leading-snug sm:text-2xl";
const small = "text-[15px] leading-relaxed text-[#cfdef4]";
const chip = (on: boolean) => `min-h-11 rounded-full border px-4 py-2 text-left text-[16px] font-semibold transition-colors ${on ? "border-[#7be3cf] bg-[#7be3cf] text-[#071b3b]" : "border-[#8aa3c8] text-white hover:bg-white/10"}`;

/** Three made up teams. The one that loses its new patients gets the best score. */
export function HiddenDropouts() {
  const [pick, setPick] = useState(0);
  const t = teams[pick];
  const pass = score(t) >= passMark;
  const kind = (i: number) => (i < t.long ? "border-[#8ac4ff] bg-[#8ac4ff]" : i < t.long + t.newer ? "border-[#7be3cf] bg-[#7be3cf]" : "border-[#ff8a70]");
  return (
    <figure className={dark}>
      <figcaption className={title}>Can losing patients get you a better score?</figcaption>
      <p className="mt-2 text-[17px]">This drug team has 100 patients. 86 have been there for six months or more, and 14 are newer. What happens next?</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="What happens next">
        {teams.map((x, i) => <button key={x.id} type="button" aria-pressed={i === pick} className={chip(i === pick)} onClick={() => setPick(i)}>{x.label}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2"><strong className={`text-[40px] leading-none tabular-nums ${pass ? "text-[#7be3cf]" : "text-[#ff8a70]"}`}>{score(t)} out of 100</strong><strong className={`rounded-full px-4 py-1.5 text-lg text-[#071b3b] ${pass ? "bg-[#7be3cf]" : "bg-[#ff8a70]"}`}>{pass ? "Pass" : "Below the pass mark"}</strong></p>
        <p className="mt-3 text-lg sm:min-h-[3.4em]">{t.text}</p>
      </div>
      <div aria-hidden="true" className="mt-3 grid grid-cols-10 content-start gap-1.5 sm:min-h-[204px] sm:grid-cols-[repeat(20,minmax(0,1fr))]">
        {Array.from({ length: t.long + t.newer + t.gone }, (_, i) => <span key={i} className={`aspect-square rounded-full border-2 transition-colors ${kind(i)}`} />)}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
        <li><span aria-hidden="true" className="mr-2 inline-block size-3.5 rounded-full bg-[#8ac4ff]" />Six months or more: {t.long}</li>
        {t.newer > 0 && <li><span aria-hidden="true" className="mr-2 inline-block size-3.5 rounded-full bg-[#7be3cf]" />Newer: {t.newer}</li>}
        {t.gone > 0 && <li><span aria-hidden="true" className="mr-2 inline-block size-3.5 rounded-full border-2 border-[#ff8a70]" />Gone: {t.gone}</li>}
      </ul>
      <p className={`mt-4 ${small}`}>We made this team up, but the sum is the real one. The pass mark is {passMark}. Teams also get checked on how they work and what patients say.</p>
    </figure>
  );
}

const stays = [3, 6, 12] as const;

/** How many more people, and how long they stay, against overdose deaths in earlier studies. */
export function LivesSlider() {
  const [people, setPeople] = useState(1000);
  const [months, setMonths] = useState<number>(6);
  const n = fewerDeaths(people, months);
  return (
    <figure className={dark}>
      <figcaption className={title}>How many lives could it save?</figcaption>
      <label className="mt-4 block text-[17px] font-semibold" htmlFor="lives-people">More people getting treatment: <span className="tabular-nums text-[#7be3cf]">{fmt(people)}</span></label>
      <input id="lives-people" type="range" min={100} max={promiseGap} step={100} value={people} aria-valuetext={`${fmt(people)} people`} onChange={(e) => setPeople(+e.target.value)} className="mt-1 h-11 w-full accent-[#7be3cf]" />
      <p className="mt-2 text-[17px] font-semibold" id="lives-months">How much longer do they stay?</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="lives-months">
        {stays.map((m) => <button key={m} type="button" aria-pressed={months === m} className={chip(months === m)} onClick={() => setMonths(m)}>{m === 12 ? "A whole year" : `${m} months`}</button>)}
      </div>
      <p aria-live="polite" aria-atomic="true" className="mt-5 text-lg"><strong className="block text-[34px] leading-tight text-[#7be3cf] sm:text-[40px]">{n ? `About ${n} fewer ${n === 1 ? "death" : "deaths"}` : "Fewer than 1"}</strong>That’s overdose deaths, going by what happened in earlier studies.</p>
      <p className="mt-3 text-[17px]">Ministers promised treatment for 32,000 people. We’re about 5,700 short. Move the slider to 5,700 and see how much difference it makes if people stay for three months, six months or a year.</p>
      <details className="mt-5 border-t border-white/25 pt-4">
        <summary className="cursor-pointer font-bold">How we worked it out, and what could be wrong</summary>
        <p className="mt-3">A <a className="font-bold underline underline-offset-4" href="https://doi.org/10.1136/bmj.j1550" target="_blank" rel="noopener noreferrer">big review of studies</a> looked at people who take methadone. Out of every 1,000 people on it for a year, about 3 died of an overdose. Out of every 1,000 who’d stopped, it was about 13. So that’s about 10 fewer deaths. The researchers say the likely range is 3 to 17. Scotland’s result could be different.</p>
        <p className="mt-3">This isn’t a promise. People who stay in treatment may be different from people who leave. Those studies came from several countries, and street drugs have changed since. The real number here could be smaller. That’s why we’d count it.</p>
      </details>
    </figure>
  );
}

const hasNumber = (r: (typeof impact)[number]) => r.kind === "lives" || /\d/.test(r.get) && !/28 days/.test(r.get);

/** Every change we ask for: study backed numbers visible up front, unmeasured ones one tap away. */
export function WhatItDoes() {
  const numbered = impact.filter(hasNumber);
  const measure = impact.filter((r) => !hasNumber(r));
  return (
    <div className="ui space-y-5">
      <div>
        <h4 className="mb-3 text-lg font-bold text-[var(--ink)]">Where studies give us a number</h4>
        <ul className="space-y-3">
          {numbered.map((r) => (
            <li key={r.change} className={`grid gap-x-6 gap-y-2 rounded-xl border border-[var(--rule)] border-l-4 bg-[var(--surface)] p-5 text-base leading-relaxed sm:grid-cols-[2fr_3fr] ${r.kind === "lives" ? "border-l-[var(--good)]" : "border-l-[var(--rule-strong)]"}`}>
              <p className="text-[17px] font-semibold">{r.change}</p>
              <div><p className="text-xl font-bold leading-snug">{r.get}</p><p className="mt-1 text-[var(--ink-2)]"><ExplainText>{r.why}</ExplainText></p></div>
            </li>
          ))}
        </ul>
      </div>
      <details className="group rounded-xl border border-[var(--rule)] bg-[var(--surface)] open:border-[var(--action)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-[17px] font-bold text-[var(--action-text)] sm:p-5 [&::-webkit-details-marker]:hidden">
          <span>Where we must measure it ourselves (four more changes)</span>
          <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <ul className="space-y-3 border-t border-[var(--rule)] p-4 sm:p-5">
          {measure.map((r) => (
            <li key={r.change} className="grid gap-x-6 gap-y-2 rounded-xl border border-[var(--rule)] border-l-4 border-l-[var(--rule-strong)] bg-[var(--surface)] p-4 text-base leading-relaxed sm:grid-cols-[2fr_3fr]">
              <p className="text-[17px] font-semibold">{r.change}</p>
              <div><p className="text-lg font-bold leading-snug">{r.get}</p><p className="mt-1 text-[var(--ink-2)]"><ExplainText>{r.why}</ExplainText></p></div>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
