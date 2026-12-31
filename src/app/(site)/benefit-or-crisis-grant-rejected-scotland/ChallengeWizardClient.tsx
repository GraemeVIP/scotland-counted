"use client";

import { ExplainText } from "@/components/Glossary";
import { useState } from "react";
import Link from "@/components/IntentLink";
import { crisisGrantCouncils } from "@/lib/data/crisisGrants";
import { daysBetween, lastDay, type Limit } from "@/lib/data/challengeDeadlines";
import { Icon, type IconName } from "./icons";
import s from "./challenge.module.css";

type RefusalType = "crisis" | "sss" | "dwp" | "council";

const TAB_ICONS: Record<RefusalType, IconName> = {
  crisis: "pound",
  sss: "heart",
  dwp: "file",
  council: "home",
};

const SORTED_COUNCILS = [...crisisGrantCouncils].sort((a, b) =>
  a.council.localeCompare(b.council, "en-GB"),
);

const BY_REFUSAL_RATE = [...crisisGrantCouncils].sort(
  (a, b) => a.acceptanceRate - b.acceptanceRate,
);

type Rules = {
  limit: Limit | null;
  stage1Window: string;
  stage1Reply: string;
  stage2Window: string;
  stage2Body: string;
  byPhone?: boolean;
  statTitle?: string;
  overturnStat?: string;
  reasons?: string[];
};

/** Family, funeral and job payments turn on money and family facts, not health. */
const FAMILY_REASONS = [
  "I was getting a qualifying benefit on the right date",
  "The decision used the wrong date, age or family details",
  "The letter says something was missing, but I sent it",
  "I have new proof to send",
];

/** Payments run by the same organisation can still have different time limits. */
const VARIANTS: Partial<Record<RefusalType, { label: string; rules: Rules }[]>> = {
  sss: [
    {
      label: "Adult Disability Payment, Child Disability Payment, Pension Age Disability Payment, Carer Support Payment, Child Winter Heating Payment or Scottish Adult DLA",
      rules: {
        limit: { days: 42, post: 2 },
        stage1Window: "42 calendar days",
        stage1Reply: "Social Security Scotland looks at it again",
        stage2Window: "31 calendar days",
        stage2Body: "First-tier Tribunal for Scotland (free)",
      },
    },
    {
      label: "Scottish Child Payment, Best Start Grant or another payment with a 31 day time limit",
      rules: {
        limit: { days: 31, post: 2 },
        reasons: FAMILY_REASONS,
        stage1Window: "31 calendar days",
        stage1Reply: "Social Security Scotland looks at it again",
        stage2Window: "31 calendar days",
        stage2Body: "First-tier Tribunal for Scotland (free)",
      },
    },
    {
      // These two have an internal review by phone, not a redetermination.
      label: "Best Start Foods or Job Start Payment",
      rules: {
        limit: null,
        stage1Window: "Call straight away",
        stage1Reply: "Ask Social Security Scotland for a review, free on 0800 182 2222",
        stage2Window: "If it’s still no",
        stage2Body: "These two payments don’t go to the benefits tribunal. Citizens Advice can help with what to do next",
        byPhone: true,
        reasons: FAMILY_REASONS,
        statTitle: "Have these ready",
        overturnStat: "Your National Insurance number, the letter and the facts you think were missed",
      },
    },
  ],
  council: [
    {
      label: "Council Tax Reduction",
      rules: {
        limit: { months: 2 },
        stage1Window: "2 months",
        stage1Reply: "Ask the council in writing to look again",
        stage2Window: "42 calendar days",
        stage2Body: "First-tier Tribunal, Local Taxation Chamber (free)",
      },
    },
    {
      label: "Housing Benefit",
      rules: {
        limit: { months: 1 },
        stage1Window: "1 calendar month",
        stage1Reply: "Ask the council in writing to look again",
        stage2Window: "1 calendar month",
        stage2Body: "Independent tribunal (free)",
      },
    },
    {
      label: "Discretionary Housing Payment",
      rules: {
        limit: null,
        stage1Window: "Ask straight away",
        stage1Reply: "Each council sets its own time limit. Check your letter",
        stage2Window: "If it’s still no",
        stage2Body: "For a problem with how it was handled, complain to the council and then the SPSO",
      },
    },
  ],
};

