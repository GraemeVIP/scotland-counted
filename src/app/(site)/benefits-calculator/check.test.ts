import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AGE,
  HOME,
  fundingTenure,
  HELP,
  basicCredit,
  clean,
  revised,
  energyRoute,
  moneyFor,
  questionsFor,
  stageFor,
  optionalFields,
  ratesCurrent,
  unlockableFor,
  careOptions,
  careRate,
  socialRentExample,
  guidedAnswer,
  unlockTotal,
  yearlyTotal,
  type Answers,
} from "./check.ts";

import { blank, example, QUESTIONS } from "./questions.ts";
import { universal, creditEstimate, childBenefitWeekly } from "./check.ts";
import { claimCards, checkCards, paidCards, monthlyEstimate } from "./results.ts";
const base: Answers = {
  ...blank,
  children: "0",
  november: "Same bill and reduction",
  council: "north-ayrshire",
  age: AGE.under75,
  household: "Alone",
  help: "No",
  disability: "",
  carerPaid: "",
  caring: "No",
  credit: "No",
  guarantee: "",
  simple: "",
  pension: "",
  frequency: "week",
  savings: "",
  renting: HOME.owner,
  liable: "Yes",
  band: "B",
  reduction: "Yes",
  discount: "Yes",
};
const helped = { help: HELP.either, disability: "No", carerPaid: "No" };
const onCredit = { credit: "Yes", guarantee: "Yes" };
const run = (a: Partial<Answers>, charge = 1000) =>
  moneyFor({ ...base, ...a }, charge);
const keys = (a: Partial<Answers>) => run(a).map((l) => l.key);

test("2026/27 single guarantee, savings steps and income boundary", () => {
  for (const [weekly, capital, amount] of [
    [200, 0, 38],
    [200, 10000, 38],
    [200, 10000.01, 37],
    [200, 10500, 37],
    [200, 10501, 36],
    [237, 0, 1],
    [238, 0, 0],
    [250, 0, 0],
  ])
    assert.equal(basicCredit(weekly, capital, "week").amount, amount);
  assert.equal(basicCredit(800, 0, "four").amount, 38);
  assert.equal(basicCredit(1040, 0, "month").amount, 0);
});

test("DWP worked example: Joyce, £184.90 pension with the severe disability extra", () => {
  assert.equal(basicCredit(184.9, 0, "week", 86.05).amount, 139.15);
});

