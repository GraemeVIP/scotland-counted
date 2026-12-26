import test from "node:test";
import assert from "node:assert/strict";
import { councils } from "../../../lib/data/councils.ts";
import { creditByCouncil } from "../../../lib/data/energyCredit.ts";
import { councilHelp } from "./councilHelp.ts";

test("every council has its own reduction page and £100 entry", () => {
  assert.equal(councils.length, 32);
  assert.deepEqual(
    Object.keys(councilHelp).sort(),
    councils.map((c) => c.slug).sort(),
  );
  const urls = Object.values(councilHelp).map((c) => c.reductionUrl);
  assert.equal(new Set(urls).size, 32);
  for (const { slug } of councils) {
    assert.match(
      councilHelp[slug].reductionUrl,
      /^https:\/\/[\w.-]+\.gov\.uk\//,
    );
    assert.ok(creditByCouncil[slug]);
    assert.ok(councilHelp[slug].phone);
    // The £100 page and the reduction page must be on the same council's site.
    const site = (u: string) => new URL(u).hostname.split(".").at(-3);
    assert.equal(
      site(councilHelp[slug].reductionUrl),
      site(creditByCouncil[slug].url),
      slug,
    );
  }
});

test("phone numbers are full UK numbers", () => {
  for (const c of Object.values(councilHelp))
    for (const p of [c.phone, c.reductionPhone])
      if (p)
        assert.match(
          p.number.replaceAll(" ", ""),
          /^0\d{10}$|^0800\d{6}$/,
          c.name,
        );
});
