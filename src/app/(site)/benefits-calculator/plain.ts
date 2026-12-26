import { calculate, parseTaxCode } from "../../../lib/tax/engine.ts";
import { ukToday } from "./pensionAge.ts";
export const periods = {
  week: "Weekly",
  fortnight: "Every two weeks",
  four: "Every four weeks",
  month: "Monthly",
  year: "Yearly",
};
export type Period = keyof typeof periods;
export const perYear = {
  week: 52,
  fortnight: 26,
  four: 13,
  month: 12,
  year: 1,
};
export const round = (n: number) => Math.round(n * 100 + 1e-7) / 100;
export function moneyInput(raw: string) {
  const clean = raw.trim().replace(/^£\s*/, "");
  return /^\d{1,3}(,\d{3})+(\.\d{0,2})?$/.test(clean)
    ? clean.replaceAll(",", "")
    : clean;
}
export const valid = (v: string, max = 10000000) =>
  /^\d+(\.\d{1,2})?$/.test(v) && +v <= max;
export type Income = { kind: string; amount: string; period: Period };
export function totalWeekly(rows: Income[]) {
  if (!rows.length || rows.some((r) => !valid(r.amount))) return null;
  return (
    Math.round(
      rows.reduce(
        (sum, r) => sum + Math.round(+r.amount * 100) * perYear[r.period],
        0,
      ) / 52,
    ) / 100
  );
}
export function averageMonthlyPay(amount: string, period: Period | "") {
  if (!valid(amount) || !period || !perYear[period] || period === "year")
    return null;
  return round((Math.round(+amount * 100) * perYear[period]) / 1200);
}
export function hourlyPay(
  rate: string,
  hours: string,
  code: string,
  overPensionAge = false,
) {
  const taxCode = parseTaxCode(code);
  if (
    !valid(rate, 10000) ||
    !valid(hours, 168) ||
    !taxCode ||
    taxCode.code.startsWith("C") ||
    !+rate ||
    !+hours
  )
    return null;
  const gross = +rate * +hours * 52;
  const result = calculate(gross, "scotland", { taxCode });
  const ni = overPensionAge ? 0 : result.ni.total;
  const net = gross - result.tax.total - ni;
  return {
    gross: round(gross / 52),
    tax: round(result.tax.total / 52),
    ni: round(ni / 52),
    weekly: round(net / 52),
    monthly: round(net / 12),
    year: round(net),
  };
}
export function carerIncome(
  net: string,
  period: Period,
  pension: string,
  expenses: string,
) {
  if (![net, pension, expenses].every((v) => valid(v))) return null;
  // Take home already excludes the full payslip pension. Add half back.
  const amount = +net + +pension / 2 - +expenses;
  return amount < 0 ? null : round((amount * perYear[period]) / 52);
}
function calendarDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value);
  return (
    Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
  );
}
// UC Regulations 2013, reg 21. After a short month the start on the statement
// need not be the original anniversary. In those cases use the printed end date.
export function assessmentEnd(start: string) {
  if (!calendarDay(start)) return "";
  const [year, month, day] = start.split("-").map(Number);
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const next =
    day === 31
      ? last
      : month === 1 && (day === 29 || day === 30)
        ? last - 1
        : day;
  return new Date(Date.UTC(year, month, next - 1)).toISOString().slice(0, 10);
}
export function needsStatementEnd(start: string) {
  if (!calendarDay(start)) return false;
  const [, month, day] = start.split("-").map(Number);
  return (
    (month === 2 && day >= 27) || ([4, 6, 9, 11].includes(month) && day === 30)
  );
}
export function validStatementWindow(start: string, end: string) {
  if (!calendarDay(start) || !calendarDay(end)) return false;
  const days = (Date.parse(end) - Date.parse(start)) / 86400000 + 1;
  return days >= 27 && days <= 32;
}
export function recentPayWindow(today = ukToday()) {
  const date = new Date(today + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() - 29);
  return { start: date.toISOString().slice(0, 10), end: today };
}
export function savingsWarning(value: string, pension: boolean) {
  if (!valid(value)) return "";
  if (+value <= (pension ? 10000 : 6000))
    return pension
      ? "Choose “£10,000 or less” above."
      : "Choose “£6,000 or less” above.";
  if (!pension && +value > 16000) return "Choose “Over £16,000” above.";
  return "";
}
export function toggleChoice(
  selected: string[],
  item: string,
  checked: boolean,
  exclusive: string[],
) {
  if (!checked) return selected.filter((v) => v !== item);
  return exclusive.includes(item)
    ? [item]
    : [...selected.filter((v) => v !== item && !exclusive.includes(v)), item];
}
export function paySum(
  start: string,
  rows: { date: string; amount: string }[],
  end = assessmentEnd(start),
) {
  if (
    !validStatementWindow(start, end) ||
    !rows.length ||
    rows.some(
      (r) =>
        !valid(r.amount) ||
        !calendarDay(r.date) ||
        r.date < start ||
        r.date > end,
    )
  )
    return null;
  return round(rows.reduce((sum, r) => sum + +r.amount, 0));
}
export function childInfo(birth: string, study: string, now = ukToday()) {
  if (!calendarDay(birth) || birth > now) return null;
  const elapsed = Number(now.slice(0, 4)) - Number(birth.slice(0, 4));
  const age = elapsed - Number(now.slice(5) < birth.slice(5));
  if (age > 19) return null;
  const after = (years: number) =>
    String(
      Number(birth.slice(0, 4)) + years + Number(birth.slice(5) > "08-31"),
    ) + "-08-31";
  const ask = age >= 16 && now > after(16) && now <= after(19);
  const counts = now <= after(16) || (ask && study === "Yes");
  // Scotland's school intake runs from March to February. Keep the reminder
  // until the last February in which the School Age Payment can be claimed.
  const schoolYear =
    Number(birth.slice(0, 4)) + (birth.slice(5) < "03-01" ? 4 : 5);
  const bestStart = now < String(schoolYear + 1) + "-03-01";
  return {
    age,
    ask,
    counts,
    older: birth < "2017-04-06",
    under16: age < 16,
    bestStart,
    bestFoods: age < 3,
    childcare: now <= after(16),
    uncertain: ask && study !== "Yes" && study !== "No",
  };
}
export const support = [
  "Getting in or out of bed",
  "Getting dressed",
  "Washing or showering",
  "Eating or drinking",
  "Using the toilet",
  "Taking medicine",
  "Moving around indoors",
  "Remembering things",
  "Staying safe without someone checking",
  "Getting through the night",
];
export const awards = [
  "Pension Age Disability Payment",
  "Attendance Allowance",
  "Adult Disability Payment",
  "Personal Independence Payment (PIP)",
  "Disability Living Allowance (DLA)",
  "Scottish Adult Disability Living Allowance",
  "Child Disability Payment",
  "Armed Forces Independence Payment",
  "Another payment",
  "No disability payment",
  "Not sure",
];
// Council Tax Reduction for people under State Pension age pays more at the
// enhanced daily living or highest care rate, so ask for the rate there.
export const ratedParts = {
  living: [
    "Enhanced daily living (with or without mobility)",
    "Standard daily living (with or without mobility)",
    "Daily living, not sure of the rate",
  ],
  care: [
    "Highest care rate",
    "Middle care rate",
    "Middle or highest care, not sure which",
  ],
};
export function enhancedFor(name: string, part: string) {
  if (name === "Armed Forces Independence Payment") return "Yes";
  if ([ratedParts.living[0], ratedParts.care[0]].includes(part)) return "Yes";
  return [ratedParts.living[2], ratedParts.care[2], "Not sure"].includes(part)
    ? "Not sure"
    : "No";
}
export function componentFor(name: string, part: string) {
  if (
    name === "Armed Forces Independence Payment" ||
    awards.slice(0, 2).includes(name)
  )
    return "Yes";
  if (awards.slice(2, 4).includes(name))
    return part === "Daily living (with or without mobility)" ||
      ratedParts.living.includes(part)
      ? "Yes"
      : part === "Mobility only"
        ? "No"
        : "Not sure";
  if (awards.slice(4, 7).includes(name))
    return part === "Middle or highest care rate" ||
      ratedParts.care.includes(part)
      ? "Yes"
      : ["Lowest care rate", "Mobility only"].includes(part)
        ? "No"
        : "Not sure";
  return name === "No disability payment" ? "No" : "Not sure";
}
// Childcare can count when one partner works and the other can't look after the
// children. Universal Credit Regulations 2013, reg. 32.
export const childcareWork = {
  yes: "Yes",
  one: "One partner works and the other can’t look after the children",
  no: "No",
  unsure: "Not sure",
};
export const childcareReasons = {
  health: "The DWP has decided they have limited capability for work",
  carer:
    "They care for a severely disabled person for at least 35 hours a week",
  away: "They’re away from home for now, such as in hospital",
  other: "Another reason or not sure",
};
export const childcareCounts = (work: string, reason: string) =>
  work === childcareWork.yes ||
  (work === childcareWork.one &&
    [
      childcareReasons.health,
      childcareReasons.carer,
      childcareReasons.away,
    ].includes(reason));
export function careHours(days: string, hours: string) {
  if (!/^[1-7]$/.test(days) || !valid(hours, 24)) return null;
  return round(+days * +hours);
}

export function pensionCheck(rows: Income[], joint: boolean) {
  const missing = joint
    ? ["First person", "Partner"].filter(
        (person) => !rows.some((r) => r.kind.startsWith(person + " · ")),
      )
    : [];
  const confirm = rows.some(
    (r) =>
      r.kind.endsWith("State Pension") &&
      (r.period === "four" ||
        r.period === "month" ||
        r.period === "fortnight") &&
      +r.amount > 0 &&
      +r.amount <= 400,
  );
  return { missing, confirm };
}

// Rent-free weeks are weeks without a charge, not weeks when benefits cover rent.
export function rentPerPeriod(
  amount: string,
  frequency: Period,
  target: "week" | "month",
  freeWeeks = 0,
) {
  if (
    !valid(amount) ||
    !Number.isInteger(freeWeeks) ||
    freeWeeks < 0 ||
    freeWeeks >= 52
  )
    return null;
  const weeks = frequency === "week" ? 52 - freeWeeks : perYear[frequency];
  return round((+amount * weeks) / perYear[target]);
}
