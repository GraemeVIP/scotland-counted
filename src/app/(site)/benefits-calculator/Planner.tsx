"use client";
import { HomeSupport, RentLimit } from "./LocalChecks";
import { useState } from "react";
import { PayCalculator } from "./inputs";
import {
  HOME,
  AGE,
  basicCredit,
  couple,
  universal,
  type Answers,
} from "./check";
import { money } from "./results";
import s from "./calculator.module.css";

export default function Planner({ a }: { a: Answers }) {
  const [net, N] = useState(""),
    [pension, P] = useState(""),
    [savings, S] = useState(""),
    [joint, J] = useState(couple(a));
  const current = universal(a);
  const valid = (v: string, limit = 10000000) =>
    v !== "" && Number.isFinite(+v) && +v >= 0 && +v <= limit;
  const adjusted = valid(net) ? universal(a, +net) : null;
  const future =
    valid(pension) && valid(savings)
      ? basicCredit(+pension, +savings, "week", 0, joint)
      : null;
  const field = (
    label: string,
    value: string,
    onChange: (v: string) => void,
    max = 10000000,
  ) => (
    <label>
      {label}
      <input
        className={s.input}
        min="0"
        max={max}
        type="number"
        inputMode="decimal"
        step="0.01"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && !valid(value, max) && (
        <span>Use a value between 0 and {max}.</span>
      )}
    </label>
  );
  return (
    <section className={s.block}>
      <h2>What if things change?</h2>
      <p>
        Try a different income without changing the answers above. These
        examples stay separate from the total.
      </p>
      <details className={s.script}>
        <summary>Change working hours or pay</summary>
        <PayCalculator
          onEdit={() => N("")}
          older={a.age !== AGE.no}
          monthly
          apply={current && !couple(a) ? (v) => N(v.toFixed(2)) : undefined}
        />
        {current ? (
          <>
            {field("New household take home pay per month (£)", net, N)}
            {adjusted && (
              <div aria-live="polite">
                <p>
                  Universal Credit before any cap or deductions changes from{" "}
                  {money(current.amount)} to {money(adjusted.amount)} a month.
                </p>
                {current.capRisk || adjusted.capRisk ? (
                  <p>Check the benefit cap before comparing total income.</p>
                ) : (
                  <p>
                    Monthly wages plus Universal Credit change from{" "}
                    <strong>{money(+a.pay + current.amount)}</strong> to{" "}
                    <strong>{money(+net + adjusted.amount)}</strong>. This
                    leaves out changes to childcare, travel, Council Tax and
                    other support.
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <p>
            A standard working age assessment with income details also compares
            Universal Credit.
          </p>
        )}
      </details>
      <details className={s.script}>
        <summary>Plan for retirement or living together</summary>
        <p>
          Use{" "}
          <a
            href="https://www.gov.uk/check-state-pension"
            target="_blank"
            rel="noreferrer"
          >
            the State Pension forecast
          </a>{" "}
          and workplace pensions. This models the basic Guarantee Credit gap at
          today’s rates, assuming everyone has reached State Pension age and has
          only pensions and savings.
        </p>
        <label>
          Household
          <select
            className={s.input}
            value={joint ? "two" : "one"}
            onChange={(e) => J(e.target.value === "two")}
          >
            <option value="one">One pensioner</option>
            <option value="two">Two pensioners living as a couple</option>
          </select>
        </label>
        <div className={s.pair}>
          {field("Total weekly pensions after tax (£)", pension, P)}
          {field("Combined savings (£)", savings, S)}
        </div>
        {future && (
          <p aria-live="polite">
            Basic weekly minimum {money(future.minimum)}. After{" "}
            {money(future.weekly)} of pensions and {money(future.deemed)} from
            savings the weekly gap is <strong>{money(future.amount)}</strong>.
            This excludes additions and Savings Credit.
          </p>
        )}
      </details>
      {a.renting === HOME.private && a.age === AGE.no && (
        <RentLimit household={a} initialArea={a.rentalArea} />
      )}
      <HomeSupport a={a} />
    </section>
  );
}
