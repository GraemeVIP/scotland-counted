import { rules } from "../sources";
import { meta } from "@/lib/seo";
import Link from "next/link";
export const metadata = meta({
  title: "How we estimate Scottish benefits",
  path: "/benefits-calculator/rules",
  description:
    "The figures, sources and limits of our Scottish benefits calculator for 2026/27.",
});
export default function Rules() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 text-[18px] leading-relaxed">
      <Link className="underline" href="/benefits-calculator">
        ← Back to the Scottish benefits calculator
      </Link>
      <h1 className="my-5 text-4xl font-bold">
        How we calculate your benefits
      </h1>
      <p>
        Every figure in this calculator is based on published 2026/27 rules from
        the DWP, HMRC, Social Security Scotland and all 32 Scottish councils,
        checked on 23 December 2026.
      </p>

      <section className="my-8 rounded-2xl border border-[var(--rule-strong)] bg-[var(--surface-2)] p-6">
        <h2 className="text-2xl font-bold">How we test and check accuracy</h2>
        <p className="mt-3">Our checks are automated. The calculator has not been independently reviewed by a welfare rights adviser.</p>
        <ul className="mt-4 grid gap-3 text-[16.5px] leading-relaxed text-[var(--ink-2)]">
          <li>
            <strong className="text-[var(--ink)]">Official worked examples:</strong>{" "}
            Tested against published DWP Pension Credit, Savings Credit,
            rent-free weeks and Universal Credit pay-period examples.
          </li>
          <li>
            <strong className="text-[var(--ink)]">All 32 Scottish councils and 18 rental areas:</strong>{" "}
            We test 32 councils across eight bands and four discount and reduction scenarios. That makes 1,024 cases. We also check all 18 rental areas.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Automatic rate safeguard:</strong>{" "}
            Estimates pause automatically when the 2026/27 benefit year ends on
            5 April 2027, so old rates are never shown.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Honest limits:</strong>{" "}
            We multiply weekly estimates by 52 and monthly estimates by 12 to
            show a full year at today’s rates. Where a household has complex
            rules or unassessed care needs, we keep those figures separate and
            point you to free advice.
          </li>
        </ul>
      </section>

      {rules.map(([heading, copy, url]) => (
        <section className="mt-8" key={heading}>
          <h2 className="text-2xl font-bold">{heading}</h2>
          <p className="my-2">{copy}</p>
          <a className="underline" href={url}>
            Official guidance on {heading}
          </a>
        </section>
      ))}
      <h2 className="mt-8 text-2xl font-bold">Privacy, independence and advice</h2>
      <p>
        Scotland Counted is independent and run on a non-profit basis. We are
        not endorsed by or part of the DWP, HMRC or Social Security Scotland,
        and official agencies make the final decision on every claim.
      </p>
      <p className="mt-3">
        Your answers stay inside this browser tab while you use the check. No
        sign-up or email is required. Sharing or printing creates a separate
        copy of your plan. Call the Money Talk Team on{" "}
        <a href="tel:08000281456">0800 028 1456</a> for a free individual check
        before changing an existing claim.
      </p>
    </div>
  );
}
