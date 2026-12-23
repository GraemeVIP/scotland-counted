import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import {
  band, councilCodeForZone, postcodesFromText, rankSentence, simdDomains, simdFromRank, splitPostcode,
  SIMD_EDITION, SIMD_TOTAL_DATA_ZONES, zoneCode, zoneFeatures, zoneFromCode, type ZoneRow, type ZoneShapes,
} from "./simd.ts";

const root = `public/data/simd/${SIMD_EDITION}`;
const read = (path: string) => JSON.parse(readFileSync(`${root}/${path}`, "utf8"));

/** Postcode, data zone, rank, vigintile, decile, quintile, copied from the Scottish Government's lookup file. */
const OFFICIAL: [string, string, number, number, number, number][] = [
  ["AB1 0AA", "S01006514", 6715, 20, 10, 5], // retired
  ["ML6 9RH", "S01011610", 405, 2, 1, 1], // postcodes.io says rank 4,797
  ["G3 8BS", "S01010267", 3207, 10, 5, 3], // postcodes.io says rank 839
  ["PH1 3YG", "S01011873", 4405, 13, 7, 4],
];

const findZone = (postcode: string): number => {
  const { first, second } = splitPostcode(postcode)!;
  return read(`pc/${first}.json`)[second];
};
const row = (zone: number): ZoneRow => {
  const { start, rows } = read(`zones/${councilCodeForZone(zone)}.json`);
  return rows[zone - start];
};

test("bands match the official lookup for known postcodes", () => {
  for (const [postcode, code, rank, vigintile, decile, quintile] of OFFICIAL) {
    const zone = findZone(postcode);
    assert.equal(zoneCode(zone), code, postcode);
    assert.equal(zoneFromCode(code), zone);
    assert.deepEqual(simdFromRank(row(zone)[1]), { rank, total: SIMD_TOTAL_DATA_ZONES, vigintile, decile, quintile }, postcode);
  }
});

test("band edges and bad ranks", () => {
  assert.equal(band(697, 10), 1);
  assert.equal(band(698, 10), 2);
  assert.equal(band(1395, 5), 1);
  assert.equal(band(1396, 5), 2);
  assert.equal(band(SIMD_TOTAL_DATA_ZONES, 10), 10);
  for (const bad of [0, 7000, Number.NaN]) assert.equal(simdFromRank(bad), null);
});

test("the data files hold every zone once, ranked 1 to 6,976", () => {
  const ranks = new Set<number>();
  const files = readdirSync(`${root}/zones`);
  assert.equal(files.length, 32);
  let all = 0;
  for (const file of files) {
    const { start, rows } = read(`zones/${file}`);
    all += rows.length;
    assert.equal(councilCodeForZone(start), file.replace(".json", ""));
    assert.equal(councilCodeForZone(start + rows.length - 1), file.replace(".json", ""));
    for (const r of rows) ranks.add(r[1]);
    assert.ok(existsSync(`${root}/shapes/${file}`));
  }
  assert.equal(row(4775)[0], "Kilwinning Whitehirst Park and Woodside - 05");
  assert.equal(row(zoneFromCode("S01008170")!)[0], "Musselburgh South - 01");
  assert.equal(all, SIMD_TOTAL_DATA_ZONES);
  assert.equal(ranks.size, SIMD_TOTAL_DATA_ZONES);
});

test("boundaries decode to closed outlines inside Scotland", () => {
  const shapes = read("shapes/S12000049.json") as ZoneShapes;
  const features = zoneFeatures(shapes);
  assert.ok(features.length >= 746);
  for (const f of features)
    for (const ring of f.geometry.coordinates.flat()) {
      assert.ok(ring.length >= 4);
      assert.deepEqual(ring[0], ring[ring.length - 1]);
      for (const [lon, lat] of ring) assert.ok(lon > -9 && lon < 0 && lat > 54 && lat < 61.5);
    }
});

test("reads postcodes however they are typed", () => {
  assert.equal(splitPostcode(" ka13 6sa ")?.text, "KA13 6SA");
  assert.equal(splitPostcode("EH1-1YZ")?.text, "EH1 1YZ");
  assert.equal(splitPostcode("G12"), null);
  assert.equal(splitPostcode("hello"), null);
});

test("pulls one postcode from each line of a list", () => {
  assert.deepEqual(postcodesFromText("Pupil,Postcode\r\n14,g128qq\n\n15,\"KA13 6SA\",x\nno idea"), {
    postcodes: ["G12 8QQ", "KA13 6SA"],
    skipped: 2,
  });
});

test("the comparison sentence reads the right way round", () => {
  assert.equal(rankSentence(1), "This is the most deprived area in Scotland.");
  assert.equal(rankSentence(698), "It is more deprived than 89% of areas in Scotland.");
  assert.equal(rankSentence(4651), "It is less deprived than 66% of areas in Scotland.");
});

test("each of the seven scores has a figure, or says there is none", () => {
  const domains = simdDomains(row(0));
  assert.equal(domains.length, 7);
  assert.equal(domains[0].fact, "8% of people are income deprived. Scotland: 12%.");
  assert.equal(domains[2].fact, "Emergency hospital stays are 26% below the Scottish average.");
  const held = [...row(0)] as ZoneRow;
  held[16] = null;
  assert.match(simdDomains(held)[5].fact, /does not publish/);
});
