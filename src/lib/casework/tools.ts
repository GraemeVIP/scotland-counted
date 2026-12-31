import { lastDay, type Limit } from "../data/challengeDeadlines.ts";
import type { Scenario } from "./guides.ts";

export function checkDate(value: string, limit: Limit, today: string, earliest = "2026-01-01") {
  const end = lastDay(value, limit);
  if (!end || value < earliest || value > today || ("workingDays" in limit && end > "2028-12-31")) return null;
  return end;
}

export function displayDay(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London",
  });
}

export function buildDraft(route: Scenario, date: string, detail: string, request: string) {
  return [route.opening, date && route.date ? "Date for reference: " + displayDay(date) : "",
    detail.trim() || route.detail, request.trim() || route.request].filter(Boolean).join("\n\n");
}

export function dampDates(known: string, inspected: string, today: string) {
  const investigation = checkDate(known, { workingDays: 10 }, today, "2026-10-06");
  if (!investigation) return null;
  if (!inspected) return { investigation };
  const summary = checkDate(inspected, { workingDays: 3 }, today, known);
  const start = checkDate(inspected, { workingDays: 5 }, today, known);
  if (!summary || !start) return null;
  return { investigation, summary, start };
}


export function monthlyGap(rent: string, rentPeriod: string, support: string, supportPeriod: string) {
  if (![rent, support].every(value => /^\d{1,7}(\.\d{1,2})?$/.test(value)) || Number(rent) <= 0) return null;
  if (![rentPeriod, supportPeriod].every(value => ["12", "13", "26", "52"].includes(value))) return null;
  const annual = (value: string, times: string) => Math.round(Number(value) * 100) * Number(times);
  return Math.max(0, Math.round((annual(rent, rentPeriod) - annual(support, supportPeriod)) / 12)) / 100;
}
