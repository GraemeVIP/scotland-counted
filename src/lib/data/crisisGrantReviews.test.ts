import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { crisisGrantCouncils } from "./crisisGrants.ts";
import {
  changedShare,
  comparableReviewCouncils,
  councilReviewHistory,
  crisisReviewCouncils as rows,
  crisisReviewsScotland as scotland,
  ombudsmanHistory,
} from "./crisisGrantReviews.ts";

const sum = (key: "reviews" | "changed" | "late" | "ombudsmanChanged" | "ombudsmanDecided") =>
  rows.reduce((total, row) => total + row[key], 0);
const near = (a: number, b: number, by: number) => assert.ok(Math.abs(a - b) <= by, `${a} is not within ${by} of ${b}`);

describe("Crisis Grant reviews", () => {
  it("adds up to the published Scotland totals", () => {
    assert.equal(rows.length, 32);
    assert.equal(new Set(rows.map((row) => row.slug)).size, 32);
    // Each council is rounded to the nearest five, so 32 rows can drift.
    near(sum("reviews"), scotland.reviews, 40);
    near(sum("changed"), scotland.changed, 60);
    near(sum("late"), scotland.late, 40);
    assert.equal(sum("ombudsmanChanged"), scotland.ombudsmanChanged);
    assert.equal(sum("ombudsmanDecided"), scotland.ombudsmanDecided);
  });

  it("keeps the headline shares honest", () => {
    assert.equal(scotland.reviews - scotland.notRevised, scotland.changed);
    assert.equal(Math.round((scotland.changed / scotland.reviews) * 100), scotland.changedPct);
    assert.equal(Math.round((scotland.ombudsmanChanged / scotland.ombudsmanDecided) * 100), scotland.ombudsmanPct);
    assert.equal(ombudsmanHistory.at(-1)?.pct, scotland.ombudsmanPct);
    const shares = councilReviewHistory.map((row) => Math.round((1 - row.notRevised / row.reviews) * 100));
    assert.deepEqual(shares, [38, 32, 35, 37, 36]);
  });

  it("only compares councils with 100 or more reviews", () => {
    assert.equal(comparableReviewCouncils.length, 16);
    assert.equal(comparableReviewCouncils[0].council, "Renfrewshire");
    assert.equal(changedShare(comparableReviewCouncils[0]), 91);
    assert.equal(changedShare(comparableReviewCouncils[15]), 7);
  });

  it("matches the file people can download", () => {
    const csv = readFileSync("public/data/scottish-crisis-grant-reviews-by-council-2025-26.csv", "utf8").trim().split("\n");
    assert.equal(csv.length, 33);
    for (const row of rows) {
      const line = csv.find((text) => text.replaceAll('"', "").startsWith(`${row.council},`));
      assert.ok(line, `${row.council} is missing`);
      assert.ok(line.includes(`${row.reviews},`) && line.includes(`${row.changed},`), line);
    }
  });
});

describe("Crisis Grant decision speed", () => {
  it("uses the next working day column of Table 18 for the councils once read from the wrong one", () => {
    const official = { Falkirk: 98, Fife: 100, "Glasgow City": 95, Highland: 97, Inverclyde: 100, Moray: 99, "Na h-Eileanan Siar": 95 };
    for (const [council, pct] of Object.entries(official)) {
      assert.equal(crisisGrantCouncils.find((row) => row.council === council)?.processedByNextWorkingDay, pct, council);
    }
    assert.equal(crisisGrantCouncils.filter((row) => row.processedByNextWorkingDay === 100).length, 9);
  });
});
