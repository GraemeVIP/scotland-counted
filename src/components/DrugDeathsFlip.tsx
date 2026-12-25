"use client";

import { useState } from "react";
import { ExplainText } from "@/components/Glossary";
import { countsDifferently, dealerCourts, finalVoteByParty, flipRanked, holyroodVotes, jailedAndDied, letters, motionWords } from "@/lib/data/drugDeathsFlip";
import { sourcesById } from "@/lib/data/sources";

const dark = "ui min-w-0 rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const title = "text-xl font-bold leading-snug sm:text-2xl";
const small = "text-[15px] leading-relaxed text-[#cfdef4]";
const chip = (on: boolean) => `min-h-11 rounded-full border px-4 py-2 text-left text-[16px] font-semibold transition-colors ${on ? "border-[#7be3cf] bg-[#7be3cf] text-[#071b3b]" : "border-[#8aa3c8] text-white hover:bg-white/10"}`;
const show = (n: number) => (n < 1 ? "Fewer than 1" : String(Math.round(n)));

/** Drug deaths for every 10 people serving time for drug crimes. Only Scotland is past the line. */
export function OnlyScotland() {
  const [all, setAll] = useState(false);
  const top = 25;
  const rows = all ? flipRanked : flipRanked.slice(0, 8);
  return (
    <figure className={dark}>
      <figcaption className={title}>For every 10 people in prison for drug crimes, how many die from drugs in a year?</figcaption>
      <p className="mt-3 text-[17px]">The white line is 10. Past it, drugs kill more people than are in prison for drug crimes. <strong className="text-[#ffb4a2]">Only Scotland is past it.</strong></p>
      <dl className="mt-5 space-y-2.5">
        {rows.map((r) => (
          <div key={r.country} className="grid grid-cols-[96px_1fr] items-center gap-x-3 sm:grid-cols-[120px_1fr]">
            <dt className={r.country === "Scotland" ? "font-bold" : ""}>{r.country}</dt>
            <dd className="relative h-8">
              <div aria-hidden="true" className={`h-full min-w-[3px] rounded-r-[4px] ${r.country === "Scotland" ? "bg-[#ff8a70]" : "bg-[#8ac4ff]"}`} style={{ width: `${(100 * r.perTen) / top}%` }} />
              <span aria-hidden="true" className="absolute -inset-y-1.5 w-[2px] bg-white" style={{ left: `${1000 / top}%` }} />
              {r.country === "Scotland"
                ? <strong className="absolute inset-y-0 left-3 flex items-center text-lg text-[#071b3b]">{show(r.perTen)}</strong>
                : <span className="absolute inset-y-0 flex items-center whitespace-nowrap pl-2 font-semibold tabular-nums" style={{ left: `${(100 * r.perTen) / top}%` }}>{show(r.perTen)}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" aria-expanded={all} className={`mt-5 ${chip(false)}`} onClick={() => setAll(!all)}>{all ? "Show fewer" : "Show all 30 countries"}</button>
      <details className="mt-5 border-t border-white/25 pt-4">
        <summary className="cursor-pointer font-bold">See the numbers and how we worked it out</summary>
        <p className="mt-3">We compared a year of drug deaths with the number of people serving time for drug crimes on one day. Most of the prison numbers are from around January 2025. People waiting for a trial aren’t in there. The deaths are for people aged 15 to 64, from 2022 to 2024. Scotland’s are from 2024.</p>
        <p className="mt-3">Scotland didn’t know the crime for 265 prisoners. If every one of them was in for drugs, we’d have 647 in prison. That’s still fewer than the 879 people who died.</p>
        <p className="mt-3">Most countries count people serving time for their main crime. Belgium includes anyone serving time for a drug crime, even if they had another main crime. Bulgaria, Czechia, Latvia and Türkiye count things differently too. Some count crimes, so one person can appear more than once. We’ve put a star next to all five. We found Czechia’s number in its <a className="font-bold underline underline-offset-4" href="https://www.vs.gov.cz/media/organizacni-jednotky/generalni-reditelstvi/odbor-spravni/statistiky/rocenky/statisticka-rocenka-vezenske-sluzby-ceske-republiky-za-rok-2024.pdf#page=129" target="_blank" rel="noopener noreferrer">own prison report</a>, on page 129.</p>
        <table className="mt-3 w-full text-left tabular-nums">
          <thead><tr className="border-b border-white/40"><th className="py-1 pr-3">Country</th><th className="py-1 pr-3">In prison</th><th className="py-1">Deaths</th></tr></thead>
          <tbody>{flipRanked.map((r) => <tr key={r.country} className="border-b border-white/15"><td className="py-1 pr-3">{r.country}{countsDifferently.includes(r.country) && "*"}</td><td className="py-1 pr-3">{r.inPrison.toLocaleString("en-GB")}</td><td className="py-1">{r.deaths.toLocaleString("en-GB")}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

const W = 640, H = 300, MAX = 1400;
const px = (i: number) => 20 + (i * (W - 40)) / (jailedAndDied.length - 1);
const py = (v: number) => H - 14 - (v * (H - 34)) / MAX;
const path = (k: 2 | 3) => jailedAndDied.map((r, i) => `${i ? "L" : "M"}${px(i)} ${py(r[k])}`).join("");

/** Dealers locked up against people who died, year by year. The lines cross in 2016. */
export function TheFlip() {
  const [i, setI] = useState(0);
  const [court, year, jailed, died] = jailedAndDied[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>When did deaths overtake prison sentences for dealing?</figcaption>
      <p className="mt-2 text-[17px]">Move the slider through the years.</p>
      <div aria-live="polite" aria-atomic="true" className="mt-4 grid grid-cols-2 gap-3">
        <p className="rounded-xl bg-white/10 p-4"><strong className="block text-[34px] leading-none tabular-nums text-[#8ac4ff]">{jailed}</strong><span className="mt-2 block">prison sentences for dealing in {court}</span></p>
        <p className="rounded-xl bg-white/10 p-4"><strong className="block text-[34px] leading-none tabular-nums text-[#ff8a70]">{died.toLocaleString("en-GB")}</strong><span className="mt-2 block">people killed by drugs in {year}</span></p>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" aria-hidden="true">
        {[0, 500, 1000].map((v) => <line key={v} x1="0" x2={W} y1={py(v)} y2={py(v)} stroke="#fff" strokeOpacity=".18" />)}
        <line x1={px(i)} x2={px(i)} y1="6" y2={H - 14} stroke="#fff" strokeOpacity=".5" strokeDasharray="4 4" />
        <path d={path(2)} fill="none" stroke="#8ac4ff" strokeWidth="4" strokeDasharray="10 6" />
        <path d={path(3)} fill="none" stroke="#ff8a70" strokeWidth="4" />
        <circle cx={px(i)} cy={py(jailed)} r="9" fill="#8ac4ff" stroke="#071b3b" strokeWidth="3" />
        <circle cx={px(i)} cy={py(died)} r="9" fill="#ff8a70" stroke="#071b3b" strokeWidth="3" />
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-5"><span><span aria-hidden="true" className="mr-2 inline-block w-7 border-t-4 border-[#ff8a70] align-middle" />Killed by drugs</span><span><span aria-hidden="true" className="mr-2 inline-block w-7 border-t-4 border-dashed border-[#8ac4ff] align-middle" />Prison sentences for dealing</span></div>
      <label className="mt-4 block font-bold" htmlFor="flip-year">Year: {year}</label>
      <input id="flip-year" type="range" min={0} max={jailedAndDied.length - 1} value={i} aria-valuetext={`${year}: ${jailed} prison sentences for dealing, ${died} deaths`} onChange={(e) => setI(+e.target.value)} className="mt-1 h-11 w-full accent-[#7be3cf]" />
      <p className={`mt-3 ${small}`}>Court years run April to March, matched to the year they start in (2020/21 was hit by Covid). “Dealing” includes making and importing drugs, and one person jailed twice counts twice.</p>
    </figure>
  );
}

/** Word count of the motion MSPs agreed on 29 October 2026. */
export function WordsMsps() {
  return (
    <figure className={dark}>
      <figcaption className={title}>What’s in “every lever available”?</figcaption>
      <p className="mt-2 text-[17px]">This is how many times each word is in what they agreed.</p>
      <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {motionWords.filter((w) => w.times).map((w) => (
          <div key={w.word} className="flex flex-col-reverse rounded-xl bg-white/10 p-4"><dt>{w.word}</dt><dd className="text-[34px] font-bold leading-none tabular-nums text-[#8ac4ff]">{w.times}</dd></div>
        ))}
      </dl>
      <dl className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {motionWords.filter((w) => !w.times).map((w) => (
          <div key={w.word} className="flex flex-col-reverse rounded-xl border-2 border-[#ff8a70] p-4 last:col-span-2 sm:last:col-span-1"><dt className="font-bold">{w.word}</dt><dd className="text-[34px] font-bold leading-none tabular-nums text-[#ff8a70]">0</dd></div>
        ))}
      </dl>
    </figure>
  );
}

/** How the parties split on the 29 October 2026 drug deaths motion and its amendments, plus every MSP by party. */
export function HolyroodVoteSplit() {
  return (
    <section aria-label="How the parties voted on 29 October 2026" className="ui min-w-0 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-7">
      <h3 className={title}>How the parties split on 29 October 2026</h3>
      <p className="mt-2 text-[17px] text-[var(--ink-2)]"><ExplainText>Every vote below is on the official Scottish Parliament record. Both amendments that mentioned gangs or justice were voted down before the final motion passed.</ExplainText></p>
      <div className="mt-5 space-y-3">
        {holyroodVotes.map((v) => (
          <div key={v.what} className="rounded-xl border border-[var(--rule)] bg-[var(--paper)] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[18px] font-bold leading-snug"><ExplainText>{v.what}</ExplainText></p>
              <a href={sourcesById[v.source].url} target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold text-[var(--action-text)] underline underline-offset-4">{v.outcome}</a>
            </div>
            <p className="mt-1 text-[16px] text-[var(--ink-2)]"><ExplainText>{v.catchNote}</ExplainText></p>
            <dl className="mt-3 grid gap-2 text-[16px] sm:grid-cols-3">
              <div><dt className="font-bold text-[var(--ink)]">Voted for</dt><dd className="text-[var(--ink-2)]">{v.yes}</dd></div>
              <div><dt className="font-bold text-[var(--ink)]">Voted against</dt><dd className="text-[var(--ink-2)]">{v.no}</dd></div>
              <div><dt className="font-bold text-[var(--ink)]"><ExplainText>Abstained</ExplainText></dt><dd className="text-[var(--ink-2)]">{v.abstained}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <details className="group mt-5 rounded-xl border border-[var(--rule)] bg-[var(--paper)] open:border-[var(--action)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-[17px] font-bold text-[var(--action-text)] sm:p-5 [&::-webkit-details-marker]:hidden">
          <span>See how every MSP voted on the final motion</span>
          <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="space-y-4 border-t border-[var(--rule)] p-4 text-[16px] leading-relaxed sm:p-5">
          {finalVoteByParty.map((row) => (
            <div key={row.party}>
              <p className="font-bold text-[var(--ink)]">{row.party}: <ExplainText>{row.vote}</ExplainText></p>
              <p className="mt-1 text-[var(--ink-2)]">{row.names}</p>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

const courtViews = {
  share: { label: "Who goes to prison", head: "Scotland is near the bottom.", text: "This is how many got a prison sentence, out of every 100 dealers found guilty." },
  guilty: { label: "Who’s found guilty", head: "Only Finland finds more dealers guilty.", text: "This is dealers found guilty, out of every 100,000 people." },
  size: { label: "Prison sentences for its size", head: "Now Scotland is second out of seven.", text: "This is prison sentences for dealing, out of every 100,000 people. For its size, Scotland gives out more than three times as many prison sentences for dealing as Poland. Portugal and Romania don’t have this number." },
} as const;

/** Three ways to compare courts in nine countries. The share jailed misleads without the other two. */
export function DealerCourts() {
  const [view, setView] = useState<keyof typeof courtViews>("share");
  const value = (c: (typeof dealerCourts)[number]) => (view === "guilty" ? c.guilty : view === "share" ? c.jailed : c.size ?? 0);
  const rows = dealerCourts.filter((c) => view !== "size" || c.size !== null).sort((a, b) => value(b) - value(a));
  return (
    <figure className={dark}>
      <figcaption className={title}>What do other countries do with dealers?</figcaption>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="What to compare">
        {(Object.keys(courtViews) as (keyof typeof courtViews)[]).map((k) => <button key={k} type="button" aria-pressed={view === k} className={chip(view === k)} onClick={() => setView(k)}>{courtViews[k].label}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5 min-h-[3.2em] text-lg"><strong className="text-[#7be3cf]">{courtViews[view].head}</strong> {courtViews[view].text}</p>
        <dl className="mt-3 space-y-3">
          {rows.map((c) => <div key={c.name}>
            <div className="flex justify-between gap-3"><dt className={c.name === "Scotland" ? "font-bold" : ""}>{c.name}</dt><dd className="font-bold tabular-nums">{view === "size" ? value(c).toFixed(1) : Math.round(value(c))}</dd></div>
            <dd aria-hidden="true" className="mt-1 h-3.5 rounded-[4px] bg-white/15"><div className={`h-full min-w-[3px] rounded-[4px] ${c.name === "Scotland" ? "bg-[#ff8a70]" : "bg-[#8ac4ff]"}`} style={{ width: `${(100 * value(c)) / value(rows[0])}%` }} /></dd>
          </div>)}
        </dl>
      </div>
      <p className={`mt-4 ${small}`}>Scotland’s numbers are 2023/24 (32 in 100 jailed in 2020/21) and the rest are 2020. The three views come from separate tables that count differently, so they don’t multiply together.</p>
    </figure>
  );
}

/** A letter to copy, one for each parliament, because each has different powers. */
export function AskThem() {
  const [who, setWho] = useState<keyof typeof letters>("msp");
  const [note, setNote] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(letters[who]);
      setNote("Copied. Now find who to send it to.");
    } catch {
      setNote("That didn’t work. Press and hold the letter to copy it.");
    }
  }
  return (
    <div className={dark}>
      <p className={title}>Send this to the people with the power to change it</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Who to write to">
        <button type="button" aria-pressed={who === "msp"} className={chip(who === "msp")} onClick={() => { setWho("msp"); setNote(""); }}>Write to your MSP</button>
        <button type="button" aria-pressed={who === "mp"} className={chip(who === "mp")} onClick={() => { setWho("mp"); setNote(""); }}>Write to your MP</button>
        <button type="button" aria-pressed={who === "local"} className={chip(who === "local")} onClick={() => { setWho("local"); setNote(""); }}>Ask about your area</button>
      </div>
      <p className="mt-4 text-[17px]">{who === "msp" ? "MSPs can change the law here in Scotland. They can also make ministers answer questions about the NHS, police, courts and prisons." : who === "local" ? "This one’s for your MSPs too. It asks what help people get near you." : "MPs work in London. They’re in charge of drug laws and what comes into the country."}</p>
      <div className="mt-4 whitespace-pre-line rounded-xl bg-white p-5 text-[17px] text-[#071b3b]">{letters[who]}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" onClick={copy} className="min-h-11 rounded-full bg-[#7be3cf] px-5 py-2 text-[16px] font-bold text-[#071b3b]">Copy the letter</button>
        <a href="https://www.writetothem.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold underline underline-offset-4">Find who to send it to</a>
        <span role="status">{note}</span>
      </div>
      <p className={`mt-4 ${small}`}>Put it in your own words if you can. Politicians get lots of copied letters and take more notice of ones that sound like you.</p>
    </div>
  );
}
