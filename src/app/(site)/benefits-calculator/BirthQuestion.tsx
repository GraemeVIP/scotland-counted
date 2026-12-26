"use client";
import { useDraft } from "./drafts";
import { useState } from "react";
import { ageBands, pensionAge, savingsAgeBand } from "./pensionAge";
import { AGE } from "./check";
import s from "./calculator.module.css";

export default function BirthQuestion({
  other,
  partner,
  onAnswer,
}: {
  other: boolean;
  partner: boolean;
  onAnswer: (
    value: string,
    work?: string,
    travel?: string,
    under35?: boolean,
    over75?: boolean,
    savingsAge?: import("./check").SavingsAge,
  ) => void;
}) {
  const [digits, setDigits] = useDraft("digits", ["", "", ""]);
  const [submitted, setSubmitted] = useState(false);
  const [day, month, year] = digits;
  const [rule, setRule] = useDraft("timetable", "");
  const result = pensionAge(day, month, year);
  const subject = partner
    ? other
      ? "Their partner"
      : "Your partner"
    : other
      ? "They"
      : "You";
  const date = result?.date
    ? new Date(result.date).toLocaleDateString("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      })
    : "";
  const error = submitted && !result;
  return (
    <>
      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          if (!result) return;
          const { value, work, travel } = ageBands(result, partner);
          onAnswer(
            value,
            work,
            travel,
            result.age < 35,
            result.age >= 75,
            savingsAgeBand(day, month, year, rule),
          );
        }}
      >
        <p className={s.hint}>
          We’ll check when{" "}
          {partner
            ? other
              ? "their partner"
              : "your partner"
            : other
              ? "they"
              : "you"}{" "}
          can first get the State Pension. Retiring early doesn’t change that
          date.
        </p>
        <div className={s.birth} role="group" aria-labelledby="question">
          {["Day", "Month", "Year"].map((label, i) => (
            <label key={label}>
              {label}
              <input
                className={s.input}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder={["DD", "MM", "YYYY"][i]}
                maxLength={i === 2 ? 4 : 2}
                value={digits[i]}
                aria-invalid={error}
                aria-describedby="dateHelp dateOutcome"
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  setDigits(digits.map((n, j) => (i === j ? v : n)));
                  setRule("");
                  setSubmitted(false);
                }}
              />
            </label>
          ))}
        </div>
        <p className={s.birthNote} id="dateHelp">
          For example, 14 08 1961. This stays on this page until you start again
          or leave.
        </p>
        <div aria-live="polite" id="dateOutcome">
          {error && (
            <p role="alert" className={s.alert}>
              Enter a valid date of birth, with a four digit year. Check the day
              and month and make sure the date isn’t in the future.
            </p>
          )}
          {result && (
            <div className={s.alert}>
              <strong>
                {subject} {partner ? "is" : "are"} {result.age}. {subject}{" "}
                {result.reached
                  ? date
                    ? "reached"
                    : partner
                      ? "has reached"
                      : "have reached"
                  : "will reach"}{" "}
                State Pension age{date && <> on {date}</>}.
              </strong>
              {!result.reached && (
                <p>
                  We’ll check what help is available now. Future pension dates
                  can change.
                </p>
              )}
            </div>
          )}
        </div>
        {result && savingsAgeBand(day, month, year) === "check" && (
          <label className={s.field}>
            Which State Pension timetable applied? (Optional)
            <p className={s.birthNote}>
              For this birthday the old pension ages were different. This helps
              us check the Savings Credit part of Pension Credit.
            </p>
            <select
              className={s.input}
              value={rule}
              onChange={(e) => setRule(e.target.value)}
            >
              <option value="">Not sure or prefer to skip</option>
              <option value="women">Women’s timetable</option>
              <option value="men">Men’s timetable</option>
            </select>
          </label>
        )}
        <button className={s.primary} type="submit">
          Continue
        </button>
      </form>
      <details className={s.script}>
        <summary>Continue without a date of birth</summary>
        <p>
          Use the{" "}
          <a
            href="https://www.gov.uk/state-pension-age"
            target="_blank"
            rel="noreferrer"
          >
            GOV.UK State Pension age checker
          </a>{" "}
          if unsure.
        </p>
        <div className={s.choices}>
          {[
            [partner ? "No" : AGE.no, "Below State Pension age"],
            [
              partner ? "Yes" : AGE.under75,
              partner
                ? "Reached State Pension age"
                : "Reached State Pension age and under 75",
            ],
            ...(!partner ? [[AGE.over75, "75 or over"]] : []),
            ["Not sure", "Not sure"],
          ].map(([value, label]) => (
            <button type="button" key={value} onClick={() => onAnswer(value)}>
              {label}
            </button>
          ))}
        </div>
      </details>
    </>
  );
}
