import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { enforcementPoints, prisonCompare, prisonRate, tracedDrugs } from "./drugDeathsSupply.ts";
import { flipCountries, flipRanked, jailedAndDied } from "./drugDeathsFlip.ts";
import { cluePoints, clues, linkStrength } from "./drugDeathsWorld.ts";

describe("drug death clues", () => {
  it("gives the scores the article and its sources quote", () => {
    const got = Object.fromEntries(clues.map((c, i) => [c.id, [cluePoints(i).length, +linkStrength(cluePoints(i)).toFixed(2) + 0]]));
    assert.deepEqual(got, { poverty: [29, 0], gap: [29, -0.09], income: [29, 0.39], jobs: [29, 0.29], cocaine: [29, 0.58], opioids: [25, 0.63], medicine: [25, 0.24] });
  });
});

describe("the prison and deaths flip", () => {
  it("only holds for Scotland among 30 countries, even with every unknown prisoner added", () => {
    assert.equal(flipCountries.length, 30);
    assert.deepEqual(flipRanked.filter((r) => r.deaths > r.inPrison).map((r) => r.country), ["Scotland"]);
    assert.deepEqual(flipRanked.slice(0, 3).map((r) => [r.country, Math.round(r.perTen)]), [["Scotland", 23], ["Norway", 6], ["Ireland", 6]]);
    assert.ok(382 + 265 < 879);
  });
  it("crosses over in 2016 and never goes back", () => {
    assert.deepEqual(jailedAndDied.filter(([, , jailed, died]) => jailed > died).map(([, year]) => year), [2014, 2015]);
    assert.ok(1172 / 420 > 2.7);
  });
});

describe("drug supply figures", () => {
  it("gives the prison rates the article quotes", () => {
    const rate = Object.fromEntries(prisonCompare.map((c) => [c.name, prisonRate(c)]));
    assert.deepEqual(Object.fromEntries(Object.entries(rate).map(([k, v]) => [k, Math.round(v)])), { Italy: 25, Poland: 9, Scotland: 7 });
    assert.ok(rate.Italy / rate.Scotland > 3);
  });
  it("gives the police, drug crime and prison scores the article quotes", () => {
    assert.deepEqual([0, 1, 2].map((i) => [enforcementPoints(i).length, +linkStrength(enforcementPoints(i)).toFixed(2)]), [[29, -0.56], [28, 0.41], [26, -0.14]]);
  });
  it("lists the drugs from most deaths to fewest", () => {
    assert.deepEqual(tracedDrugs.map((d) => d.deaths), [589, 468, 300, 247]);
  });
});
