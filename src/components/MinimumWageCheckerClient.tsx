"use client";

import { ExplainText } from "@/components/Glossary";
import { useState } from "react";
import { MINIMUM_WAGE } from "@/lib/data/quickAnswers";
import { compareScottishPay } from "@/lib/tax/payComparison";

const AGE_GROUPS = [
  { id: "over21", label: "21 and over", now: MINIMUM_WAGE.current.over21, next: MINIMUM_WAGE.next.over21 },
  { id: "age18to20", label: "18 to 20", now: MINIMUM_WAGE.current.age18to20, next: MINIMUM_WAGE.next.age18to20 },
  { id: "under18", label: "16 and 17", now: MINIMUM_WAGE.current.under18, next: MINIMUM_WAGE.next.under18 },
  { id: "apprentice", label: "Apprentice", now: MINIMUM_WAGE.current.apprentice, next: MINIMUM_WAGE.next.apprentice },
] as const;

const gbp = (n: number, pence = false) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: pence ? 2 : 0,
    maximumFractionDigits: pence ? 2 : 0,
  }).format(n);

export default function MinimumWageCheckerClient() {
  const [groupId, setGroupId] = useState<(typeof AGE_GROUPS)[number]["id"]>("over21");
  const [hours, setHours] = useState(37.5);
  const [rateYear, setRateYear] = useState<"2026" | "2027">("2026");

  const group = AGE_GROUPS.find((g) => g.id === groupId) ?? AGE_GROUPS[0];
  const hourly = rateYear === "2026" ? group.now : group.next;
  const weeklyGross = hourly * hours;
  const annualGross = weeklyGross * 52;
  const comparison = compareScottishPay(group.now * hours * 52, group.next * hours * 52);
  const res = rateYear === "2026" ? comparison.now : comparison.next;
  const monthlyNet = res.net / 12;
  const weeklyNet = res.net / 52;

  return (
    <div className="not-prose my-7 rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="ui text-[15px] font-[700] uppercase tracking-[0.04em] text-[var(--action-text)]"><ExplainText>
            Interactive pay checker
          </ExplainText></p>
          <h3 className="mt-0.5 text-[20px] font-[700] text-[var(--ink)]">
            Check your Scottish minimum wage take home pay
          </h3>
        </div>
        <div className="inline-flex rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface-2)] p-0.5">
          {(["2026", "2027"] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              aria-pressed={rateYear === yr}
              onClick={() => setRateYear(yr)}
              className={`ui rounded-[calc(var(--r-s)-2px)] px-3.5 py-1.5 text-[15px] font-[650] ${
                rateYear === yr ? "bg-[var(--action)] text-white" : "text-[var(--ink-2)]"
              }`}
            >
              {yr === "2026" ? "April 2026 rate" : "April 2027 rate"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="ui text-[15px] font-[600] text-[var(--ink-2)] mb-2"><ExplainText>Your age group</ExplainText></p>
          <div className="grid grid-cols-2 gap-2">
            {AGE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={groupId === g.id}
                onClick={() => setGroupId(g.id)}
                className={`ui min-h-10 rounded-[var(--r-s)] border px-3 py-1.5 text-[15px] font-[600] ${
                  groupId === g.id
                    ? "border-[var(--brand)] bg-[var(--action)] text-white"
                    : "border-[var(--rule)] bg-[var(--surface-2)] text-[var(--ink)]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="mw-hours" className="ui flex items-center justify-between text-[15px] font-[600] text-[var(--ink-2)] mb-2">
            <span>Paid hours a week</span>
            <span className="text-[16px] font-[700] text-[var(--ink)] tnum">{hours} hrs</span>
          </label>
          <input
            id="mw-hours"
            type="range"
            min={8}
            max={48}
            step={0.5}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full accent-[var(--brand)]"
          />
          <div className="mt-1 flex justify-between text-[15px] text-[var(--muted)] tnum">
            <span>8 hrs</span>
            <span>24 hrs</span>
            <span>37.5 hrs</span>
            <span>48 hrs</span>
          </div>
        </div>
      </div>

      <div aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 tnum">
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[15px] font-[700] uppercase text-[var(--muted)]">Hourly rate</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--ink)]">{gbp(hourly, true)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[15px] font-[700] uppercase text-[var(--muted)]">Take home / week</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--action-text)]">{gbp(weeklyNet, true)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[15px] font-[700] uppercase text-[var(--muted)]">Take home / month</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--action-text)]">{gbp(monthlyNet, true)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[15px] font-[700] uppercase text-[var(--muted)]">Gross / year</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--ink)]">{gbp(annualGross, true)}</span>
        </div>
      </div>

      {groupId === "apprentice" && <p className="mt-4 text-base"><ExplainText>The apprentice rate applies if you’re under 19 or in the first year of your apprenticeship. Otherwise select your age group.</ExplainText></p>}
      <p className="mt-4 text-base leading-relaxed text-[var(--ink-2)] tnum"><ExplainText>
        Estimated annual deductions at the selected rate are {gbp(res.tax.total, true)} in Scottish income tax and {gbp(res.ni.total, true)} in National Insurance.
        On {hours} paid hours a week, moving to the April 2027 rate would add <strong>{gbp(comparison.annualChange, true)} a year</strong> to your take home pay.
      </ExplainText></p>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-2)]"><ExplainText>
        We compare 52 paid weeks in the same age group, with the usual allowance and no pension or student loan. The 2027 estimate uses the{" "}
        <a className="underline" href="https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/pages/2027-to-2028/">proposed Scottish tax bands</a>.
        The new minimum applies from the first pay period starting on or after 1 April 2027. The tax year starts on 6 April.
      </ExplainText></p>
    </div>
  );
}
