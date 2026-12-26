import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  asksDisabledBand,
  asksSightLoss,
  sightLoss,
  energyQuestions,
  bandChargeFor,
  clean,
  creditEstimate,
  fields,
  healthRates,
  jobSearchApplies,
  jointCarers,
  moneyFor,
  questionsFor,
  revised,
  universal,
  unlockableFor,
  workHealth,
  type Answers,
} from "./check.ts";
import { calculationGap } from "./presentation.ts";
import { referenceFigures } from "./figures.ts";
import { checkCards, paidCards } from "./results.ts";
import { childcareCounts, childcareReasons, childcareWork } from "./plain.ts";
import { councilTaxByBand } from "../../../lib/data/councilTax.ts";
import {
  creditByCouncil,
  hallsNote,
  exemptionReasons,
  hmoQuestion,
  localStep,
  withoutLocalAnswers,
  paymentAdvice,
  studentQuestion,
  studentResult,
} from "../../../lib/data/energyCredit.ts";

const blank = {
  ...Object.fromEntries(fields.map((k) => [k, ""])),
  council: "glasgow-city",
  mode: "Full check",
  frequency: "week",
} as Answers;
const work: Answers = {
  ...blank,
  age: AGE.no,
  workAge: "At least one aged 25 or over",
  workSimple: "Yes",
  household: "Alone",
  pay: "0",
  savings: "0",
  renting: HOME.owner,
  children: "0",
  uc: "No",
  healthWork: workHealth.no,
};
const pair: Answers = {
  ...blank,
  age: AGE.under75,
  household: "With a partner",
  partnerAge: "Yes",
  partnerCare: "Yes",
  partnerDisabled: true,
  partnerComponent: "Yes",
  disability: "Yes",
  component: "Yes",
  awardName: "Pension Age Disability Payment",
  caring: "No",
  renting: HOME.owner,
  children: "0",
  credit: "No",
  simple: "Yes",
  pension: "400",
  savings: "0",
  jointCarers: jointCarers.none,
};

