import assert from "node:assert/strict";
import { test } from "node:test";
import { daysBetween, lastDay } from "./challengeDeadlines.ts";

test("working days skip weekends and Scottish bank holidays", () => {
  assert.equal(lastDay("2026-12-23", { workingDays: 20 }), "2027-01-26");
  assert.equal(lastDay("2027-02-01", { workingDays: 20 }), "2027-03-01");
});
test("a month ends on the last day of a shorter month", () => {
  assert.equal(lastDay("2027-01-31", { months: 1 }), "2027-02-28");
  assert.equal(lastDay("2028-01-31", { months: 1 }), "2028-02-29");
  assert.equal(lastDay("2026-12-01", { months: 2 }), "2027-02-01");
  assert.equal(lastDay("2026-12-31", { months: 2 }), "2027-02-28");
});
test("calendar days include every day, across the clock change", () => {
  assert.equal(lastDay("2026-12-01", { days: 31 }), "2027-01-01");
  assert.equal(lastDay("2026-12-01", { days: 42 }), "2027-01-12");
  assert.equal(lastDay("2027-03-20", { days: 31 }), "2027-04-20");
});
test("bad dates give no deadline", () => {
  assert.equal(lastDay("", { days: 31 }), null);
  assert.equal(lastDay("2027-02-31", { days: 31 }), null);
  assert.equal(daysBetween("2026-12-23", "2027-01-26"), 34);
});
test("Scottish benefit letters allow 48 hours to arrive, as in the official example", () => {
  assert.equal(lastDay("2026-03-14", { days: 42, post: 2 }), "2026-04-27");
  assert.equal(lastDay("2026-12-10", { days: 31, post: 2 }), "2027-01-12");
});
test("Crisis Grant days run from being told, with every 2026 holiday", () => {
  assert.equal(lastDay("2026-11-25", { workingDays: 20 }), "2026-12-24");
  assert.equal(lastDay("2026-07-31", { workingDays: 20 }), "2026-08-31");
});
