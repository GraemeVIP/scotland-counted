import { test } from "node:test";
import assert from "node:assert/strict";
import { binCouncils } from "./binCouncils.ts";
import { localRecycling } from "./localRecycling.ts";

test("every council includes local sorting, reporting and bulky item help",()=>{
  const external=binCouncils;
  assert.equal(external.length,32);
  assert.deepEqual(Object.keys(localRecycling).sort(),external.map(c=>c.slug).sort());
  for (const c of external) {
    const help=localRecycling[c.slug];
    assert.ok(help,c.slug);
    assert.ok(help.bins.length>=3);
    assert.equal(new Set(help.bins.map(row=>row[0])).size,help.bins.length);
    assert.match(help.missed,/^(https:\/\/|tel:0\d{10}$)/);
    assert.notEqual(help.missed,help.uplift);
    for(const link of [help.uplift,help.recycling, ...(help.more?[help.more[1]]:[])]) {
      assert.ok(new URL(link).hostname.endsWith(".gov.uk"),link);
    }
  }
});
