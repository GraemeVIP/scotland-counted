"use client";

import { useState } from "react";
import { Field, Select } from "./inputs";
import { compareAward, type MainAmount } from "./figures";
import { money } from "./results";
import s from "./calculator.module.css";
import form from "./plain.module.css";

export default function AwardComparison({ lead }: { lead: MainAmount }) {
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState("");
  const pc = lead.period === "a week";
  const difference = compareAward(lead, amount, pc ? frequency : "Monthly");
  return (
    <details className={s.math}>
      <summary>Compare with the current award</summary>
      <div className={form.wrapper}>
        <p>
          {pc
            ? "Use the full Pension Credit award on the letter. Leave out State Pension."
            : "Use the full monthly award for the same dates, after the reduction for wages and savings. Include any rent sent straight to the landlord. Leave out cuts for debts, advances or sanctions."}
        </p>
        <Field
          label={
            pc
              ? "Pension Credit on the letter"
              : "Universal Credit for the whole month"
          }
          pounds
          v={amount}
          set={setAmount}
        />
        {pc && (
          <Select
            label="What period does that amount cover?"
            v={frequency}
            set={setFrequency}
            items={["Weekly", "Every four weeks"]}
          />
        )}
        <div role="status" aria-live="polite">
          {difference !== null && (
            <div className={form.summary}>
              <strong>
                {difference === 0
                  ? "The amounts match."
                  : "Our estimate is " +
                    money(Math.abs(difference)) +
                    " " +
                    (difference > 0 ? "higher" : "lower") +
                    " " +
                    lead.period +
                    "."}
              </strong>
              {difference !== 0 && (
                <p>
                  Check the dates and amounts in the breakdown above. A
                  difference on its own doesn’t prove an underpayment or an
                  overpayment.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </details>
  );
}
