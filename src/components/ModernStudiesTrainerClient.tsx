"use client";

import { useState } from "react";
import { ExplainText } from "@/components/Glossary";
import Link from "@/components/IntentLink";

type SourceQuestion = {
  id: string;
  level: "National 5" | "Higher";
  type: string;
  marks: number;
  prompt: string;
  sources: Array<{ label: string; title: string; body: string }>;
  rules: Array<{ id: string; text: string; capWarning: string }>;
  modelAnswer: string[];
};

const SOURCE_QUESTIONS: SourceQuestion[] = [
  {
    id: "n5-options-poverty",
    level: "National 5",
    type: "Options: make and justify a decision",
    marks: 10,
    prompt:
      "A Scottish council has £5 million to cut child poverty. Pick Option 1 (more free childcare clubs) or Option 2 (extra cash for homes on Universal Credit). Back up your pick with all three sources.",
    sources: [
      {
        label: "Source 1",
        title: "Poverty in Scotland (2026)",
        body: "Around 21% of children in Scotland live in poverty after housing costs. Nearly 7 in 10 live in a home where an adult has a job. Many work part time due to high childcare bills.",
      },
      {
        label: "Source 2",
        title: "Scottish Child Payment data",
        body: "Scottish Child Payment pays £28.20 per child each week (£112.80 every four weeks). Studies say this cash keeps tens of thousands of children out of poverty right away.",
      },
      {
        label: "Source 3",
        title: "Council budget and parent poll",
        body: "Parents say high childcare bills stop them doing extra shifts. New childcare clubs take 18 to 24 months to build and staff. Direct cash reaches bank accounts in weeks.",
      },
    ],
    rules: [
      {
        id: "decision",
        text: "I named my choice clearly at the start.",
        capWarning: "State your choice first so the marker can award full marks.",
      },
      {
        id: "all-sources",
        text: "I used facts from Source 1, Source 2 and Source 3.",
        capWarning: "Two sources caps you at 6/10. One source caps you at 4/10.",
      },
      {
        id: "link",
        text: "I linked two sources together rather than copying one line at a time.",
        capWarning: "Linking sources is how you hit 9 or 10 out of 10.",
      },
      {
        id: "reject",
        text: "I said why I turned down the other choice using source facts.",
        capWarning: "Skipping why you turned down the other choice caps you at 8/10.",
      },
    ],
    modelAnswer: [
      "Decision: I choose Option 2, topping up direct cash payments to families on Universal Credit.",
      "Why Option 2 works (linking Sources 1 and 2): Source 1 shows 21% of Scottish children live in relative poverty after housing costs, and Source 2 shows direct cash like the £28.20 a week Scottish Child Payment already keeps tens of thousands of children out of poverty straight away.",
      "Speed of help (linking Sources 2 and 3): Source 3 confirms that direct council welfare payments reach family bank accounts within weeks, which helps households pay food and heating bills right now rather than waiting two years.",
      "Why I rejected Option 1 (linking Sources 1 and 3): Although Source 1 notes that nearly 7 in 10 children in poverty live in working households and Source 3 says childcare costs block extra shifts, Source 3 also warns that council childcare hubs take 18 to 24 months to staff and open. That delay leaves families in immediate poverty without support today.",
    ],
  },
  {
    id: "n5-support-oppose-crime",
    level: "National 5",
    type: "Support and oppose a view",
    marks: 10,
    prompt:
      'View: "Shoplifting has risen sharply in every part of Scotland." Using all three sources, give evidence to support this view and evidence to oppose this view.',
    sources: [
      {
        label: "Source 1",
        title: "Recorded Crime in Scotland (Scottish Government 2025/26)",
        body: "Recorded shoplifting offences across Scotland rose to a record high in 2025/26, more than doubling compared with 2019/20 before the pandemic.",
      },
      {
        label: "Source 2",
        title: "Council breakdown of shoplifting trends",
        body: "Between 2024/25 and 2025/26, recorded shoplifting rose strongly in cities such as Dundee, Edinburgh and Glasgow, as well as Angus. However, a small number of Scottish councils saw recorded shoplifting fall slightly over the same year.",
      },
      {
        label: "Source 3",
        title: "Police Scotland and retail reporting note",
        body: "Retail groups say more shops now report thefts through online portals and CCTV links, meaning part of the rise reflects better reporting as well as more incidents. At the same time, Police Scotland figures show repeat organised thefts in city centres have increased.",
      },
    ],
    rules: [
      {
        id: "both-sides",
        text: "I wrote clear paragraphs BOTH supporting the view AND opposing the view.",
        capWarning: "Writing only one side caps you at 6/10 maximum.",
      },
      {
        id: "all-three",
        text: "I used evidence from Source 1, Source 2 AND Source 3.",
        capWarning: "Using only 2 sources caps you at 6/10. Using only 1 source caps you at 4/10.",
      },
      {
        id: "exact-data",
        text: "I quoted specific facts (such as record high, more than doubling since 2019/20, and councils where it fell).",
        capWarning: "Vague summaries without source facts lose marks.",
      },
    ],
    modelAnswer: [
      "Support (Sources 1, 2 and 3): Source 1 supports the view because recorded shoplifting across Scotland hit a record high in 2025/26, more than doubling since 2019/20. Source 2 backs this up by showing sharp increases in major cities including Glasgow, Edinburgh and Dundee. Source 3 adds that Police Scotland figures confirm an increase in repeat organised thefts in city centres.",
      "Oppose (Sources 2 and 3): However, Source 2 opposes the claim that shoplifting rose in 'every' part of Scotland, because a small number of Scottish council areas actually saw recorded shoplifting fall over the latest year. In addition, Source 3 notes that part of the recorded increase comes from shops reporting more crimes online rather than every single extra record being a new real world rise.",
    ],
  },
  {
    id: "higher-objectivity-housing",
    level: "Higher",
    type: "Paper 2: Objectivity / Reliability (10 marks)",
    marks: 10,
    prompt:
      'To what extent is the statement "Scottish councils have plenty of money to fix local services" objective? Use all three sources to reach a balanced judgement.',
    sources: [
      {
        label: "Source 1",
        title: "Local Government Finance Statistics (Scottish Government)",
        body: "Around 60% of Scottish council day to day funding comes from the Scottish Government block grant, while council tax raises roughly 14% to 15%. Total cash funding rose in 2026/27.",
      },
      {
        label: "Source 2",
        title: "COSLA and Audit Scotland briefing",
        body: "Audit Scotland notes that while cash funding increased, inflation, rising social care demand and pay awards mean most councils face real terms budget gaps and have used reserves or raised council tax to balance books.",
      },
      {
        label: "Source 3",
        title: "Local press editorial (opinion column)",
        body: "An editorial criticises council waste on consultants and empty offices, arguing that town halls sit on huge reserves while cutting libraries and leisure centres.",
      },
    ],
    rules: [
      {
        id: "extent",
        text: "I stated clearly to what extent the statement is objective (e.g. only partly objective / largely exaggerated).",
        capWarning: "Higher Paper 2 requires an explicit judgement on objectivity, not just listing facts.",
      },
      {
        id: "exaggeration",
        text: "I identified exaggeration or selective use of facts (cash rise vs real terms pressure).",
        capWarning: "Markers reward spotting selective truth: cash rose, but real spending power was squeezed.",
      },
      {
        id: "all-sources",
        text: "I combined evidence from all three sources and noted source bias (opinion column vs Audit Scotland).",
        capWarning: "Always weigh independent official statistics against opinion pieces.",
      },
    ],
    modelAnswer: [
      "Judgement: The statement is only partly objective and is mostly an exaggeration.",
      "What makes it partly true (Sources 1 and 3): Source 1 confirms that total cash funding for Scottish councils rose in 2026/27, and Source 3 points out that some councils do hold financial reserves and spend money on offices or consultants.",
      "Why it is not fully objective (Sources 1 and 2): Calling funding 'plenty' ignores real terms costs. Source 2 from independent watchdog Audit Scotland shows inflation, pay awards and rising social care demand leave most councils with budget gaps. Source 1 also shows councils only raise around 14% to 15% of revenue from council tax, leaving them heavily tied to the Scottish Government grant.",
      "Source reliability (Source 2 vs Source 3): Source 3 is a local newspaper opinion column using emotive wording ('waste'), whereas Source 2 comes from Audit Scotland's audited accounts. Overall, the claim is selective rather than objective.",
    ],
  },
];

