"use client";

import { ExplainText } from "@/components/Glossary";
import { useState } from "react";
import { compareScottishPay } from "@/lib/tax/payComparison";
import { calculate } from "@/lib/tax/engine";
import { MINIMUM_WAGE } from "@/lib/data/quickAnswers";
import { trackEvent } from "@/lib/analytics";
import s from "./tools.module.css";

const groups = { salary: "Annual salary", over21: "Minimum wage, 21 or over", age18to20: "Minimum wage, 18 to 20", under18: "Minimum wage, under 18", apprentice: "Apprentice rate" };
const cash = (amount: number) => amount.toLocaleString("en-GB", { style: "currency", currency: "GBP" });

export default function PayChange({ startOnWage = false }: {startOnWage?: boolean}) {
  const [group, setGroup] = useState<keyof typeof groups>(startOnWage ? "over21" : "salary");
  const [salary, setSalary] = useState("30000");
  const [hours, setHours] = useState("37.5");
  const wage = group !== "salary";
  const valid = wage ? Number(hours) > 0 && Number(hours) <= 168 : Number(salary) > 0 && Number(salary) <= 10000000;
  const gross = (period: "current" | "next") => group === "salary" ? Number(salary) : MINIMUM_WAGE[period][group] * Number(hours) * 52;
  const { now, next, monthlyChange: change } = compareScottishPay(gross("current"), gross("next"));
  const england = calculate(gross("next"), "ruk");
  return <section className={s.panel} id="compare-pay" aria-labelledby="pay-heading" data-clarity-mask="true">
    <h2 id="pay-heading">What could you take home in April?</h2>
    <p><ExplainText>Compare today’s pay with a full year on the proposed Scottish tax bands. The minimum wage goes up from 1 April 2027. The new tax year starts on 6 April.</ExplainText></p>
    <div className={s.grid}>
      <label>Compare pay by<select value={group} onChange={e => {setGroup(e.target.value as keyof typeof groups); trackEvent("pay_comparison");}}>
        {Object.entries(groups).map(([k,v]) => <option value={k} key={k}>{v}</option>)}
      </select></label>
      {wage ? <label>Paid hours each week<input type="number" min="0" max="168" step="any" value={hours} onChange={e => setHours(e.target.value)}/></label>
        : <label>Yearly pay before tax (£)<input type="number" min="0" max="10000000" step="any" value={salary} onChange={e => setSalary(e.target.value)}/></label>}
    </div>
    {group === "apprentice" && <p><ExplainText>Use this rate if you’re under 19 or in the first year of an apprenticeship. Otherwise use your age group.</ExplainText></p>}
    <div className={s.result} aria-live="polite">{valid ? <>
      <strong>{change < 0.005 ? "No change to monthly take home pay" : cash(change) + " more each month in Scotland"}</strong>
      {wage && <div className={s.row}>Hourly rate <b>{cash(MINIMUM_WAGE.current[group])} to {cash(MINIMUM_WAGE.next[group])}</b></div>}
      <div className={s.row}>Scotland now <b>{cash(now.net / 12)}</b></div>
      <div className={s.row}>Scotland, draft 2027/28 <b>{cash(next.net / 12)}</b></div>
      <div className={s.row}>England now <b>{cash(calculate(now.gross, "ruk").net / 12)}</b></div>
      <div className={s.row}>England, 2027/28 <b>{cash(england.net / 12)}</b></div>
      <p><ExplainText>On {cash(next.gross)} a year in Scotland, we’ve taken off {cash(next.tax.total)} in tax and {cash(next.ni.total)} in National Insurance for 2027/28.</ExplainText></p>
    </> : wage ? "Enter your weekly hours, up to 168." : "Enter your yearly pay between £0.01 and £10 million."}</div>
    <p><ExplainText>These are monthly averages for an employee with the usual tax allowance and National Insurance, before pension or student loan payments. We assume {wage ? "52 paid weeks in the same age or apprentice group" : "the same salary in both years"}. Your payslip can differ.</ExplainText></p>
    <p><ExplainText><a href="https://www.gov.scot/news/income-tax-plans-for-2027-28/">Draft Scottish bands</a> · <a href="https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances">UK tax and National Insurance</a> · <a href={MINIMUM_WAGE.source.url}>Wage rates</a></ExplainText></p>
  </section>;
}
