import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  creditEstimate,
  moneyFor,
  questionsFor,
  universal,
  unlockableFor,
  guidedAnswer,
  paidCarer,
  savingsCredit,
  type Answers,
} from "./check.ts";
import { example, blank } from "./questions.ts";
import { savingsAgeBand } from "./pensionAge.ts";
import { rentPerPeriod, pensionCheck } from "./plain.ts";
import { monthlyLines, weeklyLines, calculationGap } from "./presentation.ts";
import { checkCards } from "./results.ts";
const single: Answers = {
  ...example,
  age: AGE.over75,
  ownSavingsAge: "before",
  credit: "No",
  guarantee: "",
  simple: "Yes",
  help: "No",
  careEvidence: undefined,
  pension: "241.30",
  frequency: "week",
  savings: "0",
  reduction: "No",
};
const w: Answers = {
  ...blank,
  age: AGE.no,
  household: "Alone",
  children: "0",
  uc: "No",
  workAge: "At least one aged 25 or over",
  workSimple: "Yes",
  renting: HOME.free,
  savings: "0",
  pay: "0",
};

test("DWP examples 1 and 2: Andrew and Joyce", () => {
  const andrew = creditEstimate({
    ...single,
    ownSavingsAge: "later",
    pension: "208.21",
  })!;
  assert.equal(andrew.amount, 29.79);
  const joyce = creditEstimate({
    ...single,
    pension: "184.90",
    savings: "8000",
    disability: "Yes",
    component: "Yes",
    carerPaid: "No",
  })!;
  assert.equal(joyce.amount, 139.15);
  assert.equal(joyce.savings, 0);
});
test("DWP examples 3 and 4: Cathy's Savings Credit and Jean and Howard's combined income", () => {
  assert.equal(savingsCredit(221.03, 221.03, 254.35, false), 7.78);
  const couple = {
    ...single,
    household: "With a partner",
    partnerAge: "Yes",
    partnerSavingsAge: "before" as const,
    pension: "327.74",
    savings: "35000",
  };
  const pc = creditEstimate(couple)!;
  assert.equal(pc.deemed, 50);
  assert.equal(pc.income, 377.74);
  assert.equal(pc.guarantee, 0);
  assert.equal(pc.savings, 14.31);
  assert.equal(pc.amount, 14.31);
  assert.equal(
    creditEstimate({ ...couple, partnerSavingsAge: "later" })?.savings,
    0,
  );
});
test("Savings Credit alone never grants Council Tax or NHS passporting", () => {
  const pc = creditEstimate(single)!;
  assert.equal(pc.amount, 16.64);
  assert.equal(pc.guarantee, 0);
  const [partial, ...rest] = unlockableFor(single, 1200);
  assert.equal(partial.key, "ctr");
  assert.ok(partial.yearly > 0 && partial.yearly < 900);
  assert.equal(rest.length, 0);
  assert.ok(
    !checkCards(single, false, moneyFor(single)).some((c) => c.key === "nhs"),
  );
  const future = unlockableFor(
    { ...single, help: example.help, careEvidence: example.careEvidence },
    1200,
  );
  assert.equal(future.find((c) => c.key === "sda")?.weekly, 84.07);
  assert.ok(future.some((c) => c.key === "ctr"));
});
test("disability can increase Savings Credit without opening full Council Tax help", () => {
  const a = {
    ...single,
    pension: "330",
    help: example.help,
    careEvidence: example.careEvidence,
  };
  for (const pension of ["324.05", "324.06", "330"]) {
    const steps = unlockableFor({ ...a, pension }, 1200);
    // Income over the £256 level still leaves part of the bill covered.
    const ctr = steps.find((step) => step.key === "ctr")!;
    assert.ok(ctr.yearly > 0 && ctr.yearly < 200);
    assert.equal(ctr.opensAfter, null);
    assert.match(
      steps.find((step) => step.key === "sda")!.note,
      /Savings Credit only/,
    );
  }
  assert.equal(
    unlockableFor(a, 1200).find((step) => step.key === "sda")?.weekly,
    15.58,
  );
  const below = unlockableFor({ ...a, pension: "324.04" }, 1200);
  assert.match(
    below.find((step) => step.key === "ctr")!.note,
    /leads to Guarantee Credit/,
  );
});
test("historical eligibility changes on 6 April and uncertainty doesn't silently pay", () => {
  assert.equal(savingsAgeBand("5", "4", "1951"), "before");
  assert.equal(savingsAgeBand("6", "4", "1951"), "check");
  assert.equal(savingsAgeBand("5", "4", "1953", "women"), "before");
  assert.equal(savingsAgeBand("5", "4", "1953", "men"), "later");
  assert.equal(savingsAgeBand("6", "4", "1953"), "later");
  assert.equal(
    creditEstimate({ ...single, ownSavingsAge: "check" })?.amount,
    0,
  );
});
test("competing carer claims need a decision before calculating UC or cap relief", () => {
  const a = { ...w, caring: "Yes", carerAward: "No", carerQualifies: "Yes" };
  assert.ok(questionsFor(a).includes("outsideCarer"));
  for (const outsideCarer of ["", "Yes", "Not sure"])
    assert.equal(universal({ ...a, outsideCarer }), null);
  assert.equal(universal({ ...a, outsideCarer: "No" })?.amount, 634.24);
  const paid = { ...a, carerAward: paidCarer, carerAmount: "86.45" };
  assert.equal(questionsFor(paid).includes("outsideCarer"), false);
  assert.equal(universal(paid)?.amount, 259.62);
});
test("rent conversion follows DWP rent-free weeks example and blocks invalid charges", () => {
  assert.equal(rentPerPeriod("100", "week", "month", 4), 400);
  assert.equal(rentPerPeriod("100", "week", "month", 0), 433.33);
  assert.equal(rentPerPeriod("100", "week", "week", 4), 92.31);
  assert.equal(rentPerPeriod("100", "week", "month", 52), null);
  assert.equal(rentPerPeriod("100", "week", "month", 1.5), null);
  assert.equal(rentPerPeriod("", "week", "month", 4), null);
  assert.ok(
    !moneyFor({
      ...example,
      hb: "No",
      renting: HOME.council,
      rentEligible: "100",
      rentEstimate: true,
    }).length,
  );
});
test("income periods, itemised totals and a clear route back for skipped money", () => {
  assert.equal(
    pensionCheck(
      [{ kind: "State Pension", period: "month", amount: "241.30" }],
      false,
    ).confirm,
    true,
  );
  const a = {
    ...w,
    children: "1",
    first: "No",
    childcare: "60",
    pay: "1000",
    savings: "7000",
    housing: "500",
    renting: HOME.council,
    childDisabled: 1,
  };
  const uc = universal(a)!;
  assert.equal(
    Math.round(
      monthlyLines(uc).reduce((sum, row) => sum + row.amount, 0) * 100,
    ),
    Math.round(uc.amount * 100),
  );
  const pc = creditEstimate({ ...single, pension: "210", savings: "12000" })!;
  assert.equal(
    weeklyLines(pc).reduce((sum, row) => sum + row.amount, 0),
    pc.guarantee,
  );
  assert.equal(calculationGap({ ...w, pay: "Skipped" })?.edit, "pay");
  assert.equal(
    calculationGap({ ...single, pension: "Skipped" })?.edit,
    "pension",
  );
  assert.equal(
    guidedAnswer(
      { ...w, renting: HOME.private, rentEstimate: true, housing: "695" },
      "household",
      "Alone",
      { people: ["Children or young people"], children: "" },
    ).housing,
    "",
  );
});
import {
  assessmentEnd,
  needsStatementEnd,
  validStatementWindow,
  paySum,
} from "./plain.ts";
test("DWP regulation 21 boundaries don't count the next month's pay", () => {
  for (const [start, end] of [
    ["2026-01-29", "2026-02-26"],
    ["2026-01-30", "2026-02-26"],
    ["2026-01-31", "2026-02-27"],
    ["2028-01-31", "2028-02-28"],
    ["2026-03-31", "2026-04-29"],
    ["2026-12-31", "2027-01-30"],
  ])
    assert.equal(assessmentEnd(start), end);
  assert.equal(
    paySum("2026-01-31", [{ date: "2026-02-28", amount: "100" }]),
    null,
  );
  assert.ok(needsStatementEnd("2026-02-27"));
  assert.ok(needsStatementEnd("2026-04-30"));
  assert.ok(validStatementWindow("2026-02-27", "2026-03-29"));
  assert.ok(!validStatementWindow("2026-02-27", "2026-05-30"));
});