type EvidenceTopic = {
  id: string;
  title: string;
  courseArea: string;
  questionIdea: string;
  facts: Array<{ stat: string; detail: string; source: string; link: string }>;
};

const EVIDENCE_TOPICS: EvidenceTopic[] = [
  {
    id: "child-poverty",
    title: "Child poverty and the Scottish Child Payment",
    courseArea: "Social inequality (N5 & Higher)",
    questionIdea: "To what extent is the Scottish Child Payment reducing child poverty in Scotland?",
    facts: [
      { stat: "£28.20 / week", detail: "Scottish Child Payment rate per child under 16 from April 2026 (£112.80 every 4 weeks).", source: "Social Security Scotland / mygov.scot (2026)", link: "/scottish-child-payment" },
      { stat: "£331.95", detail: "Best Start Grant School Age Payment for eligible families in 2026/27.", source: "Social Security Scotland (2026)", link: "/best-start-grant" },
      { stat: "P1 to P5 free", detail: "Universal free school meals cover all P1 to P5 pupils in Scotland, with income based help from P6 to S6.", source: "Scottish Government (2026)", link: "/school-costs-and-grants-scotland" },
      { stat: "7 in 10 in work", detail: "Most children in poverty in Scotland live in a household where at least one adult works.", source: "JRF Poverty in Scotland 2026", link: "/poverty-in-scotland" },
    ],
  },
  {
    id: "holyrood-democracy",
    title: "Representation and voting at Holyrood",
    courseArea: "Democracy in Scotland (N5 & Higher)",
    questionIdea: "Does the Additional Member System give Scottish voters fair representation?",
    facts: [
      { stat: "129 MSPs", detail: "73 constituency MSPs (First Past the Post) plus 56 regional list MSPs (8 regions x 7 seats).", source: "Scottish Parliament (2026)", link: "/representatives/msps" },
      { stat: "65 seats", detail: "Number of seats needed for an overall majority in Holyrood, which AMS makes rare.", source: "Scottish Parliament", link: "/who-decides" },
      { stat: "8 MSPs + 1 MP", detail: "Every voter in Scotland is represented by 1 constituency MSP, 7 regional MSPs and 1 Westminster MP.", source: "Scotland Counted directory", link: "/who-is-my-msp" },
      { stat: "Devolved vs Reserved", detail: "Education, health and justice are devolved to Holyrood; employment law, defence and immigration stay at Westminster.", source: "Scotland Act / parliament.scot", link: "/who-decides" },
    ],
  },
  {
    id: "crime-shoplifting",
    title: "Crime trends and shoplifting in Scotland",
    courseArea: "Crime and the law (N5 & Higher)",
    questionIdea: "Why has recorded shoplifting risen sharply in Scotland while some other crimes fell?",
    facts: [
      { stat: "Record high", detail: "Recorded shoplifting offences in Scotland reached their highest level in 2025/26, more than double 2019/20.", source: "Recorded Crime in Scotland 2025/26", link: "/blog/shoplifting-scotland-record-high" },
      { stat: "Local variation", detail: "Urban councils such as Glasgow, Edinburgh and Dundee record far higher rates per 10,000 people than rural councils.", source: "Scottish Government Justice Statistics", link: "/crime-rate-glasgow" },
      { stat: "Recorded vs Survey", detail: "Police recorded crime counts reported offences, whereas the Scottish Crime and Justice Survey captures unreported crime too.", source: "Scottish Government SCJS", link: "/classroom/test-a-crime-headline" },
    ],
  },
  {
    id: "drug-deaths",
    title: "Drug deaths and deprivation in Scotland",
    courseArea: "Social inequality / Health (N5 & Higher)",
    questionIdea: "Why are drug deaths far higher in Scotland's most deprived areas?",
    facts: [
      { stat: "Stark SIMD gap", detail: "People in the most deprived 20% of Scottish postcodes face drug death rates many times higher than the least deprived fifth.", source: "National Records of Scotland", link: "/blog/drug-deaths-scotland-deprivation" },
      { stat: "Reserved drug law", detail: "The Misuse of Drugs Act 1971 is reserved to Westminster, while NHS treatment services are devolved to Holyrood.", source: "Scottish Parliament / UK Parliament", link: "/who-decides" },
      { stat: "SIMD postcode tool", detail: "Scotland's Index of Multiple Deprivation ranks 6,976 small data zones across income, health, crime and housing.", source: "Scottish Government SIMD", link: "/simd-postcode-checker" },
    ],
  },
  {
    id: "council-funding",
    title: "How Scottish councils are funded",
    courseArea: "Democracy / Local government (N5 & Higher)",
    questionIdea: "Should Scottish councils have more control over raising their own taxes?",
    facts: [
      { stat: "32 councils", detail: "Scotland has 32 single tier local authorities running schools, bins, social care and local roads.", source: "Scottish Government", link: "/councils" },
      { stat: "2,419 state schools", detail: "Scottish councils run over 2,400 publicly funded primary, secondary and special schools.", source: "Scottish Government School Contact Details (Oct 2026)", link: "/schools" },
      { stat: "Band A to H", detail: "Scottish council tax still uses 1991 property valuation bands, with bills set locally each year.", source: "Scottish council tax schedules 2026/27", link: "/council-tax-bands-scotland" },
    ],
  },
  {
    id: "nhs-waiting-times",
    title: "NHS Scotland waiting times and health inequality",
    courseArea: "Social inequality / Public services (N5 & Higher)",
    questionIdea: "How well is NHS Scotland meeting its waiting time targets?",
    facts: [
      { stat: "14 health boards", detail: "NHS Scotland is split into 14 territorial health boards accountable to Scottish Ministers.", source: "Public Health Scotland", link: "/nhs-scotland-waiting-times" },
      { stat: "A&E 4 hour target", detail: "The national target is for 95% of A&E patients to be seen and admitted, transferred or discharged within 4 hours.", source: "Public Health Scotland (Dec 2026)", link: "/nhs-scotland-waiting-times" },
      { stat: "Life expectancy gap", detail: "Healthy life expectancy differs by more than a decade between Scotland's richest and poorest neighbourhoods.", source: "National Records of Scotland", link: "/life-expectancy-glasgow" },
    ],
  },
];