const TABS: (Rules & {
  id: RefusalType;
  label: string;
  overturnStat: string;
  reasons: string[];
})[] = [
  {
    id: "crisis",
    label: "Crisis Grant (Council)",
    limit: { workingDays: 20 },
    stage1Window: "20 working days",
    stage1Reply: "Council must reply in 2 working days",
    stage2Window: "1 month to SPSO",
    stage2Body: "SPSO Independent Review (0800 014 7299)",
    overturnStat: "Councils changed 36% of decisions when asked to look again. SPSO then changed 21% of the cases it decided (2025/26)",
    reasons: [
      "I face an urgent gap for food, heating, or power",
      "I had a sudden drop in cash or missed payment",
      "The council missed my bank balance or bill proof",
      "I have children or a health need at home",
    ],
  },
  {
    id: "sss",
    label: "ADP / Scottish benefit",
    ...VARIANTS.sss![0].rules,
    overturnStat: "From April to October 2026, 34% of ADP re-determinations went in the claimant’s favour. At appeal hearings it was 54%.",
    reasons: [
      "My bad days were played down or ignored",
      "Tasks take me far longer or leave me in pain",
      "I risk falls, burns, or harm without help or aids",
      "I have a fresh letter from my doctor, clinic, or carer",
    ],
  },
  {
    id: "dwp",
    label: "Universal Credit / DWP",
    limit: { months: 1 },
    stage1Window: "1 calendar month",
    stage1Reply: "DWP sends a Mandatory Reconsideration Notice",
    stage2Window: "1 calendar month",
    stage2Body: "Independent Tribunal (gov.uk/appeal-benefit-decision)",
    overturnStat: "At tribunal hearings, 45% of Universal Credit and 67% of PIP cases were won (July to September 2026)",
    reasons: [
      "The decision used the wrong wage, date, or rent figure",
      "Key notes from my journal or letters were missed",
      "My health limits work more than the report says",
      "I had a good reason for a missed call or task",
    ],
  },
  {
    id: "council",
    label: "Council Tax / Rent help",
    ...VARIANTS.council![0].rules,
    statTitle: "Check these first",
    overturnStat: "Check the pay, savings, rent and people in your home that the council used",
    reasons: [
      "My weekly income is lower than the figure used",
      "My household size or disability status changed",
      "A rent gap puts my tenancy at risk",
      "I attached fresh payslips or my Universal Credit statement",
    ],
  },
];