test("a disabled pensioner couple gets one, two or no additions", () => {
  assert.ok(questionsFor(pair).includes("jointCarers"));
  assert.equal(creditEstimate(pair)?.amount, 135.35);
  assert.equal(moneyFor(pair)[0].yearly, 7038.2);
  const one = { ...pair, jointCarers: jointCarers.one };
  assert.equal(creditEstimate(one)?.amount, 49.3);
  assert.equal(
    creditEstimate({ ...pair, jointCarers: jointCarers.both })?.amount,
    0,
  );
  for (const changes of [
    { partnerComponent: "No" },
    { component: "No" },
    { partnerDisabled: false },
  ]) {
    assert.equal(
      creditEstimate({ ...pair, ...changes, sightLoss: sightLoss.no })?.amount,
      0,
    );
    assert.equal(creditEstimate({ ...pair, ...changes }), null);
  }
});
test("a missing answer never gives a disabled couple a firm £0", () => {
  for (const changes of [
    { jointCarers: jointCarers.unsure },
    { jointCarers: "" },
    { partnerComponent: "Not sure" },
    { component: "Not sure" },
  ]) {
    const a = { ...pair, ...changes };
    assert.equal(creditEstimate(a), null);
    assert.match(calculationGap(a)?.message ?? "", /£172\.10/);
    const some = creditEstimate({ ...a, pension: "300" });
    assert.equal(some?.amount, 63.25);
    assert.equal(some?.pendingExtra, true);
  }
  assert.equal(revised(pair, "partnerCare", "Changed").jointCarers, "");
  assert.equal(clean({ ...pair, partnerDisabled: false }).jointCarers, "");
});
test("LCWRA for one partner leaves the other's carer element", () => {
  const a: Answers = {
    ...work,
    household: "With a partner",
    partnerAge: "No",
    partnerCare: "Yes",
    uc: "Yes",
    healthWork: workHealth.decision,
    healthAmount: healthRates.high,
    partnerWork: workHealth.no,
    caring: "Yes",
    carerAward: "No",
    carerQualifies: "Yes",
    partnerCarer: "Eligible care",
    outsideCarer: "No",
    sameCare: "Yes",
  };
  assert.equal(universal(a)?.amount, 1306.11);
  assert.equal(universal({ ...a, sameCare: "No" })?.amount, 1306.11);
  assert.equal(universal({ ...a, partnerCarer: "" })?.amount, 1096.77);
});
test("the benefit cap leaves childcare out", () => {
  const family: Answers = {
    ...work,
    children: "1",
    first: "No",
    pay: "800",
    renting: HOME.private,
    housing: "700",
    childcare: "800",
  };
  assert.equal(universal(family)?.amount, 1903.69);
  assert.equal(universal(family)?.capRisk, false);
  assert.equal(universal({ ...family, housing: "1200" })?.capRisk, true);
});
test("childcare counts when the other partner can't look after the children", () => {
  const { health, carer, away, other } = childcareReasons;
  for (const reason of [health, carer, away])
    assert.ok(childcareCounts(childcareWork.one, reason));
  assert.ok(childcareCounts(childcareWork.yes, ""));
  for (const reason of [other, ""])
    assert.equal(childcareCounts(childcareWork.one, reason), false);
  assert.equal(childcareCounts(childcareWork.no, health), false);
  const couple = {
    ...work,
    household: "With a partner",
    partnerAge: "No",
    partnerWork: workHealth.no,
    children: "1",
    first: "No",
    pay: "1200",
    childcare: "400",
  };
  assert.equal(universal(couple)?.amount, 1041.41);
});
test("band A with a disability reduction uses five ninths of band D", () => {
  const rates = councilTaxByBand["glasgow-city"];
  const a = { ...pair, liable: "Yes", band: "A" };
  assert.ok(asksDisabledBand(a));
  assert.ok(questionsFor(a).includes("disabledBand"));
  const reduced = bandChargeFor({ ...a, disabledBand: "Yes" }, rates)!;
  assert.ok(Math.abs(reduced - 947.78) < 0.02, String(reduced));
  assert.equal(bandChargeFor({ ...a, disabledBand: "No" }, rates), rates.A);
  assert.equal(
    bandChargeFor({ ...a, disabledBand: "Not sure" }, rates),
    undefined,
  );
  assert.equal(bandChargeFor({ ...a, band: "C" }, rates), rates.C);
  assert.equal(bandChargeFor({ ...work, band: "A" }, rates), undefined);
  assert.equal(
    bandChargeFor({ ...work, band: "A", disabledBand: "No" }, rates),
    rates.A,
  );
});
test("couples on Guarantee Credit see the whole Council Tax bill", () => {
  const a = {
    ...pair,
    credit: "Yes",
    guarantee: "Yes",
    liable: "Yes",
    reduction: "No",
  };
  const ctr = unlockableFor(a, 1200).find((s) => s.key === "ctr");
  assert.equal(ctr?.yearly, 1200);
  assert.doesNotMatch(ctr?.note ?? "", /25%/);
  assert.equal(
    unlockableFor({ ...a, sharedAdults: true }, 1200).some(
      (s) => s.key === "ctr",
    ),
    false,
  );
});
test("pensioners see the right addition for a disabled child", () => {
  const rows = referenceFigures(
    { ...pair, children: "2", first: "No", childDisabled: 1, childSevere: 1 },
    [],
  );
  const row = rows.find((r) => /disabled child/.test(r.label));
  assert.equal(row?.value, "£156.39 a week");
});
test("healthy pensioners don't get a disability card", () => {
  const cards = (disability: string) =>
    checkCards(
      { ...pair, household: "Alone", partnerDisabled: false, disability },
      false,
      [],
    ).map((c) => c.key);
  assert.ok(!cards("").includes("extra"));
  assert.ok(!cards("No").includes("extra"));
  assert.ok(cards("Not sure").includes("extra"));
});
test("a health decision without Universal Credit keeps the basic estimate", () => {
  const a = { ...work, healthWork: workHealth.decision };
  assert.equal(universal(a)?.amount, 424.9);
  assert.equal(universal(a)?.pendingHealth, true);
  assert.equal(moneyFor(a).length, 0);
  assert.equal(calculationGap(a), null);
  assert.equal(
    universal({ ...a, uc: "Yes", healthAmount: healthRates.unknown }),
    null,
  );
});
test("£0 usual pay can still lead to New Style JSA", () => {
  const a = { ...work, estimatedPay: true, jobSearch: "Yes" };
  assert.ok(jobSearchApplies(a));
  assert.ok(checkCards(a, false, []).some((c) => c.key === "jsa"));
});
test("new council notices reach the payment advice", () => {
  const edinburgh = creditByCouncil["city-of-edinburgh"];
  assert.match(paymentAdvice(edinburgh, "dd", "")[0], /1 February 2027/);
  assert.match(paymentAdvice(edinburgh, "manual", "").join(" "), /bank/);
  const highland = creditByCouncil.highland;
  assert.match(paymentAdvice(highland, "dd", "")[0], /final Direct Debit/);
  for (const area of [edinburgh, highland])
    assert.match(paymentAdvice(area, "", "", "exempt")[1], /paragraph 16/);
  assert.match(
    paymentAdvice(creditByCouncil["north-ayrshire"], "payroll", "")[0],
    /Payroll/,
  );
  const [restricted] = studentQuestion.choices.map(([, value]) => value);
  assert.match(
    studentResult(restricted, highland).reason,
    /couldn’t find a rule/,
  );
  assert.equal(
    studentResult(restricted, creditByCouncil.stirling).verdict,
    "no",
  );
  assert.ok(hallsNote(creditByCouncil.stirling));
  assert.equal(hallsNote(highland), "");
});
test("Clackmannanshire movers get the second group's dates", () => {
  const a = {
    ...work,
    november: "Moved home",
    oldCouncil: "clackmannanshire",
    oldBand: "B",
    creditMethod: "dd",
  };
  const [energy] = paidCards(a, false);
  assert.match(energy.why, /second group/);
  assert.doesNotMatch(energy.why, /January Direct Debit/);
});

