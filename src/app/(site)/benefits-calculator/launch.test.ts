import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  capExempt,
  carerStatus,
  clean,
  creditEstimate,
  guidedAnswer,
  moneyFor,
  paidCarer,
  questionsFor,
  sharedRateApplies,
  universal,
  unlockableFor,
  unpaidCarer,
  yearlyTotal,
  type Answers,
} from "./check.ts";
import { blank, example } from "./questions.ts";
import { checkCards, paidCards, monthlyEstimate } from "./results.ts";
import {
  recentPayWindow,
  paySum,
  savingsWarning,
  toggleChoice,
  pensionCheck,
  childInfo,
} from "./plain.ts";
const pension: Answers = {
  ...example,
  help: "No",
  careEvidence: undefined,
  credit: "No",
  guarantee: "",
  simple: "Yes",
  pension: "241.30",
  frequency: "week",
  savings: "0",
};
const worker: Answers = {
  ...blank,
  household: "Alone",
  age: AGE.no,
  workAge: "At least one aged 25 or over",
  pay: "0",
  savings: "0",
  uc: "No",
  workSimple: "Yes",
  children: "0",
  renting: HOME.free,
};
const totals = (a: Answers) => yearlyTotal(moneyFor(a));
test("weekly State Pension entered as four weeks needs confirmation and couples need both answers", () => {
  const row = {
    kind: "First person · State Pension",
    amount: "241.30",
    period: "four" as const,
  };
  assert.deepEqual(pensionCheck([row], true), {
    missing: ["Partner"],
    confirm: true,
  });
  assert.deepEqual(
    pensionCheck(
      [
        { ...row, period: "week" },
        { kind: "Partner · State Pension", amount: "0", period: "week" },
      ],
      true,
    ),
    { missing: [], confirm: false },
  );
  assert.equal(
    pensionCheck([{ ...row, amount: "965.20" }], false).confirm,
    false,
  );
  assert.equal(totals(pension), 0);
  assert.equal(
    yearlyTotal(
      moneyFor({ ...pension, discount: "No", reduction: "No" }, 1311.21),
    ),
    327.8,
  );
});
test("carer with full payment, no claim, or uncertain amount", () => {
  const paid = {
    ...worker,
    caring: "Yes",
    carerAward: paidCarer,
    carerAmount: "86.45",
  };
  assert.equal(universal(paid)?.carerDeduction, 374.62);
  assert.equal(universal(paid)?.carer, 209.34);
  assert.equal(totals(paid), 3115.44);
  assert.equal(
    totals({
      ...paid,
      carerAward: "No",
      carerQualifies: "Yes",
      outsideCarer: "No",
    }),
    7610.88,
  );
  assert.equal(universal({ ...paid, carerAmount: "Skipped" }), null);
  assert.equal(universal({ ...paid, carerAmount: "98.15" }), null);
  assert.equal(
    universal({ ...paid, carerAmount: "22" })?.carerDeduction,
    95.33,
  );
});
test("confirmed carer addition for pensioners uses weekly income including any actual carer payment", () => {
  const a = { ...pension, caring: "Yes", carerAward: unpaidCarer };
  assert.equal(totals(a), 2332.2);
  assert.equal(creditEstimate({ ...a, pension: "250" })?.amount, 36.15);
  assert.equal(
    creditEstimate({ ...a, carerAward: paidCarer, carerAmount: "20" })?.amount,
    24.85,
  );
  assert.equal(creditEstimate({ ...a, carerAward: "Not sure" }), null);
});
test("possible Pension Credit only counts the increase after a future disability award", () => {
  const a = {
    ...pension,
    help: example.help,
    careEvidence: example.careEvidence,
  };
  assert.equal(unlockableFor(a).find((x) => x.key === "sda")?.yearly, 4303);
  assert.equal(
    unlockableFor({ ...a, pension: "200" }).find((x) => x.key === "sda")
      ?.weekly,
    86.05,
  );
  assert.equal(
    unlockableFor({ ...a, carerPaid: "Not sure" }).some((x) => x.key === "sda"),
    false,
  );
  assert.equal(unlockableFor({ ...a, careEvidence: undefined }).length, 0);
});
test("a couple sharing care gets only one UC addition and uncertain answers need review", () => {
  const a = {
    ...worker,
    household: "With a partner",
    partnerAge: "No",
    partnerCare: "Provides care",
    partnerCarer: "Eligible care",
    caring: "Yes",
    carerAward: "No",
    carerQualifies: "Yes",
    outsideCarer: "No",
  };
  assert.equal(universal(a), null);
  assert.equal(universal({ ...a, sameCare: "Yes" })?.carer, 209.34);
  assert.equal(universal({ ...a, sameCare: "No" })?.carer, 418.68);
  assert.equal(carerStatus({ ...a, household: "Alone" }).both, false);
  assert.ok(questionsFor(a).includes("partnerCare"));
  assert.ok(
    checkCards({ ...a, partnerHelp: true }, true, []).some(
      (x) => x.key === "partner-support",
    ),
  );
});
test("cap exemption covers reported disability awards and UC carers", () => {
  const a = { ...worker, renting: HOME.council, housing: "1800" };
  assert.equal(universal(a)?.capRisk, true);
  for (const change of [
    { disability: "Yes", awardName: "Adult Disability Payment" },
    { childExempt: true },
    { household: "With a partner", partnerAge: "No", partnerDisabled: true },
    {
      caring: "Yes",
      carerAward: "No",
      carerQualifies: "Yes",
      outsideCarer: "No",
    },
  ]) {
    assert.ok(capExempt({ ...a, ...change }));
    assert.equal(universal({ ...a, ...change })?.capRisk, false);
  }
  assert.equal(
    capExempt({ ...a, disability: "Yes", awardName: "Another payment" }),
    false,
  );
});
test("child disability, Scottish Child Payment on Pension Credit and the separate childcare deadline", () => {
  const a = {
    ...worker,
    children: "1",
    childcare: "0",
    young: "1",
    first: "No",
    childSummary: "one",
    childNeeds: true,
  };
  assert.ok(checkCards(a, false, []).some((c) => c.key === "child-disability"));
  assert.equal(universal({ ...a, childDisabled: 1 })?.disability, 164.79);
  assert.equal(universal({ ...a, childSevere: 1 })?.disability, 514.71);
  assert.equal(
    unlockableFor({ ...example, young: "1", children: "1", scp: "None" }).find(
      (x) => x.key === "scp",
    )?.yearly,
    1466.4,
  );
  const teenager = childInfo("2009-01-01", "Yes", "2026-12-23")!;
  assert.ok(teenager.counts && !teenager.childcare);
  const older = {
    ...a,
    childcareCount: 0,
    childcare: "400",
    first: "Yes",
    young: "0",
  };
  assert.ok(!questionsFor(older).includes("childcare"));
  assert.equal(universal(older)?.care, 0);
  assert.equal(
    universal({ ...older, children: "2", childcareCount: 1, childcare: "2000" })
      ?.care,
    1071.09,
  );
});
test("adult children, job loss and TV licence conditions are explicit", () => {
  const shared = { ...pension, household: "With other adults" };
  assert.match(
    checkCards(shared, false, []).find((c) => c.key === "pc")!.why,
    /adult child/,
  );
  assert.ok(
    checkCards(
      {
        ...worker,
        healthWork: "No",
        jobSearch: "Yes",
        circumstance: "Lost a job or stopped work",
      },
      false,
      [],
    ).some((c) => c.key === "jsa"),
  );
  assert.ok(
    !checkCards({ ...pension, age: AGE.over75 }, false, []).some(
      (c) => c.key === "tv",
    ),
  );
  assert.match(
    checkCards({ ...example, age: AGE.over75 }, false, []).find(
      (c) => c.key === "tv",
    )!.badge,
    /Pension Credit/,
  );
});
test("30 inclusive days with past December pay and no future slips or annual extrapolation", () => {
  const { start, end } = recentPayWindow("2026-12-23");
  assert.deepEqual([start, end], ["2026-11-24", "2026-12-23"]);
  assert.equal(
    paySum(
      start,
      [
        { date: start, amount: "150" },
        { date: "2026-12-04", amount: "150" },
        { date: end, amount: "150" },
      ],
      end,
    ),
    450,
  );
  assert.equal(
    paySum(start, [{ date: "2026-12-24", amount: "150" }], end),
    null,
  );
  assert.equal(recentPayWindow("2028-03-01").start, "2028-02-01");
  for (const pay of ["600", "750"]) {
    const a = guidedAnswer(worker, "pay", pay, {
      estimatedPay: true,
      periodStart: start,
      periodEnd: end,
      payFrequency: "week",
    });
    assert.equal(totals(a), 0);
    assert.ok(monthlyEstimate(a, universal(a), 0));
  }
});
test("wrong savings bands, private rent defaults and exclusive care choices", () => {
  assert.match(savingsWarning("6000", false), /6,000/);
  assert.match(savingsWarning("16500", false), /16,000/);
  assert.match(savingsWarning("10000", true), /10,000/);
  assert.equal(savingsWarning("16000", false), "");
  assert.ok(
    sharedRateApplies({ ...worker, renting: HOME.private, under35: true }),
  );
  assert.ok(
    !sharedRateApplies({
      ...worker,
      renting: HOME.private,
      under35: true,
      children: "1",
    }),
  );
  for (const x of ["None of these", "Not sure"]) {
    const special = ["None of these", "Not sure"];
    assert.deepEqual(toggleChoice(["Getting dressed"], x, true, special), [x]);
    assert.deepEqual(toggleChoice([x], "Getting dressed", true, special), [
      "Getting dressed",
    ]);
  }
});
test("negative energy route never promises an instalment change", () => {
  const b = { ...example, band: "H", reduction: "No" };
  assert.doesNotMatch(
    paidCards(b, false)[0].why,
    /Direct Debit|January’s payment/,
  );
  assert.match(paidCards(b, false)[0].why, /don’t meet/);
  assert.equal(
    clean({ ...worker, careEvidence: example.careEvidence }).careEvidence,
    undefined,
  );
});

