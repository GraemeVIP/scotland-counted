/**
 * Verified cell-by-cell comparison between the Scottish Government's original
 * Refugee_LtR_Ukrainian+Homelessness+in+Scotland+2025-26.xlsx workbook
 * (saved 15 Sep 2026, published 22 Sep 2026) and the silently updated file
 * uploaded on 21 Dec 2026 at 09:07 GMT after Scotland Counted queried it.
 */

export type Rt2AuditRow = {
  year: string;
  total: number;
  roughCount: number;
  publishedPct: number;
  correctedPct: number;
};

/** Table 2a: Slept rough the night before application (RT2 rows 7 to 9). */
export const RT2_NIGHT_BEFORE: Rt2AuditRow[] = [
  { year: "2021/22", total: 1880, roughCount: 55, publishedPct: 10.9, correctedPct: 2.9 },
  { year: "2022/23", total: 2500, roughCount: 75, publishedPct: 18.5, correctedPct: 3.0 },
  { year: "2023/24", total: 4320, roughCount: 340, publishedPct: 26.3, correctedPct: 7.9 },
  { year: "2024/25", total: 5010, roughCount: 705, publishedPct: 29.9, correctedPct: 14.1 },
  { year: "2025/26", total: 6995, roughCount: 1100, publishedPct: 29.3, correctedPct: 15.7 },
];

/** Table 2b: Slept rough in the previous three months (RT2 rows 13 to 15). */
export const RT2_THREE_MONTHS: Rt2AuditRow[] = [
  { year: "2021/22", total: 1880, roughCount: 60, publishedPct: 11.7, correctedPct: 3.2 },
  { year: "2022/23", total: 2500, roughCount: 90, publishedPct: 19.0, correctedPct: 3.6 },
  { year: "2023/24", total: 4320, roughCount: 355, publishedPct: 27.6, correctedPct: 8.2 },
  { year: "2024/25", total: 5010, roughCount: 670, publishedPct: 26.6, correctedPct: 13.4 },
  { year: "2025/26", total: 6995, roughCount: 1105, publishedPct: 31.3, correctedPct: 15.8 },
];

export const LIVE_SPREADSHEET_FLAWS = [
  {
    where: "Nine of ten data sheets (RT1, RT3 to RT10)",
    issue: "Zero Excel formulas. Every total is still pasted in as a plain number, with no formula to catch a slip.",
  },
  {
    where: "RT2 (cells A9 and A15) and Main Tables (T3 and T4)",
    issue: "Still prints “Precentage of applications” instead of Percentage, even after the 21 December edit.",
  },
  {
    where: "RT2 title (cell A1)",
    issue: "Still repeats a word: “Refugee / leave to remain households households experiencing rough sleeping”.",
  },
  {
    where: "RT4 title and Contents sheet",
    issue: "Still misspells homelessness as “homlessness”.",
  },
  {
    where: "Cover Sheet (cell A17)",
    issue: "Still runs two words together as “householdsthat”.",
  },
  {
    where: "Internal file properties",
    issue: "Title still says “Tables for Homelessness in Scotland: Update to 30 September 2022”, inside a template created in June 2015.",
  },
  {
    where: "RT2, 2024/25 counts",
    issue: "Says 705 households slept rough the night before, yet only 670 slept rough in the previous three months.",
  },
];

export const AUDIT_TIMELINE = [
  ["15 September 2026", "The workbook is saved with ten wrong percentages pasted into sheet RT2 and zero formulas on any data sheet."],
  ["22 September 2026", "The Scottish Government publishes Homelessness in Scotland 2025/26. The wrong figures go live on gov.scot."],
  ["20 December, 3.40am", "Scotland Counted emails the Homelessness Statistics team pointing out all ten errors across five years."],
  ["21 December, 9.04am", "Internal file records show the workbook is edited. Ten working maths formulas are added to sheet RT2 only."],
  ["21 December, 9.07am", "The replacement spreadsheet is uploaded to gov.scot. No correction note is added to the page or workbook."],
  ["21 December, 5.01pm", "The team replies in two lines: “My sincere apologies for the error. The figures have now been corrected.”"],
  ["30 December 2026", "Nine days later, the Scottish Government pulls eight NHS Grampian files after Scotland Counted finds unredacted patient details."],
  ["1 January 2027", "Eleven days after the silent fix, the homelessness page still shows “Published: 22 September 2026” with no correction notice."],
] as const;
