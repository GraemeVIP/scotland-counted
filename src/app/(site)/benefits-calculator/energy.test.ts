import test from "node:test";
import assert from "node:assert/strict";
import { example } from "./questions.ts";
import {
  type Answers,
  clean,
  revised,
  energyQuestions,
  moneyFor,
  unlockableFor,
} from "./check.ts";
import { paidCards } from "./results.ts";
import {
  creditByCouncil,
  paymentAdvice,
  creditMethods,
  creditBalances,
  type Method,
  type Balance,
} from "../../../lib/data/energyCredit.ts";
const result = (a: Answers) => paidCards(a, false)[0];
const glasgow = { ...example, council: "glasgow-city" };
test("Same one-off payment guidance in the guide and the benefits plan for all 32 councils", () => {
  let routes = 0;
  for (const [council, local] of Object.entries(creditByCouncil)) {
    for (const creditMethod of ["", ...Object.keys(creditMethods)]) {
      for (const creditBalance of ["", ...Object.keys(creditBalances)]) {
        const a = clean({ ...example, council, creditMethod, creditBalance });
        const c = result(a);
        if (local.timing) assert.ok(c.why.includes(local.timing), council);
        for (const line of paymentAdvice(
          local,
          a.creditMethod as Method,
          a.creditBalance as Balance,
        ))
          assert.ok(c.why.includes(line), council + " " + line);
        assert.deepEqual(moneyFor(a), moneyFor(example));
        assert.deepEqual(unlockableFor(a), unlockableFor(example));
        routes++;
      }
    }
  }
  assert.equal(routes, 960);
});
test("No personal dates on unanswered, unqualified or changed bills", () => {
  for (const a of [
    { ...glasgow, november: "" },
    { ...glasgow, november: "Not responsible" },
    { ...glasgow, november: "Not sure" },
    { ...glasgow, band: "E", reduction: "No" },
    {
      ...glasgow,
      november: "Exempt",
      oldReason: "Student exemption in bands E to H",
    },
    { ...glasgow, november: "Moved home", oldBand: "B" },
  ]) {
    const c = result(a);
    assert.doesNotMatch(c.why, /January|SGEP|eligible for one|Glasgow/);
    assert.equal(c.phone, undefined);
  }
});
test("Exempt homes get the council's exemption route, never the instalment date", () => {
  const a = {
    ...glasgow,
    november: "Exempt",
    oldReason: "Everyone was a care leaver",
    sharedHome: "No",
  };
  assert.match(result(a).why, /bank transfer/);
  assert.doesNotMatch(result(a).why, /January|SGEP/);
  assert.equal(energyQuestions(a).includes("creditMethod"), false);
  const east = result({ ...a, council: "east-ayrshire" }).why;
  assert.match(east, /31 March/);
  assert.doesNotMatch(east, /15 January/);
  assert.match(
    result({ ...a, oldReason: "Student exemption in bands A to D", studentHome: "Neither of these" }).why,
    /bank transfer/,
  );
  assert.doesNotMatch(
    result({ ...a, oldReason: "Another reason or not sure" }).why,
    /bank transfer|SGEP/,
  );
});
test("Moving, changing the old council and revising an exemption clear incompatible answers", () => {
  const paid = { ...glasgow, creditMethod: "ten", creditBalance: "standard" };
  const moved = revised(paid, "november", "Moved home");
  assert.equal(moved.creditMethod, "");
  const november = clean({
    ...moved,
    oldCouncil: "east-renfrewshire",
    oldBand: "F",
    oldReduction: "Yes",
    creditMethod: "ten",
  });
  assert.match(result(november).why, /East Renfrewshire Council/);
  assert.match(result(november).why, /last Direct Debit/);
  assert.doesNotMatch(result(november).why, /Glasgow/);
  assert.equal(revised(november, "oldCouncil", "dundee-city").creditMethod, "");
  const exempt = revised(november, "oldBand", "Exempt");
  assert.equal(exempt.oldReduction, "");
  assert.equal(exempt.creditMethod, "");
  assert.equal(energyQuestions(exempt).includes("oldReason"), true);
  assert.equal(
    revised(
      { ...exempt, oldReason: "Everyone was under 18" },
      "november",
      "Same bill and reduction",
    ).oldReason,
    "",
  );
});
test("Water-only balances do not promise a cash refund and bank routes suppress unused balance choices", () => {
  const a = { ...example, creditBalance: "water" };
  assert.match(result(a).why, /water and sewerage/);
  assert.doesNotMatch(result(a).why, /will get a refund/);
  assert.match(result({ ...a, council: "west-lothian" }).why, /5 January 2027/);
  const bank = clean({
    ...a,
    council: "north-lanarkshire",
    creditMethod: "ten",
  });
  assert.equal(bank.creditBalance, "");
  assert.match(result(bank).why, /directly into/);
});

test("Student HMO and unknown status never promise Glasgow refunds in the plan", () => {
  const a = { ...glasgow, november: "Exempt", oldReason: "Student exemption in bands A to D" };
  assert.ok(energyQuestions(a).includes("studentHome"));
  for (const studentHome of ["", "I’m not sure", "An HMO or purpose-built student housing"]) {
    const card = result({...a, studentHome});
    assert.match(card.why,/HMO/);
    assert.doesNotMatch(card.why,/bank transfer|looks eligible/);
  }
  assert.equal(revised({...a, studentHome:"Neither of these"}, "oldReason", "Everyone was under 18").studentHome, "");
});
