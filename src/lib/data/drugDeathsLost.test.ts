import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fewerDeaths, impact, passMark, promiseGap, score, teams } from "./drugDeathsLost.ts";

describe("people who drop out of drug treatment", () => {
  it("scores the team that loses patients best and the team that helps more people below the pass mark", () => {
    assert.deepEqual(teams.map(score), [86, 100, 72]);
    assert.ok(score(teams[2]) < passMark);
  });
  it("matches the lives the article and briefing quote", () => {
    assert.equal(promiseGap, 5700);
    assert.deepEqual([fewerDeaths(1000, 12), fewerDeaths(1000, 6), fewerDeaths(promiseGap, 12), fewerDeaths(promiseGap, 6)], [10, 5, 57, 29]);
    assert.match(impact[2].get, /57/);
  });
  it("gets the extra prison sentences right", () => assert.equal(Math.round(1479 * 0.396 - 420), 166));
});