test("exempt homes keep their own payment advice", () => {
  const a = clean({ ...base, liable: "No", november: "Exempt" });
  assert.equal(a.band, "");
  assert.equal(energyRoute(a), "exempt");
  assert.match(paidCards(a, false)[0].why, /exempt/);
});
test("November and current Council Tax status are independent", () => {
  for (const [band, reduction, expected] of [
    ["D", "No", "credit"],
    ["H", "Yes", "credit"],
    ["E", "No", "check"],
  ]) {
    assert.equal(energyRoute({ ...base, band, reduction }), expected);
    assert.equal(
      energyRoute({
        ...base,
        november: "Different bill",
        oldBand: band,
        oldReduction: reduction,
      }),
      expected,
    );
  }
  assert.equal(energyRoute({ ...base, liable: "No" }), "check");
});
test("an unassessed need and unknown Guarantee Credit never generate cash", () => {
  assert.deepEqual(keys({ ...helped, ...onCredit }), []);
  assert.deepEqual(keys({ ...helped, ...onCredit, guarantee: "Not sure" }), []);
  assert.equal(yearlyTotal(moneyFor(example, 1311.21)), 0);
  assert.ok(checkCards(example, true, []).some((c) => c.key === "nhs"));
});
const single = {
  ...base,
  simple: "Yes",
  pension: "260",
  savings: "0",
  disability: "Yes",
  carerPaid: "No",
};
test("no severe disability addition for mobility alone, uncertain components or carers", () => {
  for (const component of ["No", "Not sure", ""])
    assert.deepEqual(keys({ ...single, component }), []);
  for (const carerPaid of ["Yes", "Not sure"])
    assert.deepEqual(keys({ ...single, component: "Yes", carerPaid }), []);
  assert.equal(creditEstimate({ ...single, component: "Yes" })?.amount, 64.05);
  assert.deepEqual(
    keys({ ...single, component: "No", discount: "Yes", reduction: "No" }),
    [],
  );
});
test("two pensioners, mixed ages and changes to earlier answers", () => {
  const joint = {
    ...single,
    household: "With a partner",
    pension: "300",
    partnerAge: "Yes",
    component: "Yes",
  };
  assert.equal(creditEstimate(clean(joint))?.amount, 63.25);
  assert.equal(clean(joint).component, "Yes");
  for (const partnerAge of ["No", "Not sure", ""]) {
    const changed = clean({ ...joint, partnerAge });
    assert.equal(changed.pension, "");
    assert.equal(creditEstimate(changed), null);
  }
  assert.equal(clean({ ...single, age: AGE.no }).pension, "");
  assert.equal(creditEstimate({ ...single, savings: "Skipped" }), null);
  assert.ok(questionsFor({ ...base, help: "No" }).includes("disability"));
});
test("discount is based on current band only and no double counting", () => {
  assert.equal(yearlyTotal(run({ reduction: "No", discount: "No" })), 250);
  assert.equal(yearlyTotal(run({ reduction: "Not sure", discount: "No" })), 0);
  assert.equal(
    yearlyTotal(run({ ...onCredit, reduction: "No", discount: "Yes" })),
    0,
  );
  const a = {
    ...base,
    ...onCredit,
    renting: HOME.private,
    hb: "No",
    rentEligible: "120",
  };
  assert.equal(yearlyTotal(moneyFor(a)), 6240);
  assert.equal(yearlyTotal(moneyFor({ ...a, hb: "Yes" })), 0);
});
const work = {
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
};
test("working age allowances and taper", () => {
  assert.equal(universal(work)?.amount, 424.9);
  assert.equal(universal({ ...work, workAge: "All under 25" })?.amount, 338.58);
  assert.equal(
    universal({ ...work, household: "With a partner", partnerAge: "No" })
      ?.amount,
    666.97,
  );
  assert.equal(
    universal({ ...work, household: "With a partner", partnerAge: "Yes" }),
    null,
  );
  assert.equal(universal(work, 500)?.amount, 149.9);
  assert.equal(universal({ ...work, pay: "Skipped" }), null);
  assert.equal(universal({ ...work, savings: "Skipped" }), null);
  assert.equal(universal({ ...work, savings: "6000.01" })?.capital, 4.35);
  assert.equal(universal({ ...work, savings: "16000" })?.capital, 174);
  assert.equal(universal({ ...work, savings: "16001" }), null);
  assert.deepEqual(moneyFor({ ...work, uc: "Yes" }), []);
});
test("family amounts, childcare limits and possible cap", () => {
  const family = {
    ...work,
    careCount: "Two or more",
    children: "3",
    young: "2",
    first: "Yes",
    childcare: "0",
    pay: "1000",
  };
  assert.equal(childBenefitWeekly(3), 62.85);
  assert.equal(universal(family)?.children, 959.76);
  assert.equal(universal(family)?.allowance, 710);
  assert.equal(
    universal({ ...family, renting: HOME.private, housing: "450" })?.allowance,
    427,
  );
  assert.equal(universal({ ...family, childcare: "3000" })?.care, 1836.16);
  assert.equal(
    universal({ ...family, children: "1", childcare: "3000" })?.care,
    1071.09,
  );
  const capped = { ...family, pay: "0", renting: HOME.private, housing: "850" };
  assert.equal(universal(capped)?.capRisk, true);
  assert.deepEqual(moneyFor(capped), []);
  assert.equal(universal({ ...family, first: "Not sure" }), null);
  assert.equal(clean({ ...family, children: "1" }).young, "");
});
test("quick checks retain the same supported money inputs and map all result cards", () => {
  for (const a of [
    example,
    single,
    work,
    {
      ...work,
      children: "2",
      young: "1",
      first: "Yes",
      childcare: "0",
      urgent: "No",
      council: "north-ayrshire",
    },
  ]) {
    const quick = clean({ ...a, mode: "Quick check" });
    const full = clean({...a,mode:"Full check"});
    assert.equal(quick.pension, full.pension);
    assert.equal(quick.pay, full.pay);
    assert.equal(quick.savings, full.savings);
    assert.deepEqual(moneyFor(quick,1311.21),moneyFor(full,1311.21));
    const links = moneyFor(a, 1311.21);
    const cards = [
      ...claimCards(a, true, links),
      ...checkCards(a, true, links),
      ...paidCards(a, true),
    ];
    assert.equal(new Set(cards.map((c) => c.key)).size, cards.length);
    for (const c of cards) assert.match(c.url, /^(https:\/\/|\/)/);
  }
});
test("rates expire at UK midnight", () => {
  assert.ok(ratesCurrent(new Date("2027-04-04T22:59:59Z")));
  assert.ok(!ratesCurrent(new Date("2027-04-04T23:00:00Z")));
});

