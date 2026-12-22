import test from "node:test";
import assert from "node:assert/strict";
import { simdDataZone, simdFromRank, SIMD_TOTAL_DATA_ZONES } from "./simd.ts";

test("SIMD decile and quintile boundaries match 6,976 Scottish data zones", () => {
  const most = simdFromRank(1);
  assert.equal(most?.decile, 1);
  assert.equal(most?.quintile, 1);

  const mid = simdFromRank(4011);
  assert.equal(mid?.decile, 6);
  assert.equal(mid?.quintile, 3);

  const least = simdFromRank(SIMD_TOTAL_DATA_ZONES);
  assert.equal(least?.decile, 10);
  assert.equal(least?.quintile, 5);
});

test("rejects invalid SIMD ranks", () => {
  assert.equal(simdFromRank(0), null);
  assert.equal(simdFromRank(-5), null);
  assert.equal(simdFromRank(7000), null);
  assert.equal(simdFromRank(Number.NaN), null);
});

test("names the 2011 data zone the SIMD 2020 rank belongs to", () => {
  // AB10 1XG as postcodes.io returns it: the 2011 and 2022 zones differ.
  const ab10 = {
    lsoa: "West End North - 01",
    lsoa11: "City Centre West - 03",
    codes: { lsoa: "S01013550", lsoa11: "S01006584" },
  };
  assert.deepEqual(simdDataZone(ab10), { name: "City Centre West - 03", code: "S01006584" });
});

test("leaves the zone unnamed when only the newer geography comes back", () => {
  const newer = { lsoa: "West End North - 01", lsoa11: null, codes: { lsoa: "S01013550", lsoa11: null } };
  assert.deepEqual(simdDataZone(newer), { name: "Scottish data zone", code: null });
});
