"use client";

import { useRef, useState } from "react";
import Link from "@/components/IntentLink";
import { CountAfterResult } from "@/components/NewsletterSignup";
import CouncilPicker from "@/components/CrisisGrantCouncil";
import { CRISIS_GRANT_LINES } from "@/lib/data/benefits";
import { benefits, fundingAdvice, work, type Answers } from "@/lib/funding/check";
import { funding, sources } from "@/lib/funding/guides";

const select = "mt-2 block min-h-12 w-full rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 text-base font-normal text-[var(--ink)]";
const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const questions = {
  tenure: { label: "Which home is this for?", options: {
    owner: "I own my main home", rent: "I rent from a private landlord",
    social: "I rent from the council or a housing group", other: "A second home or a home I let out",
  } },
  job: { label: "What do you need most?", options: work },
  heating: { label: "How do you heat your home now?", options: {
    gas: "Gas", electric: "Electric heaters", oil: "Oil or bottled gas", pump: "A heat pump",
    other: "Something else or not sure", none: "I have no working heat",
  } },
  glass: { label: "Which windows do you want to change?", options: {
    single: "Single glazing (one pane)", other: "Double, triple or secondary glazing", unsure: "I’m not sure",
  } },
  household: { label: "Does anyone in your home fit one of these groups?", options: {
    benefit: "Gets a benefit on the list", older: "Aged 75 or over with no working heat",
    medical: "Has an SR1, DS1500 or BASRiS form", no: "None of these", unsure: "Not sure or prefer not to say",
  } },
  home: { label: "Do all three home checks below fit?", options: {
    yes: "Yes, all three", no: "No, at least one does not", unsure: "I’m not sure",
  } },
  started: { label: "Has the work you want help with started?", options: {
    no: "No", yes: "Yes, or it’s done",
  } },
} satisfies { [K in keyof Answers]: { label: string; options: Record<NonNullable<Answers[K]>, string> } };

export function BenefitList() {
  return <details className="rounded-lg bg-[var(--paper)] p-4 text-base">
    <summary className="cursor-pointer font-semibold text-[var(--action-text)]">Which benefits count?</summary>
    <ul className="my-3 list-disc space-y-1 pl-5">{benefits.map(name => <li key={name}>{name}</li>)}</ul>
    <p>A discount for living alone does not count as Council Tax Reduction. Savings Credit alone won’t count either.</p>
  </details>;
}

export default function FundingCheck() {
  const [area, setArea] = useState("");
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [show, setShow] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const [reset, setReset] = useState(0);
  const council = CRISIS_GRANT_LINES.find(item => item.councilSlug === area);
  const resident = answers.tenure === "owner" || answers.tenure === "rent";
  const { tenure, job, heating, started } = answers;
  const advice = show && tenure && job && heating && started
    ? fundingAdvice({ ...answers, tenure, job, heating, started })
    : null;
  function question(key: keyof Answers) {
    const { label, options } = questions[key];
    return <label className="block min-w-0 font-semibold">{label}
      <select required className={select} value={answers[key] ?? ""} onChange={e => {
        setShow(false);
        const next = { ...answers, [key]: e.target.value };
        if (key === "heating" && next.heating !== "none" && next.household === "older") delete next.household;
        setAnswers(next);
      }}>
        <option value="">Choose an answer</option>
        {Object.entries(options).filter(([id]) => id !== "older" || answers.heating === "none").map(([id, text]) =>
          <option key={id} value={id}>{text}</option>)}
      </select>
    </label>;
  }

  return <section data-clarity-mask="true" id="check" className="scroll-mt-24 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-8">
    <h2 className="h2">Check what help you could get</h2>
    <p className="mb-6 mt-3 max-w-[65ch] text-[17px]">Use this for a home in Scotland. We’ll suggest where to start. Only the scheme can say yes. You can pick your council without sharing your postcode.</p>
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div className="min-w-0 space-y-4">
        <h3 className="text-xl font-semibold">Find local help</h3>
        <CouncilPicker key={reset} slug={area} onChange={setArea} />
        {council && <div className="space-y-2 rounded-lg bg-[var(--action-tint)] p-4">
          <p>Ask about free work on homes in your street. Councils can run their own schemes.</p>
          <a className={link} href={new URL(council.url).origin}>Visit the council website for {council.council}</a>
          <p><Link className={link} href={`/areas/${area}`}>See our guide to {council.council}</Link></p>
        </div>}
        <p className="text-base">No heat or money for fuel today? <Link className={link} href="/crisis-grant-scotland#numbers">Find your council’s Crisis Grant number</Link>.</p>
      </div>
      <form className="min-w-0 space-y-5 text-[17px]" onSubmit={event => {
        event.preventDefault();
        setShow(true);
        requestAnimationFrame(() => result.current?.focus());
      }}>
        <h3 className="text-xl font-semibold">Your home and the work</h3>
        {question("tenure")}
        {question("job")}
        {question("heating")}
        {answers.job === "windows" && answers.tenure === "owner" && question("glass")}
        {resident && <>
          <BenefitList />
          <p className="text-base">If you have a form from a health worker for end of life care, choose the form first. There’s no need to tell us what illness you have.</p>
          {question("household")}
          <div className="space-y-2">
            {question("home")}
            <ul className="list-disc space-y-1 pl-5 text-base">
              <li>You’ve lived here for at least six months.</li>
              <li>Your council tax band is A to G. <Link className={link} href="/check-council-tax-band">Check your band</Link>.</li>
              <li>The total floor space is 230 square metres or less.</li>
            </ul>
          </div>
        </>}
        {question("started")}
        <div className="flex flex-wrap items-center gap-5">
          <button className="btn btn-primary" type="submit">Show my options →</button>
          <button type="button" className={link} onClick={() => {
            setAnswers({}); setArea(""); setReset(reset + 1); setShow(false);
            document.getElementById("check")?.scrollIntoView();
          }}>Start again</button>
        </div>
      </form>
    </div>
    {advice && answers.job && <div ref={result} tabIndex={-1} className="mt-7 scroll-mt-24 space-y-4 rounded-xl bg-[var(--action-tint)] p-5 text-[17px] sm:p-7">
      <h3 className="h3">Where to start{council ? ` in ${council.council}` : ""}</h3>
      {advice.urgent && <p><strong>No working heat?</strong> Don’t wait for a grant. If you rent, report the fault now. <Link className={link} href="/struggling-right-now-scotland">Find urgent help today</Link>.</p>}
      {advice.tips.map(tip => <p className="max-w-[68ch]" key={tip}>{tip}</p>)}
      <p>Call <a className={link} href="tel:08088082282">0808 808 2282</a> free or <a className={link} href={sources.contact}>ask Home Energy Scotland to get in touch</a>.</p>
      <div className="flex flex-wrap gap-4">
        {advice.showWarmer && <a className="cta-link" href={sources.warmer}>Official Warmer Homes check</a>}
        <Link className="cta-link" href={funding[answers.job].href}>{funding[answers.job].label} guide →</Link>
        {answers.tenure === "owner" && (answers.job === "solar" || answers.job === "pump") &&
          <a className="cta-link" href={sources.installer}>Find a certified local firm</a>}
      </div>
      <CountAfterResult />
    </div>}
  </section>;
}