test("combined finances must be entered again after adding a partner", () => {
  const next = revised(single, "household", "With a partner");
  assert.equal(next.pension + next.savings + next.credit, "");
});
test("childcare limit uses children receiving care", () => {
  const family = { ...work, children: "3", first: "No", childcare: "3000" };
  assert.equal(universal({ ...family, careCount: "One" })?.care, 1071.09);
  assert.equal(universal({ ...family, careCount: "Not sure" }), null);
});

import {
  councilTaxByBand,
  BAND_LETTERS,
} from "../../../lib/data/councilTax.ts";
import { councils } from "../../../lib/data/councils.ts";
import { grant } from "./results.ts";
test("1,024 council, band and award combinations preserve entitlement boundaries", () => {
  let tested = 0;
  for (const { slug } of councils)
    for (const band of BAND_LETTERS) {
      const bill = councilTaxByBand[slug][band];
      assert.ok(bill > 0, slug + " " + band);
      for (const discount of ["Yes", "No"])
        for (const reduction of ["Yes", "No"]) {
          const a = {
            ...base,
            band,
            council: slug,
            discount,
            reduction,
            simple: "Yes",
            pension: "200",
            savings: "10001",
          };
          const links = moneyFor(a, bill);
          const pennies = Math.round(bill * 100);
          const saving =
            discount === "No" && reduction === "No"
              ? Math.round(pennies / 4)
              : 0;
          assert.equal(Math.round(yearlyTotal(links) * 100), 192400 + saving);
          assert.equal(
            energyRoute(a) === "credit",
            band <= "D" || reduction === "Yes",
          );
          assert.ok(grant(a)?.url);
          assert.equal(
            checkCards(a, false, links).some((c) => c.key === "ctr"),
            reduction === "No",
          );
          const extra = unlockableFor(a, bill).find((u) => u.key === "ctr");
          const remaining =
            reduction === "Yes" ? 0 : pennies - Math.round(pennies / 4);
          assert.equal(Math.round((extra?.yearly ?? 0) * 100), remaining);
          assert.ok(saving + remaining <= pennies);
          tested++;
        }
    }
  assert.equal(tested, 1024);
});
test("Glasgow example and change to wages", () => {
  const parent = {
    ...work,
    council: "glasgow-city",
    pay: "1200",
    savings: "3000",
    children: "1",
    young: "1",
    first: "No",
    childcare: "100",
    scp: "None",
    november: "Exempt",
  };
  assert.equal(universal(parent)?.amount, 544.34);
  assert.equal(universal(parent, 1500)?.amount, 379.34);
  assert.equal(yearlyTotal(moneyFor(parent)), 6532.08);
  assert.match(
    checkCards(parent, false, moneyFor(parent)).find((c) => c.key === "scp")!
      .badge,
    /112.80/,
  );
  assert.ok(paidCards(parent, false).some((c) => c.key === "energy"));
});

