import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  HELP,
  clean,
  guidedAnswer,
  healthRates,
  jointCarers,
  moneyFor,
  paidCarer,
  questionsFor,
  reductionEstimate,
  reductionNote,
  universal,
  unlockableFor,
  workHealth,
  yearlyTotal,
  type Answers,
} from "./check.ts";
import { reductionFor } from "./councilTaxReduction.ts";
import { blank, example } from "./questions.ts";
import { referenceFigures } from "./figures.ts";
import { checkCards } from "./results.ts";
import { componentFor, enhancedFor, ratedParts } from "./plain.ts";
import {
  councilTaxByBand,
  BAND_LETTERS,
} from "../../../lib/data/councilTax.ts";
import { councils } from "../../../lib/data/councils.ts";

const worker: Answers = {
  ...blank,
  council: "stirling",
  age: AGE.no,
  household: "Alone",
  urgent: "Yes",
  help: "No",
  disability: "No",
  caring: "No",
  renting: HOME.owner,
  children: "0",
  uc: "No",
  healthWork: workHealth.no,
  workAge: "At least one aged 25 or over",
  workSimple: "Yes",
  pay: "0",
  savings: "0",
  jobSearch: "No",
  liable: "Yes",
  band: "C",
  reduction: "No",
  discount: "No",
};
const couple: Answers = {
  ...worker,
  household: "With a partner",
  partnerAge: "No",
  partnerWork: workHealth.no,
  partnerCare: "None of these",
  discount: "",
};
const family: Answers = {
  ...couple,
  children: "2",
  young: "2",
  first: "No",
  childcare: "0",
  childBenefit: "Yes, for all",
  scp: "All",
};
const pensioner: Answers = {
  ...worker,
  age: AGE.under75,
  uc: "",
  healthWork: "",
  workAge: "",
  workSimple: "",
  pay: "",
  credit: "No",
  simple: "Yes",
  pension: "300",
  frequency: "week",
};
const at = (a: Answers, bill = 1200) => reductionEstimate(a, bill)!;

test("No income covers the whole charge after the single person discount", () => {
  const r = at(worker);
  assert.deepEqual([r.bill, r.level, r.income, r.yearly], [900, 95.55, 0, 900]);
  assert.ok(r.full);
  // The discount and the reduction together come to the bill and no more.
  const links = moneyFor(worker, 1200);
  const discount = links.find((l) => l.key === "discount")!.yearly;
  const step = unlockableFor(worker, 1200).find((s) => s.key === "ctr")!;
  assert.equal(discount + step.yearly, 1200);
  assert.ok(!links.some((l) => (l.key as string) === "ctr"));
  assert.equal(yearlyTotal(links), yearlyTotal(moneyFor(worker, 1200)));
});

test("Wages count after the £5, £10 or £25 the council ignores, then 20p comes off per £1", () => {
  // £600 a month is £138.46 a week. Less £5 is £133.46, £37.91 over £95.55.
  // £37.91 at 20% for 365 days is £395.35.
  const one = at({ ...worker, pay: "600" });
  assert.equal(one.income, 133.46);
  assert.equal(one.yearly, 504.65);
  // £1,000 a month is £230.77. Less £10 is £220.77, £70.62 over £150.15.
  const two = at({ ...couple, pay: "1000" });
  assert.equal(two.income, 220.77);
  assert.equal(two.yearly, 463.53);
  const parent = at({
    ...family,
    household: "Alone",
    partnerAge: "",
    partnerWork: "",
    partnerCare: "",
    pay: "1000",
  });
  assert.equal(parent.incomeLines[0].amount, 205.77);
});

test("Only the children part of Universal Credit counts as income", () => {
  const r = at({ ...family, pay: "1500" });
  // £607.88 a month for two children is £140.28 a week.
  assert.equal(
    r.incomeLines.find((l) => /children/.test(l.label))!.amount,
    140.28,
  );
  // 150.15 + 2 × 109.85
  assert.equal(r.level, 369.85);
  // £1,500 is £346.15, less £10, plus £140.28.
  assert.equal(r.income, 476.43);
  assert.equal(r.yearly, 88.52);
  assert.equal(r.route, "uc");
});