function formatUKDate(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function ChallengeWizardClient() {
  const [tab, setTab] = useState<RefusalType>("crisis");
  const [councilSlug, setCouncilSlug] = useState("glasgow-city");
  const [letterDate, setLetterDate] = useState("");
  const [variant, setVariant] = useState(0);
  const [selectedReasons, setSelectedReasons] = useState<Record<string, boolean>>({});
  const [showAllCouncils, setShowAllCouncils] = useState(false);
  const [copied, setCopied] = useState(false);

  const baseTab = TABS.find((t) => t.id === tab)!;
  const variants = VARIANTS[tab];
  const activeTab = { ...baseTab, ...variants?.[variant]?.rules };
  // Only the first option on this tab is a disability or carer payment.
  const disability = tab === "sss" && variant === 0;
  const selectedCouncil =
    SORTED_COUNCILS.find((c) => c.slug === councilSlug) ?? SORTED_COUNCILS[0];

  const deadline = activeTab.limit && letterDate ? lastDay(letterDate, activeTab.limit) : null;
  const deadlineDate = deadline ? new Date(`${deadline}T12:00:00`) : null;
  const daysRemaining = deadline ? daysBetween(new Date().toLocaleDateString("en-CA"), deadline) : null;

  const chosenReasonList = activeTab.reasons.filter((r) => selectedReasons[`${tab}:${r}`]);
  const reasonBullets =
    chosenReasonList.length > 0
      ? chosenReasonList.map((r) => `- ${r}`).join("\n")
      : "- [Write 1 or 2 plain facts the decision missed]";

  const dateText = letterDate
    ? formatUKDate(new Date(`${letterDate}T12:00:00`))
    : tab === "crisis" ? "[DATE YOU WERE TOLD]" : "[DATE ON LETTER]";

  const templates: Record<RefusalType, string> = {
    crisis: `Subject: Tier 1 Review Request - Crisis Grant\n\nDear ${selectedCouncil.council} Scottish Welfare Fund Team,\n\nI am asking for a Tier 1 review of your Crisis Grant refusal, which I was told about on ${dateText} (Ref: [INSERT REF]).\n\nKey facts about my urgent need:\n${reasonBullets}\n\nPlease review this within the 2 working day target for Crisis Grants and send your written reply to [YOUR EMAIL OR ADDRESS].\n\nName: [YOUR FULL NAME]\nAddress: [YOUR ADDRESS]\nPhone: [YOUR PHONE]`,
    sss: activeTab.byPhone
      ? `Call Social Security Scotland free on 0800 182 2222 and say:\n\n“I’d like you to review your decision on my [BEST START FOODS OR JOB START PAYMENT]. The letter is dated ${dateText}.”\n\nWhy I think the decision is wrong:\n${reasonBullets}\n\nAsk when you’ll hear back, and write down the name of the person you spoke to.`
      : `Subject: Redetermination Request - Social Security Scotland\n\nDear Social Security Scotland,\n\nI am asking for a redetermination of my decision dated ${dateText} (NI number: [INSERT NI NUMBER]).\n\nWhy I think the decision is wrong:\n${reasonBullets}\n\nMy supporting evidence is [LIST WHAT YOU HAVE OR WILL SEND].\n\nName: [YOUR FULL NAME]\nAddress: [YOUR ADDRESS]\nPhone: [YOUR PHONE]`,
    dwp: `Subject: Mandatory Reconsideration Request\n\nDear Department for Work and Pensions,\n\nI am asking for a Mandatory Reconsideration of my decision dated ${dateText} (NI number: [INSERT NI NUMBER]).\n\nWhy I think the decision is wrong:\n${reasonBullets}\n\nPlease review my claim and send a Mandatory Reconsideration Notice.\n\nName: [YOUR FULL NAME]\nAddress: [YOUR ADDRESS]\nPhone: [YOUR PHONE]`,
    council: `Subject: Review Request - ${variants?.[variant]?.label}\n\nDear ${selectedCouncil.council} Benefits Team,\n\nI am asking for a written review of your decision dated ${dateText} (Ref: [INSERT REF]).\n\nFacts to check again:\n${reasonBullets}\n\nPlease check my claim and reply in writing.\n\nName: [YOUR FULL NAME]\nAddress: [YOUR ADDRESS]\nPhone: [YOUR PHONE]`,
  };

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(templates[tab]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  function toggleReason(reason: string) {
    const key = `${tab}:${reason}`;
    setSelectedReasons((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const councilRows = showAllCouncils ? BY_REFUSAL_RATE : BY_REFUSAL_RATE.slice(0, 8);

  return (
    <div className="space-y-10">
      {/* Main interactive Refusal Challenge Studio */}
      <div className={s.card}>
        <div className={s.stepHead}>
          <span className={s.stepNum} aria-hidden="true">
            1
          </span>
          <div>
            <p className={s.stepKicker}><ExplainText>Check a decision</ExplainText></p>
            <h2 className={s.stepTitle}>
              <span className="sr-only">1. </span>Pick what was turned down and check your time
              limit
            </h2>
          </div>
        </div>

        <div className={s.tabs} role="tablist" aria-label="Decision type">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(t.id);
                  setVariant(0);
                  setLetterDate("");
                  setCopied(false);
                }}
                className={s.tab}
              >
                <Icon name={TAB_ICONS[t.id]} size={16} />
                {t.label}
              </button>
            );
          })}
        </div>

        {variants && (
          <fieldset className="mb-5 mt-6 min-w-0">
            <legend className="text-[17px] font-semibold">Which payment is it?</legend>
            {tab === "sss" && (
              <p className="mt-2 text-base text-[var(--ink-2)]">
                <ExplainText>ADP stands for Adult Disability Payment. Scottish Adult DLA means Scottish Adult Disability Living Allowance. Check the name on your letter.</ExplainText>
              </p>
            )}
            <div className="mt-3 grid gap-2">
              {variants.map((item, index) => (
                <label key={item.label} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[var(--rule-strong)] px-4 py-3 text-base leading-relaxed has-checked:border-[var(--action-text)] has-checked:bg-[var(--action-tint)]">
                  <input type="radio" name="decision-variant" value={index} checked={variant === index}
                    className="size-5 shrink-0 accent-[var(--action)]"
                    onChange={() => { setVariant(index); setLetterDate(""); setCopied(false); }} />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* 2-stage timeline strip */}
        <div className={s.timeline}>
          <div className={s.stage}>
            <p className={s.stageTag}><ExplainText>
              <span className={s.stageDot} aria-hidden="true">
                1
              </span>
              {activeTab.byPhone ? "Step 1" : "Stage 1 limit"}
            </ExplainText></p>
            <p className={s.stageValue}><ExplainText>{activeTab.stage1Window}</ExplainText></p>
            <p className={s.stageBody}><ExplainText>{activeTab.stage1Reply}</ExplainText></p>
          </div>

          <div className={`${s.stage} ${s.stage2}`}>
            <p className={s.stageTag}><ExplainText>
              <span className={s.stageDot} aria-hidden="true">
                2
              </span>
              {activeTab.byPhone ? "Step 2" : "Stage 2 free review"}
            </ExplainText></p>
            <p className={s.stageValue}><ExplainText>{activeTab.stage2Window}</ExplainText></p>
            <p className={s.stageBody}><ExplainText>{activeTab.stage2Body}</ExplainText></p>
          </div>

          <div className={`${s.stage} ${s.stageWin}`}>
            <p className={s.stageTag}><ExplainText>
              <Icon name="trending" size={18} />
              {activeTab.statTitle ?? "Official track record"}
            </ExplainText></p>
            <p className={s.stageWinText}><ExplainText>{activeTab.overturnStat}</ExplainText></p>
          </div>
        </div>

        {/* Deadline calculator + council selector */}
        <div className={s.tools}>
          <div className={s.tool}>
            <label className={s.selectLabel}>
              <span className={s.toolHead}>
                <span className={s.chip}>
                  <Icon name="calendar" size={18} />
                </span>
                <span className={s.toolTitle}>{tab === "crisis" ? "Day the council told you no (optional)" : "Date on your refusal letter (optional)"}</span>
              </span>
              <input
                type="date"
                value={letterDate}
                onChange={(e) => setLetterDate(e.target.value)}
                className={s.input}
              />
            </label>
            {deadlineDate && daysRemaining !== null ? (
              <p
                className={`${s.result} ${daysRemaining >= 0 ? s.resultGood : s.resultBad}`}
                aria-live="polite"
              ><ExplainText>
                <Icon name={daysRemaining >= 0 ? "clock" : "alert"} size={18} />
                <span>
                  <strong>Guide deadline: {formatUKDate(deadlineDate)}</strong>{" "}
                  {daysRemaining >= 0 ? (
                    <span className={`${s.goodText} font-[700]`}>
                      ({daysRemaining} {daysRemaining === 1 ? "day" : "days"} left).
                    </span>
                  ) : (
                    <span className={`${s.badText} font-[700]`}>
                      (past the normal limit. Ask anyway and give a good reason).
                    </span>
                  )}{" "}
                  {tab === "crisis"
                    ? "Counted from the day you were told, without weekends and Scottish bank holidays."
                    : tab === "sss"
                      ? "Counted from the date on the letter, plus 2 days for it to reach you."
                      : "Counted from the date on the letter."}
                </span>
              </ExplainText></p>
            ) : (
              <p className={s.hint}><ExplainText>
                {activeTab.limit
                  ? tab === "crisis"
                    ? "Pick the day you got the decision, not the date printed on the letter. Nothing leaves this screen."
                    : "Pick the date on your letter to see your last day. Nothing leaves this screen."
                  : "Check your letter for a time limit and ask as soon as you can."}
              </ExplainText></p>
            )}
          </div>

          {(tab === "crisis" || tab === "council") ? (
            <div className={s.tool}>
              <label className={s.selectLabel}>
                <span className={s.toolHead}>
                  <span className={s.chip}>
                    <Icon name="pin" size={18} />
                  </span>
                  <span className={s.toolTitle}>Your Scottish council</span>
                </span>
                <select
                  value={councilSlug}
                  onChange={(e) => setCouncilSlug(e.target.value)}
                  className={s.select}
                >
                  {SORTED_COUNCILS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.council}
                    </option>
                  ))}
                </select>
              </label>
              {tab === "crisis" ? <p className={s.toolText}><ExplainText>
                {selectedCouncil.council} turned down{" "}
                <strong className="text-[var(--ink)]">
                  {selectedCouncil.rejections.toLocaleString("en-GB")}
                </strong>{" "}
                Crisis Grants in 2025/26 (
                <strong className="text-[var(--ink)]">
                  {100 - selectedCouncil.acceptanceRate}% no rate
                </strong>
                ).{" "}
                <Link href="/crisis-grant-scotland#numbers" className="whitespace-nowrap font-[700]">
                  Get council phone number →
                </Link>
              </ExplainText></p> : <p className={s.toolText}><ExplainText>
                <Link className="font-semibold underline" href={variant === 0 ? "/advice/council-tax-disputes-scotland" : "/advice/rent-arrears-scotland"}>
                  {variant === 0 ? "Check the Council Tax review and appeal route" : "Check your rent gap and housing payment options"} →
                </Link>
              </ExplainText></p>}
            </div>
          ) : (
            <div className={s.tool}>
              <div className={s.toolHead}>
                <span className={s.chip}>
                  <Icon name={tab === "sss" ? "heart" : "chat"} size={18} />
                </span>
                <p className={s.toolTitle}><ExplainText>Free help with your challenge</ExplainText></p>
              </div>
              <p className="m-0 text-[16px] leading-relaxed text-[var(--ink-2)]"><ExplainText>
                We can check the reason given, what evidence would help and the date you need to act.
              </ExplainText></p>
              <p className={s.toolLink} data-advice-guide=""><ExplainText>
                <Link href="/advice#question">Ask us to look at it →</Link>
              </ExplainText></p>
              {disability && <p className={s.toolLink}><ExplainText><Link href="/advice/adp-redetermination">If your ADP was reduced or stopped →</Link></ExplainText></p>}
            </div>
          )}
        </div>

        <div className={s.divider} />

        {/* Interactive letter builder */}
        <div className={s.letterGrid}>
          <div>
            <div className={s.subHead}>
              <span className={s.subNum} aria-hidden="true">
                2
              </span>
              <div>
                <p className={s.subTitle}><ExplainText>
                  <span className="sr-only">2. </span>Tick what applies to build your review note
                </ExplainText></p>
                <p className={s.subText}><ExplainText>
                  Ticking boxes adds clear bullet points into your starter review note.
                </ExplainText></p>
              </div>
            </div>
            <ul className={s.reasons}>
              {activeTab.reasons.map((reason) => {
                const isOn = Boolean(selectedReasons[`${tab}:${reason}`]);
                return (
                  <li key={reason}>
                    <label className={s.reason} data-on={isOn}>
                      <input
                        type="checkbox"
                        checked={isOn}
                        onChange={() => toggleReason(reason)}
                        className={s.checkbox}
                      />
                      <span>{reason}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={s.letter}>
            <div className={s.letterHead}>
              <span className={s.letterLabel}>
                <span className={s.subNum} aria-hidden="true">
                  3
                </span>
                <span>
                  <span className="sr-only">3. </span>Ready to copy review note
                </span>
              </span>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={copyTemplate} className={s.primaryBtn}>
                  <Icon name={copied ? "check" : "copy"} size={16} />
                  {copied ? "Copied text" : "Copy text"}
                </button>
                <button type="button" onClick={() => window.print()} className={s.lightBtn}>
                  <Icon name="printer" size={16} />
                  Print
                </button>
              </div>
            </div>
            <pre className={s.letterBody}>{templates[tab]}</pre>
          </div>
        </div>
      </div>

      {/* Data-led 32-council Crisis Grant Refusal Rates table */}
      <div className={s.card}>
        <div className={s.tableTop}>
          <div className={s.stepHead}>
            <span className={`${s.chip} ${s.chipLg} ${s.chipSolid}`}>
              <Icon name="bars" size={22} />
            </span>
            <div>
              <p className={s.stepKicker}><ExplainText>2025/26 Scottish Government data</ExplainText></p>
              <h2 className={s.stepTitle}>Where Crisis Grants get turned down most across Scotland</h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowAllCouncils((v) => !v)}
            className={s.ghostBtn}
            aria-expanded={showAllCouncils}
          >
            {showAllCouncils ? "Show top 8 highest" : "Show all 32 councils"}
          </button>
        </div>
        <p className={s.tableIntro}><ExplainText>
          Refusal rates vary by council, from 48% in Midlothian to 11% in Inverclyde. The SPSO
          check is free wherever you live.
        </ExplainText></p>

        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Council</th>
                <th>Refusal rate</th>
                <th>Claims refused (2025/26)</th>
                <th>Average grant paid</th>
              </tr>
            </thead>
            <tbody>
              {councilRows.map((c, i) => {
                const refusalRate = 100 - c.acceptanceRate;
                return (
                  <tr key={c.slug}>
                    <th>
                      <span className={s.councilCell}>
                        <span className={s.rank} aria-hidden="true">
                          {i + 1}
                        </span>
                        {c.council}
                      </span>
                    </th>
                    <td>
                      <div className={s.rateCell}>
                        <span className={s.rateNum}>{refusalRate}%</span>
                        <div className={s.bar}>
                          <div
                            className={s.barFill}
                            style={{ width: `${Math.min(100, refusalRate * 2)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td data-label="Claims refused (2025/26)">
                      {c.rejections.toLocaleString("en-GB")}
                    </td>
                    <td data-label="Average grant paid">£{c.averageAward}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
