// DWP State Pension age timetable, tables 3 to 5. Work in calendar days, not elapsed years.
import { AGE } from "./check.ts";
export const timetable =
  "https://www.gov.uk/government/publications/state-pension-age-timetable/state-pension-age-timetable";
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const london = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export function ukToday(now = new Date()) {
  return london.format(now).split("/").reverse().join("-");
}

export function pensionAge(
  day: string,
  month: string,
  year: string,
  today = ukToday(),
) {
  if (
    !/^\d{1,2}$/.test(day) ||
    !/^\d{1,2}$/.test(month) ||
    !/^\d{4}$/.test(year)
  )
    return null;
  const d = Number(day),
    m = Number(month) - 1,
    y = Number(year);
  const birth = iso(Date.UTC(y, m, d));
  if (
    y < 1900 ||
    birth > today ||
    birth !== year + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0")
  )
    return null;
  const age =
    Number(today.slice(0, 4)) - y - Number(today.slice(5) < birth.slice(5));
  if (age > 120) return null;
  // Each transitional cohort runs from the sixth of a month to the fifth of the next.
  const cohort = (startYear: number, startMonth: number) =>
    (y - startYear) * 12 + m + 1 - startMonth - Number(d < 6);
  let date: string | null;
  if (birth < "1953-12-06") {
    // Earlier historical dates differ by sex. All have reached pension age now.
    date = null;
  } else if (birth < "1954-10-06") {
    date = iso(Date.UTC(2019, 2 + 2 * cohort(1953, 12), 6));
  } else if (birth < "1961-03-06") {
    const extra = Math.max(0, cohort(1960, 4) + 1);
    const last = new Date(Date.UTC(y + 66, m + extra + 1, 0)).getUTCDate();
    date = iso(Date.UTC(y + 66, m + extra, Math.min(d, last)));
  } else if (birth < "1977-04-06") {
    date = iso(Date.UTC(y + 67, m, d));
  } else if (birth < "1978-04-06") {
    date = iso(Date.UTC(2044, 4 + 2 * cohort(1977, 4), 6));
  } else {
    date = iso(Date.UTC(y + 68, m, d));
  }
  const reached = date === null || today >= date;
  return { age, date, reached };
}

// Only the categories needed by the checker leave the date entry screen.
export function ageBands(
  { age, reached }: NonNullable<ReturnType<typeof pensionAge>>,
  partner: boolean,
) {
  return {
    value: partner
      ? reached
        ? "Yes"
        : "No"
      : !reached
        ? AGE.no
        : age >= 75
          ? AGE.over75
          : AGE.under75,
    work:
      age < 18
        ? "Under 18"
        : age < 25
          ? "All under 25"
          : "At least one aged 25 or over",
    travel: age < 22 ? "Under 22" : age < 60 ? "22 to 59" : "60 or over",
  };
}

// The pre-April 2016 qualifying date differed for men and women. Keep only the outcome.
export function savingsAgeBand(
  day: string,
  month: string,
  year: string,
  rule = "",
): import("./check").SavingsAge {
  const dob = year + "-" + month.padStart(2, "0") + "-" + day.padStart(2, "0");
  if (dob < "1951-04-06") return "before";
  if (dob >= "1953-04-06") return "later";
  return rule === "women" ? "before" : rule === "men" ? "later" : "check";
}