test("The Universal Credit counted is never more than the award itself", () => {
  const a = { ...family, pay: "2600", band: "E" };
  const uc = universal(a)!;
  assert.ok(uc.amount > 0 && uc.amount < uc.children);
  const counted = at(a, 2000).incomeLines.find((l) =>
    /children/.test(l.label),
  )!.amount;
  assert.equal(counted, Math.round(((uc.amount * 12) / 52) * 100) / 100);
});

test("Childcare comes off in full, up to the weekly limit", () => {
  const base = { ...family, pay: "2500", careCount: "Two or more" };
  const some = at({ ...base, childcare: "850" });
  const line = some.incomeLines.find((l) => l.label === "Childcare costs")!;
  // The 85% part is grossed back up to £850 a month, £196.15 a week.
  assert.equal(line.amount, -196.15);
  const lots = at({ ...base, childcare: "4000" });
  assert.equal(
    lots.incomeLines.find((l) => l.label === "Childcare costs")!.amount,
    -497,
  );
});

test("Savings between £6,000 and £16,000 count as income and more rules it out", () => {
  // Universal Credit counts £4.35 a month for each £250 or part of it.
  const uc = at({ ...worker, savings: "6251" });
  assert.equal(uc.incomeLines[0].amount, 2.01);
  // With no Universal Credit award the council counts £1 a week for each £250.
  const none = at({ ...worker, pay: "1100", savings: "6251" });
  assert.equal(none.route, "work");
  assert.equal(none.incomeLines[1].amount, 2);
  assert.equal(reductionEstimate({ ...worker, savings: "16001" }, 1200), null);
  assert.equal(
    reductionEstimate({ ...pensioner, savings: "16001" }, 1200),
    null,
  );
});

test("Bands E to H have their own rule for modest incomes", () => {
  // £1,300 a month is £300. Less £5 is £295, over the main limit but under £321.
  const a = { ...worker, pay: "1300", band: "E" };
  const r = at(a, 2000);
  assert.equal(r.route, "work");
  assert.ok(r.byBand);
  // £1,500 after the discount. 1500 − 1500 ÷ 1.075
  assert.equal(r.yearly, 104.65);
  assert.equal(at({ ...a, band: "D" }, 2000).yearly, 0);
  for (const [band, most] of [
    ["F", 166.67],
    ["G", 223.4],
    ["H", 275.51],
  ] as const)
    assert.equal(at({ ...a, band }, 2000).yearly, most);
  // Couples and families keep it up to £479, then it tapers.
  const facts = {
    bill: 2000,
    band: "F",
    single: false,
    level: [{ label: "", amount: 150.15 }],
  };
  const run = (amount: number) =>
    reductionFor({ ...facts, income: [{ label: "", amount }] });
  assert.equal(run(479).yearly, 222.22);
  assert.equal(run(489).yearly, 117.93);
  assert.equal(run(501).yearly, 0);
  // Whichever rule pays more is used.
  assert.equal(run(200).byBand, false);
});

test("Pensioners are compared with £256 or £383.35 a week", () => {
  const r = at(pensioner);
  assert.equal(r.level, 256);
  assert.equal(r.yearly, 441.14);
  // Under the level but above basic Guarantee Credit, the bill is covered.
  assert.equal(at({ ...pensioner, pension: "250" }).yearly, 900);
  const pair: Answers = {
    ...pensioner,
    household: "With a partner",
    partnerAge: "Yes",
    partnerCare: "None of these",
    discount: "",
    pension: "400",
  };
  assert.equal(at(pair).level, 383.35);
  assert.equal(at(pair).yearly, 1026.36);
  // £1 a week for each £500 or part of it above £10,000.
  assert.equal(at({ ...pensioner, savings: "10501" }).income, 302);
  // Savings Credit counts too.
  const older = at({ ...pensioner, pension: "260", ownSavingsAge: "before" });
  assert.ok(older.incomeLines.some((l) => l.label === "Savings Credit"));
});

test("Guarantee Credit covers the whole charge and a letter beats our estimate", () => {
  const g = {
    ...pensioner,
    credit: "Yes",
    guarantee: "Yes",
    simple: "",
    pension: "",
  };
  assert.equal(at(g).yearly, 900);
  assert.equal(at({ ...pensioner, pension: "200" }).route, "guarantee");
  assert.equal(
    reductionEstimate(
      {
        ...pensioner,
        credit: "Yes",
        guarantee: "No",
        compareCredit: true,
        pension: "200",
      },
      1200,
    ),
    null,
  );
});

