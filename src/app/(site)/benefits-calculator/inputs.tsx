"use client";
import { useDraft } from "./drafts";

import {
  toggleChoice,
  periods,
  type Period,
  hourlyPay,
  valid,
  moneyInput,
} from "./plain";
import { money } from "./results";
import s from "./plain.module.css";
export function Field({
  label,
  v,
  set,
  pounds = false,
  max = 10000000,
  whole = false,
}: {
  label: string;
  v: string;
  set: (n: string) => void;
  pounds?: boolean;
  max?: number;
  whole?: boolean;
}) {
  const invalid =
    v !== "" && (!valid(v, max) || (whole && !Number.isInteger(+v)));
  return (
    <label className={s.field}>
      {label}
      {pounds ? " (£)" : ""}
      <input
        type="text"
        inputMode={whole ? "numeric" : "decimal"}
        autoComplete="off"
        value={v}
        aria-invalid={invalid}
        onChange={(e) => set(moneyInput(e.target.value))}
      />
      {invalid && (
        <span>
          Enter {whole ? "a whole number" : "an amount"} from 0 to {max}.{" "}
          {whole ? "" : "Use a dot for pence."}
        </span>
      )}
    </label>
  );
}
export function Select({
  label,
  v,
  set,
  items,
}: {
  label: string;
  v: string;
  set: (n: string) => void;
  items: string[];
}) {
  return (
    <label className={s.field}>
      {label}
      <select value={v} onChange={(e) => set(e.target.value)}>
        <option value="">Choose one</option>
        {items.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
export function Frequency({
  v,
  set,
  year = true,
  prompt = false,
}: {
  v: Period | "";
  set: (p: Period) => void;
  year?: boolean;
  prompt?: boolean;
}) {
  return (
    <label className={s.field}>
      How often?
      <select value={v} onChange={(e) => set(e.target.value as Period)}>
        {prompt && (
          <option disabled value="">
            Choose how often
          </option>
        )}
        {Object.entries(periods)
          .filter(([key]) => year || key !== "year")
          .map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
      </select>
    </label>
  );
}
export function Choices({
  items,
  value,
  set,
}: {
  items: string[];
  value: string;
  set: (n: string) => void;
}) {
  return (
    <div className={s.stack}>
      {items.map((option) => (
        <button
          type="button"
          key={option}
          aria-pressed={value === option}
          onClick={() => set(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
export function Multi({
  items,
  selected,
  change,
  exclusive = ["None of these", "Not sure"],
}: {
  items: string[];
  selected: string[];
  change: (next: string[]) => void;
  exclusive?: string[];
}) {
  return (
    <div className={s.stack}>
      {items.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={selected.includes(item)}
            onChange={(e) =>
              change(toggleChoice(selected, item, e.target.checked, exclusive))
            }
          />
          {item}
        </label>
      ))}
    </div>
  );
}
export function PayCalculator({
  draftId = "first",
  older = false,
  monthly = false,
  apply,
  onEdit,
}: {
  draftId?: string;
  older?: boolean;
  monthly?: boolean;
  apply?: (amount: number) => void;
  onEdit?: () => void;
}) {
  const [rate, setRate] = useDraft("rate" + draftId, ""),
    [hours, setHours] = useDraft("hours" + draftId, ""),
    [code, setCode] = useDraft("code" + draftId, "");
  const pay = hourlyPay(rate, hours, code, older);
  return (
    <div className={s.group}>
      <div className={s.pair}>
        <Field
          label="Hourly pay before tax"
          pounds
          v={rate}
          set={(v) => {
            setRate(v);
            onEdit?.();
          }}
          max={10000}
        />
        <Field
          label="Paid hours each week"
          v={hours}
          set={(v) => {
            setHours(v);
            onEdit?.();
          }}
          max={168}
        />
      </div>
      <label className={s.field}>
        Tax code, if you know it
        <input
          type="text"
          value={code}
          placeholder="For example, S1257L"
          autoComplete="off"
          onChange={(e) => {
            setCode(e.target.value.toUpperCase());
            onEdit?.();
          }}
        />
      </label>
      <p>
        Leave it blank for the standard Scottish tax code. We assume one job,
        the same hours for 52 weeks and no pension or student loan deductions.
        {older
          ? " We’ve left out employee National Insurance after State Pension age."
          : ""}
      </p>
      <details className={s.tips}>
        <summary>Where’s my tax code?</summary>Look for “Tax code” on a payslip
        or in the HMRC app. A Scottish code often starts with S. Leave it blank
        if unsure. For a pensioner with two incomes, the code on the payslip
        matters because a pension can use some or all of the tax free allowance.
      </details>
      {pay ? (
        <div className={s.summary} aria-live="polite">
          <strong>About {money(pay.weekly)} a week after tax</strong>
          <p>
            {money(pay.gross)} before tax, less {money(pay.tax)} tax and{" "}
            {money(pay.ni)} National Insurance. That’s about{" "}
            {money(pay.monthly)} a month on average.
          </p>
          {apply && (
            <button
              className={s.next}
              type="button"
              onClick={() => apply(monthly ? pay.monthly : pay.weekly)}
            >
              Use {money(monthly ? pay.monthly : pay.weekly)}{" "}
              {monthly ? "a month" : "a week"}
            </button>
          )}
        </div>
      ) : rate && hours ? (
        <p role="alert">
          Check the hours, hourly rate and Scottish tax code. Use a payslip for
          emergency codes or irregular work.
        </p>
      ) : null}
    </div>
  );
}
