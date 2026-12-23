import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { test } from "node:test";
import { rentAreas } from "../../../lib/data/rentAreas.ts";
import { SIMD_EDITION } from "../../../lib/simd.ts";

test("the 2023 rental lookup stays aligned with the local postcode list", () => {
  const read = (path: string) =>
    JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
  const table = read("./rentalLookup.json");
  assert.deepEqual(
    table.names,
    rentAreas.map((r) => r.area),
  );
  const input = createHash("sha256");
  let matches = 0;
  for (const prefix of Object.keys(table.areas).sort()) {
    const row: string = table.areas[prefix];
    const suffixes = Object.keys(
      read(
        "../../../../public/data/simd/" +
          SIMD_EDITION +
          "/pc/" +
          prefix +
          ".json",
      ),
    ).sort();
    assert.equal(row.length, suffixes.length, prefix);
    assert.match(row, /^[A-R?]+$/);
    input.update(prefix + ":" + suffixes.join("") + "\n");
    matches += row.replaceAll("?", "").length;
    if (prefix === "G12")
      assert.equal(
        table.names[row.charCodeAt(suffixes.indexOf("8QQ")) - 65],
        "Greater Glasgow",
      );
  }
  assert.equal(matches, 158507);
  assert.equal(
    input.digest("hex"),
    "c4c4cd7da3eae68612a7bf79752c9109d99dbfbbaedf7a0ac82cb35f9094ee2b",
    "Rebuild rentalLookup.json when postcode lists change",
  );
});