test("Disability, health and caring raise the level", () => {
  const adp: Answers = {
    ...worker,
    disability: "Yes",
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "No",
    help: HELP.either,
    carerPaid: "Yes",
  };
  assert.equal(at(adp).level, 140.4); // 95.55 + 44.85
  assert.equal(at({ ...adp, enhanced: "Yes" }).level, 162.4);
  assert.equal(at({ ...adp, carerPaid: "No" }).level, 226.45);
  assert.match(
    reductionNote(
      at({ ...adp, pay: "900", enhanced: "Not sure", carerPaid: "Not sure" }),
    ),
    /higher once we know about the rate of the disability payment and the severe disability addition/,
  );
  // LCWRA brings the support amount and the enhanced premium, and replaces
  // the disability premium.
  const lcwra = {
    ...adp,
    uc: "Yes",
    healthWork: workHealth.decision,
    healthAmount: healthRates.high,
  };
  assert.equal(at(lcwra).level, 167.9); // 95.55 + 50.35 + 22
  assert.equal(at({ ...lcwra, healthAmount: healthRates.lcw }).level, 133.5);
  // Under 25 without a health decision gets the lower rate.
  const young = { ...worker, uc: "Yes", workAge: "All under 25" };
  assert.equal(at(young).level, 75.65);
  assert.equal(
    at({
      ...young,
      healthWork: workHealth.decision,
      healthAmount: healthRates.lcw,
    }).level,
    133.5,
  );
  const carer = at({
    ...worker,
    caring: "Yes",
    carerAward: paidCarer,
    carerAmount: "86.45",
    pay: "400",
  });
  assert.equal(carer.level, 143.7); // 95.55 + 48.15
  assert.equal(carer.income, 158.76); // 92.31 − 20 + 86.45
});

test("A disabled child adds £84.46, or £118.45 at the highest rate", () => {
  const a = { ...family, childSummary: "x", childcareCount: 2 };
  assert.equal(at({ ...a, childDisabled: 1 }).level, 454.31);
  assert.equal(at({ ...a, childSevere: 1 }).level, 488.3);
});

test("Couples under State Pension age are asked about carer payments when both are disabled", () => {
  const a: Answers = {
    ...couple,
    disability: "Yes",
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "No",
    partnerCare: "Gets a disability payment",
    partnerDisabled: true,
    partnerComponent: "Yes",
    partnerEnhanced: "No",
  };
  assert.ok(questionsFor(a).includes("jointCarers"));
  assert.equal(at({ ...a, jointCarers: jointCarers.none }).level, 386.25);
  assert.equal(at({ ...a, jointCarers: jointCarers.one }).level, 300.2);
  assert.equal(at({ ...a, jointCarers: jointCarers.both }).level, 214.15);
  assert.ok(at({ ...a, jointCarers: jointCarers.unsure }).unknown.length);
});

test("A missing fact never becomes a figure", () => {
  for (const change of [
    { liable: "Not sure" },
    { sharedAdults: true },
    { household: "With other adults" },
    { workSimple: "No" },
    { workAge: "Not sure" },
    { savings: "Skipped" },
    { pay: "Skipped" },
    {
      healthWork: workHealth.decision,
      uc: "Yes",
      healthAmount: healthRates.unknown,
    },
    // An award in payment that comes out at £0 means a detail is missing.
    { uc: "Yes", pay: "3000" },
  ])
    assert.equal(
      reductionEstimate({ ...worker, ...change }, 1200),
      null,
      JSON.stringify(change),
    );
  assert.equal(reductionEstimate(worker, undefined), null);
  assert.equal(
    reductionEstimate(
      { ...pensioner, household: "With a partner", partnerAge: "No" },
      1200,
    ),
    null,
  );
});

