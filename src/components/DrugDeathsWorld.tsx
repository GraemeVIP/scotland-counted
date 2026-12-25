"use client";

import { useState, type CSSProperties } from "react";
import { ExplainText } from "@/components/Glossary";
import { europeRates } from "@/lib/data/drugDeathsPlan";
import { countryClues, opioidYear, scotlandOpioid, ukNations } from "@/lib/data/drugDeathsWorld";
import { sourcesById } from "@/lib/data/sources";

const fmt = (n: number) => n.toLocaleString("en-GB");
const dark = "ui min-w-0 rounded-xl bg-[#071b3b] p-5 text-base leading-relaxed text-white sm:p-7";
const title = "text-xl font-bold leading-snug sm:text-2xl";
const small = "text-[15px] leading-relaxed text-[#cfdef4]";
const chip = "min-h-11 rounded-full border px-4 py-2 text-left text-[16px] font-semibold transition-colors";
const chipDark = (on: boolean) => `${chip} ${on ? "border-[#7be3cf] bg-[#7be3cf] text-[#071b3b]" : "border-[#8aa3c8] text-white hover:bg-white/10"}`;
const chipLight = (on: boolean) => `${chip} ${on ? "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]" : "border-[var(--ink-3)] text-[var(--ink)] hover:bg-[var(--action-tint)]"}`;
const arrow = { "--select-chevron": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" } as CSSProperties;

function Bar({ label, value, share, main }: { label: string; value: string; share: number; main: boolean }) {
  return (
    <div>
      <div className="flex justify-between gap-3"><dt>{label}</dt><dd className="font-bold tabular-nums">{value}</dd></div>
      <dd aria-hidden="true" className="mt-1 h-4 rounded-[4px] bg-white/15"><div className={`h-full min-w-[3px] rounded-[4px] transition-[width] duration-300 motion-reduce:transition-none ${main ? "bg-[#7be3cf]" : "bg-[#8ac4ff]"}`} style={{ width: `${100 * share}%` }} /></dd>
    </div>
  );
}

/** Flip between all the deaths and a fair comparison, so the reader sees the order turn upside down. */
export function UkCompare() {
  const [fair, setFair] = useState(false);
  const rows = [...ukNations].sort((a, b) => (fair ? b.rate - a.rate : b.deaths - a.deaths));
  const top = fair ? rows[0].rate : rows[0].deaths;
  return (
    <figure className={dark}>
      <figcaption className={title}>Drug deaths in the four UK nations, 2024</figcaption>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="How to compare">
        <button type="button" aria-pressed={!fair} className={chipDark(!fair)} onClick={() => setFair(false)}>All the deaths</button>
        <button type="button" aria-pressed={fair} className={chipDark(fair)} onClick={() => setFair(true)}>Deaths in every 100,000 people</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5 min-h-[3.2em] text-lg">{fair ? <><strong className="text-[#7be3cf]">Scotland goes from second to first.</strong> This is out of the same number of people in each country.</> : <>England has the most deaths. It also has the most people by far.</>}</p>
        <dl className="mt-3 space-y-4">
          {rows.map((r) => <Bar key={r.name} main={r.name === "Scotland"} label={`${r.name} (${r.people} million people)`} value={fair ? String(Math.round(r.rate)) : fmt(r.deaths)} share={(fair ? r.rate : r.deaths) / top} />)}
        </dl>
      </div>
      <p className={`mt-4 ${small}`}>These count every death from drug poisoning, including medicines. That’s why Scotland’s number is higher than the 1,017 drug use deaths we show for 2024. The second view also allows for some places having older people than others.</p>
    </figure>
  );
}

const withOpioid = europeRates.filter(([c]) => typeof countryClues[c]?.[5] === "number");
const people = (n: number) => (n < 1 ? "Under 1" : `About ${Math.round(n)}`);

/** How common opioid problems are in Scotland and one other country, with the year of each estimate. */
export function OpioidCompare() {
  const [name, setName] = useState("Poland");
  const users = countryClues[name][5]!;
  const more = scotlandOpioid / users;
  return (
    <figure className={dark}>
      <figcaption className={title}>How common are problems with heroin and other opioids?</figcaption>
      <label className="mt-4 block font-semibold" htmlFor="drug-opioid">Compare Scotland with</label>
      <select id="drug-opioid" className="mt-2 w-full min-w-0 rounded-lg border border-[#8aa3c8] bg-[#0e2a56] p-3 text-lg text-white" style={arrow} value={name} onChange={(e) => setName(e.target.value)}>
        {withOpioid.map(([c]) => c).sort((a, b) => a.localeCompare(b, "en-GB")).map((c) => <option key={c}>{c}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5 min-h-[3.2em] text-lg">For its size, Scotland has <strong className="text-[#7be3cf]">about {more < 3 ? more.toFixed(1) : Math.round(more)} times as many people</strong> with an opioid problem as {name}. The number for {name} is from {opioidYear[name]}.</p>
        <p className={`mt-3 ${small}`}>Out of every 1,000 people aged 15 to 64</p>
        <dl className="mt-3 space-y-4">
          <Bar main label="Scotland (2022/23)" value={people(scotlandOpioid)} share={1} />
          <Bar main={false} label={`${name} (${opioidYear[name]})`} value={people(users)} share={users / scotlandOpioid} />
        </dl>
      </div>
      <p className={`mt-4 ${small}`}>These are estimates. Countries work them out in different ways, and some are much older than others.</p>
    </figure>
  );
}

const abroad = [
  { place: "France", idea: "Family doctors gave out the medicine", id: "drugs-france", did: "From 1995, any doctor in France could prescribe buprenorphine. It’s a medicine that stops heroin cravings. About 65,000 people a year got it.", found: "France recorded 79% fewer deaths from opioid overdoses after doctors started doing this.", sure: 1, sureWhy: "Other things changed in France too. We can’t say the medicine did all of it.", here: "Partly. Some GPs in Scotland do this. This year’s official report says fewer are signing up to do drug work.", should: "Yes. We’d pay GP surgeries properly to do it, and start where people have furthest to travel." },
  { place: "United States", idea: "A&E started treatment the same day", id: "drugs-us-hospital", did: "One hospital started people on medicine in A&E and booked their next appointment. Others were only told where to go for help.", found: "A month later, 78 out of 100 were in treatment. For people only told where to go, it was 37 out of 100.", sure: 3, sureWhy: "329 people were put into groups at random, so it was a fair test. But it was one hospital, and it didn’t look at deaths.", here: "Drug teams here can start medicine the same day. We couldn’t find a report showing how many A&E departments do.", should: "Yes. We’d try it in two busy hospitals first." },
  { place: "Massachusetts, US", idea: "A team knocked on doors after an overdose", id: "drugs-massachusetts", did: "In 58 towns and cities, a team went to see people after they survived an overdose and offered them help.", found: "Deaths didn’t drop straight away. But each year after that, the numbers got about 6% better than in places without a team.", sure: 2, sureWhy: "It compared 93 towns and cities. Nobody picked them at random, so something else could be part of it.", here: "Partly. Scotland has teams that go out. We couldn’t find how many people they reach.", should: "Yes. This is in point 3 of our five point plan." },
  { place: "England", idea: "People stayed on medicine until they left prison", id: "drugs-england-prison", did: "Researchers followed 15,141 people leaving 39 prisons. Some were on a proper dose of a medicine like methadone when they got out. Some weren’t.", found: "In the first four weeks, the death rate was 75% lower for people on the medicine.", sure: 2, sureWhy: "It’s a big study, but only 24 people died in those weeks. The real drop could be much smaller or bigger.", here: "Partly. Prisons in Scotland do give this medicine. How well each one does it is only starting to be checked.", should: "Yes. This is in point 3 of our five point plan." },
  { place: "157 cocaine studies", idea: "Small rewards for staying off cocaine", id: "drugs-rewards", did: "People got a small reward, like a shopping voucher, each time a test showed no cocaine.", found: "Out of 11 kinds of treatment, this was the only one clearly linked to more people testing free of cocaine.", sure: 3, sureWhy: "It pulled together 157 studies with 15,842 people. They looked at cocaine use, not deaths.", here: "Not often. NHS Scotland’s own guide rates it highly, but says the NHS doesn’t commonly offer it on its own.", should: "Yes. Cocaine plays a part in over half of our drug deaths. This is in point 3 of our five point plan." },
  { place: "Vancouver, Canada", idea: "A safer place with nurses close by", id: "drugs-vancouver", did: "The city opened a room where people could inject drugs with nurses there to help.", found: "The overdose death rate fell by 35% within 500 metres of it. In the rest of the city it fell by 9%.", sure: 2, sureWhy: "It’s one city, and there was no way to test it at random.", here: "Yes. The Thistle in Glasgow opened in January 2025. Researchers are checking how well it works.", should: "Keep it going while they find out. If it works, offer it in other cities." },
  { place: "Zurich, Switzerland", idea: "Quick treatment, and fewer people starting", id: "drugs-zurich", did: "Zurich treated heroin as a health problem. Half of people were in treatment within two years of using it regularly.", found: "About 850 people started using heroin in 1990. By 2002 it was about 150.", sure: 1, sureWhy: "The researchers worked this out from treatment records. They think the policy helped, but can’t prove it.", here: "Partly. In 2023/24, about 65 out of 100 people with an opioid problem got medicine like methadone.", should: "Yes. Fewer people starting today could save lives for years to come." },
  { place: "Iceland", idea: "Towns acted on what teenagers told them", id: "drugs-iceland", did: "Iceland kept asking pupils aged about 14 to 16 about their lives. Parents, schools and towns used the answers. More teens did sport and more parents knew where they were at night.", found: "In 1997, 30 out of 100 teens had been drunk in the last month. By 2014 it was 4 out of 100.", sure: 1, sureWhy: "It’s about drinking and smoking, not drug deaths. It can’t prove that the plan caused the drop.", here: "Partly. Six areas of Scotland have tried it. It’s called Planet Youth.", should: "Yes, with money that lasts longer than a year or two." },
] as const;
const sureness = ["", "An early sign", "A good sign", "Strong evidence"];

/** Eight programmes from other countries: what they did, what happened, and whether we should do it. */
export function WorkedAbroad() {
  const [i, setI] = useState(0);
  const a = abroad[i];
  return (
    <section aria-label="Eight ideas from other countries" className="ui min-w-0 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-7">
      <h3 className={title}>Eight ideas from other countries</h3>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Pick a country">
        {abroad.map((x, index) => <button key={x.place} type="button" aria-pressed={index === i} className={chipLight(index === i)} onClick={() => setI(index)}>{x.place}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-6">
        <h4 className="text-xl font-bold leading-snug">{a.idea}</h4>
        <p className="mt-2 text-[17px]"><ExplainText>{a.did}</ExplainText></p>
        <p className="mt-4 rounded-lg bg-[var(--action-tint)] p-4 text-[19px] font-bold leading-snug"><ExplainText>{a.found}</ExplainText></p>
        <dl className="mt-5 grid gap-5 text-[17px] sm:grid-cols-3">
          <div>
            <dt className="font-bold">How sure can we be?</dt>
            <dd><span className="flex items-center gap-2 font-semibold"><span aria-hidden="true" className="flex gap-1">{[1, 2, 3].map((n) => <span key={n} className={`size-3 rounded-full border border-[var(--action)] ${n <= a.sure ? "bg-[var(--action)]" : ""}`} />)}</span>{sureness[a.sure]}</span><span className="text-[var(--ink-2)]"><ExplainText>{a.sureWhy}</ExplainText></span></dd>
          </div>
          <div><dt className="font-bold">Do we do it in Scotland?</dt><dd className="text-[var(--ink-2)]"><ExplainText>{a.here}</ExplainText></dd></div>
          <div><dt className="font-bold">Should we?</dt><dd className="text-[var(--ink-2)]"><ExplainText>{a.should}</ExplainText></dd></div>
        </dl>
        <p className="mt-5"><a className="font-semibold text-[var(--action-text)] underline underline-offset-4" href={sourcesById[a.id].url}>Read the study: {a.place}</a></p>
      </div>
      <button type="button" className="mt-4 min-h-11 rounded-full bg-[var(--action)] px-6 py-2 text-[17px] font-bold text-[var(--action-ink)]" onClick={() => setI((i + 1) % abroad.length)}>{i === abroad.length - 1 ? "Back to the first" : "Next idea"}</button>
    </section>
  );
}

const placeCost = 13726;

/** Turns a yearly budget into rehab places, at the average cost local teams estimated for 2024/25. */
export function RehabPlaces() {
  const [m, setM] = useState(2.3);
  const places = Math.round((m * 1e6) / placeCost / 10) * 10;
  const finish = Math.round((places * 0.35) / 5) * 5;
  const left = Math.round((places * 0.59) / 5) * 5;
  return (
    <figure className={dark}>
      <figcaption className={title}>How many rehab places might the money pay for?</figcaption>
      <label className="mt-4 block font-semibold" htmlFor="rehab-money">Money for one year: <span className="text-[#7be3cf]">£{m.toFixed(1)} million</span></label>
      <input id="rehab-money" type="range" min={0.5} max={20} step={0.1} value={m} aria-valuetext={`£${m.toFixed(1)} million`} onChange={(e) => setM(+e.target.value)} className="mt-1 block h-11 w-full cursor-pointer accent-[#7be3cf]" />
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Pick an amount">
        {[["The Thistle’s yearly money", 2.3], ["£5 million", 5], ["£10 million", 10]].map(([label, v]) => <button key={label} type="button" aria-pressed={m === v} className={chipDark(m === v)} onClick={() => setM(v as number)}>{label}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-5 text-lg"><strong className="block text-[40px] leading-tight text-[#7be3cf]">About {fmt(places)} places</strong>If people left as often as they did in 2023, this is what would happen.</p>
        <dl className="mt-4 space-y-4">
          <Bar main label="Finish rehab" value={`About ${fmt(finish)}`} share={0.35} />
          <Bar main={false} label="Leave early" value={`About ${fmt(left)}`} share={0.59} />
        </dl>
      </div>
      <p className={`mt-4 ${small}`}>Local teams expected to pay about £13,700 a place in 2024/25. New NHS places could cost more or less, and buildings would be extra. The bars are for people who went to rehab for drugs, not alcohol. The rest moved to another service.</p>
    </figure>
  );
}

const whys: { ask: string; answer: string; more: string; source: string }[] = [
  { ask: "Why do so many people die from drugs here?", answer: "More people are hooked, and they take more dangerous mixes.", more: "Compared with England and Wales, more people here have an opioid problem. They’re older, they mix more drugs, and fewer get treatment.", source: "drugs-why-uk" },
  { ask: "But why are the mixes so dangerous?", answer: "Cheap street tablets made the danger worse.", more: "Fakes replaced real chemist tablets, and nobody knows how strong they are. In 2020, drugs like Valium played a part in two thirds of deaths, counting real medicines and street tablets.", source: "drugs-why-tablets" },
  { ask: "But why were so many hooked in the first place?", answer: "Heroin arrived just as the jobs were going.", more: "Heroin shot up in Glasgow from 1979 as factories and pits closed. English studies found many starters were young and jobless. In Scotland, risk peaked for people born from 1970 to 1975.", source: "drugs-why-heroin" },
  { ask: "Other places lost jobs too. Why was it worse here?", answer: "Places like Glasgow were already struggling.", more: "A 40 factor study of early deaths gave clues on drugs too. Glasgow had overcrowded homes, lost young skilled workers to new towns, and left poorer families in run down estates.", source: "drugs-why-glasgow" },
  { ask: "That was 40 years ago. Why is it still happening?", answer: "A hard childhood can raise the risk years later.", more: "Growing up with violence, abuse or a parent with a drug problem raises risk. An English study linked nearly 6 in 10 heroin or crack cases to hard childhoods. Here, 387 children lost a parent to drugs in 2022.", source: "drugs-why-childhood" },
];

/** Five steps back to where it starts, all visible at once so skimmers never miss them. */
export function WhyChain() {
  return (
    <figure className={dark}>
      <figcaption className={title}>Five steps back to why so many got hooked</figcaption>
      <ol className="mt-5 space-y-5">
        {whys.map((w, i) => (
          <li key={w.ask} className="border-l-4 border-[#7be3cf] pl-4">
            <p className="text-[16px] text-[#cfdef4]">{i + 1}. {w.ask}</p>
            <p className="mt-1 text-[21px] font-bold leading-snug text-[#7be3cf]">{w.answer}</p>
            <p className="mt-2 text-[17px]"><ExplainText>{w.more}</ExplainText></p>
            <p className="mt-2 text-[15px]"><a className="underline underline-offset-4" href={sourcesById[w.source].url} target="_blank" rel="noopener noreferrer">See where this comes from</a></p>
          </li>
        ))}
      </ol>
      <p className="mt-5 rounded-lg bg-white/10 p-4 text-lg font-semibold">Some of the risk starts long before anyone takes a drug. So why wait until a child grows up and needs drug treatment before we help?</p>
    </figure>
  );
}