import { rentAreas } from "../../../lib/data/rentAreas.ts";
test("Scottish private rent lookup covers the 18 areas and all bedroom sizes", () => {
  assert.equal(rentAreas.length, 18);
  assert.deepEqual(
    rentAreas.find((r) => r.area === "Greater Glasgow")?.cap,
    [450, 695, 850, 970, 1800],
  );
  for (const r of rentAreas) {
    assert.equal(r.cap.length, 5);
    assert.ok(r.cap.every((n) => Number.isFinite(n) && n > 0));
  }
});

test("pensioners who are the only adult can still have dependants", () => {
  const qs = questionsFor({ ...base, household: "Alone", age: AGE.over75 });
  assert.ok(qs.includes("children"));
  const grandparent = clean({ ...single, children: "1", young: "1" });
  assert.ok(questionsFor(grandparent).includes("scp"));
  assert.equal(creditEstimate(grandparent), null);
  assert.equal(grandparent.pension, "");
  const workingQs = questionsFor({ ...base, household: "Alone", age: AGE.no });
  assert.equal(workingQs.includes("children"), true);
});

test("unlockableFor shows the £8,463 chain separately from confirmed estimates", () => {
  const steps = unlockableFor(example, 1311.21);
  assert.deepEqual(
    steps.map((s) => s.key),
    ["padp", "sda"],
  );
  assert.equal(unlockTotal(steps), 8463);
  assert.equal(yearlyTotal(moneyFor(example, 1311.21)), 0);
});

test("North Ayrshire Band B is split once between the two totals", () => {
  const a = { ...example, help: "No", discount: "No", reduction: "No" };
  assert.equal(yearlyTotal(moneyFor(a, 1311.21)), 327.8);
  const extra = unlockableFor(a, 1311.21);
  assert.equal(unlockTotal(extra), 983.41);
  assert.equal(extra[0].opensAfter, null);
  assert.match(extra[0].note, /council now/i);
});
test("a disability application requires an explicit carer answer and confirmed Guarantee Credit", () => {
  assert.ok(questionsFor(example).includes("carerPaid"));
  for (const carerPaid of ["Yes", "No", "Not sure", ""])
    for (const guarantee of ["No", "Yes", "Not sure", ""]) {
      const a = clean({ ...example, carerPaid, guarantee });
      assert.equal(a.carerPaid, carerPaid);
      assert.equal(
        unlockableFor(a).some((x) => x.key === "sda"),
        carerPaid === "No" && guarantee === "Yes",
      );
    }
  assert.equal(
    unlockableFor({ ...single, ...helped }).some((x) => x.key === "sda"),
    false,
  );
});
test("partial, unknown and existing Scottish Child Payment claims never imply all children are unpaid", () => {
  for (const scp of ["All", "Some", "Not sure", "", "None"]) {
    const a = { ...work, uc: "Yes", young: "2", children: "2", scp };
    const extra = unlockableFor(a).find((x) => x.key === "scp");
    const card = checkCards(a, false, []).find((x) => x.key === "scp");
    assert.equal(extra?.weekly, scp === "None" ? 56.4 : undefined);
    assert.equal(Boolean(card?.badge.includes("£")), scp === "None");
    assert.equal(revised(a, "young", "1").scp, "");
  }
});
test("five fixed stages and optional checks stay independent", () => {
  for (const a of [
    example,
    work,
    {
      ...work,
      children: "2",
      young: "2",
      caring: "Yes",
      renting: HOME.private,
      childcare: "200",
    },
    { ...example, household: "With a partner", partnerAge: "Yes" },
  ]) {
    const q = questionsFor(a);
    const stages = q.map(stageFor);
    assert.deepEqual([...new Set(stages)], [1, 2, 3, 4, 5]);
    assert.deepEqual(stages, stages.slice().sort());
    assert.ok(!q.some((k) => optionalFields(a).includes(k)));
  }
  const edited = clean({
    ...work,
    november: "Different bill",
    oldBand: "B",
    oldReduction: "No",
    access: "60 or over",
    circumstance: "Retirement",
  });
  assert.equal(energyRoute(edited), "credit");
  assert.ok(checkCards(edited, false, []).some((c) => c.key === "bus"));
  assert.ok(checkCards(edited, false, []).some((c) => c.key === "retire"));
  assert.equal(revised(edited, "november", "Exempt").oldBand, "");
  assert.ok(paidCards(work, false).some((c) => c.key === "energy"));
});
test("couples and new renters get the correct prompts and UC safeguards", () => {
  for (const other of [true, false]) {
    assert.match(QUESTIONS.liable.hint!(other), /partner/);
    assert.match(QUESTIONS.housing.hint!(other), /eligible/);
    assert.match(QUESTIONS.housing.hint!(other), /rent limit/);
    assert.match(QUESTIONS.pay.hint!(other), /assessment period/);
    assert.match(
      QUESTIONS.workSimple.title(other),
      /apply to (you|them) or a partner/,
    );
  }
  const renter = { ...work, uc: "No", renting: HOME.private, housing: "695" };
  assert.ok(questionsFor(renter).includes("housing"));
  assert.equal(universal(renter)?.rent, 695);
  for (const workSimple of ["No", "Not sure"]) {
    const complex = clean({ ...renter, workSimple, uc: "Yes" });
    assert.equal(universal(complex), null);
    assert.ok(checkCards(complex, false, []).some((c) => c.key === "uc-check"));
  }
});