test("Rough details and awards already on the bill stay out of every total", () => {
  const rough = { ...worker, pay: "600", estimatedPay: true };
  assert.ok(!unlockableFor(rough, 1200).some((s) => s.key === "ctr"));
  assert.match(
    referenceFigures(rough, [], reductionEstimate(rough, 1200))[0].label,
    /^Rough Council Tax/,
  );
  const now = { ...worker, pay: "600", reduction: "Yes" };
  assert.ok(!unlockableFor(now, 1200).some((s) => s.key === "ctr"));
  const [row] = referenceFigures(now, [], reductionEstimate(now, 1200));
  assert.equal(row.value, "About £504.65 a year");
  assert.match(row.detail, /isn’t extra money/);
  const steps = unlockableFor(worker, 1200);
  // The figure is the same with or without Universal Credit, so nothing waits on it.
  assert.equal(steps.find((s) => s.key === "ctr")!.opensAfter, null);
  assert.ok(
    !referenceFigures(worker, steps, at(worker)).some((r) =>
      /Council Tax/.test(r.label),
    ),
  );
});

test("The checklist says when there’s no help and where it stops", () => {
  const a = { ...worker, pay: "1500" };
  const r = at(a);
  assert.equal(r.yearly, 0);
  // 95.55 + 900 × 35 ÷ 365
  assert.equal(r.stopsAt, 181.85);
  const card = checkCards(a, false, [], r).find((c) => c.key === "ctr")!;
  assert.equal(card.badge, "Ask for a check");
  assert.match(card.why, /stops at about £181.85 a week/);
  assert.match(
    checkCards({ ...worker, savings: "Above limit" }, false, [], null).find(
      (c) => c.key === "ctr",
    )!.why,
    /Savings above £16,000/,
  );
});

test("The rate of a disability payment is asked for once and cleared with it", () => {
  for (const part of [...ratedParts.living])
    assert.equal(componentFor("Adult Disability Payment", part), "Yes");
  for (const part of ratedParts.care)
    assert.equal(
      componentFor("Disability Living Allowance (DLA)", part),
      "Yes",
    );
  assert.equal(
    enhancedFor("Adult Disability Payment", ratedParts.living[0]),
    "Yes",
  );
  assert.equal(enhancedFor("Adult Disability Payment", "Mobility only"), "No");
  assert.equal(enhancedFor("Armed Forces Independence Payment", ""), "Yes");
  const a = guidedAnswer(worker, "disability", "Yes", {
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "Yes",
  });
  assert.equal(a.enhanced, "Yes");
  assert.equal(guidedAnswer(a, "disability", "No").enhanced, undefined);
  assert.equal(clean({ ...a, age: AGE.under75 }).enhanced, undefined);
});

test("More pay never raises the reduction and it never passes the bill, in all 32 councils", () => {
  let cases = 0;
  for (const { slug } of councils)
    for (const band of BAND_LETTERS)
      for (const a of [worker, couple, family]) {
        const charge = councilTaxByBand[slug][band];
        let last = Infinity;
        for (let pay = 0; pay <= 4000; pay += 250) {
          const r = reductionEstimate(
            { ...a, band, pay: String(pay) },
            charge,
          )!;
          assert.ok(r.yearly >= 0 && r.yearly <= r.bill);
          assert.ok(r.yearly <= last + 0.01, [slug, band, pay].join());
          last = r.yearly;
          cases++;
        }
      }
  assert.equal(cases, 32 * 8 * 3 * 17);
});

test("A bill that already shows a reduction is compared with today's award", () => {
  // No Universal Credit in payment, so none of it can count as income.
  const a = { ...family, uc: "No", pay: "1500" };
  const current = at({ ...a, reduction: "Yes" });
  assert.equal(current.route, "work");
  assert.equal(current.yearly, 1200);
  const claimed = at({ ...a, reduction: "No" });
  assert.equal(claimed.yearly, 88.52);
  assert.deepEqual(claimed.before, {
    benefit: "Universal Credit",
    yearly: 1200,
    childcare: false,
  });
  assert.match(reductionNote(claimed), /Until then it’s about £1,200 a year/);
  // Help drops once Universal Credit starts, so it never waits on the claim.
  assert.equal(
    unlockableFor({ ...a, reduction: "No" }, 1200).find((s) => s.key === "ctr")!
      .opensAfter,
    null,
  );
  assert.equal(at({ ...worker, uc: "Not sure", pay: "600" }).firm, false);
});

test("Childcare that may not be in the award keeps the figure rough", () => {
  const a = {
    ...family,
    household: "Alone",
    partnerAge: "",
    partnerWork: "",
    partnerCare: "",
    children: "1",
    uc: "Yes",
    pay: "1200",
    childcare: "1000",
    careCount: "One",
  };
  const r = at(a);
  assert.ok(r.needsChildcare && !r.firm);
  assert.match(
    reductionNote(r),
    /only holds if Universal Credit includes the childcare/,
  );
  assert.ok(!unlockableFor(a, 1200).some((s) => s.key === "ctr"));
});

