/**
 * How long people have to challenge each kind of decision.
 *
 * Crisis Grant: 20 working days from being told, SSI 2016/107 regulation 14.
 * Social Security Scotland: mygov.scot, How to challenge a decision. Six
 * payments give 42 calendar days and every other one gives 31. The clock starts
 * 48 hours after the letter is sent (Social Security (Scotland) Act 2018,
 * section 62), so a letter sent on 14 March gives until 27 April.
 * DWP and Housing Benefit: one calendar month from the date on the letter.
 * Council Tax Reduction: two months, SSI 2021/249 regulation 93, then 42 days
 * to appeal to the First-tier Tribunal.
 */

/** Scottish bank holidays on weekdays, gov.uk/bank-holidays.json, checked 23 December 2026. */
export const SCOTTISH_BANK_HOLIDAYS = new Set([
  "2026-01-01", "2026-01-02", "2026-04-03", "2026-05-04", "2026-05-25", "2026-06-15", "2026-08-03", "2026-11-30", "2026-12-25", "2026-12-28",
  "2027-01-01", "2027-01-04", "2027-03-26", "2027-05-03", "2027-05-31", "2027-08-02", "2027-11-30", "2027-12-27", "2027-12-28",
  "2028-01-03", "2028-01-04", "2028-04-14", "2028-05-01", "2028-05-29", "2028-08-07", "2028-11-30", "2028-12-25", "2028-12-26",
]);

export type Limit = { workingDays: number } | { days: number; post?: number } | { months: number };

const iso = (date: Date) => date.toISOString().slice(0, 10);

/** The last day to ask, counted from a yyyy-mm-dd date. Dates are handled in UTC so clock changes can't move them. */
export function lastDay(letterDate: string, limit: Limit): string | null {
  const date = new Date(`${letterDate}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(letterDate) || Number.isNaN(date.getTime()) || iso(date) !== letterDate) return null;
  if ("days" in limit) date.setUTCDate(date.getUTCDate() + limit.days + (limit.post ?? 0));
  else if ("months" in limit) {
    const day = date.getUTCDate();
    date.setUTCDate(1);
    date.setUTCMonth(date.getUTCMonth() + limit.months);
    const end = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
    // 31 January plus a month is the last day of February, never early March.
    date.setUTCDate(Math.min(day, end));
  } else {
    for (let left = limit.workingDays; left > 0; ) {
      date.setUTCDate(date.getUTCDate() + 1);
      const weekday = date.getUTCDay();
      if (weekday !== 0 && weekday !== 6 && !SCOTTISH_BANK_HOLIDAYS.has(iso(date))) left -= 1;
    }
  }
  return iso(date);
}

export const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
