"use client";

import { countTool } from "@/lib/toolCount";
import { useEffect, useRef, useState } from "react";
import { creditByCouncil, localStep, withoutLocalAnswers, creditStart, creditMethods, creditBalances, type Step, type Method, type Balance, type Result, creditChecked, creditSource, paymentAdvice, splitCredit, hallsNote } from "@/lib/data/energyCredit";
import { councils } from "@/lib/data/councils";
import SharePage from "@/components/SharePage";
import WinterDigest from "@/components/winter/WinterDigest";
import { trackEvent } from "@/lib/analytics";
import s from "./tools.module.css";

const areas = councils.map(({name, slug}) => ({name, slug, ...creditByCouncil[slug]}));
type Area = (typeof areas)[number];

function CouncilLinks({ area }: { area: Area }) {
  return <>
    {area.phone && <p>Phone <a href={"tel:" + area.phone.replaceAll(" ", "")}>{area.phone}</a></p>}
    {area.email && <p>Email <a href={"mailto:" + area.email}>{area.email}</a></p>}
    <p><a onClick={() => trackEvent("energy_credit_source", { council: area.slug })} href={area.url}>
      {area.name} {area.note && !area.contactOnly ? "payment notice" : "council website"}
    </a></p>
  </>;
}

function Payment({ area, result }: { area: Area; result?: Result }) {
  const [method, setMethod] = useState<Method>("");
  const [balance, setBalance] = useState<Balance>(result?.kind === "water" ? "water" : "");
  const [amount, setAmount] = useState("");
  const exempt = result?.kind === "exempt" || result?.kind === "student";
  const unsure = result?.verdict === "check";
  const direct = area.direct && method !== "manual";
  const advice = paymentAdvice(area, method, balance, result?.kind);
  const split = splitCredit(amount);
  const methodFirst = area.direct || area.refundDD;
  const showMethod = area.dd || area.ten || area.twelve || area.manual || area.payroll;
  const bankPayment = area.direct && (method === "ten" || method === "twelve" || method === "dd");
  const showBalance = !bankPayment && !(method === "payroll" && area.payroll);
  const showAmount = showBalance && balance === "low" && !direct && !area.standard && area.timing && !area.contactOnly && method !== "payroll";
  const chooseMethod = <label>How did you pay council tax?
    <span className={s.select}><select value={method} onChange={e => setMethod(e.target.value as Method)}>
      <option value="">Choose or leave blank</option>
      {Object.entries(creditMethods).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select></span>
    {!method && <span className="font-normal">“I pay it myself” includes cash, card, bank transfers and standing orders.</span>}
  </label>;
  return <div className={s.result} data-clarity-mask="true">
    <strong>{area.name}</strong>
    {unsure ? <>
      {result.kind === "unknownBill" && <>
        {area.exempt && <p><b>If the home had a qualifying exemption</b><br />{area.exempt}</p>}
        {area.paid && <p><b>If the bill was already paid</b><br />{area.paid}</p>}
        <p>Helping a relative? Ask what proof the council needs to discuss their bill with you.</p>
      </>}
      {result.kind === "moved" && area.move && <p>{area.move}</p>}
      <p>{result.kind === "student" || result.kind === "hmo" ? result.reason : area.halls && result.kind === "shared" ? "This council rules out homes classed as houses in multiple occupation (HMOs) and blocks built for students. Sharing a flat alone doesn’t settle this. Ask how the council classed your home." : "Check the question above with the council for the address on 30 November. You can then go back and change your answer."}</p>
    </> : <>
      {!result && <p>These arrangements apply if you qualify. <a href="#eligibility">Check if you qualify</a>.</p>}
      {!exempt && area.timing && <p><b>{area.timing}</b></p>}
      {area.note && (!exempt || !area.exempt) && <p>{area.note}</p>}
      {area.halls && !result?.kind && <p>{hallsNote(area)}</p>}
      {!area.note && <p>We couldn’t confirm a date for this council. The aim across Scotland is to pay by 31 March 2027. Some checks may take longer.</p>}
      {!result && area.exempt && <details><summary>What if the home is exempt?</summary><p>{area.exempt}</p></details>}
      {!exempt && <div className={s.paymentChoices}>
        {methodFirst && chooseMethod}
        {showBalance &&
          <label>How much was left on the whole 2026/27 bill before the £100?
            <span className="font-normal">Count water and sewerage too. Use the full balance, even if you pay each month.</span>
            <span className={s.select}><select value={balance} onChange={e => {
              setBalance(e.target.value as Balance);
              if (!methodFirst && ["paid", "low"].includes(e.target.value)) setMethod("");
              setAmount("");
            }}>
              <option value="">Choose or leave blank</option>
              {Object.entries(creditBalances).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select></span>
          </label>}
        {!methodFirst && showMethod && balance !== "paid" && balance !== "low" && chooseMethod}
        {showAmount && <label>Exact balance in pounds (optional)
          <input inputMode="decimal" placeholder="For example, 60" value={amount} onChange={e => setAmount(e.target.value)} />
        </label>}
      </div>}
      <div role="status" aria-atomic="true">
        {showAmount && amount && <p>{split ? <>A £100 account credit would clear <b>£{split.cleared.toFixed(2)}</b> and leave <b>£{split.credit.toFixed(2)}</b> in credit.</> : "Enter an amount from £0.01 to £99.99, such as £60 or 60."}</p>}
        {advice.map(line => <p key={line}>{line}</p>)}
        {!exempt && !area.note && (!balance || balance === "standard") && <p>Ask the council “Has the £100 been applied to my account, and what should I pay next?”</p>}
        {!exempt && !method && !balance && showMethod && !area.standard && !area.contactOnly && <p>Choose an option above for more detail.</p>}
      </div>
      <details><summary>No payment, moved home or helping someone else?</summary>
        <p>Check your council tax account, letters and bank statement for the £100. If the date has passed, ask the council to check who qualified on 30 November 2026. Ask where the money went.</p>
        <p>{area.move ?? "If you moved, ask the council for the old address to check the final bill and where it sent any credit or letter."}</p>
        <p>If you manage a relative’s bills, ask whether the council needs their permission to discuss the account. For a joint bill there’s one award. The council decides who gets any refund.</p>
        <p>Only give bank details through a council service you’ve checked yourself. Don’t use links in unexpected messages.</p>
      </details>
      <details><summary>Arrears, water charges or a decision still pending?</summary>
        <p>The £100 can cover this year’s water and sewerage charges. It should not clear debt from earlier years. {area.arrears ?? "Keep to an agreed repayment plan unless the council changes it."}</p>
        <p>If a later decision, appeal or band change covers 30 November 2026, ask the council to check the £100 again.</p>
      </details>
    </>}
    <CouncilLinks area={area} />
    <p><a href={creditSource}>Scottish Government rules</a> · Council details last checked {area.checked ?? creditChecked}</p>
    <p>Only the council name goes in the link. Your postcode and answers stay out of it.</p>
    <SharePage key={area.slug} title={`£100 energy payment in ${area.name}`}
      text={`Here’s what we know about the £100 payment in ${area.name}.`}
      path={`/100-energy-payment-scotland#credit-${area.slug}`}
      label="Share this council update" className="mt-4 [&_a]:text-[16px] [&_span]:text-[16px]" />
    <WinterDigest
      title="When will you get the £100 energy payment in Scotland?"
      path="/100-energy-payment-scotland"
      result
      variant="inline"
      compact
      anchorId={false}
      placementOverride="energy_result"
      heading={`Want updates when energy help and bills change in ${area.name}?`}
    />
  </div>;
}

export default function CreditTracker() {
  const [steps, setSteps] = useState<Step[]>([creditStart]);
  const current = steps[steps.length - 1];
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const completed = useRef(false);
  function resetCounts() {
    started.current = false;
    completed.current = false;
  }
  function move(next: Step[]) {
    if (next.length > 1 && !started.current) {
      started.current = true;
      countTool("energy_started");
    }
    setSteps(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    });
  }
  const [postcode, setPostcode] = useState("");
  const [slug, setSlug] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const area = areas.find(a => a.slug === slug);
  const step = "choices" in current ? current : localStep(current, area);
  const question = "choices" in step;
  useEffect(() => {
    if (!question && started.current && !completed.current) {
      completed.current = true;
      countTool("energy_completed");
      trackEvent("energy_credit_completed");
    }
  }, [question]);
  useEffect(() => {
    function loadArea() {
      const local = areas.find(a => window.location.hash === "#credit-" + a.slug);
      if (local) {
        resetCounts();
        setSteps([creditStart]);
        setPostcode(""); setError(""); setSlug(local.slug);
        document.getElementById("council-check")?.scrollIntoView();
      }
    }
    loadArea();
    window.addEventListener("hashchange", loadArea);
    return () => window.removeEventListener("hashchange", loadArea);
  }, []);
  // The shared home question depends on the council, so a new council starts
  // again from the exemption itself.
  function pickArea(value: string) {
    setSlug(value);
    setSteps(all => withoutLocalAnswers(all));
  }
  function choose(value: string, keepPostcode = false) {
    pickArea(value); if (!keepPostcode) setPostcode(""); setError("");
    if (value) {
      countTool("energy_council_lookup");
      trackEvent("energy_credit_lookup", { council: value });
    }
  }
  async function lookup(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError(""); pickArea("");
    try {
      const res = await fetch("/api/postcode-area", {
        method: "POST", cache: "no-store", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode }),
      });
      const data = await res.json();
      if (!res.ok || !areas.some(a => a.slug === data.council?.slug)) {
        setError(data.error || "Choose your council from the list below.");
      } else choose(data.council.slug, true);
    } catch {
      setError("We could not check that postcode just now. Choose your council below.");
    } finally { setBusy(false); }
  }

  return <>
    <section id="eligibility" className={s.panel} aria-labelledby="eligibility-title" data-clarity-mask="true">
    <h2 id="eligibility-title">Can my household get the £100?</h2>
    {area && <p className={s.chosen}>Checking <a href="#council-check">{area.name}</a></p>}
    <div className={s.flow}>
      <h3 ref={heading} tabIndex={-1} data-verdict={question ? undefined : step.verdict}>
        {question ? step.title : <>
          <span className={s.verdict}>{step.verdict === "yes" ? "Yes" : step.verdict === "no" ? "No" : "Check"}</span>
          {step.verdict === "yes" ? "This home should get £100" :
            step.verdict === "no" ? "This home doesn’t qualify" : "We can’t tell yet"}
        </>}
      </h3>
      {question ? <>
        {step.hint && <p>{step.hint}</p>}
        {step.help && <details key={step.title} className={s.help}>
          <summary>What do these terms mean?</summary>
          <p>{step.help}</p>
        </details>}
        <div className={s.answers}>
          {step.choices.map(([label, next]) => <button type="button" key={label} onClick={() => move([...steps, next])}>
            {label}<span aria-hidden="true">→</span>
          </button>)}
        </div>
      </> : <>
        <p>{step.reason}</p>
        {step.verdict === "yes" && <p>{step.kind === "exempt" || step.kind === "student" ? "There’s one £100 payment per home. Check how your council pays exempt homes. You may need to give bank details or ask for the payment." : "You don’t need to apply. There’s one £100 payment per home, even if you’ve paid your bill in full."}</p>}
        {step.verdict !== "no" && <p><a href="#council-check">{step.verdict === "yes" ? "Check payment dates and refunds" : "Find your council below"}</a></p>}
      </>}
      {step.showBand &&
        <p><a href="https://www.saa.gov.uk/" target="_blank" rel="noreferrer">Look up the band by address (opens a new tab)</a></p>}
      {steps.length > 1 && <div className={s.controls}>
        <button type="button" onClick={() => move(steps.slice(0, -1))}>Back</button>
        <button type="button" onClick={() => { resetCounts(); move([creditStart]); }}>Start again</button>
      </div>}
    </div>
    </section>
    <section id="council-check" className={s.panel} aria-labelledby="credit-title">
      <h2 id="credit-title">{!question && step.verdict !== "yes" ? "Find your council" : "How and when will I get the £100?"}</h2>
      <p>Use the postcode for your home on 30 November 2026. If you’ve moved, use your old one.</p>
    <form onSubmit={lookup} className={s.grid} data-clarity-mask="true">
      <label>Scottish postcode<input autoComplete="postal-code" value={postcode} disabled={busy} required maxLength={10}
        onChange={e => {setPostcode(e.target.value); pickArea(""); setError("");}} placeholder="For example, G12 8QQ"/></label>
      <button disabled={busy}>{busy ? "Checking…" : "Find my council"}</button>
    </form>
    {error && <p role="alert">{error}</p>}
    <label>Or choose your council<span className={s.select}><select value={slug} disabled={busy} onChange={e => choose(e.target.value)}>
      <option value="">Choose a council</option>{areas.map(a => <option value={a.slug} key={a.slug}>{a.name}</option>)}
    </select></span></label>
    <span className="sr-only" role="status">{area ? "Showing details for " + area.name : ""}</span>
    {area && (!question && step.verdict === "no"
      ? <div className={s.result}><strong>{area.name}</strong>{step.kind === "student" && <p>{step.reason}</p>}<p>If the council’s records have changed, ask it to check the position on 30 November 2026.</p><CouncilLinks area={area} /></div>
      : <Payment key={area.slug + (question ? "general" : step.kind ?? step.verdict)} area={area} result={question ? undefined : step} />)}
    <details><summary>Compare all 32 councils</summary>
      <p>Full list checked {creditChecked}. Western Isles updated 31 December 2026. Select a council above for payment and refund details. A missing date doesn’t mean you’ve missed out.</p>
      <ul className={s.list}>{areas.map(a => <li key={a.slug}><b>{a.name}</b> · {a.timing ?? "No payment date verified"}
        {a.note && <p>{a.note}</p>}{a.paid && <p><b>Already paid?</b> {a.paid}</p>}
        {a.exempt && <p><b>Eligible exempt homes</b> {a.exempt}</p>}
        <CouncilLinks area={a} />
      </li>)}</ul>
    </details>
  </section></>;
}