test("A DWP decision we can't read never lowers the figure and stays rough", () => {
  const a = {
    ...worker,
    uc: "No",
    pay: "900",
    disability: "Yes",
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "No",
    carerPaid: "Yes",
    healthWork: workHealth.decision,
  };
  const r = at(a, 1600);
  assert.equal(r.level, 133.5);
  // £900 a month is £207.69 a week, less £20.
  assert.equal(r.income, 187.69);
  assert.equal(r.firm, false);
  assert.match(reductionNote(r), /a DWP decision about health and work/);
});

test("The working shows the whole taper, even past the size of the bill", () => {
  const r = at({ ...worker, pay: "1500" });
  assert.equal(r.yearly, 0);
  // £341.15 counted, £245.60 over the level.
  assert.equal(r.taper, 2561.26);
  assert.ok(r.taper > r.bill);
});

test("The bands E to H note is true when the main rule still pays something", () => {
  const r = at({ ...worker, uc: "No", pay: "1300", band: "F" }, 2933.33);
  assert.ok(r.byBand);
  assert.match(reductionNote(r), /second rule, and it pays more here/);
});

test("Savings over £16,000 make the reduction wait for Guarantee Credit", () => {
  const a = { ...pensioner, pension: "180", savings: "20000" };
  const steps = unlockableFor(a, 1200);
  const step = steps.find((s) => s.key === "ctr")!;
  assert.equal(step.opensAfter, "Guarantee Credit");
  assert.match(step.note, /lifts that limit/);
  const card = checkCards(a, false, [], reductionEstimate(a, 1200), steps).find(
    (c) => c.key === "ctr",
  )!;
  assert.match(card.badge, /with Guarantee Credit$/);
});

test("Unclaimed Savings Credit isn't counted against today's bill", () => {
  const base = {
    ...pensioner,
    pension: "260",
    ownSavingsAge: "before",
  } as Answers;
  const counts = (r: ReturnType<typeof at>) =>
    r.incomeLines.some((l) => l.label === "Savings Credit");
  const claimed = at(base),
    now = at({ ...base, reduction: "Yes" });
  assert.ok(counts(claimed) && !counts(now));
  assert.equal(claimed.yearly, 762.76);
  assert.equal(now.yearly, 858.29);
  assert.equal(claimed.before!.yearly, 858.29);
});

test("Sight loss alone gets the higher child rate only through Universal Credit", () => {
  const a = {
    ...family,
    pay: "1500",
    childSevere: 1,
    childSight: 1,
    childNeeds: true,
  };
  const line = (r: ReturnType<typeof at>) =>
    r.levelLines.find((l) => l.label === "Disabled children")!.amount;
  assert.equal(line(at({ ...a, uc: "No", reduction: "Yes" })), 84.46);
  assert.equal(line(at({ ...a, uc: "Yes" })), 118.45);
});

test("A carer's unknown share of the pay is flagged", () => {
  const a = {
    ...couple,
    uc: "Yes",
    pay: "900",
    caring: "Yes",
    carerAward: "Yes, money is paid",
    carerAmount: "86.45",
  };
  assert.match(reductionNote(at(a)), /how much of the pay the carer earns/);
});

test("Not being sure about the part or the rate is never read as the lower rate", () => {
  assert.equal(enhancedFor("Adult Disability Payment", "Not sure"), "Not sure");
  assert.equal(
    enhancedFor("Disability Living Allowance (DLA)", ratedParts.care[2]),
    "Not sure",
  );
});

test("Help that ends when Universal Credit starts still shows what's due now", () => {
  const a = { ...family, uc: "No", pay: "1600" };
  const r = at(a);
  assert.equal(r.yearly, 0);
  assert.equal(r.before!.yearly, 1200);
  const card = checkCards(a, false, [], r).find((c) => c.key === "ctr")!;
  assert.equal(card.badge, "About £1,200 a year until Universal Credit starts");
  assert.match(card.why, /Until then it’s about £1,200 a year/);
  assert.match(card.why, /Apply straight away/);
  assert.doesNotMatch(card.why, /nothing to pay out/);
});