test("relative and personal checks use the right wording for care and earnings", () => {
  assert.match(QUESTIONS.carerPaid.title(true), /looking after them/);
  assert.match(QUESTIONS.carerPaid.title(false), /looking after you/);
  assert.match(QUESTIONS.pay.hint!(true), /for them and any partner/);
  for (const q of Object.values(QUESTIONS)) {
    assert.doesNotMatch(
      q.title(true) + " " + (q.hint?.(true) ?? ""),
      /\[\w+\]|\b(?:after|for|to) they\b/,
    );
  }
});

test("actions can start now even if Pension Credit is pending", () => {
  const a = {
    ...base,
    pension: "200",
    simple: "Yes",
    savings: "0",
    reduction: "No",
    renting: HOME.private,
    hb: "No",
  };
  const cards = checkCards(a, false, moneyFor(a));
  assert.match(cards.find((c) => c.key === "ctr")!.why, /straight away/);
  assert.match(cards.find((c) => c.key === "rent")!.why, /promptly/);
  assert.equal(
    unlockableFor(a, 1311.21).find((c) => c.key === "ctr")?.opensAfter,
    null,
  );
});

test("council, housing association and private tenants keep rent help even if the landlord is paid directly", () => {
  for (const renting of [HOME.council, HOME.association, HOME.private]) {
    const a = { ...work, renting, housing: "540" };
    assert.equal(
      fundingTenure(a),
      renting === HOME.private ? "rent" : "social",
    );
    assert.ok(questionsFor(a).includes("housing"));
    assert.equal(universal(a)?.rent, 540);
    assert.ok(questionsFor({ ...example, renting }).includes("hb"));
  }
});
test("owners and rent free households skip rent and only mortgages get the loan prompt", () => {
  for (const renting of [HOME.mortgage, HOME.owner, HOME.free]) {
    const a = revised(
      { ...work, renting: HOME.private, housing: "695" },
      "renting",
      renting,
    );
    assert.equal(a.housing, "");
    assert.equal(universal(a)?.rent, 0);
    assert.ok(!questionsFor(a).includes("housing"));
    assert.ok(!questionsFor({ ...example, renting }).includes("hb"));
    const cards = checkCards(a, false, []);
    assert.equal(
      cards.some((c) => c.key === "mortgage"),
      renting === HOME.mortgage,
    );
    assert.ok(!cards.some((c) => c.key === "rent"));
  }
});
test("complex housing and changes of landlord do not reuse old rent figures", () => {
  for (const renting of [HOME.shared, HOME.supported, HOME.other]) {
    const a = { ...work, renting };
    assert.equal(universal(a), null);
    assert.ok(checkCards(a, false, []).some((c) => c.key === "housing-advice"));
  }
  const changed = revised(
    { ...work, renting: HOME.private, housing: "695" },
    "renting",
    HOME.council,
  );
  assert.equal(changed.housing, "");
  assert.equal(universal(changed), null);
});

