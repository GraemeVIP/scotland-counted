import assert from "node:assert/strict";
import test from "node:test";
import { CRISIS_GRANT_LINES } from "./data/benefits.ts";
import { getCrisisGrantCouncil } from "./data/crisisGrants.ts";
import { rentingThresholds } from "./data/crisisGrantIncomeThresholds.ts";
import {
  checkCrisisGrant, emptyCrisisGrantAnswers, emptyGrantDraft, prepareGrantDraft, getIncomeGuide,
  modelGrantRate, grantAnswersWithBudget, mergeGrantLetter, type CrisisGrantAnswers,
} from "./crisisGrantCheck.ts";

const duringIncomeYear = new Date("2026-11-27T12:00:00Z");
const supported: CrisisGrantAnswers = {
  ...emptyCrisisGrantAnswers,
  council: "inverclyde",
  pastApplication: "no",
  age: "25plus",
  area: "local",
  publicFundsRestriction: "no",
  needNow: "yes",
  crisis: "yes",
  harm: "yes",
  cost: "essentials",
  otherMoney: "none",
  benefit: "yes",
  sameRequest: "no",
  threeAwards: "no",
};

test("blank answers ask for detail and full answers can fit the main checks", () => {
  assert.equal(checkCrisisGrant(emptyCrisisGrantAnswers, duringIncomeYear).result, "ask");
  assert.equal(checkCrisisGrant(supported, duringIncomeYear).result, "fits");
});

test("legal barriers remain visible when all other answers fit", () => {
  for (const change of [
    { age: "under16" },
    { needNow: "no" },
    { cost: "debt" },
    { publicFundsRestriction: "yes" },
    { otherMoney: "enough" },
  ] satisfies Partial<CrisisGrantAnswers>[]) {
    assert.equal(checkCrisisGrant({ ...supported, ...change }, duringIncomeYear).result, "rule");
  }
});

test("repeat claims distinguish changed circumstances and the exception to three awards", () => {
  assert.equal(checkCrisisGrant({ ...supported, sameRequest: "changed" }, duringIncomeYear).result, "ask");
  const result = checkCrisisGrant({ ...supported, sameRequest: "unchanged", threeAwards: "yes" }, duringIncomeYear);
  const previous = result.checks.find((check) => check.field === "sameRequest");
  const limit = result.checks.find((check) => check.field === "threeAwards");
  assert.equal(previous?.status, "rule");
  assert.match(previous?.detail ?? "", /28 days/);
  assert.equal(limit?.status, "rule");
  assert.match(limit?.detail ?? "", /consider whether an exception applies/);
});

test("each No has its own reason, qualifying example and next step, even with multiple issues", () => {
  const answers = { ...supported, needNow: "no", crisis: "no", harm: "no", cost: "debt", otherMoney: "enough" } as const;
  const { checks, estimate } = checkCrisisGrant(answers, duringIncomeYear);
  const issues = checks.filter((item) => item.status === "rule");
  assert.equal(estimate, null);
  assert.deepEqual(issues.map((item) => item.field), ["needNow", "crisis", "harm", "cost", "otherMoney"]);
  assert.equal(new Set(issues.map((item) => item.action)).size, 5);
  assert.match(issues[1].detail, /wages are late/);
  assert.match(issues[2].detail, /meter runs out/);
  assert.match(issues[3].detail, /prepaid fuel meter/);
  assert.match(issues[4].action, /£15/);
});

test("uncertain or missing answers are separate from possible grounds for refusal", () => {
  const { checks } = checkCrisisGrant({ ...supported, crisis: "unsure", harm: "no", cost: "" }, duringIncomeYear);
  assert.deepEqual(checks.filter((c) => c.status === "rule").map((c) => c.field), ["harm"]);
  const queries = checks.filter((c) => c.status === "ask");
  assert.deepEqual(queries.map((c) => c.field), ["crisis", "cost"]);
  assert.match(queries[0].title, /unsure/);
  assert.match(queries[1].title, /left out/);
});

