"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CountAfterResult } from "@/components/NewsletterSignup";
import Planner from "./Planner";
import Breakdown from "./Breakdown";
import AwardComparison from "./AwardComparison";
import {
  canCompareCredit,
  mainAmount,
  periodInPlan,
  pastPayment,
  referenceFigures,
  rentIllustration,
} from "./figures";
import { Backdating } from "./Backdating";
import { ukToday } from "./pensionAge";
import LeaveCheck from "./LeaveCheck";
import {
  actionKey,
  calculationGap,
  careWarning,
  payLabel,
  priorityCards,
} from "./presentation";
import { carerStatus, energyQuestions } from "./check";
import { creditMethods, creditBalances } from "@/lib/data/energyCredit";
import BirthQuestion from "./BirthQuestion";
import { PayCalculator } from "./inputs";
import { DraftContext } from "./drafts";
import { Guided, guided } from "./Guided";
import { guidedAnswer } from "./check";
import { site } from "@/lib/site";
import { numeric, countFields, universal, creditEstimate } from "./check";
import { grant } from "./results";
import {
  HOME,
  revised,
  clean,
  moneyFor,
  questionsFor,
  optionalFields,
  stageFor,
  stageNames,
  ratesCurrent,
  unlockableFor,
  unlockTotal,
  yearlyTotal,
  type Answers,
  type Field,
} from "./check";
import { QUESTIONS, blank, example, explain } from "./questions";
import {
  CHAIN_TITLE,
  checkCards,
  claimCards,
  money,
  paidCards,
  type Card,
} from "./results";
import s from "./calculator.module.css";