test("a changed bill at the same home keeps the ordinary payment dates", () => {
  const a = { ...work, council: "clackmannanshire", november: "Different bill", oldBand: "B", creditMethod: "dd" };
  assert.ok(!energyQuestions(a).includes("oldCouncil"));
  assert.ok(energyQuestions({ ...a, november: "Moved home" }).includes("oldCouncil"));
  const [energy] = paidCards(a, false);
  assert.doesNotMatch(energy.why, /second group/);
  assert.match(energy.why, /Clackmannanshire/);
});
test("exempt shared homes in Stirling are asked about HMOs in both checkers", () => {
  const care = exemptionReasons.get("Everyone was a care leaver")!;
  assert.equal(localStep(care, creditByCouncil.stirling), hmoQuestion);
  assert.equal(localStep(care, creditByCouncil.highland), care);
  const [no, yes] = hmoQuestion.choices.map(([, step]) => localStep(step, creditByCouncil.stirling));
  assert.equal("verdict" in no && no.verdict, "yes");
  assert.equal("verdict" in yes && yes.verdict, "check");
  const a = { ...work, council: "stirling", november: "Exempt", oldReason: "Everyone was a care leaver" };
  assert.ok(energyQuestions(a).includes("sharedHome"));
  assert.match(paidCards({ ...a, sharedHome: "Yes" }, false)[0].why, /paragraph 16/);
  const ordinary = paidCards({ ...a, sharedHome: "No" }, false)[0].why;
  assert.match(ordinary, /looks eligible/);
  assert.doesNotMatch(ordinary, /No need to apply/);
});
test("band A homes are always asked about the disability reduction", () => {
  assert.ok(asksDisabledBand({ ...work, band: "A" }));
  assert.ok(!asksDisabledBand({ ...work, band: "B" }));
});
test("one award counts when the other partner is blind", () => {
  const a: Answers = {
    ...blank,
    age: AGE.under75,
    household: "With a partner",
    partnerAge: "Yes",
    partnerCare: "None of these",
    disability: "Yes",
    component: "Yes",
    credit: "No",
    simple: "Yes",
    pension: "400",
    savings: "0",
    children: "0",
  };
  assert.ok(asksSightLoss(a));
  assert.ok(questionsFor(a).includes("sightLoss"));
  assert.equal(creditEstimate({ ...a, sightLoss: sightLoss.unpaid })?.guarantee, 49.3);
  assert.equal(creditEstimate({ ...a, sightLoss: sightLoss.paid })?.guarantee, 0);
  assert.equal(creditEstimate({ ...a, sightLoss: sightLoss.no })?.guarantee, 0);
  assert.equal(creditEstimate({ ...a, sightLoss: sightLoss.unsure }), null);
  const partner = { ...a, disability: "No", component: "", partnerDisabled: true, partnerComponent: "Yes", sightLoss: sightLoss.unpaid };
  assert.equal(creditEstimate(partner)?.guarantee, 49.3);
});

test("a Glasgow band A disability reduction gives the right two Council Tax lines", () => {
  const a: Answers = {
    ...blank,
    age: AGE.under75,
    household: "Alone",
    credit: "Yes",
    guarantee: "Yes",
    liable: "Yes",
    council: "glasgow-city",
    band: "A",
    disabledBand: "Yes",
    discount: "No",
    reduction: "No",
  };
  const charge = bandChargeFor(a, councilTaxByBand["glasgow-city"])!;
  const lines = [...moneyFor(a, charge), ...unlockableFor(a, charge)]
    .filter((l) => l.key === "discount" || l.key === "ctr")
    .map((l) => l.yearly);
  assert.deepEqual(lines, [236.95, 710.83]);
});

test("zero pay typed as 0.00 still asks about looking for work", () => {
  for (const pay of ["0", "0.00"])
    assert.ok(questionsFor({ ...work, pay }).includes("jobSearch"), pay);
  assert.ok(!questionsFor({ ...work, pay: "900" }).includes("jobSearch"));
});

test("changing council drops the last council's shared home answer", () => {
  const care = exemptionReasons.get("Everyone was a care leaver")!;
  for (const [, answer] of hmoQuestion.choices) {
    const [step] = withoutLocalAnswers([care, answer]);
    assert.equal(localStep(step as typeof care, creditByCouncil.highland), care);
  }
});
test("no exempt home is told it needn't apply", () => {
  for (const [slug, local] of Object.entries(creditByCouncil)) {
    assert.doesNotMatch(paymentAdvice(local, "", "", "exempt").join(" "), /(don’t|No) need to apply/, slug);
    const a = { ...work, council: slug, november: "Exempt", oldReason: "Everyone was a care leaver", sharedHome: "No" };
    assert.doesNotMatch(paidCards(a, false)[0].why, /(don’t|No) need to apply/, slug);
  }
});