test("the council and housing type change the earnings guide without rejecting applications", () => {
  const inputs: CrisisGrantAnswers = {
    ...supported, benefit: "no", adults: "one", children: "0", housing: "rent", monthlyEarnings: "1497.79",
  };
  assert.deepEqual(getIncomeGuide(inputs, duringIncomeYear), { status: "withinGuide", threshold: 149779 });
  const nextPenny = { ...inputs, monthlyEarnings: "1497.80" };
  assert.deepEqual(getIncomeGuide(nextPenny, duringIncomeYear), { status: "aboveGuide", threshold: 149779 });
  assert.equal(checkCrisisGrant(nextPenny, duringIncomeYear).result, "ask");
  assert.deepEqual(getIncomeGuide({ ...inputs, council: "midlothian" }, duringIncomeYear), { status: "withinGuide", threshold: 213242 });
  assert.deepEqual(getIncomeGuide({ ...inputs, council: "", housing: "none" }, duringIncomeYear), { status: "aboveGuide", threshold: 77255 });
  assert.equal(getIncomeGuide({ ...inputs, children: "more" }, duringIncomeYear).status, "noMatch");
  assert.equal(getIncomeGuide({ ...inputs, monthlyEarnings: "" }, duringIncomeYear).status, "amountMissing");
});

test("the numerical guide expires at the Scottish financial year boundary", () => {
  const inputs = { ...supported, benefit: "no", adults: "one", children: "0", housing: "rent", monthlyEarnings: "0" } as const;
  assert.equal(getIncomeGuide(inputs, new Date("2027-03-31T22:59:59Z")).status, "withinGuide");
  assert.equal(getIncomeGuide(inputs, new Date("2027-03-31T23:00:00Z")).status, "outOfDate");
});

