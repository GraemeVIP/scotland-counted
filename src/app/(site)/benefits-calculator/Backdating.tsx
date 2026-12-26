import { availableWeeks, pastPayment } from "./figures";
import { money } from "./results";
import { ukToday } from "./pensionAge";
import s from "./calculator.module.css";

export function Backdating({
  weekly,
  weeks,
  onChange,
}: {
  weekly: number;
  weeks: number;
  onChange: (weeks: number) => void;
}) {
  const today = ukToday();
  const count = availableWeeks(today);
  const value = pastPayment(weekly, weeks, today);
  if (!count) return null;
  return (
    <details className={s.math} data-plan>
      <summary>Could Pension Credit be backdated?</summary>
      <p>
        Ask for up to three months when claiming. The Pension Service checks
        each week. This example uses the same rate for up to {count} full{" "}
        {count === 1 ? "week" : "weeks"}.
      </p>
      <label className={s.pastLabel}>
        How many unpaid weeks should we check?
        <select
          className={s.input}
          value={weeks}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          <option value={0}>Choose full weeks</option>
          {Array.from({ length: count }, (_, i) => (
            <option key={i} value={i + 1}>
              {i + 1} {i === 0 ? "week" : "weeks"}
            </option>
          ))}
        </select>
      </label>
      <p>
        Only include weeks when the age rules were met and income, savings and
        living arrangements were the same.
      </p>
      <div aria-live="polite">
        {value !== null && (
          <p>
            <strong>
              {money(value)} for {weeks} {weeks === 1 ? "week" : "weeks"} at{" "}
              {money(weekly)} a week
            </strong>
            <br />A one-off example if approved. We’ve kept it out of the annual
            estimate.
          </p>
        )}
      </div>
    </details>
  );
}
