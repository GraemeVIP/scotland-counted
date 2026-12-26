import test from "node:test";
import assert from "node:assert/strict";
import {
  type Answers,
  AGE,
  HOME,
  clean,
  creditEstimate,
  universal,
  questionsFor,
  moneyFor,
  yearlyTotal,
  unlockableFor,
  revised,
  guidedAnswer,
  unpaidCarer,
} from "./check.ts";
import { blank, example } from "./questions.ts";
import {
  compareAward,
  availableWeeks,
  pastPayment,
  periodInPlan,
  mainAmount,
  canCompareCredit,
  rentIllustration,
  referenceFigures,
} from "./figures.ts";
import { averageMonthlyPay } from "./plain.ts";
import { calculationGap } from "./presentation.ts";
import { checkCards } from "./results.ts";

const working: Answers = {
  ...blank,
  mode: "Quick check",
  quickCare: "None of these",
  age: AGE.no,
  household: "Alone",
  council: "north-ayrshire",
  renting: HOME.council,
  workAge: "At least one aged 25 or over",
  ownBand: "At least one aged 25 or over",
  workSimple: "Yes",
  uc: "No",
  housing: "400",
  rentEstimate: true,
  children: "0",
  savings: "0",
  pay: "0",
  liable: "Yes",
  band: "B",
  reduction: "No",
  discount: "No",
  urgent: "Yes",
};
const retired: Answers = {
  ...example,
  help: "No",
  careEvidence: undefined,
  mode: "Quick check",
  quickCare: "None of these",
  credit: "No",
  guarantee: "",
  simple: "Yes",
  pension: "200",
  frequency: "week",
  savings: "0",
  ownSavingsAge: "later",
};
function summary(a: Answers) {
  const links = moneyFor(a, 1311.21);
  const total = yearlyTotal(links);
  return { total, lead: mainAmount(a, links, total), links };
}
test("Quick check asks for the inputs needed to price UC and PC without the extra care screens when ruled out", () => {
  const w = questionsFor(working),
    p = questionsFor(retired);
  for (const k of ["workSimple", "pay", "savings", "housing"] as const)
    assert.ok(w.includes(k));
  for (const k of ["simple", "pension", "savings"] as const)
    assert.ok(p.includes(k));
  for (const k of ["help", "caring", "disability"] as const) {
    assert.equal(w.includes(k), false);
    assert.ok(
      questionsFor({ ...working, quickCare: "Yes or I’m not sure" }).includes(
        k,
      ),
    );
    assert.ok(questionsFor({ ...working, mode: "Full check" }).includes(k));
  }
  const carers = clean({
    ...working,
    quickCare: "Yes or I’m not sure",
    caring: "Yes",
    carerAward: unpaidCarer,
  });
  assert.equal(universal(carers)?.carer, 209.34);
  assert.equal(
    universal(revised(carers, "quickCare", "None of these"))?.carer,
    0,
  );
});
test("Quick and Full return identical UC awards for the same supported ages, earnings, rent and savings", () => {
  let n = 0;
  for (const partner of [false, true])
    for (const workAge of ["All under 25", "At least one aged 25 or over"])
      for (const pay of ["0", "1100", "2000", "3000"])
        for (const savings of ["0", "6000", "6000.01", "16000"])
          for (const housing of ["400", "650"]) {
            const a = {
              ...working,
              workAge,
              ownBand: workAge,
              partnerBand: partner ? workAge : undefined,
              household: partner ? "With a partner" : "Alone",
              partnerAge: partner ? "No" : "",
              pay,
              savings,
              housing,
            };
            const q = universal(clean(a)),
              f = universal(clean({ ...a, mode: "Full check" }));
            assert.ok(q);
            assert.deepEqual(q, f);
            n++;
          }
  assert.equal(n, 128);
});
test("rent illustration leads with monthly UC even when the confirmed yearly total is much smaller", () => {
  const s = summary(working);
  assert.equal(s.lead?.amount, 824.9);
  assert.equal(s.lead?.period, "a month");
  assert.equal(s.total, 327.8);
  assert.match(periodInPlan(s.lead!), /£824.90 a month/);
  assert.match(s.lead!.note, /left it out of the yearly total/);
  assert.equal(
    summary({ ...working, housing: "400", rentEstimate: false }).total,
    10226.6,
  );
});
test("usual take-home pay is converted to an average month and never projected as twelve identical UC awards", () => {
  for (const [freq, pay] of [
    ["week", "150"],
    ["fortnight", "300"],
    ["four", "600"],
    ["month", "650"],
  ] as const) {
    const monthly = averageMonthlyPay(pay, freq);
    assert.equal(monthly, 650);
    const s = summary(
      guidedAnswer(
        { ...working, rentEstimate: false },
        "pay",
        String(monthly),
        { estimatedPay: true, payFrequency: freq },
      ),
    );
    assert.equal(s.lead?.amount, 467.4);
    assert.equal(s.total, 327.8);
  }
  for (const val of ["", "1e4", "-1", "0.0002"])
    assert.equal(averageMonthlyPay(val, "month"), null);
  assert.equal(averageMonthlyPay("150", ""), null);
  assert.equal(averageMonthlyPay("0", "week"), 0);
});
test("pensioners see weekly top-up and can compare an existing award without counting it as additional income", () => {
  for (const mode of ["Full check", "Quick check"]) {
    const a = { ...retired, mode };
    assert.equal(summary(a).lead?.amount, 38);
    assert.equal(summary(a).total, 1976);
    assert.equal(
      summary({ ...a, pension: "965.20", frequency: "four" }).lead?.amount,
      0,
    );
    const claimed = clean({
      ...a,
      credit: "Yes",
      guarantee: "Yes",
      compareCredit: true,
    });
    assert.equal(creditEstimate(claimed)?.amount, 38);
    assert.equal(summary(claimed).total, 0);
    assert.match(summary(claimed).lead!.note, /isn’t an extra payment/);
    assert.ok(canCompareCredit({ ...a, credit: "Yes" }));
    assert.equal(
      canCompareCredit({ ...a, credit: "Yes", sharedAdults: true }),
      false,
    );
    assert.equal(
      summary({ ...a, credit: "Not sure", compareCredit: true }).total,
      0,
    );
  }
});
test("current UC stays a comparison, including when the amount works out to zero", () => {
  for (const pay of ["0", "3000"]) {
    const a = {
      ...working,
      uc: "Yes",
      pay,
      discount: "Yes",
      rentEstimate: false,
    };
    assert.equal(summary(a).total, 0);
    assert.match(summary(a).lead!.note, /isn’t extra money/);
  }
  assert.equal(summary({ ...working, pay: "3000" }).lead?.amount, 0);
});
test("skipping a number returns a labelled rate and a local question, never a zero-income award", () => {
  for (const k of ["pay", "savings", "housing"] as const) {
    const a = guidedAnswer(working, k, "Skipped");
    assert.equal(summary(a).lead, null);
    assert.equal(calculationGap(a)?.edit, k);
    assert.equal(referenceFigures(a, [])[0].value, "£424.90 a month");
  }
  assert.equal(summary({ ...retired, pension: "Skipped" }).lead, null);
  assert.equal(
    referenceFigures({ ...retired, pension: "Skipped" }, [])[0].value,
    "£238 a week",
  );
  assert.equal(
    referenceFigures({ ...working, savings: "Above limit" }, []).length,
    0,
  );
  assert.equal(summary({ ...working, workSimple: "No" }).lead, null);
  assert.equal(summary({ ...working, sharedAdults: true }).lead, null);
  assert.equal(summary({ ...working, workAge: "Under 18" }).lead, null);
});
test("a family can see its monthly award and two separate child rates without counting them twice", () => {
  const a = {
    ...working,
    children: "1",
    young: "1",
    first: "No",
    childcare: "0",
    childcareCount: 1,
    housing: "600",
    pay: "1200",
    estimatedPay: true,
    childBenefit: "No, for none",
    scp: "None",
    liable: "No",
  };
  assert.equal(summary(a).lead?.amount, 903.69);
  assert.deepEqual(
    referenceFigures(a, unlockableFor(a)).map((row) => row.value),
    ["£27.05 a week", "£28.20 a week"],
  );
  const paid = { ...a, childBenefit: "Yes, for all", uc: "Yes" };
  assert.equal(unlockableFor(paid).filter((x) => x.key === "scp").length, 1);
  assert.equal(referenceFigures(paid, unlockableFor(paid)).length, 0);
  assert.ok(!checkCards(paid, false, []).some((c) => c.key === "cb"));
  assert.equal(
    referenceFigures({ ...a, childBenefit: "Yes, for some", scp: "Some" }, [])
      .length,
    1,
  );
  assert.equal(
    referenceFigures(
      { ...retired, children: "2", childBenefit: "Yes, for all", first: "Yes" },
      [],
    )[1].value,
    "£151.05 a week",
  );
});
test("rough Housing Benefit stays outside the total even with Guarantee Credit", () => {
  const a = {
    ...retired,
    credit: "Yes",
    guarantee: "Yes",
    renting: HOME.council,
    hb: "No",
    rentEligible: "92.31",
    rentEstimate: true,
  };
  assert.equal(rentIllustration(a)?.value, "Up to £92.31 a week");
  assert.equal(summary(a).total, 0);
  assert.equal(rentIllustration({ ...a, hb: "Yes" }), null);
  assert.equal(rentIllustration({ ...a, guarantee: "Not sure" }), null);
  assert.equal(rentIllustration({ ...a, sharedAdults: true }), null);
});
test("backdating is a separate full-weeks example with no unsupported period", () => {
  assert.equal(pastPayment(38, 8, "2026-12-23"), 304);
  assert.equal(pastPayment(38, 13, "2026-12-23"), null);
  assert.equal(pastPayment(38, 1.5, "2026-12-23"), null);
  assert.equal(availableWeeks("2026-04-12"), 0);
  assert.equal(availableWeeks("2026-04-13"), 1);
  assert.equal(pastPayment(38, 1, "2026-04-09"), null);
  assert.equal(pastPayment(38, 4, "invalid"), null);
});

test("comparisons use like-for-like award periods and never assume an omitted amount", () => {
  const pc = summary(retired).lead!;
  assert.equal(compareAward(pc, "120", "Every four weeks"), 8);
  assert.equal(compareAward(pc, "38", "Weekly"), 0);
  assert.equal(compareAward(pc, "152", ""), null);
  assert.equal(compareAward(pc, "", "Weekly"), null);
  const uc = summary(working).lead!;
  assert.equal(compareAward(uc, "800", "Monthly"), 24.9);
  assert.equal(compareAward(uc, "830", "Monthly"), -5.1);
  assert.equal(compareAward(uc, "800", "Weekly"), null);
  assert.equal(compareAward(uc, "-15", "Monthly"), null);
});
