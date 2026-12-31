"use client";

import { useState, type FocusEvent } from "react";
import CrisisGrantResult from "./CrisisGrantResult";
import CrisisGrantCouncil, { GrantContact } from "./CrisisGrantCouncil";
import CrisisGrantDraft from "./CrisisGrantDraft";
import CrisisGrantEmail from "./CrisisGrantEmail";
import styles from "./CrisisGrantCheck.module.css";
import CrisisGrantScore from "./CrisisGrantScore";
import { G, ExplainText } from "@/components/Glossary";
import {
  checkCrisisGrant,
  emptyCrisisGrantAnswers,
  emptyGrantDraft,
  prepareGrantDraft,
  type GrantScoreTarget,
  grantAnswersWithBudget,
  GRANT_RULES,
  type CrisisGrantAnswers,
  type GrantQuestion,
} from "@/lib/crisisGrantCheck";
import {
  CRISIS_GRANT_INCOME_SOURCE,
  CRISIS_GRANT_INCOME_WORKBOOK,
} from "@/lib/data/crisisGrantIncomeThresholds";

type Option = { value: string; label: string };

const yesNo = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
] as const;

const inputClass = "w-full min-w-0 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 py-2.5 text-base text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]";
const captionClass = "text-[15px] leading-relaxed text-[var(--ink-2)]";
const linkClass = "font-semibold text-[var(--action-text)] underline underline-offset-2";
const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

