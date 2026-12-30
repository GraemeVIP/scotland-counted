"use client";

import { useState, useId } from "react";
import Link from "@/components/IntentLink";

type CouncilSupportBrief = {
  slug: string;
  name: string;
  apply: string;
  note: string;
};

type Stage = "p1-p5" | "p6-p7" | "s1-s4" | "s5-s6";

export default function SchoolCostsCheckerClient({
  councils,
  schoolAgeAmount,
}: {
  councils: CouncilSupportBrief[];
  schoolAgeAmount: number;
}) {
  const pcId = useId();
  const [postcode, setPostcode] = useState("");
  const [councilSlug, setCouncilSlug] = useState("glasgow-city");
  const [stage, setStage] = useState<Stage>("p1-p5");
  const [onBenefits, setOnBenefits] = useState<"yes" | "no" | "unsure">("yes");
  const [startingP1, setStartingP1] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [matchedPc, setMatchedPc] = useState<string | null>(null);

  const council = councils.find((c) => c.slug === councilSlug) ?? councils[0];

  async function lookupPostcode(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = postcode.trim().toUpperCase();
    if (!cleaned) return;
    setLoading(true);
    setError(null);
    setMatchedPc(null);
    try {
      const res = await fetch("/api/postcode-area", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postcode: cleaned }),
      });
      const data = (await res.json()) as {
        postcode?: string;
        council?: { slug?: string };
        error?: string;
      };
      if (!res.ok || !data.council?.slug) {
        setError(data.error ?? "Could not match that postcode to a Scottish council.");
      } else {
        setCouncilSlug(data.council.slug);
        setMatchedPc(data.postcode ?? cleaned);
      }
    } catch {
      setError("Could not look up that postcode right now. Pick your council below.");
    } finally {
      setLoading(false);
    }
  }

  const eligibleLowIncome = onBenefits === "yes" || onBenefits === "unsure";
  const isPrimary = stage === "p1-p5" || stage === "p6-p7";
  const isUnder16 = stage !== "s5-s6";

  const results: Array<{
    title: string;
    amount: string;
    status: "Yes" | "Check eligibility" | "Not usually";
    summary: string;
    href: string;
    cta: string;
    external?: boolean;
  }> = [
    {
      title: "Free School Meals",
      amount: stage === "p1-p5" ? "Free for all P1 to P5 pupils" : "Free daily school lunch",
      status: stage === "p1-p5" ? "Yes" : eligibleLowIncome ? "Check eligibility" : "Not usually",
      summary:
        stage === "p1-p5"
          ? "All P1 to P5 pupils get free lunches at state school. Still send your council form if you get benefits so you get break food cash too."
          : "In P6, P7 and high school, free meals depend on your pay or benefits. Families who qualify also get break food cash from the council.",
      href: council.apply,
      cta: `Apply on ${council.name} Council`,
      external: true,
    },
    {
      title: "School Clothing Grant",
      amount: isPrimary ? "At least £120 a year" : "At least £150 a year",
      status: onBenefits === "yes" ? "Yes" : onBenefits === "unsure" ? "Check eligibility" : "Not usually",
      summary: `Councils must pay at least £120 for a primary child and £150 for a high school child. Some pay more. Apply once a year with ${council.name}.`,
      href: council.apply,
      cta: `Check ${council.name} uniform grant`,
      external: true,
    },
    {
      title: "Best Start Grant: School Age Payment",
      amount: `£${schoolAgeAmount.toFixed(2)} one off payment`,
      status: startingP1 && eligibleLowIncome ? "Yes" : startingP1 ? "Check eligibility" : "Not usually",
      summary:
        "Paid by Social Security Scotland when your child hits P1 age. Apply from 1 June to the end of February, even if you wait a year to start.",
      href: "/best-start-grant",
      cta: "Read our Best Start Grant guide",
    },
    {
      title: "Scottish Child Payment",
      amount: "£28.20 a week (£112.80 every 4 weeks)",
      status: isUnder16 && onBenefits === "yes" ? "Yes" : isUnder16 && onBenefits === "unsure" ? "Check eligibility" : "Not usually",
      summary:
        "Paid for each child under 16 on Universal Credit or Pension Credit. There is no cap on children, and it does not cut other benefits.",
      href: "/scottish-child-payment",
      cta: "Check Scottish Child Payment",
    },
    {
      title: "Education Maintenance Allowance (EMA)",
      amount: "£30 a week during term time",
      status: stage === "s5-s6" && eligibleLowIncome ? "Check eligibility" : "Not usually",
      summary:
        "For 16 to 19 year olds staying at school or college in lower pay homes. The pay cap is £24,421 for one child or £26,884 for two or more.",
      href: "https://www.mygov.scot/ema",
      cta: "Check EMA rules on mygov.scot",
      external: true,
    },
  ];

  const activeHits = results.filter((r) => r.status !== "Not usually");

  return (
    <div className="rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="grid gap-5">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <form onSubmit={lookupPostcode} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <label htmlFor={pcId} className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
                Your Scottish postcode (optional)
              </label>
              <input
                id={pcId}
                type="text"
                autoComplete="postal-code"
                data-clarity-mask="true"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                placeholder="e.g. G12 8QQ"
                className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[16px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary min-h-12 justify-center px-5">
              {loading ? "Checking..." : "Find council"}
            </button>
          </form>

          <div>
            <label htmlFor="grants-council" className="ui block text-[14.5px] font-[600] text-[var(--ink-2)] mb-1.5">
              Council area
            </label>
            <select
              id="grants-council"
              value={councilSlug}
              onChange={(e) => {
                setCouncilSlug(e.target.value);
                setMatchedPc(null);
              }}
              className="ui w-full min-h-12 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[16px] text-[var(--ink)] outline-none focus:border-[var(--brand)]"
            >
              {councils.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <p role="alert" className="text-[14.5px] text-[var(--bad-text)]">{error}</p>}

        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className="ui text-[14.5px] font-[600] text-[var(--ink-2)] mb-2">Child&apos;s school stage</legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                ["p1-p5", "Primary 1 to 5"],
                ["p6-p7", "Primary 6 or 7"],
                ["s1-s4", "Secondary (S1 to S4)"],
                ["s5-s6", "Aged 16 to 19 (S5/S6)"],
              ].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStage(val as Stage)}
                  className={`ui min-h-11 rounded-[var(--r-s)] border px-3 py-2 text-[14.5px] font-[600] transition-colors ${
                    stage === val
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--rule-strong)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--brand)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="ui text-[14.5px] font-[600] text-[var(--ink-2)] mb-2">
              Do you get Universal Credit, Council Tax Reduction or a low income?
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                ["yes", "Yes"],
                ["unsure", "Not sure"],
                ["no", "No"],
              ].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setOnBenefits(val as "yes" | "no" | "unsure")}
                  className={`ui min-h-11 rounded-[var(--r-s)] border px-3 py-2 text-[14.5px] font-[600] transition-colors ${
                    onBenefits === val
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--rule-strong)] bg-[var(--surface-2)] text-[var(--ink)] hover:border-[var(--brand)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {stage === "p1-p5" && (
              <label className="ui mt-3 inline-flex items-center gap-2 text-[14.5px] text-[var(--ink-2)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={startingP1}
                  onChange={(e) => setStartingP1(e.target.checked)}
                  className="h-4 w-4"
                />
                My child is reaching Primary 1 starting age this year
              </label>
            )}
          </fieldset>
        </div>

        <div className="border-t border-[var(--rule)] pt-5">
          <p className="ui text-[13px] font-[700] uppercase tracking-[0.04em] text-[var(--brand)]">
            {matchedPc ? `${matchedPc} · ` : ""}
            {council.name} result: {activeHits.length} payment{activeHits.length === 1 ? "" : "s"} to check
          </p>
          <p className="mt-1 text-[15px] text-[var(--ink-2)]">{council.note}</p>

          <div className="mt-4 grid gap-3">
            {results.map((item) => (
              <div
                key={item.title}
                className={`rounded-[var(--r-s)] border p-4 ${
                  item.status === "Not usually"
                    ? "border-[var(--rule)] bg-[var(--surface)] opacity-70"
                    : "border-[var(--rule-strong)] bg-[var(--surface-2)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[17.5px] font-[680] text-[var(--ink)]">{item.title}</h3>
                  <span
                    className={`ui rounded-full px-3 py-0.5 text-[13px] font-[700] ${
                      item.status === "Yes"
                        ? "bg-[var(--brand)] text-white"
                        : item.status === "Check eligibility"
                        ? "bg-[var(--paper-2)] text-[var(--ink)] border border-[var(--rule-strong)]"
                        : "bg-[var(--surface)] text-[var(--muted)] border border-[var(--rule)]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-1 text-[15.5px] font-[650] text-[var(--brand)]">{item.amount}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-2)]">{item.summary}</p>
                <p className="mt-2.5 text-[14.5px]">
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-[650]">
                      {item.cta} ↗
                    </a>
                  ) : (
                    <Link href={item.href} className="font-[650]">
                      {item.cta} →
                    </Link>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
