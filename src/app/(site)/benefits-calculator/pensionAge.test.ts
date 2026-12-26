import { test } from "node:test";
import assert from "node:assert/strict";
import { pensionAge, ageBands, ukToday } from "./pensionAge.ts";
import { AGE, questionsFor, clean, revised } from "./check.ts";
import { blank } from "./questions.ts";
const check = (birth: string, today = "2026-12-23") =>
  pensionAge(birth.slice(8), birth.slice(5, 7), birth.slice(0, 4), today);
test("retired at 65 and the two routes at 66", () => {
  assert.deepEqual(check("1961-08-14"), {
    age: 65,
    date: "2028-08-14",
    reached: false,
  });
  assert.equal(check("1960-08-05")?.reached, true);
  assert.equal(check("1960-08-06")?.reached, false);
  assert.equal(check("1960-08-06", "2027-01-05")?.reached, false);
  assert.equal(check("1960-08-06", "2027-01-06")?.reached, true);
});
test("published DWP boundaries and month ends", () => {
  for (const [birth, date] of [
    ["1953-12-05", null],
    ["1953-12-06", "2019-03-06"],
    ["1954-10-05", "2020-09-06"],
    ["1954-10-06", "2020-10-06"],
    ["1960-04-05", "2026-04-05"],
    ["1960-04-06", "2026-05-06"],
    ["1960-07-31", "2026-11-30"],
    ["1960-12-31", "2027-09-30"],
    ["1961-01-31", "2027-11-30"],
    ["1961-03-05", "2028-02-05"],
    ["1961-03-06", "2028-03-06"],
    ["1977-04-05", "2044-04-05"],
    ["1977-04-06", "2044-05-06"],
    ["1978-04-05", "2046-03-06"],
    ["1978-04-06", "2046-04-06"],
  ] as const)
    assert.equal(check(birth)?.date, date, birth);
  assert.equal(ukToday(new Date("2026-07-02T23:01Z")), "2026-07-03");
});
test("validate calendar dates and use the 75th birthday", () => {
  for (const bad of [
    "1961-02-29",
    "2027-03-02",
    "2000-13-01",
    "1961-00-10",
    "2001-04-31",
    "",
  ])
    assert.equal(check(bad), null);
  assert.ok(check("1960-02-29"));
  assert.equal(ageBands(check("1951-12-23")!, false).value, AGE.over75);
  assert.equal(ageBands(check("1951-12-24")!, false).value, AGE.under75);
});
test("only age categories are retained, including for partners", () => {
  const person = ageBands(check("1961-08-14")!, false);
  const a = clean({
    ...blank,
    age: person.value,
    access: person.travel,
    ownBand: person.work,
    household: "Alone",
  });
  assert.equal(a.access, "60 or over");
  assert.equal(a.workAge, "At least one aged 25 or over");
  assert.ok(!questionsFor(a).includes("workAge"));
  assert.ok(!JSON.stringify(a).includes("1961"));
  const b = revised(a, "household", "With a partner");
  const partner = ageBands(check("1958-12-23")!, true);
  const joint = clean({
    ...b,
    partnerAge: partner.value,
    partnerBand: partner.work,
  });
  assert.equal(joint.partnerAge, "Yes");
  assert.ok(!questionsFor(joint).includes("workSimple"));
  assert.equal(revised(joint, "household", "Alone").partnerBand, undefined);
});