type ModelAnswer = {
  id: string;
  level: "National 5" | "Higher";
  marks: number;
  topic: string;
  question: string;
  breakdown: string;
  paragraphs: Array<{ tag: string; text: string }>;
};

const MODEL_ANSWERS: ModelAnswer[] = [
  {
    id: "n5-6m-msp",
    level: "National 5",
    marks: 6,
    topic: "Democracy in Scotland",
    question: "Describe, in detail, two ways MSPs can represent their constituents in the Scottish Parliament. (6 marks)",
    breakdown: "Two well developed points (3 marks each). Notice it asks about IN Parliament, not local surgeries.",
    paragraphs: [
      {
        tag: "Point 1 (3 marks)",
        text: "First, an MSP can question Scottish Ministers during First Minister's Questions or portfolio questions in the Holyrood chamber. This forces ministers to answer publicly on local problems such as NHS waiting lists or school funding. For example, an MSP can ask the Health Secretary why A&E waiting times in their health board are missing the 95% four hour target.",
      },
      {
        tag: "Point 2 (3 marks)",
        text: "Second, an MSP can sit on a Scottish Parliament committee to scrutinise new bills and propose amendments. Committees call witnesses, inspect official evidence and vote on changes before a bill becomes law. For example, MSPs on the Social Justice committee examine evidence on child poverty and council funding before recommending changes to Holyrood.",
      },
    ],
  },
  {
    id: "n5-8m-poverty",
    level: "National 5",
    marks: 8,
    topic: "Social Inequality",
    question: "Explain, in detail, why some families in Scotland are more likely to live in poverty than others. (8 marks)",
    breakdown: "Up to 4 marks per developed explanation. Always include a cause, a mechanism ('this means...'), and a current Scottish example.",
    paragraphs: [
      {
        tag: "Reason 1 (4 marks)",
        text: "One major reason is low paid or part time work combined with high childcare costs. Even when an adult has a job, working part time on minimum wage often leaves a household below the poverty line after rent and energy bills. In Scotland, Joseph Rowntree Foundation 2026 figures show around 7 in 10 children in poverty live in a household where someone already works.",
      },
      {
        tag: "Reason 2 (4 marks)",
        text: "Another reason is high private rents and housing shortfalls. Families who rent privately spend a far bigger share of their monthly income on housing than homeowners with a mortgage. Where Local Housing Allowance rates fail to cover actual local rents in cities like Edinburgh and Glasgow, families have to make up the gap from money meant for food and heating.",
      },
    ],
  },
  {
    id: "higher-12m-ams",
    level: "Higher",
    marks: 12,
    topic: "Democracy in Scotland",
    question: "Evaluate the effectiveness of the Additional Member System (AMS) used for Scottish Parliament elections. (12 marks)",
    breakdown: "Knowledge + Analysis + Evaluation (strength vs weakness) + Clear overall judgement.",
    paragraphs: [
      {
        tag: "Strength + Analysis",
        text: "A key strength of AMS is that it produces a much more proportional Holyrood than First Past the Post produces at Westminster. Because 56 of the 129 MSPs are elected from eight regional lists, smaller parties such as the Scottish Greens and Liberal Democrats win seats roughly in line with their vote share, reducing wasted votes.",
      },
      {
        tag: "Limitation + Evaluation",
        text: "However, critics argue AMS weakens direct accountability because regional list MSPs are chosen from closed party lists rather than named individually by voters. It also normally prevents single party majorities (requiring 65 seats), meaning manifesto pledges often have to be watered down during coalition or budget deals.",
      },
      {
        tag: "Overall Judgement",
        text: "Overall, AMS is broadly effective for representation because every Scottish voter has both a single constituency MSP and seven regional MSPs across different parties, even though that fairness comes at the cost of slower minority government negotiations.",
      },
    ],
  },
  {
    id: "higher-20m-poverty",
    level: "Higher",
    marks: 20,
    topic: "Social Inequality",
    question: "To what extent have Scottish Government policies succeeded in tackling child poverty? (20 marks, introduction and one main paragraph)",
    breakdown: "20 mark essays award up to 8 Knowledge, 6 Analysis, 2 Structure, and 4 Evaluation/Conclusion marks.",
    paragraphs: [
      {
        tag: "Line of argument",
        text: "Scottish Government policies have cushioned low income families better than UK wide measures alone, particularly through the Scottish Child Payment, but they have not yet been enough to meet statutory child poverty targets because reserved benefit caps, housing costs and low wages continue to pull families down.",
      },
      {
        tag: "Core K + A + E paragraph",
        text: "The strongest success is the Scottish Child Payment, worth £28.20 per child per week (£112.80 every four weeks) from April 2026 alongside universal free school meals for P1 to P5 and the £331.95 Best Start School Age Payment. Independent modelling shows these direct Scottish payments keep tens of thousands of children out of relative poverty. However, in evaluation, devolved payments can only partially offset wider pressures: Universal Credit's 55% taper rate, private rent rises and council budget cuts still leave roughly 1 in 5 Scottish children in poverty after housing costs.",
      },
    ],
  },
];