test("The figure before Universal Credit says childcare could raise it", () => {
  const a = {
    ...family,
    household: "Alone",
    partnerAge: "",
    partnerWork: "",
    partnerCare: "",
    children: "1",
    uc: "No",
    pay: "1200",
    childcare: "500",
    careCount: "One",
  };
  const r = at(a);
  assert.equal(r.before!.yearly, 414.86);
  assert.match(
    reductionNote(r),
    /£414.86 a year, or more if the council takes off the childcare/,
  );
});

test("Not being sure about Pension Credit never hides the savings limit", () => {
  const a = {
    ...pensioner,
    credit: "Not sure",
    compareCredit: true,
    pension: "180",
    savings: "20000",
  };
  const r = at(a);
  assert.equal(r.firm, false);
  assert.match(reductionNote(r), /savings over £16,000 rule it out/);
  assert.ok(!unlockableFor(a, 1200).some((s) => s.key === "ctr"));
  assert.match(
    checkCards(a, false, [], r).find((c) => c.key === "ctr")!.badge,
    /^Rough estimate £900 a year with Guarantee Credit$/,
  );
});

test("An unsettled health decision keeps the figure rough at any pay", () => {
  const award = {
    ...worker,
    pay: "900",
    disability: "Yes",
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "No",
    carerPaid: "Yes",
  };
  const unsure = at({ ...award, healthWork: workHealth.unsure }, 1600);
  assert.equal(unsure.level, 133.5);
  assert.equal(unsure.yearly, 634.88);
  assert.equal(unsure.firm, false);
  assert.equal(
    at({ ...worker, pay: "900", healthWork: workHealth.pending }).firm,
    false,
  );
});

test("Pensioners are told when an unsure disability answer could raise the figure", () => {
  assert.match(
    reductionNote(at({ ...pensioner, disability: "Not sure" })),
    /any disability payment/,
  );
  assert.match(
    reductionNote(at({ ...couple, pay: "1000", partnerCare: "Not sure" })),
    /any disability payment/,
  );
});

test("The note never says help could be higher when it already covers everything", () => {
  for (const a of [
    { ...worker, disability: "Not sure" },
    { ...pensioner, pension: "235", disability: "Not sure" },
  ])
    assert.doesNotMatch(reductionNote(at(a)), /could be/);
  const none = reductionNote(
    at({ ...worker, pay: "1500", disability: "Not sure" }),
  );
  assert.match(
    none,
    /come to nothing\. There could be help once we know about any disability payment/,
  );
});

const lone = {
  household: "Alone",
  partnerAge: "",
  partnerWork: "",
  partnerCare: "",
  children: "1",
  careCount: "One",
};
const ctrStep = (a: Answers, bill = 1200) =>
  unlockableFor(a, bill).find((s) => s.key === "ctr");
const ctrCard = (a: Answers, bill = 1200) =>
  checkCards(
    a,
    false,
    [],
    reductionEstimate(a, bill),
    unlockableFor(a, bill),
  ).find((c) => c.key === "ctr")!;

test("Full help today is never described as something that could be higher", () => {
  const note = reductionNote(
    at({ ...family, pay: "1600", partnerCare: "Not sure" }),
  );
  assert.match(note, /about £1,200 a year/);
  assert.doesNotMatch(note, /could be higher/);
  assert.match(
    note,
    /You could still get help after Universal Credit starts, depending on any disability payment\./,
  );
});

test("Full help from income alone never hangs on a disability award", () => {
  const padp = {
    help: example.help,
    careEvidence: example.careEvidence,
    carerPaid: "No",
  };
  const open = ctrStep({ ...pensioner, ...padp, pension: "250" })!;
  assert.equal(open.yearly, 900);
  assert.equal(open.opensAfter, null);
  assert.doesNotMatch(open.note, /only if|Without that/);
  // £270 a week only gets part of it today, so the rest does hang on the award.
  const part = ctrStep({ ...pensioner, ...padp, pension: "270" })!;
  assert.match(part.opensAfter!, /a disability award/);
  assert.match(part.note, /Without that/);
});

test("Under £16,000 an unsure Pension Credit answer never holds up full help", () => {
  const a = {
    ...pensioner,
    credit: "Not sure",
    compareCredit: true,
    pension: "180",
    savings: "5000",
  };
  const step = ctrStep(a)!;
  assert.equal(step.yearly, 900);
  assert.equal(step.opensAfter, null);
});

