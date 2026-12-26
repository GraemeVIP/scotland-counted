import test from "node:test";
import assert from "node:assert/strict";
import {
  type Answers,
  AGE,
  HOME,
  optionalFields,
  questionsFor,
  revised,
  universal,
  workHealth,
} from "./check.ts";
import { blank } from "./questions.ts";
import { checkCards } from "./results.ts";

const jobLost = "Lost a job or stopped work";
const a = {
  ...blank,
  age: AGE.no,
  household: "Alone",
  ownBand: "At least one aged 25 or over",
  workAge: "At least one aged 25 or over",
  healthWork: workHealth.no,
  children: "0",
  uc: "No",
  workSimple: "Yes",
  pay: "300",
  savings: "0",
  renting: HOME.owner,
};
const hasJsa = (answers: Answers) =>
  checkCards(answers, false, []).some((c) => c.key === "jsa");

test("Final wages: the real £300 journey exposes and retains the optional answer", () => {
  for (const mode of ["Full check", "Quick check"]) {
    const lost = revised(
      { ...a, mode, estimatedPay: true },
      "circumstance",
      jobLost,
    );
    assert.ok(optionalFields(lost).includes("jobSearch"));
    assert.ok(!questionsFor(lost).includes("jobSearch"));
    assert.equal(hasJsa(lost), false);
    const yes = revised(lost, "jobSearch", "Yes");
    assert.equal(hasJsa(yes), true);
    assert.equal(universal(yes)?.amount, 259.9);
    for (const answer of ["No", "Not sure", ""])
      assert.equal(hasJsa(revised(yes, "jobSearch", answer)), false);
    const changed = revised(yes, "circumstance", "No recent change");
    assert.equal(changed.jobSearch, "");
    assert.equal(hasJsa(changed), false);
  }
});
test("Illness and under-18 routes stay protected. Zero wages ask only once", () => {
  for (const patch of [
    { healthWork: workHealth.pending },
    { healthWork: workHealth.unsure },
    { ownBand: "Under 18" },
  ]) {
    const lost = revised({ ...a, ...patch }, "circumstance", jobLost);
    assert.ok(!optionalFields(lost).includes("jobSearch"));
    assert.equal(hasJsa({ ...lost, jobSearch: "Yes" }), false);
  }
  const zero = revised({ ...a, pay: "0" }, "circumstance", jobLost);
  assert.ok(questionsFor(zero).includes("jobSearch"));
  assert.ok(!optionalFields(zero).includes("jobSearch"));
});