export default function ModernStudiesTrainerClient() {
  const [tab, setTab] = useState<"source" | "assignment" | "models">("source");

  // Tab 1 state
  const [qId, setQId] = useState(SOURCE_QUESTIONS[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showModel, setShowModel] = useState(false);

  // Tab 2 state
  const [topicId, setTopicId] = useState(EVIDENCE_TOPICS[0].id);
  const [copied, setCopied] = useState(false);

  // Tab 3 state
  const [modelFilter, setModelFilter] = useState<"all" | "National 5" | "Higher">("all");

  const activeQ = SOURCE_QUESTIONS.find((q) => q.id === qId) ?? SOURCE_QUESTIONS[0];
  const activeTopic = EVIDENCE_TOPICS.find((t) => t.id === topicId) ?? EVIDENCE_TOPICS[0];

  const checkedCount = activeQ.rules.filter((r) => checked[`${activeQ.id}:${r.id}`]).length;
  const missingRules = activeQ.rules.filter((r) => !checked[`${activeQ.id}:${r.id}`]);

  function copyEvidence() {
    const lines = [
      `Topic: ${activeTopic.title}`,
      `Sample question: ${activeTopic.questionIdea}`,
      "",
      ...activeTopic.facts.map((f) => `- ${f.stat}: ${f.detail} (Source: ${f.source})`),
    ];
    navigator.clipboard?.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="flex flex-wrap gap-2 border-b border-[var(--rule)] pb-4" role="tablist" aria-label="Modern Studies practice tools">
        {[
          ["source", "1. Source question trainer"],
          ["assignment", "2. Assignment evidence builder"],
          ["models", "3. Worked model answers"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id as typeof tab)}
            className={`ui min-h-11 rounded-[var(--r-s)] border px-4 py-2 text-[15px] font-[650] transition-colors ${
              tab === id
                ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                : "border-[var(--rule-strong)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--brand)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "source" && (
        <div className="mt-6 grid gap-6">
          <div className="flex flex-wrap gap-2">
            {SOURCE_QUESTIONS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setQId(q.id);
                  setShowModel(false);
                }}
                className={`ui rounded-full border px-3.5 py-1.5 text-[14px] font-[600] ${
                  q.id === activeQ.id
                    ? "border-[var(--brand)] bg-[var(--surface-2)] text-[var(--brand)]"
                    : "border-[var(--rule)] bg-[var(--surface)] text-[var(--ink-2)]"
                }`}
              >
                {q.level}: {q.type}
              </button>
            ))}
          </div>

          <div className="rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface-2)] p-4 sm:p-5">
            <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">
              {activeQ.level} · {activeQ.marks} marks
            </p>
            <h3 className="mt-1.5 text-[19px] font-[680] leading-snug text-[var(--ink)]">{activeQ.prompt}</h3>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {activeQ.sources.map((src) => (
              <div key={src.label} className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-4">
                <p className="ui text-[12.5px] font-[700] uppercase text-[var(--brand)]">{src.label}</p>
                <p className="mt-0.5 text-[15px] font-[650] text-[var(--ink)]">{src.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-2)]"><ExplainText>{src.body}</ExplainText></p>
              </div>
            ))}
          </div>

          <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5">
            <h4 className="text-[17px] font-[680] text-[var(--ink)]">
              Self check against Qualifications Scotland marking caps ({checkedCount}/{activeQ.rules.length})
            </h4>
            <p className="mt-1 text-[14.5px] text-[var(--muted)]">
              Draft your answer on paper first, then tick every rule your answer meets.
            </p>
            <ul className="mt-3 grid gap-2.5">
              {activeQ.rules.map((r) => {
                const key = `${activeQ.id}:${r.id}`;
                return (
                  <li key={r.id}>
                    <label className="flex items-start gap-2.5 text-[15px] text-[var(--ink)] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(checked[key])}
                        onChange={(e) => setChecked((prev) => ({ ...prev, [key]: e.target.checked }))}
                        className="mt-1 h-4 w-4 shrink-0"
                      />
                      <span>{r.text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>

            {missingRules.length > 0 && checkedCount > 0 && (
              <div className="mt-4 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface-2)] p-3.5 text-[14.5px] text-[var(--ink-2)]">
                <strong>Watch out for these mark caps:</strong>
                <ul className="mt-1.5 list-disc pl-5 grid gap-1">
                  {missingRules.map((r) => (
                    <li key={r.id}><ExplainText>{r.capWarning}</ExplainText></li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowModel((v) => !v)}
                className="btn btn-primary text-[14.5px]"
              >
                {showModel ? "Hide full marks model answer" : "Show full marks model answer"}
              </button>
            </div>

            {showModel && (
              <div className="mt-4 rounded-[var(--r-s)] border border-[var(--brand)] bg-[var(--surface-2)] p-4 grid gap-2.5 text-[15px] leading-relaxed text-[var(--ink)]">
                {activeQ.modelAnswer.map((para, i) => (
                  <p key={i}><ExplainText>{para}</ExplainText></p>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "assignment" && (
        <div className="mt-6 grid gap-5">
          <div>
            <label htmlFor="topic-select" className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Pick an assignment topic
            </label>
            <select
              id="topic-select"
              value={topicId}
              onChange={(e) => {
                setTopicId(e.target.value);
                setCopied(false);
              }}
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[16px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
            >
              {EVIDENCE_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.courseArea})
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">{activeTopic.courseArea}</p>
                <h3 className="mt-1 text-[20px] font-[700] text-[var(--ink)]">{activeTopic.title}</h3>
                <p className="mt-1 text-[15px] text-[var(--ink-2)]">
                  <strong>Sample question:</strong> {activeTopic.questionIdea}
                </p>
              </div>
              <button type="button" onClick={copyEvidence} className="btn btn-primary text-[14px]">
                {copied ? "Copied notes" : "Copy notes for research sheet"}
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {activeTopic.facts.map((f) => (
                <div key={f.stat} className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-4">
                  <p className="display-stat text-[22px] text-[var(--brand)] tnum">{f.stat}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--ink)]"><ExplainText>{f.detail}</ExplainText></p>
                  <p className="mt-2 text-[13.5px] text-[var(--muted)]">
                    Source: {f.source} ·{" "}
                    <Link href={f.link} className="font-[600]">
                      Full data →
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "models" && (
        <div className="mt-6 grid gap-5">
          <div className="flex flex-wrap gap-2">
            {(["all", "National 5", "Higher"] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setModelFilter(lvl)}
                className={`ui rounded-full border px-3.5 py-1.5 text-[14px] font-[600] ${
                  modelFilter === lvl
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--rule)] bg-[var(--surface-2)] text-[var(--ink)]"
                }`}
              >
                {lvl === "all" ? "All levels" : lvl}
              </button>
            ))}
          </div>

          <div className="grid gap-4">
            {MODEL_ANSWERS.filter((m) => modelFilter === "all" || m.level === modelFilter).map((m) => (
              <article key={m.id} className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-5">
                <p className="ui text-[13px] font-[700] uppercase text-[var(--brand)]">
                  {m.level} · {m.marks} marks · {m.topic}
                </p>
                <h3 className="mt-1 text-[18.5px] font-[680] text-[var(--ink)]">{m.question}</h3>
                <p className="mt-1 text-[15px] text-[var(--muted)]"><ExplainText>{m.breakdown}</ExplainText></p>
                <div className="mt-3 grid gap-3">
                  {m.paragraphs.map((p) => (
                    <div key={p.tag} className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface)] p-3.5">
                      <span className="ui inline-block rounded-full bg-[var(--paper-2)] px-2.5 py-0.5 text-[12.5px] font-[700] text-[var(--ink)] mb-1.5">
                        {p.tag}
                      </span>
                      <p className="text-[15px] leading-relaxed text-[var(--ink)]"><ExplainText>{p.text}</ExplainText></p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
