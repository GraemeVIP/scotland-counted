import assert from "node:assert/strict";
import { readFileSync, readdirSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { terms } from "../src/lib/data/glossary.ts";
import { analyseHtml, auditBuild, blocksBuild, maxAgeForPath, status } from "./check-reading-age.mjs";

const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const page = text => analyseHtml("<main><p>" + text + "</p></main>");
const trigger = (id, term) => '<button type="button" class="gl" data-glossary-id="' + id + '" aria-haspopup="dialog">' + term + "</button>";

test("all glossary entries are unique, defined and registered unless they require context", () => {
  const ids = [...source("src/components/glossaryAnnotate.tsx").split("const AUTO_GLOSSARY_IDS = [")[1].split("] as const")[0].matchAll(/"([^"]+)"/g)].map(m => m[1]);
  // These words also have common meanings or other legal uses. Use G explicitly.
  const manual = new Set(["mean", "newtowns", "decision-time", "party-spokesperson", "objective", "surgery", "whip", "section-28", "metadata"]);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(terms.length, new Set(terms.map(t => t.id)).size);
  for (const term of terms) {
    assert.ok(term.term.trim() && term.def.trim(), term.id);
    assert.ok(ids.includes(term.id) || manual.has(term.id), "Register the new term " + term.id);
  }
  assert.match(source("src/components/Glossary.tsx"), /data-glossary-id=\{term.id\}/);
});

test("an unrelated disclosure or hidden example cannot pass as an explanation", () => {
  const result = page('Ask for a re-determination. <button aria-expanded="true">More</button><span hidden>' + trigger("redetermination","re-determination") + '</span>');
  assert.equal(result.squiggles, 0);
  assert.deepEqual(result.missing, ["Re-determination"]);
  assert.equal(status(result), "FAIL");
  assert.equal(status(page(trigger("not-a-term","ADP"))), "FAIL");
  assert.equal(status(page(trigger("nhs","ADP"))), "FAIL");
});

test("eligible prose needs the right definition and preserves the official spelling", () => {
  for (const term of ["re-determination", "redetermination", "re‑determination"]) {
    assert.equal(status(page("Ask for a " + term + " now.")), "FAIL");
    const ok = page("Ask for a " + trigger("redetermination",term) + " now.");
    assert.equal(ok.squiggles, 1);
    assert.deepEqual(ok.missing, []);
    assert.notEqual(status(ok), "FAIL");
  }
  assert.equal(status(page(trigger("adp","ADP") + " and Mandatory Reconsideration")), "FAIL");
  assert.equal(status(page("We can help you pass on a letter. See <a href='/'>ADP</a>.")), "PASS");
});

test("plain language is a target, a missing explanation is a failure", () => {
  assert.equal(status({ missing: [], jargonHits: [], age: 10.6 }), "REVIEW");
  assert.equal(status({ missing: [], jargonHits: [], age: 13.8 }, maxAgeForPath("/blog/glasgow-city-council-dmarc-email-spoofing")), "PASS");
  assert.equal(status({ missing: [], jargonHits: [], age: 14.1 }, maxAgeForPath("/blog/glasgow-city-council-dmarc-email-spoofing")), "REVIEW");
  assert.equal(maxAgeForPath("/advice/council-tax"), 10.5);
  assert.equal(status(page("AllowancesMemberTransactions")), "FAIL");
  assert.equal(status(page("Check your " + trigger("blue-badge","Blue Badge") + " letter.")), "PASS");
});

test("agent entry points and build checks keep the shared rules in use", () => {
  for (const path of ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".agents/rules/scotland-counted-writing.md", ".github/copilot-instructions.md"]) {
    const text = source(path);
    assert.match(text, /squiggle/i);
    assert.match(text, /check-reading-age\.mjs/);
  }
  assert.match(source(".agents/rules/scotland-counted-writing.md"), /^---\ntrigger: always_on\n---/);
  const scripts = JSON.parse(source("package.json")).scripts;
  assert.match(scripts.prebuild, /test:content/);
  assert.match(scripts.postbuild, /check-reading-age\.mjs --built/);
});

test("manual squiggles use real terms and do not explain a different registered term", () => {
  const base = new URL("../src/", import.meta.url);
  const files = readdirSync(base, { recursive: true }).filter(f => f.endsWith(".tsx"));
  let labels = 0;
  for (const file of files) {
    const text = readFileSync(new URL(file, base), "utf8");
    for (const [, id, name] of text.matchAll(/<G t="([^"]+)">([^<>{}]+)<\/G>/g)) {
      const audit = page(trigger(id, name.trim()));
      assert.deepEqual(audit.missing, [], file + " uses " + id + " for " + name);
      labels++;
    }
  }
  assert.ok(labels > 0);
});

test("the static audit reads final HTML and skips private routes", () => {
  const folder = mkdtempSync(join(tmpdir(), "sc-content-test-"));
  const app = join(folder, "server", "app");
  try {
    mkdirSync(join(app, "private"), { recursive: true });
    writeFileSync(join(app, "private", "brief.html"), "<main><p>ADP</p></main>");
    writeFileSync(join(app, "guide.html"), "<main><p>" + trigger("adp", "ADP") + "</p></main>");
    const rows = auditBuild(folder);
    assert.deepEqual(rows.map(r => [r.path, r.status, r.squiggles]), [["/guide", "PASS", 1]]);
    assert.deepEqual(JSON.parse(readFileSync(join(folder, "reading-age.json"), "utf8")), rows);
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test("builds enforce glossary coverage on checked pages and new advice routes without enforcing age", () => {
  for (const path of ["/advice", "/advice/new-guide", "/benefit-or-crisis-grant-rejected-scotland", "/minimum-wage-scotland"]) {
    assert.equal(blocksBuild({ path, status: "FAIL" }, true), true);
    assert.equal(blocksBuild({ path, status: "REVIEW" }, true), false);
  }
  assert.equal(blocksBuild({ path: "/legacy", status: "FAIL" }, true), false);
  assert.equal(blocksBuild({ path: "/legacy", status: "FAIL" }), true);
});

test("audit the Next deployment adapter's route cache and apply checks to the public path", () => {
  const folder = mkdtempSync(join(tmpdir(), "sc-content-test-"));
  try {
    const cache = join(folder, "server", "route-cache", "APP_PAGE", "a".repeat(64), "$");
    for (const group of ["advice", "private"]) {
      mkdirSync(join(cache, group), { recursive: true });
      writeFileSync(join(cache, group, "example.html"), "<main><p>ADP</p></main>");
    }
    const rows = auditBuild(folder);
    assert.deepEqual(rows.map(row => row.path), ["/advice/example"]);
    assert.ok(blocksBuild(rows[0], true));
  } finally {
    rmSync(folder, { recursive: true });
  }
});
