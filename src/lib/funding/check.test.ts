import { strict as assert } from "node:assert";
import test from "node:test";
import { fundingAdvice, type Answers } from "./check.ts";

const example: Answers = { tenure: "owner", household: "benefit", job: "pump", home: "yes", started: "no", heating: "oil", glass: "single" };
const advice = (input: Partial<Answers>) => fundingAdvice({ ...example, ...input }).tips.join(" ");

test("a home check is still needed and the rural rate is not promised", () => {
  assert.match(advice({}), /Warmworks still/);
  assert.match(advice({}), /£9,000/);
  assert.match(advice({ home: "no" }), /rule out/);
  assert.match(advice({ home: "unsure" }), /don’t know/);
  assert.match(advice({ home: "no", household: "medical" }), /six month rule/);
});

test("tenants, second homes and work already started do not get owner grant estimates", () => {
  for (const tenure of ["social", "rent", "other"] as const) assert.doesNotMatch(advice({ tenure }), /£7,500|£9,000/);
  assert.match(advice({ tenure: "rent" }), /landlord/);
  assert.doesNotMatch(advice({ started: "yes" }), /£7,500/);
  assert.equal(fundingAdvice({ ...example, heating: "none", household: "older" }).urgent, true);
});

test("existing heat pumps and windows get the right limits", () => {
  assert.match(advice({ heating: "pump" }), /won’t give/);
  assert.match(advice({ job: "windows" }), /loan of up to £8,000/);
  assert.doesNotMatch(advice({ job: "windows", glass: "other" }), /£8,000/);
  assert.match(advice({ job: "solar" }), /won’t fund/);
});
