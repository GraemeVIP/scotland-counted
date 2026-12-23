import { test } from "node:test";
import assert from "node:assert/strict";
import { blank } from "./questions.ts";
import {
  AGE,
  HOME,
  workHealth,
  healthRates,
  universal,
  moneyFor,
  questionsFor,
  revised,
  unpaidCarer,
  type Answers,
} from "./check.ts";
import { checkCards } from "./results.ts";
import { referenceFigures } from "./figures.ts";
import { monthlyLines } from "./presentation.ts";
const a: Answers = {
  ...blank,
  age: AGE.no,
  workAge: "At least one aged 25 or over",
  workSimple: "Yes",
  household: "Alone",
  children: "0",
  pay: "0",
  savings: "0",
  uc: "Yes",
  renting: HOME.owner,
  healthWork: workHealth.decision,
  healthAmount: healthRates.low,
};
test("Only the confirmed monthly LCWRA amount is included", () => {
  for (const [healthAmount, expected] of [
    [healthRates.low, 642.16],
    [healthRates.high, 854.7],
    [healthRates.lcw, 424.9],
  ] as const) {
    const uc = universal({ ...a, healthAmount })!;
    assert.equal(uc.amount, expected);
    assert.equal(
      Math.round(monthlyLines(uc).reduce((s, r) => s + r.amount, 0) * 100),
      Math.round(expected * 100),
    );
  }
  assert.equal(universal({ ...a, healthAmount: healthRates.waiting }), null);
  assert.equal(universal({ ...a, healthAmount: healthRates.unknown }), null);
  assert.equal(
    universal({ ...a, healthAmount: healthRates.lcw, pay: "800" })?.earnings,
    49.5,
  );
  assert.equal(
    universal({ ...a, renting: HOME.council, housing: "1200" })?.capRisk,
    false,
  );
});
test("Pending illness keeps conditional figures separate and never recommends job seeking", () => {
  for (const mode of ["Quick check", "Full check"]) {
    const p = {
      ...a,
      mode,
      healthWork: workHealth.pending,
      disability: "Yes",
      uc: "No",
      circumstance: "Lost a job or stopped work",
    };
    assert.ok(questionsFor(p).includes("healthWork"));
    assert.equal(universal(p)?.amount, 424.9);
    assert.deepEqual(moneyFor(p), []);
    assert.match(referenceFigures(p, [])[0].value, /217.26.*429.80/);
    const cards = checkCards(p, false, []).map((c) => c.key);
    assert.ok(
      cards.includes("esa") &&
        cards.includes("health-work") &&
        !cards.includes("jsa"),
    );
  }
  const fit = revised(a, "healthWork", workHealth.no);
  assert.equal(fit.healthAmount, "");
  assert.ok(questionsFor(fit).includes("jobSearch"));
  assert.ok(!checkCards(fit, false, []).some((c) => c.key === "jsa"));
});
test("Two partners get one health amount, with no same-person carer addition", () => {
  const c = {
    ...a,
    household: "With a partner",
    partnerAge: "No",
    partnerWork: workHealth.decision,
    partnerAmount: healthRates.high,
  };
  assert.equal(universal(c)?.amount, 1096.77);
  const carer = { ...a, caring: "Yes", carerAward: unpaidCarer };
  assert.equal(universal(carer)?.carer, 0);
  assert.equal(
    universal({
      ...carer,
      household: "With a partner",
      partnerAge: "No",
      healthWork: "No",
      partnerWork: workHealth.decision,
      partnerAmount: healthRates.low,
    })?.carer,
    209.34,
  );
});
