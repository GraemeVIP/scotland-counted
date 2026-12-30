"use client";

import { useState } from "react";
import { benefitsComparison, universalCredit } from "@/lib/data/livingCosts";
import { MINIMUM_WAGE } from "@/lib/data/quickAnswers";

const TAPER = universalCredit.taper; // 0.55

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

export default function UcExtraHoursSliderClient() {
  const [currentHours, setCurrentHours] = useState(16);
  const [extraHours, setExtraHours] = useState(8);
  const [hourlyRate, setHourlyRate] = useState<number>(MINIMUM_WAGE.current.over21);
  const [allowanceType, setAllowanceType] = useState<"none" | "with-housing" | "no-housing">("with-housing");

  const allowance =
    allowanceType === "with-housing"
      ? benefitsComparison.workAllowanceWithHousing
      : allowanceType === "no-housing"
      ? benefitsComparison.workAllowanceWithoutHousing
      : 0;

  // Approximate monthly net pay before vs after extra hours (simple payroll model on personal allowance £1,048/month)
  const monthlyPay = (hrs: number) => (hrs * hourlyRate * 52) / 12;
  const approxNet = (grossMonthly: number) => {
    const taxable = Math.max(0, grossMonthly - 1047.5);
    const estDeductions = taxable * 0.27; // ~19-20% Scottish tax + 8% NI
    return grossMonthly - estDeductions;
  };

  const baseNet = approxNet(monthlyPay(currentHours));
  const newNet = approxNet(monthlyPay(currentHours + extraHours));
  const extraNetMonthly = Math.max(0, newNet - baseNet);

  const baseCut = Math.max(0, baseNet - allowance) * TAPER;
  const newCut = Math.max(0, newNet - allowance) * TAPER;
  const extraUcCut = Math.max(0, newCut - baseCut);

  const netGainMonthly = extraNetMonthly - extraUcCut;
  const netGainWeekly = (netGainMonthly * 12) / 52;
  const effectivePerExtraHour = extraHours > 0 ? netGainWeekly / extraHours : 0;

  return (
    <div className="not-prose my-7 rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)] p-5 sm:p-6">
      <p className="ui text-[13px] font-[700] uppercase tracking-[0.04em] text-[var(--brand)]">
        Extra shift slider
      </p>
      <h3 className="mt-0.5 text-[20px] font-[700] text-[var(--ink)]">
        See how much you keep from working extra hours on Universal Credit
      </h3>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="uc-curr" className="ui flex justify-between text-[14px] font-[600] text-[var(--ink-2)] mb-1.5">
            <span>Current hours a week</span>
            <span className="font-[700] text-[var(--ink)] tnum">{currentHours} hrs</span>
          </label>
          <input
            id="uc-curr"
            type="range"
            min={0}
            max={35}
            step={1}
            value={currentHours}
            onChange={(e) => setCurrentHours(Number(e.target.value))}
            className="w-full accent-[var(--brand)]"
          />
        </div>

        <div>
          <label htmlFor="uc-extra" className="ui flex justify-between text-[14px] font-[600] text-[var(--ink-2)] mb-1.5">
            <span>Extra hours a week</span>
            <span className="font-[700] text-[var(--brand)] tnum">+{extraHours} hrs</span>
          </label>
          <input
            id="uc-extra"
            type="range"
            min={1}
            max={24}
            step={1}
            value={extraHours}
            onChange={(e) => setExtraHours(Number(e.target.value))}
            className="w-full accent-[var(--brand)]"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="uc-rate" className="ui block text-[14px] font-[600] text-[var(--ink-2)] mb-1.5">
            Hourly wage (£)
          </label>
          <input
            id="uc-rate"
            type="number"
            min={7}
            max={40}
            step={0.1}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Math.max(1, Number(e.target.value) || MINIMUM_WAGE.current.over21))}
            className="ui w-full min-h-11 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 text-[15.5px] text-[var(--ink)] tnum"
          />
        </div>

        <div>
          <label htmlFor="uc-wa" className="ui block text-[14px] font-[600] text-[var(--ink-2)] mb-1.5">
            Work allowance (children or health condition)
          </label>
          <select
            id="uc-wa"
            value={allowanceType}
            onChange={(e) => setAllowanceType(e.target.value as typeof allowanceType)}
            className="ui w-full min-h-11 rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3 text-[15px] text-[var(--ink)]"
          >
            <option value="with-housing">Yes, with housing help (£{benefitsComparison.workAllowanceWithHousing}/mo)</option>
            <option value="no-housing">Yes, no housing help (£{benefitsComparison.workAllowanceWithoutHousing}/mo)</option>
            <option value="none">No work allowance (£0)</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3 tnum">
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">Extra take home wage</span>
          <span className="display-stat mt-1 block text-[22px] text-[var(--ink)]">+{gbp(extraNetMonthly)}/mo</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--rule)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--muted)]">UC taper reduction (55%)</span>
          <span className="display-stat mt-1 block text-[22px] text-[var(--ink-2)]">-{gbp(extraUcCut)}/mo</span>
        </div>
        <div className="rounded-[var(--r-s)] border border-[var(--brand)] bg-[var(--surface-2)] p-3.5">
          <span className="ui block text-[12px] font-[700] uppercase text-[var(--brand)]">Net extra in pocket</span>
          <span className="display-stat mt-1 block text-[22px] text-[var(--brand)]">+{gbp(netGainMonthly)}/mo</span>
        </div>
      </div>

      <p className="mt-3.5 text-[14.5px] text-[var(--ink-2)] tnum">
        That works out to <strong>+{gbp(netGainWeekly)} a week</strong> extra in your pocket (around{" "}
        <strong>{gbp(effectivePerExtraHour)} per extra hour</strong> before travel or childcare costs).
      </p>
    </div>
  );
}