test("the older partner can qualify for TV licensing through the household's Pension Credit", () => {
  const a = {
    ...example,
    household: "With a partner",
    partnerAge: "Yes",
    partner75: true,
  };
  assert.ok(checkCards(a, false, []).some((c) => c.key === "tv"));
  assert.equal(clean({ ...a, household: "Alone" }).partner75, undefined);
});
test("combined paid carer and highest disabled child example, before caps", () => {
  const a = {
    ...worker,
    caring: "Yes",
    carerAward: paidCarer,
    carerAmount: "86.45",
    children: "1",
    young: "1",
    first: "No",
    childcare: "0",
    childExempt: true,
    childSevere: 1,
    renting: HOME.council,
    housing: "1200",
    rentEstimate: true,
  };
  const uc = universal(a)!;
  assert.equal(uc.amount, 2278.27);
  assert.equal(uc.capRisk, false);
  assert.equal(totals(a), 0);
  assert.match(monthlyEstimate(a, uc, 0)!.heading, /2,278.27/);
});
test("uncertain carers cannot silently bypass a check and a partner award is removed on separation", () => {
  const partner = {
    ...worker,
    household: "With a partner",
    partnerAge: "No",
    partnerCare: "Provides care",
    partnerCarer: paidCarer,
    partnerPaid: "86.45",
  };
  assert.equal(carerStatus(partner).weekly, 86.45);
  assert.equal(universal({ ...partner, partnerPaid: "Skipped" }), null);
  const solo = guidedAnswer(partner, "household", "Alone", {
    people: ["Nobody else"],
    children: "0",
  });
  assert.equal(solo.partnerPaid, undefined);
  assert.equal(carerStatus(solo).weekly, 0);
});
