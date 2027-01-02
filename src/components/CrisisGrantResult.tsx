import { type checkCrisisGrant, type CrisisGrantAnswers, type GrantQuestion } from "@/lib/crisisGrantCheck";
import { CRISIS_GRANT_SOURCE_URL, crisisGrantScotland, getCrisisGrantCouncil } from "@/lib/data/crisisGrants";
import WinterDigest from "@/components/winter/WinterDigest";

const link = "font-semibold text-[var(--action-text)] underline underline-offset-2";

export function GrantMethod() {
  return (
    <details className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4 text-base leading-relaxed">
      <summary className="cursor-pointer font-semibold">How we work out the percentage</summary>
      <div className="mt-3 space-y-3">
        <p>We start with the share of <a className={link} href={CRISIS_GRANT_SOURCE_URL}>decisions that led to a grant in your council in 2025/26</a>. That covers everyone who got a decision.</p>
        <p>We split claims into two groups. Has anyone in your household applied to the Scottish Welfare Fund in the past 12 months? A claim counts even if it was turned down.</p>
        <p>We assume <a className={link} href={CRISIS_GRANT_SOURCE_URL + "pages/repeat-applications-and-awards/"}>71 in 100 claims are repeats</a>, the figure for Scotland in 2025/26. The mix can be different in your area.</p>
        <p>A <a className={link} href="https://www.gov.scot/publications/review-scottish-welfare-fund-data-analysis-appendix/pages/10/">Scottish Government study, table A16</a>, found lower odds for repeat claims in <a className={link} href="https://www.gov.scot/publications/review-scottish-welfare-fund-data-analysis-appendix/pages/6/">2019/20</a>. The study compared people with similar circumstances. It didn’t publish today’s chances for either group.</p>
        <p>We assume the difference still holds. We find two rates that average out to your council’s rate with that mix of claims. We use the study’s odds ratio of 0.59. In that study, the odds for a repeat claim were 59% of the odds for a first claim. Odds compare the number of grants with the number of refusals. We round the result to the nearest 5 percentage points.</p>
        <p>Only your council and claim history set the figure. Your other answers tell us when a rule could get in the way. We haven’t tested these estimates against recent individual decisions. The council looks at your needs, how urgent they are and what money it has left.</p>
      </div>
    </details>
  );
}

export default function CrisisGrantResult({ answers, result, onEdit, children }: {
  children: React.ReactNode;
  onEdit: (field: GrantQuestion) => void;
  answers: CrisisGrantAnswers;
  result: ReturnType<typeof checkCrisisGrant>;
}) {
  const council = getCrisisGrantCouncil(answers.council);
  const rules = result.checks.filter((check) => check.status === "rule");
  const questions = result.checks.filter((check) => check.status === "ask" && answers[check.field]);
  const missing = result.checks.filter(({ field }) => !answers[field] &&
    (answers.pastApplication || (field !== "sameRequest" && field !== "threeAwards")));
  const labels: Record<GrantQuestion, string> = {
    age: "Your age", area: "Your council area", needNow: "How soon you need help",
    crisis: "The emergency", harm: "Risk of harm", cost: "Type of cost",
    benefit: "Benefits or pay", otherMoney: "Money available", pastApplication: "Past claims",
    sameRequest: "The last 28 days", threeAwards: "Previous grants", publicFundsRestriction: "Public funds",
  };
  const estimate = result.estimate === null ? null : 5 * Math.round(result.estimate / 5);
  function feedback(items: typeof result.checks, heading: string) {
    if (!items.length) return null;
    return (
      <div className="space-y-3">
        <h3 className="text-xl font-semibold leading-tight">{heading}</h3>
        {items.map((item) => item.status !== "fits" && (
          <div key={item.field} className="space-y-3 rounded-xl border border-[var(--rule)] bg-[var(--surface-2)] p-4 text-base leading-relaxed sm:p-5">
            <h4 className="text-lg font-semibold leading-snug">{item.title}</h4>
            <p>{item.action}</p>
            <button type="button" className={link} aria-label={`Check my answer. ${item.title}`} onClick={() => onEdit(item.field)}>Check my answer</button>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {estimate !== null && council ? (
        <>
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--surface-2)] p-5">
            <p className="text-base font-semibold">{council.council} · {answers.pastApplication === "yes" ? "Repeat claim" : "First claim in 12 months"}</p>
            <p className="my-2 text-[clamp(2.5rem,7vw,4rem)] font-bold leading-tight tracking-tight text-[var(--action-text)]">About {estimate}%</p>
            <p className="text-lg leading-snug">That’s roughly <strong>{estimate} in 100</strong> claims in this group if the pattern from 2019/20 still holds.</p>
            <div className="mt-5 space-y-3 border-t border-[var(--rule)] pt-4">
              {[["Estimate for your group", estimate], ["All local claims in 2025/26", council.acceptanceRate], ["All Scottish claims in 2025/26", crisisGrantScotland.acceptanceRate]].map(([name, rate], index) => (
                <div key={name}>
                  <div className="mb-1 flex justify-between gap-2 text-base"><span>{name}</span><strong>{rate}%</strong></div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--rule)]" aria-hidden="true">
                    <div className={index ? "h-full bg-[var(--ink-2)]" : "h-full bg-[var(--action-text)]"} style={{ width: `${rate}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed">The estimate uses your council and past claims. It can’t tell how urgent your case is or what funds are left. Your own chances could be quite different.</p>
          </div>
          {result.result === "fits" && <p className="text-base"><strong>Your answers fit the main rules.</strong> Explain what happened, what you can pay for and what you’ll go without if help doesn’t come.</p>}
        </>
      ) : (
        <p className="text-base leading-relaxed">
          {rules.length ? "We can’t give a useful percentage with these answers." : "We need a few details before we can show a percentage."}{" "}
          If you need help today, <a className={link} href="#grant-send">contact your council now</a>.
        </p>
      )}
      {result.conflict && (
        <div className="space-y-2 rounded-xl border border-[var(--rule)] bg-[var(--surface-2)] p-4 text-base">
          <h3 className="text-xl font-semibold">Two answers don’t match</h3>
          <p>You said nobody in your household applied in the past year. You also said {answers.threeAwards === "yes" ? "you’ve had at least three Crisis Grants in that time" : "you’ve had a decision in the last 28 days"}. Check the dates and correct any mistake.</p>
          <button type="button" className={link} onClick={() => onEdit("pastApplication")}>Check my household history</button>
        </div>
      )}
      {feedback(rules, rules.length === 1 ? "Why you might not qualify" : `${rules.length} reasons you might not qualify`)}
      {missing.length > 0 && (
        <div className="space-y-2">
          <p className="font-semibold">Questions you haven’t answered</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {missing.map(({ field }) => <button key={field} type="button" className={link} onClick={() => onEdit(field)}>{labels[field]}</button>)}
          </div>
        </div>
      )}
      {feedback(questions, "Details to check before you apply")}
      {children}
      <WinterDigest
        title="Crisis Grant Scotland"
        path="/crisis-grant-scotland"
        result
        variant="inline"
        compact
        anchorId={false}
        placementOverride="crisis_result"
      />
      {estimate !== null && <GrantMethod />}
    </div>
  );
}