test("every listed council has an award rate, an application route and an earnings table", () => {
  assert.equal(new Set(CRISIS_GRANT_LINES.map((line) => line.councilSlug)).size, 32);
  for (const line of CRISIS_GRANT_LINES) {
    const row = getCrisisGrantCouncil(line.councilSlug);
    assert.ok(row && row.acceptanceRate > 0 && row.acceptanceRate <= 100 && row.decisions >= row.awards);
    assert.match(line.url, /^https:\/\//);
    assert.equal(rentingThresholds[line.councilSlug].length, 14);
  }
});

test("a draft asks for missing facts without adding any example text", () => {
  const result = prepareGrantDraft({ ...emptyGrantDraft, event: "I’m skint", need: "Money" }, supported);
  assert.ok(result.prompts.event && result.prompts.need && result.prompts.risk && result.prompts.next);
  assert.match(result.wording, /I’m skint\./);
  assert.doesNotMatch(result.wording, /What happened\n|What I need help with\n/);
  assert.doesNotMatch(result.wording, /wages|£|Friday/);
  assert.equal(result.gap, null);
  const starter = prepareGrantDraft(emptyGrantDraft, supported);
  assert.equal(starter.subject, "Urgent request for a Crisis Grant");
  assert.match(starter.wording, /to help with essential living costs/);
  assert.match(starter.wording, /I have no money or other help I can use in time/);
  assert.match(starter.wording, /Kind regards,\n\[Your name\]$/);
  assert.doesNotMatch(starter.wording, /wages|£|Friday/);
});

test("shortfalls use pence and distinguish zero, invalid, missing and conflicting sums", () => {
  const draft = { ...emptyGrantDraft, cost: "£1,020.30", available: "1000.20" };
  const result = prepareGrantDraft(draft, { ...supported, otherMoney: "some" });
  assert.equal(result.gap, 2010);
  assert.equal(result.conflict, false);
  assert.match(result.wording, /£20\.10/);
  assert.ok(prepareGrantDraft(draft, supported).conflict);
  assert.ok(prepareGrantDraft(draft, { ...supported, otherMoney: "enough" }).conflict);
  assert.equal(prepareGrantDraft({ ...draft, available: "0" }, supported).gap, 102030);
  assert.equal(prepareGrantDraft({ ...draft, available: "2000" }, { ...supported, otherMoney: "enough" }).gap, 0);
  for (const cost of ["", "-1", "1,2", "1.234", "1e9", "1 2"]) {
    const incomplete = prepareGrantDraft({ ...draft, cost }, emptyCrisisGrantAnswers);
    assert.equal(incomplete.gap, null);
    assert.equal(!!incomplete.prompts.cost, !!cost);
    assert.doesNotMatch(incomplete.wording, /That leaves me/);
  }
});

test("the illustrative split preserves each council rate and applies the research to odds", () => {
  for (const { councilSlug } of CRISIS_GRANT_LINES) {
    const rate = getCrisisGrantCouncil(councilSlug)!.acceptanceRate;
    const first = modelGrantRate(rate, false);
    const repeat = modelGrantRate(rate, true);
    assert.ok(0 < repeat && repeat < rate && rate < first && first < 100);
    assert.ok(Math.abs(0.29 * first + 0.71 * repeat - rate) < 1e-8);
    assert.ok(Math.abs((repeat / (100 - repeat)) / (first / (100 - first)) - 0.59) < 1e-8);
  }
});

test("the rate responds to postcode area and household history without scoring the wording", () => {
  const example = { ...supported, council: "north-ayrshire" };
  const first = checkCrisisGrant(example, duringIncomeYear).estimate;
  const repeat = checkCrisisGrant({ ...example, pastApplication: "yes" }, duringIncomeYear).estimate;
  assert.ok(first && repeat);
  assert.equal(Math.round(first / 5) * 5, 70);
  assert.equal(Math.round(repeat / 5) * 5, 55);
  assert.notEqual(first, checkCrisisGrant(supported, duringIncomeYear).estimate);
});

test("missing essentials, conflicting history and possible exclusions suppress an estimate", () => {
  for (const change of [
    { council: "" }, { pastApplication: "unsure" }, { needNow: "" }, { harm: "no" },
    { crisis: "no" }, { age: "under16" }, { otherMoney: "enough" }, { cost: "debt" },
    { publicFundsRestriction: "yes" }, { sameRequest: "changed", pastApplication: "no" },
    { sameRequest: "unchanged", pastApplication: "yes" }, { threeAwards: "yes", pastApplication: "yes" },
  ] satisfies Partial<CrisisGrantAnswers>[]) {
    assert.equal(checkCrisisGrant({ ...supported, ...change }, duringIncomeYear).estimate, null);
  }
});

test("points describe facts supplied, independently of favourable or unfavourable circumstances", () => {
  const first = prepareGrantDraft(emptyGrantDraft, supported);
  const different = prepareGrantDraft(emptyGrantDraft, {
    ...supported, harm: "no", needNow: "no", cost: "debt", age: "under16", otherMoney: "enough",
  });
  assert.equal(first.earned, 5);
  assert.equal(first.total, 12);
  assert.equal(different.earned, first.earned);
  assert.equal(prepareGrantDraft(emptyGrantDraft, emptyCrisisGrantAnswers).earned, 0);
  assert.equal(first.sections[0].points.every((point) => point.earned), true);
  assert.deepEqual(first.sections[1].points[0].target, { draft: "event" });
  assert.equal(prepareGrantDraft({ ...emptyGrantDraft, event: "I’m skint" }, supported).earned, first.earned);
  assert.equal(prepareGrantDraft({ ...emptyGrantDraft, event: "My wages haven’t arrived." }, supported).earned, first.earned + 1);
});

test("a completed draft reflects the chosen council and actual facts and flags conflicting sums", () => {
  const draft = {
    event: "My wages haven’t arrived.", when: "Monday", need: "Food until payday",
    cost: "19.50", available: "4", next: "I don’t know yet.", help: "", risk: "I have no food left for tomorrow.",
  };
  const ready = prepareGrantDraft(draft, { ...supported, otherMoney: "some" });
  assert.equal(ready.earned, ready.total);
  assert.match(ready.wording, /^Dear Scottish Welfare Fund team at Inverclyde Council,/);
  assert.match(ready.wording, /That leaves me £15.50 short/);
  assert.match(ready.wording, /I don’t know yet/);
  assert.doesNotMatch(ready.wording, /score|points|%|immigration|benefit/i);
  const conflict = prepareGrantDraft(draft, supported);
  assert.equal(conflict.conflict, true);
  assert.equal(conflict.wording, "");
  assert.ok(conflict.earned < conflict.total);
  const invalid = prepareGrantDraft({ ...draft, available: "-5" }, supported);
  assert.equal(invalid.wording, "");
  assert.ok(invalid.earned < invalid.total);
  const changed = prepareGrantDraft({ ...draft, available: "0" }, { ...supported, council: "glasgow-city" });
  assert.match(changed.wording, /team at Glasgow City Council/);
  assert.match(changed.wording, /£19.50 short/);
  assert.doesNotMatch(changed.wording, /Inverclyde/);
});

test("the letter joins short answers, keeps full sentences and omits scores and sensitive fields", () => {
  const draft = { ...emptyGrantDraft, event: "My wages didn’t arrive", when: "Monday",
    next: "Friday", need: "Food for three days", cost: "19.50", available: "4", risk: "I have no food left for tomorrow" };
  const { wording } = prepareGrantDraft(draft, { ...supported, council: "glasgow-city", otherMoney: "some" });
  assert.match(wording, /I’d like to apply for a Crisis Grant to help with food for three days\./);
  assert.match(wording, /My wages didn’t arrive on Monday\./);
  assert.match(wording, /That leaves me £15\.50 short\. I expect my next payment on Friday\./);
  assert.match(wording, /I have no food left for tomorrow\./);
  assert.doesNotMatch(wording, /score|points|%|immigration|National Insurance|What happened\n|My next payment\n/i);
  const partial = prepareGrantDraft({ ...emptyGrantDraft, need: "I need bus fare.", next: "Not sure" },
    { ...emptyCrisisGrantAnswers, cost: "travel" });
  assert.match(partial.wording, /I need bus fare\.\n/);
  assert.match(partial.wording, /I don’t know when my next payment will arrive\./);
  assert.doesNotMatch(partial.wording, /today|stranded|£|no money/);
});

test("known figures answer the money check and drive both the letter and the result", () => {
  const draft = { ...emptyGrantDraft, cost: "22.50", available: "5.00" };
  const answers = grantAnswersWithBudget(supported, draft);
  assert.equal(answers.otherMoney, "some");
  assert.equal(supported.otherMoney, "none");
  assert.equal(prepareGrantDraft(draft, answers).gap, 1750);
  assert.match(prepareGrantDraft(draft, answers).wording, /£17\.50 short/);
  assert.equal(grantAnswersWithBudget(answers, { ...draft, available: "0" }).otherMoney, "none");
  const covered = grantAnswersWithBudget(answers, { ...draft, available: "22.50" });
  assert.equal(covered.otherMoney, "enough");
  assert.equal(checkCrisisGrant(covered, duringIncomeYear).estimate, null);
  assert.equal(grantAnswersWithBudget(supported, { ...draft, available: "" }), supported);
});

test("editing one letter paragraph keeps updates live elsewhere, with conflicts flagged", () => {
  const original = prepareGrantDraft(emptyGrantDraft, supported).wording;
  const signed = original.replace("[Your name]", "Alex Example");
  const draft = { ...emptyGrantDraft, event: "My pay was late", cost: "22.50", available: "5" };
  const updated = prepareGrantDraft(draft, grantAnswersWithBudget(supported, draft)).wording;
  assert.equal(mergeGrantLetter(original, signed, updated), updated.replace("[Your name]", "Alex Example"));
  assert.equal(mergeGrantLetter(updated, updated.replace("£17.50", "£18"), original), null);
  assert.equal(mergeGrantLetter(original, signed, original), signed);
  assert.equal(mergeGrantLetter(original, original, updated), updated);
  const extra = (letter: string) => letter.replace("Kind regards,", "Please reply by email.\n\nKind regards,");
  assert.equal(mergeGrantLetter(original, extra(original), updated), extra(updated));
});