test("a single daily task, missing answers and brief night help produce advice only", () => {
  for (const careEvidence of [
    undefined,
    { day: "Most days or nights", night: "", duration: "Six months or more" },
    {
      day: careOptions.day[0],
      night: careOptions.night[0],
      duration: "Six months or more",
    },
    { day: careOptions.day[1], night: "", duration: "Not sure" },
  ]) {
    const a = { ...example, careEvidence };
    assert.equal(unlockTotal(unlockableFor(a)), 0);
    assert.equal(
      checkCards(a, false, []).find((c) => c.key === "disability")?.badge,
      "Worth checking",
    );
  }
});
test("day and night conditions are tested independently", () => {
  const duration = "Six months or more";
  assert.equal(
    careRate({
      day: careOptions.day[1],
      night: careOptions.night[0],
      duration,
    }),
    76.7,
  );
  assert.equal(
    careRate({ day: "", night: careOptions.night[1], duration }),
    76.7,
  );
  assert.equal(
    careRate({
      day: careOptions.day[2],
      night: careOptions.night[2],
      duration,
    }),
    114.6,
  );
});
test("social rent only gives a monthly example and never inflates annual estimates", () => {
  for (const renting of [HOME.council, HOME.association]) {
    const a = {
      ...work,
      renting,
      children: "1",
      young: "1",
      first: "No",
      childcare: "0",
      scp: "None",
      pay: "950",
    };
    const patch = socialRentExample(a, 650)!;
    const next = guidedAnswer(a, "housing", patch.housing, patch);
    assert.equal(universal(next)?.rent, 650);
    assert.equal(moneyFor(next).length, 0);
    assert.equal(unlockableFor(next).length, 0);
    const confirmed = guidedAnswer(next, "housing", "600");
    assert.ok(!confirmed.rentEstimate);
    assert.equal(universal(confirmed)?.rent, 600);
  }
  assert.equal(
    socialRentExample({ ...work, renting: HOME.private }, 650),
    null,
  );
});
test("every household sees one energy check and unanswered questions never imply eligibility", () => {
  for (const november of [
    "",
    "Not sure",
    "Not responsible",
    "Exempt",
    "Different bill",
    "Same bill and reduction",
  ]) {
    const cards = paidCards({ ...example, november }, false).filter(
      (c) => c.key === "energy",
    );
    assert.equal(cards.length, 1);
    if (november !== "Same bill and reduction")
      assert.doesNotMatch(cards[0].why, /answers match/);
  }
});

test("top and shared monthly estimate stays outside the annual Council Tax saving", () => {
  for (const renting of [HOME.council, HOME.association, HOME.private]) {
    const a = { ...work, renting, housing: "400", rentEstimate: true, liable: "Yes", discount: "No", reduction: "No" };
    const total = yearlyTotal(moneyFor(a, 1224));
    assert.equal(total, 306);
    const summary = monthlyEstimate(a, universal(a), total)!;
    assert.match(summary.heading, /£824.90 a month/);
    assert.match(summary.note, /Rough estimate.*left it out of the yearly total/);
  }
});

test("estimated wages, existing awards, caps, missing and zero amounts", () => {
  const a = {...work, estimatedPay:true, pay:"500"};
  assert.match(monthlyEstimate(a,universal(a),0)!.heading,/£149.90 a month/);
  const current = {...a,uc:"Yes"};
  assert.match(monthlyEstimate(current,universal(current),0)!.note,/isn’t extra money/);
  const capped = {...a,renting:HOME.council,housing:"1500",rentEstimate:true};
  assert.match(monthlyEstimate(capped,universal(capped),0)!.note,/pay and rent.*benefit cap/);
  assert.equal(monthlyEstimate(a,null,0),null);
  assert.equal(monthlyEstimate(a,universal(a,3000),0),null);
  assert.equal(monthlyEstimate(work,universal(work),0),null);
});
