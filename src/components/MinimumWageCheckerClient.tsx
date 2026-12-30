"use client";

import { useState } from "react";
import { MINIMUM_WAGE } from "@/lib/data/quickAnswers";
import { calculate } from "@/lib/tax/engine";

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
  const res = calculate(annualGross, "scotland");
  const monthlyNet = res.net / 12;
  const weeklyNet = res.net / 52;

  const annual2026 = group.now * hours * 52;
  const annual2027 = group.next * hours * 52;
  const netRiseYearly = calculate(annual2027, "scotland").net - calculate(annual2026, "scotland").net;

  return (
    <div className="not-prose my-7 rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="ui text-[13px] font-[700] uppercase tracking-[0.04em] text-[var(--brand)]">
            Interactive pay checker
          </p>
          <h3 className="mt-0.5 text-[20px] font-[700] text-[var(--ink)]">
            Check your Scottish minimum wage take home pay
          </h3>
        </div>
        <div className="inline-flex rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface-2)] p-0.5">
          {(["2026", "2027"] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setRateYear(yr)}
              className={`ui rounded-[calc(var(--r-s)-2px)] px-3.5 py-1.5 text-[14px] font-[650] ${
                rateYear === yr ? "bg-[var(--brand)] text-white" : "text-[var(--ink-2)]"
              }`}
            >
              {yr === "2026" ? "April 2026 rate" : "April 2027 rate"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="ui text-[14px] font-[600] text-[var(--ink-2)] mb-2">Your age group</p>
          <div className="grid grid-cols-2 gap-2">
            {AGE_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupId(g.id)}
                className={`ui min-h-10 rounded-[var(--r-s)] border px-3 py-1.5 text-[14px] font-[600] ${
                  groupId === g.id
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--rule)] bg-[var(--surface-2)] text-[var(--ink)]"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="mw-hours" className="ui flex items-center justify-between text-[14px] font-[600] text-[var(--ink-2)] mb-2">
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
          <div className="mt-1 flex justify-between text-[12.5px] text-[var(--muted)] tnum">
            <span>8 hrs</span>
            <span>24 hrs</span>
            <span>37.5 hrs</span>
            <span>48 hrs</span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-4 tnum">
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">Hourly rate</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--ink)]">{gbp(hourly, true)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">Take home / week</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--brand)]">{gbp(weeklyNet, true)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">Take home / month</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--brand)]">{gbp(monthlyNet)}</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">Gross / year</span>
          <span className="display-stat mt-1 block text-[24px] text-[var(--ink)]">{gbp(annualGross)}</span>
        </div>
      </div>

      <p className="mt-3.5 text-[14.5px] text-[var(--ink-2)] tnum">
        Scottish tax: <strong>{gbp(res.tax.total)}</strong> a year · National Insurance:{" "}
        <strong>{gbp(res.ni.total)}</strong> a year. Moving from April 2026 to April 2027 adds{" "}
        <strong>{gbp(netRiseYearly)}</strong> a year to your take home pay on {hours} hours a week.
      </p>
    </div>
  );
}