function Question({
  field, label, value, options, onChange, hint,
}: {
  field: keyof CrisisGrantAnswers;
  label: string;
  value: string;
  options: readonly Option[];
  onChange: (value: string) => void;
  hint?: string;
}) {
  if (options === yesNo) {
    return (
      <fieldset id={`grant-${field}`} className="min-w-0 scroll-mt-4 space-y-2">
        <legend className="text-base font-semibold leading-snug">{label}</legend>
        {hint && <p className={captionClass}><ExplainText>{hint}</ExplainText></p>}
        <div className="grid grid-cols-3 gap-2">
          {options.map((item) => (
            <label key={item.value} className="relative cursor-pointer">
              <input type="radio" name={label} checked={value === item.value} value={item.value}
                onChange={() => onChange(item.value)} className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0" />
              <span className="flex h-full min-h-12 items-center justify-center rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-1 py-2 text-center text-base font-medium peer-checked:border-[var(--action)] peer-checked:bg-[var(--action)] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--brand)]">{item.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <label id={`grant-${field}`} className="block scroll-mt-4 space-y-1.5 text-base font-medium text-[var(--ink)]">
      <span className="block">{label}</span>
      {hint && <span className={`block font-normal ${captionClass}`}>{hint}</span>}
      <select value={value} onChange={(event) => onChange(event.target.value)} className={inputClass}>
        <option value="">Choose</option>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}

function SectionTitle({ number, children }: { number: number; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-3 text-xl font-semibold">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--action)] text-base font-semibold text-white">{number}</span>
      {children}
    </h3>
  );
}

export default function CrisisGrantCheck({ guide = false }: { guide?: boolean }) {
  const [raw, setAnswers] = useState(emptyCrisisGrantAnswers);
  const [draft, setDraft] = useState(emptyGrantDraft);
  const [expanded, setExpanded] = useState(false);
  const [reset, setReset] = useState(0);
  const [checkedAt] = useState(() => new Date());
  const answers = grantAnswersWithBudget(raw.pastApplication === "no"
    ? { ...raw, sameRequest: "no", threeAwards: "no" } : raw, draft);
  const application = prepareGrantDraft(draft, answers);
  const result = checkCrisisGrant(answers, checkedAt);
  const issues = result.checks.filter((check) => check.status === "rule");
  const firstGap = application.sections.flatMap((section) => section.points).find((point) => !point.earned);
  const estimate = result.estimate === null ? null : Math.round(result.estimate / 5) * 5;
  const chance = result.conflict || application.hasErrors ? "Check your answers"
    : issues.length ? "Check the rules"
    : estimate !== null ? "Group estimate · " + estimate + "%" : "Updates as you type";

  function keepFieldVisible(event: FocusEvent<HTMLDivElement>) {
    const input = event.target;
    if (!input.matches("textarea, input, select")) return;
    requestAnimationFrame(() => {
      const letter = document.getElementById("grant-letter");
      if (!letter || document.activeElement !== input) return;
      const fieldBox = input.getBoundingClientRect();
      const dock = letter.getBoundingClientRect();
      if (dock.left < fieldBox.right && fieldBox.bottom > dock.top - 12) {
        window.scrollBy({ top: fieldBox.bottom - dock.top + 16, behavior: "instant" });
      }
    });
  }

  function focus(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    const input = target.querySelector<HTMLElement>("input:checked, select, textarea") ?? target.querySelector<HTMLElement>("input") ?? target;
    input.focus({ preventScroll: true });
    target.scrollIntoView({ block: "center", behavior: "instant" });
  }

  function addDetail(target: GrantScoreTarget) {
    setExpanded(false);
    const id = "draft" in target ? "grant-draft-" + target.draft
      : target.question === "otherMoney" && application.gap !== null ? "grant-draft-available"
      : "grant-" + target.question;
    requestAnimationFrame(() => focus(id));
  }

  function showReview() {
    setExpanded(false);
    requestAnimationFrame(() => {
      const review = document.getElementById("grant-review");
      review?.focus({ preventScroll: true });
      review?.scrollIntoView({ block: "start" });
    });
  }

  function editLetter() {
    setExpanded(true);
    requestAnimationFrame(() => {
      const message = document.getElementById("grant-email-message");
      message?.focus({ preventScroll: true });
      message?.scrollIntoView({ block: "nearest" });
    });
  }

  function pick(field: keyof CrisisGrantAnswers, label: string, options: readonly Option[], hint?: string) {
    const check = answers[field] && result.checks.find((item) => item.field === field);
    return (
      <div key={field} className="min-w-0 space-y-2">
        <Question field={field} label={label} hint={hint} value={answers[field]} options={options}
          onChange={(value) => setAnswers((current) => ({ ...current, [field]: value }))} />
        {check && check.status !== "fits" && (
          <div className="border-l-4 border-[var(--action-text)] bg-[var(--surface-2)] px-3 py-2 text-[15px] leading-relaxed" role="status">
            <strong>{check.status === "rule" ? "What could qualify" : "What to explain"}</strong>
            <p><ExplainText>{check.detail}</ExplainText></p>
            <p className="mt-1"><ExplainText>{check.action}</ExplainText></p>
          </div>
        )}
      </div>
    );
  }

  function write(part: "event" | "need" | "risk" | "money" | "support") {
    return <CrisisGrantDraft part={part} application={application} draft={draft} setDraft={setDraft} answers={answers} />;
  }

  return (
    <section id={guide ? undefined : "approval-check"} aria-labelledby="grant-check-heading" data-clarity-mask="true"
      className={`not-prose scroll-mt-4 text-base text-[var(--ink)] ${guide ? "" : "mt-9 sm:mt-11"}`}>
      {!guide && (
      <div className="rounded-[18px] bg-[#142c54] px-5 py-5 text-white sm:px-7 sm:py-6">
        <h2 id="grant-check-heading" className="text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight">Build your Crisis Grant application</h2>
        <p className="mt-2 text-[17px] leading-relaxed text-[#e1edff]">
          Your answers build an editable letter. Follow the +1 tips to fill in missing details before you apply.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-base font-semibold underline-offset-4">
          <button type="button" className="underline" onClick={showReview}>Check my chances and score</button>
          <button type="button" className="underline" onClick={editLetter}>View and edit my letter</button>
          <a className="underline" href={GRANT_RULES.councilFinder} target="_blank" rel="noopener noreferrer">Need help now? Apply straight away</a>
        </div>
      </div>
      )}
      <div className={styles.workspace}>
        <div className={styles.fields} onFocus={keepFieldVisible}>
          <section>
            <SectionTitle number={1}>Your council</SectionTitle>
            <CrisisGrantCouncil key={reset} slug={answers.council} onChange={(council) => setAnswers((current) => ({ ...current, council }))} />
            {answers.council && (
              <div className="space-y-2 rounded-xl bg-[var(--surface-2)] p-4">
                <div className="min-[920px]:hidden"><GrantContact slug={answers.council} /></div>
                <p className={captionClass}><strong>Can’t open the form?</strong> Phone and ask for the Scottish Welfare Fund team. Ask if they can take your claim and give you a reference number.</p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] min-[920px]:grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            {pick("age", "How old are you?", [
              { value: "under16", label: "Under 16" },
              { value: "16to24", label: "16 to 24" },
              { value: "25plus", label: "25 or over" },
              { value: "unsure", label: "Not sure" },
            ])}
            {pick("area", "What’s your link to this council area?", [
              { value: "local", label: "I live here or I’m about to move here" },
              { value: "homeless", label: "I’m homeless" },
              { value: "stranded", label: "I’m stranded here and need help to get home" },
              { value: "other", label: "None of these" },
              { value: "unsure", label: "Not sure" },
            ])}
            </div>
            <p className={captionClass}><ExplainText>Your answers stay on this page. We leave your age, income and immigration status out of the letter.</ExplainText></p>
            <a href="#grant-situation" className="cta-link">Next, tell us what happened <span aria-hidden="true">→</span></a>
          </section>
          <section id="grant-situation">
            <SectionTitle number={2}>What’s happened?</SectionTitle>
            {pick("cost", "What do you need the grant for?", [
              { value: "essentials", label: "Food, heat or other basic costs in a crisis" },
              { value: "disaster", label: "Things I need after a fire, flood or other disaster" },
              { value: "travel", label: "Urgent travel, including getting home if stranded" },
              { value: "debt", label: "Only rent I owe or other debt (apart from a fuel meter emergency)" },
              { value: "other", label: "Something else" },
              { value: "unsure", label: "Not sure" },
            ])}
            {write("need")}
            {pick("needNow", "Do you need help with a cost right now?", yesNo)}
            {pick("crisis", "Are you facing an emergency or dealing with a disaster?", yesNo, "It can build up over time. What matters is why you need help now.")}
            {write("event")}
            {pick("harm", "Could going without help put you or your family at serious risk?", yesNo, "Think about what could happen if you go without food, heat or what you need.")}
            {write("risk")}
            <a href="#grant-money" className="cta-link">Work out how much you need <span aria-hidden="true">→</span></a>
          </section>
          <section id="grant-money">
            <SectionTitle number={3}>Your money</SectionTitle>
            {write("money")}
            {application.gap === null && (
              pick("otherMoney", "Can you get enough money or help in time?", [
              { value: "none", label: "No, I have nothing I can use in time" },
              { value: "some", label: "I have some money or help but I’m still short" },
              { value: "enough", label: "Yes, I have enough to cover it" },
              { value: "unsure", label: "Not sure" },
            ], "Include savings and any help you can get in time.")
            )}
            {write("support")}
            <a href="#grant-rules" className="cta-link">Check the grant rules <span aria-hidden="true">→</span></a>
          </section>
          <section id="grant-rules">
            <SectionTitle number={4}>Check the grant rules</SectionTitle>
            <p className={captionClass}>These answers help check your chances. If you’ve applied before, tell the council what’s changed. You can still apply if you’re unsure.</p>
            {pick("pastApplication", "Has anyone in your household applied in the last 12 months?", yesNo,
              "Count Crisis Grants and Community Care Grants, even if the council said no.")}
            {answers.pastApplication && answers.pastApplication !== "no" && <>
            {pick("sameRequest", "In the last 28 days, have you asked for the same thing and had a decision?", [
              { value: "no", label: "No" },
              { value: "changed", label: "Yes, and something that matters has changed" },
              { value: "unchanged", label: "Yes, and nothing that matters has changed" },
              { value: "unsure", label: "Not sure" },
            ], "For living costs, only count a claim for the same period. A new period is different.")}
            {pick("threeAwards", "Have you received three or more Crisis Grants in the last 12 months?", yesNo, "Count grants you got from any Scottish council. Leave out those paid to someone else.")}
            </>}
            {pick("benefit", "Do you get, qualify for or have a claim in for one of these benefits?", yesNo,
              "Universal Credit, income based Jobseeker’s Allowance, Income Support, income related Employment and Support Allowance, or Pension Credit.")}
            {(answers.benefit === "no" || answers.benefit === "unsure") && (
              <fieldset className="space-y-4 rounded-lg border border-[var(--rule)] bg-[var(--surface-2)] p-3 sm:p-4">
                <legend className="px-2 text-base font-semibold">Optional check on pay</legend>
                <p className={captionClass}>
                  The <G t="welfare-fund-income-threshold">income guide</G> uses take home pay and
                  who lives with you. Skip this if you can’t get to your money or the figures
                  won’t show what you can use now.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {pick("adults", "How many adults?", [
                    { value: "one", label: "One adult" },
                    { value: "two", label: "A couple" },
                    { value: "unsure", label: "Other or not sure" },
                  ])}
                  {pick("children", "How many children?", [
                    ...Array.from({ length: 7 }, (_, index) => ({ value: String(index), label: String(index) })),
                    { value: "more", label: "More than 6" },
                    { value: "unsure", label: "Not sure" },
                  ])}
                  {pick("housing", "Do you pay rent?", [
                    { value: "rent", label: "I rent" },
                    { value: "none", label: "I have no housing costs" },
                    { value: "other", label: "Other housing costs or not sure" },
                  ])}
                  <label className="block space-y-1.5 text-base font-medium text-[var(--ink)]">
                    <span className="block">Monthly take home pay in pounds</span>
                    <input
                      className={inputClass}
                      type="text"
                      inputMode="decimal"
                      maxLength={16}
                      autoComplete="off"
                      value={answers.monthlyEarnings}
                      onChange={(event) => setAnswers({ ...answers, monthlyEarnings: event.target.value })}
                    />
                    <span className={`block font-normal ${captionClass}`}>Include your partner’s pay if you have one. Enter the amount without commas, like 950.50.</span>
                  </label>
                </div>
              </fieldset>
            )}
            {result.incomeGuide.status !== "noMatch" && result.incomeGuide.status !== "outOfDate" && (
              <p className={captionClass}>
                2026/27 guide figure for these answers: <strong>{pounds.format(result.incomeGuide.threshold / 100)} a month</strong>.
                The tables assume adults are at least 25. The rent figures assume private rent at the full
                {" "}<G t="local-housing-allowance">Local Housing Allowance</G> rate. The council can look at your own case.
              </p>
            )}
            {pick("publicFundsRestriction", "Do immigration rules limit your access to public funds?", [
              { value: "no", label: "No restriction on public funds" },
              { value: "yes", label: "Yes, I have a restriction" },
              { value: "unsure", label: "Not sure" },
            ])}
            <button type="button" className="btn btn-primary w-full justify-center" onClick={showReview}>Check my chances and score</button>
          </section>
          <section id="grant-review" tabIndex={-1} className="scroll-mt-4 outline-none">
            <SectionTitle number={5}>Your chances and application score</SectionTitle>
            {!answers.council && <button type="button" className={linkClass} onClick={() => focus("grant-postcode")}>Find your council to see local figures</button>}
            <CrisisGrantResult answers={answers} result={result} onEdit={(field: GrantQuestion) => addDetail({ question: field })}>
              <CrisisGrantScore application={application} onAdd={addDetail} />
            </CrisisGrantResult>
            <div id="grant-send" className="scroll-mt-4 space-y-3 border-t border-[var(--rule)] pt-4">
              <h3 className="text-xl font-semibold">Ready to apply?</h3>
              <p>Read your letter and check the sums, dates and name. Copy it into the council form or use it when you phone. Ask for a claim number.</p>
              <button type="button" className="btn btn-ghost" onClick={editLetter}>Review and copy my letter</button>
              <div className="min-[920px]:hidden"><GrantContact slug={answers.council} /></div>
              <p><a className={linkClass} target="_blank" rel="noopener noreferrer" href={GRANT_RULES.urgentHelp}>Other help with food, heat or money</a> · <a className={linkClass} href="#refused">Already refused?</a></p>
            </div>
          </section>
        </div>
        <CrisisGrantEmail key={reset} slug={answers.council} application={application} chance={chance}
          expanded={expanded} onToggle={() => setExpanded(!expanded)} onReview={showReview} nextDetail={firstGap && { label: firstGap.label, go: () => addDetail(firstGap.target) }}
          onAmounts={() => addDetail({ draft: "cost" })} />
      </div>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--rule)] pb-5">
        <p className={captionClass}>Reloading clears your answers. Leave out bank details and National Insurance numbers.</p>
        <button className={linkClass} type="button" onClick={() => {
          setReset((value) => value + 1);
          setAnswers(emptyCrisisGrantAnswers);
          setDraft(emptyGrantDraft);
          setExpanded(false);
          requestAnimationFrame(() => focus("grant-postcode"));
        }}>Clear and start again</button>
        <details className="w-full">
          <summary className="cursor-pointer text-base font-semibold">Which rules we check</summary>
          <div className={`mt-3 space-y-3 ${captionClass}`}>
            <p>We match your answers to the law and the April 2026 Scottish Government guide. A blank answer means there’s a fact to check. We use the 2026/27 pay tables until 31 March 2027.</p>

            <ul className="list-disc space-y-2 pl-5">
              <li><a className={linkClass} href={GRANT_RULES.act}>Welfare Funds (Scotland) Act 2015, section 2</a> and <a className={linkClass} href={GRANT_RULES.regulations}>2016 Regulations</a> cover the crisis test, who can apply and past awards.</li>
              <li><a className={linkClass} href={GRANT_RULES.decision}>The four decision checks</a> and <a className={linkClass} href={GRANT_RULES.crisis}>Crisis Grant guidance</a> show the details staff look for.</li>
              <li><a className={linkClass} href={CRISIS_GRANT_INCOME_WORKBOOK}>2026/27 Scottish Government pay tables (Excel)</a> and <a className={linkClass} href={CRISIS_GRANT_INCOME_SOURCE}>official downloads for the guidance</a>.</li>
              <li><a className={linkClass} href={GRANT_RULES.excluded}>Costs the fund cannot pay</a>, <a className={linkClass} href={GRANT_RULES.publicFunds}>rules on public funds</a> and <a className={linkClass} href={GRANT_RULES.priority}>how councils set the level they pay at</a>.</li>
            </ul>
          </div>
        </details>
      </div>
    </section>
  );
}
