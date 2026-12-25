"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import ShareFact from "@/components/ShareFact";
import { ExplainText } from "@/components/Glossary";
import { councilDrugDeathRates2021to2025, councilPeriodRate2021to2025 } from "@/lib/data/drugDeaths";
import { deathsByYear, europeRates, lastSixMonths, yearNotes } from "@/lib/data/drugDeathsPlan";

const fmt = (n: number) => n.toLocaleString("en-GB");
const dark = "ui min-w-0 rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const light = "ui min-w-0 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-7";
const title = "text-xl font-bold leading-snug sm:text-2xl";
const small = "text-[15px] leading-relaxed text-[#cfdef4]";
const field = "mt-2 w-full min-w-0 rounded-lg border border-[#8aa3c8] bg-[#0e2a56] p-3 text-lg text-white";
/** The site's dropdown arrow is dark ink, so these two navy boxes need a light one. */
const arrow = { "--select-chevron": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" } as CSSProperties;
const chip = "min-h-11 rounded-full border px-4 py-2 text-[16px] font-semibold transition-colors";
const chipDark = (on: boolean) => `${chip} ${on ? "border-[#7be3cf] bg-[#7be3cf] text-[#071b3b]" : "border-[#8aa3c8] text-white hover:bg-white/10"}`;
const chipLight = (on: boolean) => `${chip} ${on ? "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]" : "border-[var(--ink-3)] text-[var(--ink)] hover:bg-[var(--action-tint)]"}`;

const top = 1339;

/** 30 years of deaths. Drag the slider or jump to a year that mattered. */
export function DeathsByYear() {
  const [i, setI] = useState(deathsByYear.length - 1);
  const [year, deaths] = deathsByYear[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>Drug deaths in Scotland since 1996</figcaption>
      <div aria-live="polite" aria-atomic="true" className="mt-4 sm:min-h-[120px]">
        <p className="flex flex-wrap items-baseline gap-x-3">
          <strong className="text-[44px] leading-none tabular-nums text-[#7be3cf]">{fmt(deaths)}</strong>
          <span className="text-lg">people died from drugs in {year}</span>
        </p>
        <p className="mt-2 min-h-[3.2em] text-[#d4e4f9]"><ExplainText>{yearNotes[year] ?? `About one person every ${Math.round((365 * 24) / deaths)} hours.`}</ExplainText></p>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-40 items-end gap-[2px] border-b border-white/40 sm:h-52">
        {deathsByYear.map(([y, n], index) => (
          <button key={y} type="button" tabIndex={-1} onClick={() => setI(index)} className="group flex h-full min-w-0 flex-1 cursor-pointer items-end">
            <span className={`block w-full rounded-t-[3px] transition-colors ${index === i ? "bg-[#7be3cf]" : "bg-[#4f79b5] group-hover:bg-[#8ac4ff]"}`} style={{ height: `${(100 * n) / top}%` }} />
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="drug-year">Choose a year</label>
      <input id="drug-year" type="range" min={0} max={deathsByYear.length - 1} value={i} aria-valuetext={`${year}, ${deaths} deaths`} onChange={(e) => setI(+e.target.value)} className="mt-1 block h-11 w-full cursor-pointer accent-[#7be3cf]" />
      <div aria-hidden="true" className="flex justify-between text-[15px] text-[#cfdef4]"><span>1996</span><span>2025</span></div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Jump to a year">
        {[2000, 2016, 2019, 2020, 2022, 2025].map((y) => (
          <button key={y} type="button" aria-pressed={y === year} className={chipDark(y === year)} onClick={() => setI(y - 1996)}>{y}</button>
        ))}
      </div>
      <details className="mt-5 border-t border-white/25 pt-4">
        <summary className="cursor-pointer font-bold">See every year as a list</summary>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 tabular-nums sm:grid-cols-3">
          {deathsByYear.map(([y, n]) => <li key={y} className="flex justify-between"><span>{y}</span><strong>{fmt(n)}</strong></li>)}
        </ul>
      </details>
    </figure>
  );
}

/** Scotland beside one country at a time, on the European definition. */
export function EuropeCompare() {
  const [name, setName] = useState("Estonia");
  const scotland = europeRates[0];
  const other = europeRates.find(([c]) => c === name)!;
  const times = scotland[1] / other[1];
  const rows = [scotland, other];
  return (
    <figure className={dark}>
      <figcaption className={title}>Compare Scotland with another country</figcaption>
      <label className="mt-4 block font-semibold" htmlFor="drug-country">Pick a country</label>
      <select id="drug-country" className={field} style={arrow} value={name} onChange={(e) => setName(e.target.value)}>
        {europeRates.slice(1).map(([c]) => c).sort((a, b) => a.localeCompare(b, "en-GB")).map((c) => <option key={c}>{c}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5 text-lg">Scotland’s drug death rate is <strong className="text-[32px] leading-none text-[#7be3cf]">{times < 10 ? times.toFixed(1) : Math.round(times)} times</strong> as high as {name}’s.</p>
        <dl className="mt-4 space-y-4">
          {rows.map(([c, n, y], index) => (
            <div key={c}>
              <div className="flex justify-between gap-3"><dt>{c}, {y}</dt><dd className="font-bold tabular-nums">{n}</dd></div>
              <dd aria-hidden="true" className="mt-1 h-4 rounded-[4px] bg-white/15"><div className={`h-full min-w-[3px] rounded-[4px] ${index ? "bg-[#8ac4ff]" : "bg-[#7be3cf]"}`} style={{ width: `${(100 * n) / 246}%` }} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <p className={`mt-4 ${small}`}>This is how many died out of every million people aged 15 to 64. We used 2024 for Scotland, because that’s the newest year for most of the others. A few only have older numbers.</p>
      <details className="mt-4 border-t border-white/25 pt-4">
        <summary className="cursor-pointer font-bold">See all 30 countries</summary>
        <ol className="mt-3 gap-x-8 tabular-nums sm:columns-2">
          {europeRates.map(([c, n, y]) => <li key={c} className="flex justify-between gap-3 py-1"><span>{c} <span className="text-[#cfdef4]">({y})</span></span><strong>{n}</strong></li>)}
        </ol>
      </details>
    </figure>
  );
}

/** 100 dots, one for each person in every hundred. */
export function LastSixMonths() {
  const [i, setI] = useState(0);
  const row = lastSixMonths[i];
  return (
    <figure className={dark}>
      <figcaption className={title}>Who had they met in their last six months?</figcaption>
      <p className="mt-1 text-[#d4e4f9]">Picture 100 of the people who died. Tap a button to see how many had been there.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a service">
        {lastSixMonths.map((s, index) => <button key={s.id} type="button" aria-pressed={index === i} className={chipDark(index === i)} onClick={() => setI(index)}>{s.label}</button>)}
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center">
        <div aria-hidden="true" className="mx-auto grid w-full max-w-[220px] grid-cols-10 gap-[6px]">
          {Array.from({ length: 100 }, (_, dot) => (
            <span key={dot} className={`aspect-square rounded-full border-2 transition-colors ${dot < row.pct ? "border-[#7be3cf] bg-[#7be3cf]" : "border-[#5f7da8]"}`} />
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="sm:min-h-[210px]">
          <p><strong className="text-[44px] leading-none text-[#7be3cf]">{row.pct}</strong> <span className="text-lg">in every 100</span></p>
          <p className="mt-2 text-lg leading-snug"><ExplainText>{row.text}</ExplainText></p>
          <p className="mt-3 border-l-4 border-[#7be3cf] pl-3 text-[#d4e4f9]"><ExplainText>{row.ask}</ExplainText></p>
        </div>
      </div>
      <p className={`mt-5 ${small}`}>996 people whose deaths were registered in 2022. One person can be in more than one group. Some police and prison records were missing, so shares use the records we have.</p>
      <ShareFact onDark label="Share this" path="/blog/scotland-drug-deaths-worst-in-europe#gone" text="Of 996 people whose drug deaths were registered in Scotland in 2022, 649 had been in drug treatment, in custody or discharged from hospital in their last six months. Source: Public Health Scotland." />
    </figure>
  );
}

const story = [
  { when: "Friday, 11.40pm", what: "Craig stops breathing at his sister’s. She phones 999. The ambulance crew give him naloxone and he comes round.", now: "The ambulance crew take Craig to hospital, because naloxone can wear off. They tell the local drug team what happened.", next: "The ambulance crew take Craig to hospital and tell the local drug team, same as now. But this team has someone working all weekend. That’s Jo, a support worker." },
  { when: "Saturday, 11am", what: "Craig wants to go home.", now: "The hospital gives him a leaflet and he gets the bus home. Nobody has told him who’ll be in touch.", next: "Jo gets to the hospital before Craig leaves. They talk about what happened and what he wants to do. Jo books him in at the drug clinic, and gives him and his sister a naloxone kit each." },
  { when: "Monday, 10am", what: "Craig is staying at his sister’s. The drug team phone him and he doesn’t answer.", now: "The team write down that they tried. They did it within three days, so they get the credit.", next: "Jo already knows where he’s staying, so Jo goes round. Craig is nervous about the clinic. They agree to go together." },
  { when: "Friday, one week on", what: "How is Craig doing?", now: "The drug team’s notes say they tried to phone him in time. The notes don’t say how he is.", next: "Craig has started methadone, which stops the cravings. He’s behind with his rent, so Jo gets him help with that before he loses his flat." },
  { when: "Three months on", what: "Is Craig still getting help?", now: "We don’t know. We couldn’t find how many people in Scotland are still getting help three months after an overdose.", next: "Yes. He missed his medicine once and Jo phoned him that same day. His area also tells the public how many people are still getting help, without using names." },
];

/** A made up week, told twice. */
export function FridayToMonday() {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState(false);
  const s = story[step];
  return (
    <section aria-label="Craig’s story, step by step" className={light}>
      <h3 className={title}>Follow Craig after an overdose</h3>
      <p className="mt-1 text-[var(--ink-2)]">Craig isn’t a real person. We made him up to show how it works. The three day rule is real.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose a version of the story">
        <button type="button" aria-pressed={!plan} className={chipLight(!plan)} onClick={() => { setPlan(false); setStep(0); }}>How it can go now</button>
        <button type="button" aria-pressed={plan} className={chipLight(plan)} onClick={() => { setPlan(true); setStep(0); }}>How we’d do it</button>
      </div>
      {plan && <p className="mt-4 rounded-lg bg-[var(--action-tint)] p-4 text-[17px]"><strong>What’s different?</strong> We wouldn’t set up anything new. Every area already has a drug team. We’d pay for 12 more support workers in three areas, so somebody has the time to go and see people. Jo is one of them, and we made Jo up too. Craig can say no at any point.</p>}
      <div aria-hidden="true" className="mt-5 flex gap-1.5">
        {story.map((x, index) => <span key={x.when} className={`h-2 flex-1 rounded-full ${index <= step ? "bg-[var(--action)]" : "bg-[var(--rule-strong)]"}`} />)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 min-h-[270px] sm:min-h-[200px]">
        <p className="text-[15px] font-bold uppercase tracking-wide text-[var(--action-text)]">{s.when}</p>
        <p className="mt-1 text-xl font-semibold leading-snug"><ExplainText>{s.what}</ExplainText></p>
        <p className={`mt-4 rounded-lg border-l-4 p-4 text-lg leading-snug ${plan ? "border-[var(--good)] bg-[var(--action-tint)]" : "border-[var(--bad)] bg-[var(--surface-2)]"}`}>
          <strong className="block text-[15px]">{plan ? "How we’d do it" : "How it can go now"}</strong>
          <ExplainText>{plan ? s.next : s.now}</ExplainText>
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" disabled={step === 0} className={`${chipLight(false)} disabled:opacity-40`} onClick={() => setStep(step - 1)}>Back</button>
        <span className="tabular-nums text-[var(--ink-2)]">{step + 1} of {story.length}</span>
        {step < story.length - 1
          ? <button type="button" className={chipLight(true)} onClick={() => setStep(step + 1)}>Next</button>
          : <button type="button" className={chipLight(true)} onClick={() => { setStep(0); setPlan(!plan); }}>{plan ? "Start again" : "See how we’d help Craig"}</button>}
      </div>
    </section>
  );
}

const claims = [
  { say: "Show kids a scary film about drugs.", works: false, why: "Scare tactics don’t put kids off. Some can make things worse." },
  { say: "Bring in someone who used drugs to tell the class their story.", works: false, why: "On its own, this hasn’t been shown to work. It can do harm." },
  { say: "Teach kids how to handle stress and pressure from their mates.", works: true, why: "Six studies looked at this. Pupils who got lessons like these were about 17% less likely to use cannabis a year or more later." },
  { say: "Let people stay on methadone for as long as they need it.", works: true, why: "People dependent on opioids died at about half the rate while they were on it. That’s from 36 studies of nearly 750,000 people." },
];

export function WorksOrNot() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  return (
    <section aria-label="Which of these help? Four quick questions" className={light}>
      <h3 className={title}>Which of these help? Have a guess</h3>
      <ol className="mt-2 divide-y divide-[var(--rule)]">
        {claims.map((c, i) => {
          const picked = answers[i];
          return (
            <li key={c.say} className="py-5 last:pb-2">
              <p className="text-lg font-semibold leading-snug"><ExplainText>{c.say}</ExplainText></p>
              <div className="mt-3 flex gap-2" role="group" aria-label={c.say}>
                {[true, false].map((v) => <button key={String(v)} type="button" aria-pressed={picked === v} className={chipLight(picked === v)} onClick={() => setAnswers({ ...answers, [i]: v })}>{v ? "It helps" : "It doesn’t"}</button>)}
              </div>
              <div aria-live="polite">
                {picked !== undefined && <p className="mt-3 rounded-lg bg-[var(--action-tint)] p-4"><strong>{c.works ? "This can help." : "There’s no good evidence this helps."}</strong> <ExplainText>{c.why}</ExplainText></p>}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const areas = [...councilDrugDeathRates2021to2025].sort((a, b) => a.area.localeCompare(b.area, "en-GB"));

const slugOf = (area: string) => area.toLowerCase().replace(/[^a-z]+/g, "-");

export function DrugDeathsByCouncil() {
  // A shared link carries the council it was shared from, so it opens on the same one.
  const shared = useSyncExternalStore(() => () => {}, () => new URLSearchParams(window.location.search).get("council"), () => null);
  const [picked, setName] = useState<string | null>(null);
  const name = picked ?? areas.find((a) => slugOf(a.area) === shared)?.area ?? "Glasgow City";
  const c = areas.find((a) => a.area === name)!;
  const scotland = councilPeriodRate2021to2025.rate;
  // The published range has to clear the Scottish rate before we call it higher or lower.
  const verdict = c.rate === null ? "" : c.lower95 > scotland ? "higher than" : c.upper95 < scotland ? "lower than" : "unclear";
  return (
    <figure className={dark}>
      <figcaption className={title}>How many people died where you live?</figcaption>
      <label className="mt-4 block font-semibold" htmlFor="drug-council">Choose your council</label>
      <select id="drug-council" className={field} style={arrow} value={name} onChange={(e) => setName(e.target.value)}>
        {areas.map((a) => <option key={a.area}>{a.area}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5"><strong className="text-[44px] leading-none tabular-nums text-[#7be3cf]">{fmt(c.deaths)}</strong> <span className="text-lg">people died from drugs here from 2021 to 2025</span></p>
        {c.rate === null ? <p className="mt-3 text-[#d4e4f9]">That’s too few to work out a fair rate.</p> : (
          <>
            <dl className="mt-4 space-y-4">
              {([[name, c.rate], ["Scotland", scotland]] as const).map(([label, n], index) => (
                <div key={label}>
                  <div className="flex justify-between gap-3"><dt>{label}</dt><dd className="font-bold tabular-nums">{n.toFixed(1)}</dd></div>
                  <dd aria-hidden="true" className="mt-1 h-4 rounded-[4px] bg-white/15"><div className={`h-full rounded-[4px] ${index ? "bg-[#8ac4ff]" : "bg-[#7be3cf]"}`} style={{ width: `${(100 * n) / 38}%` }} /></dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[#d4e4f9]">{verdict === "unclear" ? "We can’t be sure the rate here is different from Scotland’s." : `The rate here is ${verdict} Scotland’s.`}</p>
          </>
        )}
      </div>
      <p className={`mt-4 ${small}`}>The bars show deaths a year for every 100,000 people, from 2021 to 2025. The rates allow for some areas having older people than others.</p>
      <ShareFact key={name} onDark label={`Share the number for ${name}`} path={`/blog/scotland-drug-deaths-worst-in-europe?council=${slugOf(name)}#area`} text={`${fmt(c.deaths)} people died from drugs in ${name} from 2021 to 2025. How many died where you live?`} />
    </figure>
  );
}