const icons = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  back: "M20 12H4m7-7-7 7 7 7",
  lock: "M6 10h12a2 2 0 0 1 2 2v8H4v-8a2 2 0 0 1 2-2Zm1 0V7a5 5 0 0 1 10 0v3m-5 4v2",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0",
  people:
    "M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21a7 6 0 0 1 14 0m0-17a4 4 0 0 1 0 8m2 3q4 1 4 6",
  list: "M9 4h6v4H9zM8 6H5v15h14V6h-3M8 13l1 1 2-3m2 2h3m-8 4h8",
  home: "m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9",
  pound: "M18 6c-2-5-11-4-10 3l1 6q0 3-4 5h14M5 12h10",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7z",
  heart:
    "M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.6 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z",
  tv: "M3 7h18v12H3zM8 3l4 4 4-4",
  print: "M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM16 11h2",
  share: "M12 15V3m-5 5 5-5 5 5M5 12v9h14v-9",
  phone:
    "M6 3h4l1.5 5-2.5 2a12 12 0 0 0 5 5l2-2.5 5 1.5v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2Z",
};
type IconKey = keyof typeof icons;
function Icon({ name }: { name: IconKey }) {
  return (
    <svg
      aria-hidden="true"
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

type Area = {
  code: string;
  name: string;
  slug: string;
  rates: Record<string, number>;
};
type Ask = Exclude<Field, "frequency" | "mode">;
type View = "start" | "results" | Ask;
const tel = (n: string) => "tel:" + n.replace(/\s/g, "");
const FREQUENCY = {
  four: "every four weeks",
  week: "a week",
  month: "a month",
};

export default function Calculator({ areas }: { areas: Area[] }) {
  const [drafts] = useState(() => new Map<string, unknown>());
  const savedDraft = useRef<Map<string, unknown> | null>(null);
  const [a, setAnswers] = useState<Answers>(blank);
  const [view, setView] = useState<View>("start");
  const [other, setOther] = useState(false);
  const [demo, setDemo] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [pastWeeks, setPastWeeks] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const [shared, setShared] = useState("");
  const [comparison, setComparison] = useState<Answers | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function show(next: View) {
    setConfirmReset(false);
    setView(next);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      heading.current?.focus({ preventScroll: true });
    });
  }
  // Browser history only holds a view name and a session token, never household answers.
  const session = useRef("");
  // A client navigation can retain the previous document's analytics scripts.
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-sc-tracked"))
      window.location.reload();
  }, []);
  const [mode, setMode] = useState("Full check");
  function go(next: View) {
    window.history.pushState(
      { checker: next, run: session.current },
      "",
      location.pathname,
    );
    show(next);
  }
  useEffect(() => {
    const back = (e: PopStateEvent) => {
      const k = e.state?.checker;
      if (!k && location.hash) return;
      if (!session.current || session.current !== e.state?.run || !k) {
        show("start");
        return;
      }
      const needed = questionsFor(a);
      const missing = needed.find((key) => !a[key]);
      if (k === "results" || !needed.includes(k))
        show((missing as Ask) ?? "results");
      else show(k);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [a]);
  function start(relative: boolean, sample = false) {
    drafts.clear();
    savedDraft.current = null;
    session.current = crypto.randomUUID();
    setComparison(null);
    setOther(relative);
    setDemo(sample);
    setAnswers(sample ? example : { ...blank, mode });
    setDone([]);
    setPastWeeks(0);
    setShared("");
    go(sample ? "results" : "council");
  }
  function answer(
    k: Field,
    value: string,
    work?: string,
    travel?: string,
    under35?: boolean,
    over75?: boolean,
    savingsAge?: import("./check").SavingsAge,
  ) {
    setDone([]);
    setPastWeeks(0);
    setShared("");
    let next = revised(a, k, value);
    if (k === "age") {
      if (a.under35 !== under35 && a.rentEstimate) {
        next.housing = "";
        delete next.rentEstimate;
      }
      next = clean({
        ...next,
        under35,
        ownSavingsAge: savingsAge,
        ownBand: work,
        access: travel ?? "",
      });
    }
    if (k === "partnerAge")
      next = clean({
        ...next,
        partnerBand: work,
        partner75: over75,
        partnerSavingsAge: savingsAge,
      });
    setAnswers(next);
    return next;
  }
  function advance(next: Answers) {
    // Drop drafts belonging to a previous household or an inapplicable route.
    const active = questionsFor(next);
    for (const key of drafts.keys()) {
      const [name, input] = key.split(":");
      const field = name as Field;
      // A rate change invalidates the selected room limit, not the rent paid.
      if (
        view === "disability" &&
        field === "housing" &&
        active.includes(field) &&
        ["amount", "freq", "route", "freeWeeks", "customWeeks"].includes(input)
      )
        continue;
      if (
        !active.includes(field) ||
        (a[field] && !next[field] && field !== view)
      )
        drafts.delete(key);
    }
    const missing = questionsFor(next).find((k) => !next[k]);
    go((missing as Ask) ?? "results");
  }

  const asked = questionsFor(a) as Ask[];
  const area = areas.find((c) => c.slug === a.council);
  const header =
    view === "start" ? null : (
      <div className={s.restart} data-confirm={confirmReset}>
        <span role="status">
          {confirmReset ? "Clear all answers?" : demo ? "Example" : a.mode}
        </span>
        <button type="button" onClick={() => setConfirmReset(!confirmReset)}>
          {confirmReset ? "Keep answers" : "Start again"}
        </button>
        {confirmReset && (
          <button
            type="button"
            onClick={() => {
              drafts.clear();
              savedDraft.current = null;
              session.current = "";
              setMode("Full check");
              setComparison(null);
              setAnswers(blank);
              setDemo(false);
              setDone([]);
              setPastWeeks(0);
              setShared("");
              window.history.replaceState({}, "", location.pathname);
              show("start");
            }}
          >
            Clear answers
          </button>
        )}
      </div>
    );
  let body;
  if (view === "start") body = startScreen();
  else if (view === "results")
    body = !ratesCurrent()
      ? expiredScreen()
      : a.age !== "Not sure"
        ? resultsScreen()
        : tooYoungScreen();
  else body = questionScreen(view);

  /* data-clarity-mask hides everything on these screens, including answers
     about health and money, from Microsoft Clarity recordings. */
  return (
    <div className={s.shell} data-clarity-mask="true">
      {view !== "start" && <LeaveCheck />}
      {header}
      <div className={s.main} key={view}>
        {view === "start" || view === "results" ? (
          body
        ) : (
          <DraftContext.Provider value={{ values: drafts, screen: view }}>
            {body}
          </DraftContext.Provider>
        )}
      </div>
    </div>
  );

  function startScreen() {
    return (
      <>
        <section className={s.hero}>
          <div className={s.intro}>
            <p className={s.eyebrow}>Scottish benefits calculator</p>
            <h1 tabIndex={-1} ref={heading}>
              What could you be <em>missing out on?</em>
            </h1>
            <p>
              See how much Universal Credit, Pension Credit and help with bills
              your household could get. Both checks are free.
            </p>
            <div
              className={s.mode}
              role="group"
              aria-label="Choose level of detail"
            >
              {["Full check", "Quick check"].map((m) => (
                <button
                  type="button"
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  <span>{m}</span>
                  <span className={s.modeNote}>
                    {m === "Full check"
                      ? "Detailed £ estimate"
                      : "Rough £ estimate"}
                  </span>
                </button>
              ))}
            </div>
            <p className={s.modeHelp}>
              {mode === "Quick check"
                ? "Use rough figures for pay, pensions and rent. We’ll show what you could get and what could change it."
                : "Use payslips, pension letters and rent details for a more precise estimate. You can skip anything you don’t know."}
            </p>
            <button
              type="button"
              className={s.primary}
              onClick={() => start(false)}
            >
              Start my check <Icon name="arrow" />
            </button>
            <button
              type="button"
              className={s.secondary}
              onClick={() => start(true)}
            >
              <Icon name="people" />
              I’m checking for someone else
            </button>
          </div>
          <div className={s.photo}>
            <Image
              src="/images/editorial/benefits-check-glasgow.webp"
              alt="A man walking through Royal Exchange Square in Glasgow"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 48vw"
            />
            <button
              type="button"
              className={s.sample}
              onClick={() => start(true, true)}
            >
              <span className={s.symbol}>
                <Icon name="list" />
              </span>
              <span>
                <strong>Try an example</strong>See what a finished plan looks
                like
              </span>
              <Icon name="arrow" />
            </button>
          </div>
        </section>
        {ratesCurrent() && (
          <details className={s.script} id="weekly-pay">
            <summary>Work out weekly take home pay</summary>
            <p>
              For employees below State Pension age. Enter an hourly rate and
              paid hours. Add the tax code if you know it.
            </p>
            <PayCalculator />
          </details>
        )}
        <section className={s.features} aria-label="How the check works">
          {(
            [
              [
                "lock",
                "Private",
                "Answers stay in this page. Back keeps them. Refreshing, leaving or starting again clears them.",
              ],
              [
                "pound",
                "One claim can open another",
                "See which other payments are worth checking after an award.",
              ],
              [
                "phone",
                "What to say when you call",
                "You’ll get the phone number, the words to use and what to have ready.",
              ],
            ] as const
          ).map(([icon, title, desc]) => (
            <div key={title}>
              <span className={s.symbol}>
                <Icon name={icon} />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </section>

        <section
          className={s.trust}
          aria-labelledby="how-we-calculate-heading"
        >
          <div className={s.trustHead}>
            <p className={s.eyebrow}>How we calculate your benefits</p>
            <h2 id="how-we-calculate-heading">
              Built for Scotland. Checked against the official rules.
            </h2>
            <p>
              Most UK benefits calculators treat Scotland as an afterthought. We
              built this one from scratch around Scottish payments, Scottish
              income tax, local council rules and published 2026/27 figures.
            </p>
          </div>

          <dl className={s.proofGrid}>
            <div>
              <dt>Scottish councils covered</dt>
              <dd>32 of 32</dd>
              <span>
                Every council’s 2026/27 bands, reduction links, Crisis Grant
                lines and £100 payment rules.
              </span>
            </div>
            <div>
              <dt>Scottish rental areas</dt>
              <dd>All 18</dd>
              <span>
                Official 2026/27 private rent limits matched locally from your
                postcode.
              </span>
            </div>
            <div>
              <dt>Automated rule checks</dt>
              <dd>100+</dd>
              <span>
                Checked against official DWP worked examples and over 1,000
                council and band combinations.
              </span>
            </div>
            <div>
              <dt>Calculator answers saved on our servers</dt>
              <dd>None</dd>
              <span>
                Free to use, no login or email needed, and every calculation
                runs on your own device.
              </span>
            </div>
          </dl>

          <div className={s.trustCards}>
            <div>
              <h3>Published 2026/27 rules, never guesswork</h3>
              <p>
                Every rate comes directly from official DWP, HMRC, Social
                Security Scotland and council guidance for 2026/27. When rates
                change in April 2027, estimates pause automatically until the
                new figures are checked.
              </p>
            </div>
            <div>
              <h3>Built around Scottish-only support</h3>
              <p>
                Includes Scottish Child Payment, Pension Age Disability Payment,
                Carer Support Payment, Best Start grants, Scottish take home pay
                rules and local council help that UK-wide tools often miss.
              </p>
            </div>
            <div>
              <h3>Every figure shows its working</h3>
              <p>
                Open any estimate to see the exact allowances, rent limits, work
                deductions and savings rules used. Already claiming? You can
                compare our estimate directly against your current award letter.
              </p>
            </div>
            <div>
              <h3>Honest when a case is complex</h3>
              <p>
                We never invent a number where the rules are too complex to
                estimate safely. Instead, we tell you clearly, explain what
                could change the result, and give you the free advice number.
              </p>
            </div>
          </div>

          <div className={s.trustFoot}>
            <p>
              <strong>Independent and non-profit.</strong> Scotland Counted is
              not part of the DWP, HMRC or Social Security Scotland. Official
              agencies make the final decision on any claim.
            </p>
            <Link href="/benefits-calculator/rules" className={s.trustLink}>
              Read every rule and official source <Icon name="arrow" />
            </Link>
          </div>
        </section>
      </>
    );
  }

  function questionScreen(k: Ask) {
    const q = QUESTIONS[k];
    const stage = stageFor(k);

    const typed = !guided.has(k) && numeric(k);
    const count = countFields.includes(k);
    const emergency = grant(a);
    return (
      <div className={s.panel}>
        {a.urgent !== "Yes" && (k === "help" || k === "quickCare") && (
          <aside className={s.alert}>
            Need food or heating today?{" "}
            <a
              target="_blank"
              rel="noreferrer"
              href={emergency?.url ?? "/crisis-grant-scotland"}
            >
              Ask for a Crisis Grant now
            </a>
            {emergency?.phone && (
              <>
                {" "}
                or <a href={tel(emergency.phone)}>call {emergency.phone}</a>
              </>
            )}
            . {emergency?.note} {emergency?.hours}
          </aside>
        )}
        <div className={s.top}>
          <button type="button" onClick={() => window.history.back()}>
            <Icon name="back" /> Back
          </button>
          <span>
            {stageNames[stage - 1]} · {stage} of {stageNames.length}
          </span>
        </div>
        <div
          className={s.phase}
          role="progressbar"
          aria-label="Check progress"
          aria-valuemin={1}
          aria-valuemax={stageNames.length}
          aria-valuenow={stage}
        >
          {stageNames.map((label, index) => (
            <span key={label} data-filled={index < stage} />
          ))}
        </div>
        <h1 className={s.question} ref={heading} tabIndex={-1} id="question">
          {q.title(other)}
        </h1>
        {(k === "age" || k === "partnerAge") && (
          <BirthQuestion
            other={other}
            partner={k === "partnerAge"}
            onAnswer={(value, work, travel, under35, over75, savingsAge) =>
              advance(
                answer(k, value, work, travel, under35, over75, savingsAge),
              )
            }
          />
        )}
        {q.hint && (
          <p className={s.hint} id="hint">
            {k === "pay" && a.mode === "Quick check"
              ? "Include both partners’ wages after tax. An average is fine for a rough estimate."
              : k === "housing" && a.renting !== HOME.private
                ? "Start with the full rent before benefits, even if it goes straight to the landlord."
                : q.hint(other)}
          </p>
        )}
        {explain[k] && (
          <details className={s.script}>
            <summary>What does this mean?</summary>
            <p>{explain[k]}</p>
          </details>
        )}
        {guided.has(k) && (
          <Guided
            k={k}
            a={a}
            areas={areas}
            other={other}
            submit={(value, patch, summary) => {
              const next = guidedAnswer(a, k, value, patch, summary);
              setAnswers(next);

              setDone([]);
              setPastWeeks(0);
              setShared("");
              advance(next);
            }}
          />
        )}
        {q.options && (
          <div
            className={s.choices}
            data-tenure={k === "renting"}
            data-band={k === "band" || k === "oldBand"}
            role="group"
            aria-labelledby="question"
          >
            {q.options.map((v) => (
              <button
                type="button"
                key={v}
                aria-pressed={a[k] === v}
                onClick={() => advance(answer(k, v))}
              >
                {v}
              </button>
            ))}
          </div>
        )}
        {typed && (
          <form
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const next = revised(
                {
                  ...a,
                  frequency: String(data.get("frequency") ?? a.frequency),
                },
                k,
                String(data.get("value")),
              );
              setAnswers(next);
              setShared("");

              setDone([]);
              setPastWeeks(0);
              advance(next);
            }}
          >
            <div className={count ? undefined : s.amount}>
              {!count && <span aria-hidden="true">£</span>}
              <input
                className={s.input}
                aria-labelledby="question"
                aria-describedby="hint"
                required
                type="number"
                inputMode={count ? "numeric" : "decimal"}
                min="0"
                max={k === "young" ? Number(a.children) : count ? 30 : 10000000}
                step={count ? "1" : "0.01"}
                name="value"
                defaultValue={a[k] === "Skipped" ? "" : a[k]}
              />
            </div>
            <button className={s.primary}>
              Continue <Icon name="arrow" />
            </button>
            {numeric(k) && (
              <button
                className={s.secondary}
                type="button"
                onClick={() =>
                  advance(answer(k, count ? "Not sure" : "Skipped"))
                }
              >
                I’m not sure, skip this
              </button>
            )}
          </form>
        )}
      </div>
    );
  }

  function tooYoungScreen() {
    return (
      <div className={s.panel}>
        <h1 ref={heading} tabIndex={-1}>
          Let’s work out which rates apply
        </h1>
        <p>
          Enter a date of birth here and we’ll work out State Pension age. This
          tells us which benefits to check.
        </p>
        <button type="button" className={s.primary} onClick={() => go("age")}>
          Enter date of birth
        </button>
        <ul className={s.routes}>
          <li>
            <Link href="/100-energy-payment-scotland">
              Check the £100 energy payment
            </Link>
          </li>
        </ul>
      </div>
    );
  }

  function expiredScreen() {
    return (
      <div className={s.panel}>
        <h1 ref={heading} tabIndex={-1}>
          We’re updating this for the new benefit rates
        </h1>
        <p>
          We’ve paused estimates until the new rates are checked. For free help
          now, call the Money Talk Team on{" "}
          <a href="tel:08000281456">0800 028 1456</a>.
        </p>
      </div>
    );
  }

  function resultsScreen() {
    const bandCharge = area?.rates?.[a.band];
    const links = moneyFor(a, bandCharge);
    const total = yearlyTotal(links);
    const unlocks = unlockableFor(a, bandCharge);
    const unlockSum = unlockTotal(unlocks);

    const prior = comparison
      ? moneyFor(
          comparison,
          areas.find((c) => c.slug === comparison.council)?.rates?.[
            comparison.band
          ],
        )
      : [];
    const previousUC = comparison ? universal(comparison) : null;
    const rows = Array.from(new Set([...prior, ...links].map((l) => l.key)));
    const amountFor = (list: typeof links, key: (typeof rows)[number]) => {
      const match = list.find((l) => l.key === key);
      return match ? money(match.yearly) : "Not counted";
    };

    const claims = claimCards(a, other, links);
    const checks = priorityCards(
      checkCards(a, other, links),
      unlocks.map((u) => u.key),
    );
    const [energy, ...paid] = paidCards(a, other);
    const cards = [...claims, ...checks, energy, ...paid];

    const uc = universal(a),
      pc = creditEstimate(a);
    const lead = mainAmount(a, links, total);
    const gap = calculationGap(a);
    const extras = referenceFigures(a, unlocks);
    const rentExample = rentIllustration(a);
    if (rentExample) extras.unshift(rentExample);
    const compareCredit = canCompareCredit(a);
    const firstRate =
      !lead && !total && !unlocks.length ? extras[0] : undefined;
    const rates = firstRate ? extras.slice(1) : extras;
    const leadIncluded =
      lead &&
      links.some((l) => l.key === (lead.edit === "pay" ? "uc" : "credit"));
    const annualLabel =
      links.length === 1
        ? CHAIN_TITLE[links[0].key]
        : "Combined yearly estimate";
    const showBackdating = pc && a.credit === "No" && pc.amount > 0;
    const backdated = showBackdating
      ? pastPayment(pc.amount, pastWeeks, ukToday())
      : null;
    const canEdit = (
      [
        "pay",
        "pension",
        "housing",
        "childcare",
        "savings",
        "rentEligible",
      ] as const
    ).filter((k) => asked.includes(k));
    const urgent = checks.find((c) => c.key === "crisis");
    const list = checks.filter((c) => c.key !== "crisis");
    const condition =
      unlocks.length === 1
        ? "If the claim succeeds"
        : "If all these claims succeed";
    const edit = (key: Ask) => go(key);
    function focusCard(key: string) {
      const node = document.getElementById("step-" + actionKey(key));
      if (!node) return;
      const detail = node.querySelector("details[data-action]");
      if (detail instanceof HTMLDetailsElement) detail.open = true;
      node.scrollIntoView({ block: "start" });
      node.focus({ preventScroll: true });
    }
    const more: Card[] = [
      {
        key: "energy-help",
        icon: "home",
        title: "Heating and home improvements",
        badge: "Funding check",
        why: "Check support for insulation, heating and local schemes by tenure and council.",
        url: "/home-energy-scotland-grants#check",
        action: "Check home energy funding",
      },
      {
        key: "charity",
        icon: "heart",
        title: "Charitable grants",
        badge: "Search by circumstances",
        why: "Find funds linked to location, occupation, health or family circumstances. Turn2us asks for details separately.",
        url: "https://grants-search.turn2us.org.uk/",
        action: "Search Turn2us grants",
      },
      {
        key: "advice",
        icon: "list",
        title: "Challenge a decision",
        badge: "Check deadlines",
        why: "Find the right review process and wording for a refused claim.",
        url: "/benefit-or-crisis-grant-rejected-scotland",
        action: "Find review options",
      },
      {
        key: "payment-dates",
        icon: "list",
        title: "Payment dates",
        badge: "Check bank holidays",
        why: "Find changes to Scottish payment dates around public holidays.",
        url: "/social-security-scotland-payment-dates",
        action: "See payment dates",
      },
    ].filter(
      (c) => c.key !== "advice" || a.circumstance !== "A refused claim",
    ) as Card[];
    cards.push(...more);
    const describe = (c: Card) =>
      [
        (done.includes(c.key) ? "[Done] " : "") + c.title + " · " + c.badge,
        c.note,
        c.say,
        c.ready,
        c.phone ? c.phone.label + " " + c.phone.number : "",
        c.action + " " + new URL(c.url, site.url).href,
      ]
        .filter(Boolean)
        .join("\n");

    const planParts = [
      demo
        ? "FICTIONAL EXAMPLE · Scotland Counted"
        : `${other ? "A benefits plan for you" : "My benefits plan"} from Scotland Counted`,
      urgent ? describe(urgent) : "",
      uc?.carer || carerStatus(a).askOutside ? careWarning : "",
      lead ? periodInPlan(lead) : "",
      total
        ? annualLabel +
          " · " +
          money(total) +
          " a year at current rates." +
          (leadIncluded
            ? " Includes the estimate above."
            : lead
              ? " Separate from the amount above."
              : "")
        : "",
      backdated !== null
        ? "Possible backdated Pension Credit · " +
          money(backdated) +
          " for " +
          pastWeeks +
          (pastWeeks === 1 ? " unpaid week" : " unpaid weeks") +
          " if circumstances were the same and the claim is approved. Separate from yearly amounts."
        : "",
      gap?.message,
      ...extras.map((row) => row.label + " · " + row.value + ". " + row.detail),
      unlockSum
        ? `Separate illustration if all new awards are made: ${money(unlockSum)} a year.`
        : "",
      ...unlocks.map(
        (u) =>
          u.title + " · possible " + money(u.yearly) + " a year. " + u.note,
      ),

      claims.length ? "HOW TO CLAIM" : "",
      ...claims.map(describe),
      "OTHER HELP TO CHECK",
      ...list.map(describe),
      describe(energy),
      energy.why,
      ...paid.map(describe),
      ...more.map(describe),
      "\nThese are estimates for 2026/27. Free help: Citizens Advice Scotland, 0800 028 1456.",
    ].filter((line): line is string => Boolean(line));
    const plan = planParts.join("\n\n");
    async function share() {
      try {
        if (navigator.share) {
          await navigator.share({ title: "Benefits plan", text: plan });
          return;
        }
        await navigator.clipboard.writeText(plan);
        setShared("Copied. Paste it into a text, WhatsApp or email.");
      } catch (e) {
        if ((e as Error).name !== "AbortError")
          setShared("That didn’t work here. Try Print instead.");
      }
    }

    return (
      <div className={s.results}>
        {urgent && (
          <section className={s.block}>
            <h2>Help today</h2>
            {item(urgent)}
          </section>
        )}
        <section className={s.total}>
          <div className={s.summaryHead}>
            <p className={s.eyebrow}>
              {demo ? "Fictional example" : area?.name} · 2026/27
            </p>
            <h1 ref={heading} tabIndex={-1}>
              {lead?.title ??
                (total
                  ? annualLabel
                  : unlocks.length
                    ? "Possible support"
                    : firstRate
                      ? firstRate.label
                      : "What we could check")}
            </h1>
            {demo && (
              <p>
                Example based on a North Ayrshire pensioner who needs help
                several times a day.{" "}
                <button className={s.inlineButton} onClick={() => start(false)}>
                  Start my own check
                </button>
              </p>
            )}
            {lead && (
              <>
                <p className={s.figure}>
                  {money(lead.amount)} <span>{lead.period}</span>
                </p>
                <p>{lead.note}</p>
              </>
            )}
            {total > 0 &&
              (!lead || leadIncluded) &&
              (lead ? (
                <p className={s.yearLine}>
                  <strong>{money(total)} a year</strong>
                  {links.length > 1
                    ? " including the other amounts below"
                    : ""}{" "}
                  if these figures stay the same.
                </p>
              ) : (
                <>
                  <p className={s.figure}>
                    {money(total)} <span>a year</span>
                  </p>
                  <p>At current rates if circumstances stay the same.</p>
                </>
              ))}
            {firstRate && (
              <>
                <p className={s.rateFlag}>Rate only · award unknown</p>
                <p className={s.figure}>{firstRate.value}</p>
                <p>{firstRate.detail}</p>
              </>
            )}
            {!lead && !total && !firstRate && !unlocks.length && (
              <p>
                {gap
                  ? "We need more information for a reliable figure."
                  : "Your check covers the payments and savings below."}
              </p>
            )}
          </div>
          {gap && (
            <div className={s.gap}>
              <p>{gap.message}</p>
              {gap.edit && !canEdit.some((field) => field === gap.edit) && (
                <button type="button" onClick={() => edit(gap.edit as Ask)}>
                  Check {QUESTIONS[gap.edit as Ask].label.toLowerCase()}{" "}
                  <Icon name="arrow" />
                </button>
              )}
            </div>
          )}
          {compareCredit && (
            <button
              type="button"
              className={s.addMoney}
              onClick={() => {
                const next = clean({ ...a, compareCredit: true });
                setAnswers(next);
                setShared("");
                advance(next);
              }}
            >
              Work out Pension Credit to compare <Icon name="arrow" />
            </button>
          )}
          {lead && <Breakdown a={a} />}
          {lead &&
            ((pc && a.credit === "Yes") ||
              (uc &&
                a.uc === "Yes" &&
                !uc.capRisk &&
                !a.estimatedPay &&
                !a.rentEstimate &&
                !a.childUnknown)) && <AwardComparison lead={lead} />}
          {canEdit.length > 0 && (
            <div className={s.priceEdits}>
              {canEdit.map((k) => (
                <button type="button" key={k} onClick={() => edit(k)}>
                  {a[k] === "Skipped" ? "Add" : "Change"}{" "}
                  {k === "housing" || k === "rentEligible"
                    ? "rent"
                    : k === "pay"
                      ? "pay"
                      : k === "pension"
                        ? "pensions"
                        : k}
                </button>
              ))}
            </div>
          )}
          {lead && !leadIncluded && total > 0 && (
            <div className={s.otherSum}>
              <h2>{annualLabel}</h2>
              <strong>{money(total)} a year</strong>
              <p>
                Separate from the{" "}
                {lead.period === "a week" ? "weekly" : "monthly"} figure above.
              </p>
            </div>
          )}
          {links.length > 1 && (
            <div className={s.summaryList}>
              {links.map((l) => (
                <button
                  type="button"
                  key={l.key}
                  onClick={() => focusCard(l.key)}
                >
                  <span>{CHAIN_TITLE[l.key]}</span>
                  <strong>{payLabel(l)}</strong>
                  <Icon name="arrow" />
                </button>
              ))}
            </div>
          )}
          {unlocks.length > 0 && (
            <div className={s.conditional}>
              <h2>{condition}</h2>
              <p className={s.possible}>
                {money(unlockSum)} <span>a year</span>
              </p>
              <p>
                {total || lead
                  ? "These amounts are separate from the estimate above. "
                  : ""}
                Select a payment to see the rules and next steps.
              </p>
              <div className={s.summaryList}>
                {unlocks.map((u) => (
                  <button
                    key={u.key}
                    type="button"
                    onClick={() => focusCard(u.key)}
                  >
                    <span>
                      {u.title}
                      {u.opensAfter && (
                        <small>
                          Depends on {u.opensAfter}
                          {u.key === "ctr" ? ". Apply to the council now." : ""}
                        </small>
                      )}
                    </span>
                    <strong>
                      {u.weekly
                        ? money(u.weekly) + " a week"
                        : money(u.yearly) + " a year"}
                    </strong>
                    <Icon name="arrow" />
                  </button>
                ))}
              </div>
              <details className={s.terms} data-plan>
                <summary>What needs to happen?</summary>
                {unlocks.map((u) => (
                  <p key={u.key}>
                    <b>{u.title}.</b> {u.note}
                  </p>
                ))}
              </details>
            </div>
          )}
          {rates.length > 0 && (
            <div className={s.rateList}>
              <h2>Other amounts to check</h2>
              <p>These are separate rates. Each has its own rules.</p>
              {rates.map((row) => (
                <div key={row.label}>
                  <h3>{row.label}</h3>
                  <strong>{row.value}</strong>
                  <p>{row.detail}</p>
                </div>
              ))}
            </div>
          )}
          {showBackdating && (
            <Backdating
              key={pc.amount}
              weekly={pc.amount}
              weeks={pastWeeks}
              onChange={(w) => {
                setPastWeeks(w);
                setShared("");
              }}
            />
          )}
          {(!!uc?.carer || carerStatus(a).askOutside) && (
            <p className={s.gap}>{careWarning}</p>
          )}
          {(a.credit === "No" && pc?.guarantee) || a.guarantee === "Yes" ? (
            <p className={s.exclusion}>
              Guarantee Credit can also help with rent, Council Tax and NHS
              costs. Ask the council now, even if a claim is pending.
            </p>
          ) : null}
          <nav className={s.shortcuts} aria-label="Your plan">
            <a href="#checklist">
              Checklist ({done.length}/{cards.length})
            </a>
            <a href="#optional">£100 payment</a>
            <a
              href="#compare"
              onClick={() =>
                document.getElementById("compare")?.setAttribute("open", "")
              }
            >
              Compare
            </a>
            <a
              href="#edit"
              onClick={() =>
                document.getElementById("edit")?.setAttribute("open", "")
              }
            >
              Edit answers
            </a>
          </nav>
        </section>
        <div className={s.forPrint}>
          <h1>{planParts[0]}</h1>
          {planParts.slice(1).map((part, i) =>
            part === "ESTIMATES TO CHECK" || part === "OTHER HELP TO CHECK" ? (
              <h2 key={i}>{part}</h2>
            ) : (
              <section key={i}>
                {part
                  .trim()
                  .split("\n")
                  .map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
              </section>
            ),
          )}
        </div>
        <details className={s.exportPlan} id="save-plan">
          <summary>
            <Icon name="share" />
            Save, print or share the plan
          </summary>
          <p>
            The plan includes benefit names and amounts, which can reveal
            personal circumstances. Check the preview before sharing. We leave
            out birthdays, postcodes, income entries and care answers.
          </p>
          <details className={s.terms}>
            <summary>Preview the plan</summary>
            <pre>{plan}</pre>
          </details>
          <div className={s.actions}>
            <button type="button" className={s.primary} onClick={share}>
              <Icon name="share" />
              {other ? "Send them this plan" : "Share this plan"}
            </button>
            <button
              type="button"
              className={s.secondary}
              onClick={() => window.print()}
            >
              <Icon name="print" />
              Print or save PDF
            </button>
          </div>
          <p role="status" className={s.status}>
            {shared}
          </p>
        </details>
        <section className={s.block} id="optional">
          <h2>£100 energy payment</h2>
          <p>One payment per home. We keep it out of the yearly total.</p>
          <details className={s.script}>
            <summary>Check the bill for 30 November 2026</summary>
            {energyQuestions(a).map(optionalQuestion)}
          </details>
          <div className={s.note} aria-live="polite" aria-atomic="true">
            {energy.why.split("\n\n").map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          {item(energy)}
        </section>
        <details className={s.answers}>
          <summary>
            {a.age === "Not yet" && !a.ownBand
              ? "Life changes and travel"
              : "Recent changes and extra help"}
          </summary>
          {optionalFields(a)
            .filter((key) => ["access", "circumstance"].includes(key))
            .map(optionalQuestion)}
        </details>
        <div id="checklist" className={s.taskProgress}>
          <div>
            <h2>Claim checklist</h2>
            <span role="status">
              {done.length} of {cards.length} done
            </span>
          </div>
          <progress
            value={done.length}
            max={cards.length}
            aria-label="Checks completed"
          />
        </div>
        {claims.length > 0 && (
          <section className={s.block}>
            <h2>Where to apply</h2>
            {claims.map((c, i) => item(c, i + 1))}
          </section>
        )}
        {list.length > 0 && (
          <section className={s.block}>
            <h2>{claims.length ? "Also worth checking" : "Help to check"}</h2>
            <p>Open a payment for contact details and what to do next.</p>
            {list.map((c) => item(c))}
          </section>
        )}
        {paid.length > 0 && (
          <section className={s.block}>
            <h2>Check payments and dates</h2>
            <p>
              Most of these arrive without a claim, so we haven’t counted them
              either.
            </p>
            {paid.map((c) => item(c))}
          </section>
        )}
        <details
          id="compare"
          className={s.answers}
          open={comparison ? true : undefined}
        >
          <summary>Compare another situation</summary>
          <p>
            Keep these answers here while you try a change to rent, household,
            income or caring. We compare new support only. A payment left out of
            one estimate doesn’t mean it stops.
          </p>
          {comparison && (
            <>
              {(previousUC || uc) && (
                <table className={s.compare}>
                  <caption>
                    Monthly Universal Credit estimate before any cap or further
                    deductions
                  </caption>
                  <thead>
                    <tr>
                      <th>Original</th>
                      <th>Now</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        {previousUC
                          ? money(previousUC.amount)
                          : "Not estimated"}
                      </td>
                      <td>{uc ? money(uc.amount) : "Not estimated"}</td>
                    </tr>
                  </tbody>
                </table>
              )}
              {rows.length > 0 ? (
                <table className={s.compare}>
                  <caption>Estimated annual amounts</caption>
                  <thead>
                    <tr>
                      <th>Benefit</th>
                      <th>Original</th>
                      <th>Now</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((key) => (
                      <tr key={key}>
                        <th>{CHAIN_TITLE[key]}</th>
                        <td>{amountFor(prior, key)}</td>
                        <td>{amountFor(links, key)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : previousUC || uc ? null : (
                <p>
                  Neither set of answers gives us a cash estimate. Compare the
                  checklists instead.
                </p>
              )}
              <p>
                Original checks included{" "}
                {checkCards(comparison, other, prior)
                  .map((c) => c.title)
                  .join(", ") || "no additional items"}
                .
              </p>
              <button
                type="button"
                className={s.secondary}
                onClick={() => {
                  drafts.clear();
                  savedDraft.current?.forEach((value, key) =>
                    drafts.set(key, value),
                  );
                  savedDraft.current = null;
                  setAnswers(comparison);
                  setComparison(null);
                  setDone([]);
                  setPastWeeks(0);
                  setShared("");
                  show("results");
                }}
              >
                Restore original answers
              </button>
            </>
          )}
          <label>
            What would you like to change?
            <select
              className={s.input}
              value=""
              onChange={(e) => {
                if (!e.target.value) return;
                if (!comparison) savedDraft.current = new Map(drafts);
                setComparison(comparison ?? a);
                go(e.target.value as Ask);
              }}
            >
              <option value="">Choose a change</option>
              {asked.map((k) => (
                <option key={k} value={k}>
                  {QUESTIONS[k].label}
                </option>
              ))}
            </select>
          </label>
        </details>
        <Planner a={a} />
        <details className={s.answers} data-plan>
          <summary>Grants, payment dates and appeals</summary>
          <div className={s.block}>{more.map((c) => item(c))}</div>
        </details>
        <CountAfterResult />

        <section className={s.block}>
          <h2>Get free help with the forms</h2>
          <p>
            An adviser can check all of this and help fill in the forms. It
            costs nothing.
          </p>
          <a className={s.call} href="tel:08000281456">
            <Icon name="phone" />
            <span>
              <strong>0800 028 1456</strong>Money Talk Team
            </span>
          </a>
        </section>

        <details id="edit" className={s.answers}>
          <summary>{other ? "Their answers" : "Your answers"}</summary>
          <dl>
            {asked.map((k) => (
              <div key={k}>
                <dt>{QUESTIONS[k].label}</dt>
                <dd>
                  {a.summaries?.[k] ??
                    (a[k] === "Skipped"
                      ? "Skipped"
                      : k === "council"
                        ? area?.name
                        : k === "pension"
                          ? `${money(Number(a.pension))} ${FREQUENCY[a.frequency as keyof typeof FREQUENCY]}`
                          : numeric(k) && !countFields.includes(k)
                            ? money(Number(a[k]))
                            : a[k])}
                </dd>
                <button
                  type="button"
                  aria-label={`Change ${QUESTIONS[k].label}`}
                  onClick={() => go(k)}
                >
                  Change
                </button>
              </div>
            ))}
          </dl>
        </details>

        <p className={s.small}>
          This covers selected benefits.{" "}
          <a href="/benefits-calculator/rules" target="_blank" rel="noreferrer">
            See assumptions, rates and sources
          </a>
          .
        </p>
        <p className={s.small}>
          These are 2026/27 estimates. They don’t confirm an award or arrears.
          The organisation that pays each benefit makes the final decision.
        </p>
      </div>
    );
  }

  function optionalQuestion(field: Field) {
    const key = field as Ask;
    const question = QUESTIONS[key];
    if (key === "oldReason" || key === "studentHome") {
      return (
        <fieldset key={key} className="mt-4 min-w-0">
          <legend className="text-[17px] font-semibold">
            {question.title(other)}
          </legend>
          <p className="text-base">{question.hint?.(other)}</p>
          {question.options?.map((option) => (
            <label
              key={option}
              className="cursor-pointer rounded-xl border border-[var(--rule-strong)] bg-[var(--surface)] p-3 text-base has-[:checked]:border-[var(--action-text)]"
            >
              <span className="flex items-start gap-3">
                <input
                  type="radio"
                  className="mt-1 size-5 shrink-0"
                  name={key}
                  value={option}
                  checked={a[key] === option}
                  onChange={() => answer(key, option)}
                />
                {option}
              </span>
            </label>
          ))}
        </fieldset>
      );
    }
    const options =
      key === "november"
        ? question.options
            ?.filter(
              (v) => v !== "Same bill and reduction" || a.liable === "Yes",
            )
            .map((v) => [
              v,
              v === "Same bill and reduction" ? "Same as now" : v,
            ])
        : key === "oldCouncil"
          ? areas.map(({ slug, name }) => [slug, name])
          : key === "creditMethod"
            ? Object.entries(creditMethods)
            : key === "creditBalance"
              ? Object.entries(creditBalances)
              : question.options?.map((value) => [value, value]);
    return (
      <label key={key} className={s.optional}>
        {question.title(other)}
        {question.hint && <span>{question.hint(other)}</span>}
        <select
          className={s.input}
          value={a[key]}
          onChange={(e) => answer(key, e.target.value)}
        >
          <option value="">Choose if relevant</option>
          {options?.map(([value, label]) => (
            <option value={value} key={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    );
  }

  function item(c: Card, step?: number) {
    const outside = c.url.startsWith("http");
    const inline = c.key === "energy" || c.key === "crisis" || !!step;
    const heading = (
      <div className={s.item}>
        <span className={s.symbol} data-step={!!step}>
          {step ?? <Icon name={c.icon} />}
        </span>
        <div>
          <h3>{c.title}</h3>
          <strong>{c.badge}</strong>
        </div>
      </div>
    );
    const body = (
      <>
        {c.key !== "energy" && <p>{c.why}</p>}
        {c.phone && (
          <a className={s.call} href={tel(c.phone.number)}>
            <Icon name="phone" />
            <span>
              <strong>{c.phone.number}</strong>
              {c.phone.label}
            </span>
          </a>
        )}
        {c.say && (
          <details className={s.script} data-plan>
            <summary>What to say and have ready</summary>
            <p>
              <b>Say:</b> {c.say}
            </p>
            <p>
              <b>Have ready:</b> {c.ready}
            </p>
          </details>
        )}
        {c.note && <p className={s.note}>{c.note}</p>}
        <a className={s.out} href={c.url} target="_blank" rel="noreferrer">
          {c.action}
          {outside ? " ↗" : ""}
        </a>
        <label className={s.done}>
          <input
            type="checkbox"
            checked={done.includes(c.key)}
            onChange={(e) =>
              setDone(
                e.target.checked
                  ? [...done, c.key]
                  : done.filter((x) => x !== c.key),
              )
            }
          />{" "}
          Done
        </label>
      </>
    );
    return (
      <article
        id={"step-" + c.key}
        tabIndex={-1}
        key={c.key}
        className={inline ? s.expandedCard : s.compactCard}
      >
        {inline ? (
          <>
            {c.key !== "energy" && heading}
            {body}
          </>
        ) : (
          <details data-plan data-action>
            <summary>
              {heading}
              <span>{done.includes(c.key) ? "Done" : ""}</span>
            </summary>
            {body}
          </details>
        )}
      </article>
    );
  }
}
