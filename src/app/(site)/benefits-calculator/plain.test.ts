import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../../../lib/tax/engine.ts";
import { blank } from "./questions.ts";
import {
  AGE,
  HOME,
  HELP,
  clean,
  creditEstimate,
  questionsFor,
  universal,
  unlockableFor,
  moneyFor,
  guidedAnswer,
} from "./check.ts";
import {
  hourlyPay,
  careHours,
  carerIncome,
  componentFor,
  childInfo,
  totalWeekly,
  assessmentEnd,
  paySum,
  round,
} from "./plain.ts";
const retiree = {
  ...blank,
  age: AGE.under75,
  household: "Alone",
  credit: "No",
  simple: "Yes",
  children: "0",
  savings: "0",
  renting: HOME.owner,
};
const worker = {
  ...retiree,
  age: AGE.no,
  workSimple: "Yes",
  workAge: "At least one aged 25 or over",
  uc: "No",
  pay: "1000",
};
test("hourly pay uses the Scottish salary engine with optional tax codes", () => {
  const gross = 15 * 37.5 * 52;
  const pay = hourlyPay("15", "37.5", "");
  assert.equal(pay?.weekly, round(calculate(gross, "scotland").net / 52));
  assert.deepEqual(pay, hourlyPay("15", "37.5", "S1257L"));
  assert.equal(hourlyPay("15", "37.5", "SBR")?.tax, 112.5);
  assert.equal(hourlyPay("15", "37.5", "S1257L", true)?.ni, 0);
  for (const code of ["C1257L", "S1257L M1", "ABC"])
    assert.equal(hourlyPay("15", "37", code), null);
  assert.equal(hourlyPay("15", "169", ""), null);
});
test("pensions use separate payment frequencies and round only the total", () => {
  const weekly = totalWeekly([
    { kind: "State", amount: "850", period: "four" },
    { kind: "Work", amount: "120", period: "month" },
  ]);
  assert.equal(weekly, 240.19);
  const a = guidedAnswer(retiree, "pension", String(weekly), {
    frequency: "week",
  });
  assert.equal(creditEstimate(a)?.amount, 0);
  assert.equal(
    creditEstimate({ ...a, pension: "200", savings: "Skipped" }),
    null,
  );
});
test("35 hours and carers' weekly pay after pension and costs", () => {
  assert.equal(careHours("7", "5"), 35);
  assert.equal(careHours("5", "6.5"), 32.5);
  assert.equal(carerIncome("800", "four", "40", "4"), 204);
  assert.equal(carerIncome("884", "month", "0", "0"), 204);
  assert.equal(carerIncome("884", "month", "", ""), null);
});
test("wage periods include all paydays and handle short months", () => {
  assert.equal(assessmentEnd("2026-01-31"), "2026-02-27");
  assert.equal(assessmentEnd("2026-12-03"), "2027-01-02");
  const rows = [3, 10, 17, 24, 31].map((d) => ({
    date: "2026-12-" + String(d).padStart(2, "0"),
    amount: "120",
  }));
  assert.equal(paySum("2026-12-03", rows), 600);
  assert.equal(paySum("2026-12-04", rows), null);
  for (const flag of ["estimatedPay", "rentEstimate"]) {
    const a = { ...worker, pay: "500", [flag]: true };
    assert.ok(universal(a)?.amount);
    assert.equal(moneyFor(a).length, 0);
  }
});
test("dates determine child amounts and education prompts, without retaining birthdays", () => {
  const asOf = "2026-12-23";
  assert.equal(childInfo("2017-04-05", "", asOf)?.older, true);
  assert.equal(childInfo("2017-04-06", "", asOf)?.older, false);
  assert.equal(childInfo("2010-12-23", "", asOf)?.under16, false);
  assert.equal(childInfo("2009-01-01", "Yes", asOf)?.counts, true);
  assert.equal(childInfo("2009-01-01", "", asOf)?.uncertain, true);
  assert.equal(childInfo("2009-01-01", "No", asOf)?.counts, false);
  assert.equal(childInfo("2027-01-01", "", asOf), null);
  const a = guidedAnswer(worker, "children", "1", {
    young: "1",
    first: "Yes",
    childSummary: "1 child",
  });
  assert.equal(a.first, "Yes");
  assert.equal(a.young, "1");
  assert.ok(!questionsFor(a).includes("first"));
  assert.ok(questionsFor(a).includes("scp"));
  assert.equal(universal({ ...a, childcare: "0" })?.children, 351.88);
});
test("shared homes and uncertain children never produce a simple award", () => {
  const shared = guidedAnswer(worker, "household", "With a partner", {
    sharedAdults: true,
    people: ["Partner", "Other adults"],
    children: "0",
  });
  assert.ok(questionsFor(shared).includes("partnerAge"));
  assert.equal(universal({ ...shared, partnerAge: "No" }), null);
  const alone = guidedAnswer(worker, "household", "Alone", {
    people: ["Nobody else"],
    children: "0",
  });
  assert.equal(alone.children, "0");
  assert.ok(!questionsFor(alone).includes("children"));
  assert.equal(universal({ ...worker, children: "Not sure" }), null);
});
test("named disability payments require the correct part and adequate care evidence", () => {
  const name = "Adult Disability Payment";
  assert.equal(componentFor(name, "Mobility only"), "No");
  assert.equal(componentFor(name, ""), "Not sure");
  const a = guidedAnswer(retiree, "disability", "Yes", {
    awardName: name,
    component: componentFor(name, "Daily living (with or without mobility)"),
  });
  assert.equal(a.component, "Yes");
  assert.ok(questionsFor(a).includes("carerPaid"));
  assert.ok(!questionsFor(a).includes("component"));
  assert.deepEqual(
    unlockableFor({
      ...retiree,
      help: HELP.both,
      careReview: true,
      disability: "No",
    }),
    [],
  );
});
test("ordinary earnings screen cannot carry a calculation into an unsupported case", () => {
  const a = guidedAnswer(worker, "workSimple", "No");
  assert.equal(clean(a).pay, "");
  assert.equal(universal(a), null);
});
import { moneyInput, valid } from "./plain.ts";
test("currency entry never silently turns a decimal comma into thousands", () => {
  assert.equal(moneyInput("£1,200.50"), "1200.50");
  assert.equal(valid(moneyInput("12,50")), false);
});
test("child ages flow through clean and later edits without being asked again", () => {
  let a = guidedAnswer(worker, "household", "Alone", {
    people: ["Children or young people"],
    children: "",
  });
  a = guidedAnswer(a, "children", "2", {
    young: "1",
    first: "Yes",
    childSummary: "2 children",
  });
  a = guidedAnswer(a, "pay", "1500", { estimatedPay: true });
  assert.equal(a.first, "Yes");
  assert.equal(a.young, "1");
  assert.equal(a.estimatedPay, true);
  assert.equal(
    guidedAnswer(a, "pay", "1200", { estimatedPay: false }).estimatedPay,
    false,
  );
  assert.ok(!questionsFor(a).includes("young"));
});
test("a low savings band is equivalent to zero in each calculation", () => {
  assert.equal(
    creditEstimate({ ...retiree, pension: "200", savings: "0" })?.amount,
    creditEstimate({ ...retiree, pension: "200", savings: "10000" })?.amount,
  );
  assert.equal(
    universal({ ...worker, savings: "0" })?.amount,
    universal({ ...worker, savings: "6000" })?.amount,
  );
});
