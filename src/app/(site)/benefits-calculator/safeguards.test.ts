import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  type Answers,
  creditEstimate,
  guidedAnswer,
  moneyFor,
  questionsFor,
  under35RentRate,
  universal,
  unlockableFor,
  unpaidCarer,
} from "./check.ts";
import { blank, example } from "./questions.ts";
import { childInfo, componentFor, hourlyPay } from "./plain.ts";
import { checkCards } from "./results.ts";
import { linkAction } from "./navigation.ts";
import { rentAreas } from "../../../lib/data/rentAreas.ts";

const renter: Answers = {
  ...blank,
  age: AGE.no,
  household: "Alone",
  under35: true,
  ownBand: "At least one aged 25 or over",
  workAge: "At least one aged 25 or over",
  workSimple: "Yes",
  pay: "0",
  savings: "0",
  uc: "No",
  children: "0",
  renting: HOME.private,
  housing: "695",
  rentEstimate: true,
  disability: "Yes",
  component: "Yes",
  awardName: "Adult Disability Payment",
};
const pensioner: Answers = {
  ...example,
  ownSavingsAge: "later",
  credit: "No",
  guarantee: "",
  simple: "Yes",
  savings: "0",
  reduction: "No",
  pension: "250",
  frequency: "week",
  pensions: [{ kind: "State Pension", amount: "250", period: "week" }],
  help: "No",
  careEvidence: undefined,
  caring: "Yes",
  carerAward: "No",
  carerQualifies: "Yes",
  carerPay: "0",
  outsideCarer: "No",
};
function step(a: Answers, key: string) {
  return unlockableFor(a, 1311.21).find((s) => s.key === key);
}
function card(a: Answers, key: string) {
  return checkCards(a, false, moneyFor(a)).find((c) => c.key === key);
}
test("Same-tab menu, logo, footer and keyboard exits warn, in-page links and new tabs preserve the check", () => {
  const current = "http://localhost:3196/benefits-calculator#edit";
  const click = {
    button: 0,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    defaultPrevented: false,
  };
  const what = (
    href: string,
    target = "",
    options: Partial<typeof click> = {},
    download = false,
  ) => linkAction(current, href, target, { ...click, ...options }, download);
  for (const url of [
    "/",
    "/benefits",
    "/privacy",
    "/areas/glasgow-city#bills",
    "https://www.gov.uk/",
  ])
    assert.equal(what(url), "ask");
  for (const url of ["#compare", "#checklist", "/benefits-calculator#edit"])
    assert.equal(what(url), "pass");
  for (const extra of [
    { ctrlKey: true },
    { button: 1 },
    { metaKey: true },
    { shiftKey: true },
    { altKey: true },
    { defaultPrevented: true },
  ])
    assert.equal(what("/", "", extra), "pass");
  assert.equal(what("/", "_blank"), "pass");
  assert.equal(what("/file.pdf", "", {}, true), "pass");
  assert.equal(what("/", "_self"), "ask");
});
test("Phone and email links take the contact path without a leave prompt", () => {
  const click = {
    button: 0,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    shiftKey: false,
    defaultPrevented: false,
  };
  for (const href of [
    "tel:08000281456",
    "TEL:+441410000000",
    "mailto:help@example.org?subject=Hello",
  ])
    assert.equal(
      linkAction(
        "https://example.org/benefits-calculator",
        href,
        "",
        click,
        false,
      ),
      "contact",
    );
});
test("Qualifying disability components default to one bedroom, mobility only does not", () => {
  for (const awardName of [
    "Adult Disability Payment",
    "Personal Independence Payment (PIP)",
    "Disability Living Allowance (DLA)",
    "Scottish Adult Disability Living Allowance",
    "Armed Forces Independence Payment",
  ]) {
    const part = awardName.includes("Allowance")
      ? "Middle or highest care rate"
      : "Daily living (with or without mobility)";
    const a = {
      ...renter,
      awardName,
      component: componentFor(awardName, part),
    };
    assert.equal(under35RentRate(a), "one", awardName);
    if (awardName !== "Armed Forces Independence Payment") {
      assert.equal(
        under35RentRate({
          ...a,
          component: componentFor(awardName, "Mobility only"),
        }),
        "shared",
      );
      assert.equal(
        under35RentRate({
          ...a,
          component: componentFor(awardName, "Not sure"),
        }),
        "check",
      );
    }
  }
  assert.equal(under35RentRate({ ...renter, under35: false }), null);
  assert.equal(under35RentRate({ ...renter, children: "1" }), null);
});
test("Editing the component in either direction discards a stale estimate, not confirmed rent", () => {
  for (const component of ["Yes", "No"]) {
    const changed = guidedAnswer(
      { ...renter, component },
      "disability",
      "Yes",
      {
        awardName: renter.awardName,
        component: component === "No" ? "Yes" : "No",
      },
    );
    assert.equal(changed.housing, "");
    assert.equal(changed.rentEstimate, undefined);
    assert.equal(universal(changed), null);
  }
  const confirmed = guidedAnswer(
    { ...renter, rentEstimate: false },
    "disability",
    "Yes",
    { awardName: renter.awardName, component: "No" },
  );
  assert.equal(confirmed.housing, "695");
});
test("Greater Glasgow rent and an edit from 12 to 15 hours change the monthly example only", () => {
  const [shared, one] = rentAreas.find(
    (r) => r.area === "Greater Glasgow",
  )!.cap;
  for (const [hours, housing, expected] of [
    ["12", one, 748.1],
    ["15", one, 655.15],
    ["15", shared, 410.15],
  ] as const) {
    const pay = hourlyPay("13", hours, "S1257L")!.monthly;
    const edited = guidedAnswer(
      { ...renter, housing: String(housing) },
      "pay",
      String(pay),
      { estimatedPay: true },
    );
    assert.equal(universal(edited)?.amount, expected);
    assert.deepEqual(moneyFor(edited), []);
  }
});
test("A future disability award is a condition of the full Council Tax figure, not a reason to delay applying", () => {
  const a = {
    ...pensioner,
    pension: "300",
    pensions: [
      { kind: "State Pension", period: "week" as const, amount: "300" },
    ],
    help: example.help,
    careEvidence: example.careEvidence,
    caring: "No",
  };
  const ctr = step(a, "ctr")!;
  assert.equal(ctr.yearly, 983.41);
  assert.match(ctr.opensAfter!, /Guarantee Credit after a disability award/);
  assert.match(ctr.note, /council now/);
  assert.match(ctr.note, /Without that we work out £524\.55 a year/);
  const unsure = step({ ...a, carerPaid: "Not sure" }, "ctr")!;
  assert.equal(unsure.yearly, 524.55);
  assert.equal(unsure.opensAfter, null);
  assert.equal(
    step({ ...a, credit: "Yes", guarantee: "Yes" }, "ctr")?.opensAfter,
    null,
  );
});
test("Only children in the relevant Scottish cohorts or a pregnancy prompt Best Start support", () => {
  function family(birth: string, now = "2026-12-23", circumstance = "") {
    const c = childInfo(birth, "Yes", now)!;
    const a = guidedAnswer(
      { ...renter, people: ["Children or young people"], circumstance },
      "children",
      "1",
      {
        childSummary: "One",
        young: c.under16 ? "1" : "0",
        first: c.older ? "Yes" : "No",
        bestStart: c.bestStart,
        bestFoods: c.bestFoods,
      },
    );
    return card(a, "family")?.title;
  }
  assert.equal(family("2009-01-01"), undefined);
  assert.match(
    family("2009-01-01", "2026-12-23", "Expecting a baby")!,
    /Foods/,
  );
  assert.equal(family("2021-02-28"), undefined);
  assert.equal(family("2021-03-01", "2027-02-28"), "Best Start Grant");
  assert.equal(family("2022-02-28", "2027-03-01"), undefined);
  assert.equal(family("2022-03-01", "2028-02-29"), "Best Start Grant");
  assert.equal(family("2023-12-23"), "Best Start Grant");
  assert.match(family("2023-12-24")!, /Foods/);
});
test("Jobseekers who confirm availability see New Style JSA", () => {
  const applicant = { ...renter, healthWork: "No", jobSearch: "Yes" };
  assert.ok(card(applicant, "jsa"));
  assert.ok(
    card(
      { ...applicant, pay: "500", circumstance: "Lost a job or stopped work" },
      "jsa",
    ),
  );
  for (const pay of ["", "Skipped", "Not sure", "1"])
    assert.equal(card({ ...renter, pay }, "jsa"), undefined);
  assert.equal(card({ ...renter, ownBand: "Under 18" }, "jsa"), undefined);
  assert.equal(card({ ...pensioner, pay: "0" }, "jsa"), undefined);
});
test("£250 State Pension and no award gives only a conditional £36.15 a week, never another £48.15 on top", () => {
  assert.ok(questionsFor(pensioner).includes("outsideCarer"));
  assert.equal(creditEstimate(pensioner)?.amount, 0);
  assert.deepEqual(moneyFor(pensioner), []);
  assert.equal(step(pensioner, "carer")?.weekly, 36.15);
  assert.equal(step(pensioner, "carer")?.yearly, 1879.8);
  // £250 is under the £256 council tax level, so full help doesn't need the award.
  assert.equal(step(pensioner, "ctr")!.opensAfter, null);
  const awarded = { ...pensioner, carerAward: unpaidCarer };
  assert.equal(creditEstimate(awarded)?.amount, 36.15);
  assert.equal(step(awarded, "carer"), undefined);
  const onCredit = {
    ...pensioner,
    credit: "Yes",
    guarantee: "Yes",
    pensions: undefined,
    pension: "",
  };
  assert.match(card(onCredit, "carer")!.badge, /£48.15.*£0/);
  assert.equal(step(onCredit, "carer"), undefined);
  for (const patch of [
    { carerPay: "Skipped" },
    { carerPay: "205" },
    { outsideCarer: "Yes" },
    { outsideCarer: "Not sure" },
    { outsideCarer: "" },
    { carerQualifies: "Not sure" },
    { caring: "No" },
  ]) {
    assert.equal(step({ ...pensioner, ...patch }, "carer"), undefined);
  }
});
test("Only State Pension offsets a new carer payment. No duplicate Pension Credit when disability is also awarded", () => {
  const a = {
    ...pensioner,
    pensions: [
      { kind: "State Pension", amount: "280", period: "four" as const },
      { kind: "Workplace pension", amount: "180", period: "week" as const },
    ],
  };
  assert.equal(step(a, "carer")?.weekly, 19.7);
  assert.match(step(a, "carer")!.note, /16.45/);
  assert.equal(
    step(
      {
        ...pensioner,
        pensions: [{ kind: "Private pension", amount: "250", period: "week" }],
      },
      "carer",
    ),
    undefined,
  );
  const both = {
    ...pensioner,
    help: example.help,
    careEvidence: example.careEvidence,
  };
  assert.equal(step(both, "sda")?.weekly, 74.05);
  assert.equal(step(both, "carer")?.weekly, 48.15);
  assert.match(step(both, "carer")!.opensAfter!, /both/);
  assert.equal(step(both, "ctr")!.opensAfter, null);
});
test("A partner's State Pension cannot be used to assume a £0 award for the other partner", () => {
  const couple: Answers = {
    ...pensioner,
    household: "With a partner",
    partnerAge: "Yes",
    partnerSavingsAge: "later",
    pension: "365",
    pensions: [
      { kind: "First person · State Pension", amount: "40", period: "week" },
      { kind: "Partner · State Pension", amount: "325", period: "week" },
    ],
  };
  // £365 plus £46.45 is 5p above the new £411.40 minimum.
  assert.equal(step(couple, "carer"), undefined);
  const lower = {
    ...couple,
    pension: "364",
    pensions: [couple.pensions![0], { ...couple.pensions![1], amount: "324" }],
  };
  assert.equal(step(lower, "carer")?.weekly, 0.95);
  assert.equal(
    step(
      { ...couple, partnerCarer: "Eligible care", sameCare: "Yes" },
      "carer",
    ),
    undefined,
  );
  assert.equal(
    step({ ...couple, caring: "No", partnerCarer: "Eligible care" }, "carer")
      ?.weekly,
    46.4,
  );
});