test("Pension Credit in payment that we work out as £0 gives no figure", () => {
  const a = {
    ...pensioner,
    credit: "Yes",
    guarantee: "Not sure",
    compareCredit: true,
    pension: "300",
  };
  assert.equal(reductionEstimate(a, 1200), null);
  assert.equal(ctrStep(a), undefined);
});

test("A card never says there's nothing to pay out just before a later figure", () => {
  const a = {
    ...pensioner,
    help: example.help,
    careEvidence: example.careEvidence,
    carerPaid: "No",
    pension: "323",
  };
  const card = ctrCard(a, 888.14);
  assert.match(card.badge, /with Guarantee Credit$/);
  assert.match(card.why, /come to nothing\. .*It could cover £666.10 a year/);
  assert.doesNotMatch(card.why, /nothing to pay out|income drops/);
});

test("Help before Universal Credit names the discount and water, not UC childcare", () => {
  const a = { ...family, ...lone, uc: "No", pay: "1200", childcare: "500" };
  const note = reductionNote(at(a));
  assert.equal(at(a).yearly, 0);
  assert.match(note, /We took off the 25% discount first/);
  assert.match(note, /Water charges are separate/);
  assert.doesNotMatch(note, /This only holds/);
});

test("Childcare is only mentioned when taking it off would bring some help", () => {
  const a = { ...family, ...lone, uc: "No", pay: "2500", childcare: "500" };
  const r = at(a);
  assert.equal(r.before, null);
  assert.doesNotMatch(reductionNote(r), /childcare costs/);
  assert.match(
    reductionNote(at({ ...a, pay: "1600" })),
    /if the council takes off the childcare costs/,
  );
});

test("A pending health decision can lower the figure, so the note says change", () => {
  const a = {
    ...worker,
    pay: "900",
    disability: "Yes",
    awardName: "Adult Disability Payment",
    component: "Yes",
    enhanced: "No",
    carerPaid: "Yes",
    healthWork: workHealth.pending,
  };
  const r = at(a, 1600);
  assert.equal(r.yearly, 706.83);
  assert.match(
    reductionNote(r),
    /It could change once we know about a DWP decision/,
  );
  assert.doesNotMatch(reductionNote(r), /could be higher/);
});

test("The £20 of ignored pay belongs to whichever partner holds the carer award", () => {
  const a = {
    ...couple,
    uc: "Yes",
    pay: "900",
    caring: "Yes",
    carerPay: "15",
    carerAward: "None of these",
    partnerCarer: paidCarer,
    partnerPaid: "86.45",
  };
  const r = at({ ...a, uc: "No", reduction: "Yes" });
  // £207.69 a week, less £10.
  assert.equal(r.incomeLines[0].amount, 197.69);
  assert.equal(r.firm, false);
  assert.match(reductionNote(r), /how much of the pay the carer earns/);
});

test("Skipping the carer's own pay still counts as not knowing it", () => {
  const a = {
    ...couple,
    uc: "Yes",
    pay: "1100",
    caring: "Yes",
    carerAward: "No",
    carerQualifies: "Yes",
    outsideCarer: "No",
  };
  const skipped = at({ ...a, carerPay: "Skipped" });
  assert.equal(skipped.firm, false);
  assert.match(reductionNote(skipped), /how much of the pay the carer earns/);
  assert.equal(at({ ...a, carerPay: "0" }).firm, true);
  // At £900 the whole charge is covered either way, so the figure stands.
  const full = at({ ...a, pay: "900", carerPay: "Skipped" });
  assert.ok(full.full && full.firm);
});

test("No help before Universal Credit is said in words, never as £0 a year", () => {
  const a = {
    ...worker,
    pay: "1000",
    caring: "Yes",
    carerAward: "No",
    carerQualifies: "Yes",
    carerPay: "0",
    outsideCarer: "No",
  };
  const r = at(a);
  assert.equal(r.yearly, 200.56);
  assert.equal(r.before!.yearly, 0);
  assert.match(
    reductionNote(r),
    /Until then there’s nothing to pay out on these figures\./,
  );
  assert.doesNotMatch(reductionNote(r), /£0 a year/);
});
