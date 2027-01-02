#!/usr/bin/env node
/**
 * Objective readability & squiggle checker for Scotland Counted pages.
 * Targets:
 * - Advice pages, calculators and guides: Reading Age 8 to 10 (FK Grade <= 5.5,
 *   Reading Age = FK Grade + 5 <= 10.5).
 * - News and investigations: Reading Age 12 to 14 (FK Grade <= 9.0,
 *   Reading Age <= 14.0).
 * Also flags banned internal/API jargon and counts live glossary squiggle
 * tooltips on each rendered page.
 *
 * Age is advisory unless --strict-age is given. Missing known explanations,
 * exposed internal jargon and unreadable responses fail the page check.
 * --built audits public HTML after a Next build, including layouts that were
 * not requested in a local preview. Never include private pages or form data.
 *
 * Usage:
 *   node scripts/check-reading-age.mjs http://localhost:3459/mp-expenses-scotland ...
 */

import { createRequire } from "node:module";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { getTerm } from "../src/lib/data/glossary.ts";
import { matchCase, normaliseTermText, termPatternSource } from "../src/lib/glossaryMatch.ts";

const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const source = readFileSync(new URL("../src/components/glossaryAnnotate.tsx", import.meta.url), "utf8");
const ids = source.split("const AUTO_GLOSSARY_IDS = [")[1]?.split("] as const")[0];
if (!ids) throw new Error("Cannot read AUTO_GLOSSARY_IDS");
const registry = Array.from(ids.matchAll(/"([a-z0-9-]+)"/g), ([, id]) => {
  const item = getTerm(id);
  if (!item?.def.trim()) throw new Error("Missing glossary definition for " + id);
  return item;
}).sort((a, b) => b.term.length - a.term.length);
if (!registry.length) throw new Error("Empty glossary registry");
const byName = new Map(registry.map(item => [normaliseTermText(item.term), item]));
const pattern = new RegExp("\\b(" + registry.map(item => termPatternSource(item.term)).join("|") + ")\\b", "gi");

// A FAQ disclosure is not an explanation. Count only an actual glossary
// trigger with a valid definition and compare against ordinary, visible prose.
function glossaryCheck(scope) {
  const root = parse(scope);
  for (const skip of root.querySelectorAll('script, style, svg, nav, [hidden], [aria-hidden=true], [data-verbatim=true], pre, code, label, select, textarea, summary, table, a')) skip.remove();
  const buttons = root.querySelectorAll("button.gl[data-glossary-id]");
  const explained = new Set();
  const invalid = [];
  for (const button of buttons) {
    const id = button.getAttribute("data-glossary-id");
    const text = button.text.trim();
    const match = byName.get(normaliseTermText(text));
    const mismatch = match && match.id !== id && matchCase(match.id, match.term, text);
    if (getTerm(id)?.def && !mismatch && button.getAttribute("aria-haspopup") === "dialog") explained.add(id);
    else invalid.push(mismatch ? text + " (wrong definition)" : id);
  }
  for (const control of root.querySelectorAll("button, [role=button], [role=option]")) control.remove();
  const missing = new Set(invalid);
  for (const block of root.querySelectorAll("p, dd, li, .lede, [data-reading-prose]")) {
    const text = block.text.replace(/\s+/g, " ");
    for (const match of text.matchAll(pattern)) {
      const item = byName.get(normaliseTermText(match[0]));
      if (item && !explained.has(item.id) && matchCase(item.id, item.term, match[0])) missing.add(item.term);
    }
  }
  return { squiggles: buttons.length - invalid.length, missing: [...missing] };
}

const BANNED_JARGON = [
  "AllowancesMemberTransactions",
  "RegisterOfInterest",
  "individualBusinessCosts",
  "IPSA ledger",
  "central contingency",
  "heritable property",
  "remuneration",
  "non-payroll",
  "reimbursement",
  "Session 7",
];

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<table[\s\S]*?<\/table>/gi, " ")
    .replace(/<select[\s\S]*?<\/select>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&apos;|&#x27;|&#39;/g, "'")
    .replace(/&quot;|&#34;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const cleaned = w
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "");
  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export function analyseHtml(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const scope = mainMatch ? mainMatch[1] : html;

  const { squiggles, missing } = glossaryCheck(scope);

  // Extract prose blocks (<p>, <dd>, plain-text <li>) excluding tables/nav/scripts and verbatim official declarations
  const cleanedScope = scope
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<table[\s\S]*?<\/table>/gi, " ")
    .replace(/<select[\s\S]*?<\/select>/gi, " ")
    .replace(/<ul[^>]*data-verbatim="true"[\s\S]*?<\/ul>/gi, " ");

  // Extract leaf prose blocks (<p>, <dd>, and plain-text <li> without nested block cards)
  const blocks = [...cleanedScope.matchAll(/<(p|li|dd)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .filter((m) => !(m[1].toLowerCase() === "li" && /<(p|div|h[1-6]|dl|ul|ol)\b/i.test(m[2])))
    .map((m) => stripTags(m[2]))
    .filter((t) => t.length > 0);

  const sentences = [];
  for (const b of blocks) {
    for (const part of b.split(/[.!?]+/)) {
      const words = part.match(/[A-Za-z']+/g) || [];
      if (words.length >= 5) sentences.push(words);
    }
  }

  const totalSents = sentences.length || 1;
  const totalWords = sentences.reduce((a, s) => a + s.length, 0) || 1;
  const totalSyls = sentences.reduce(
    (a, s) => a + s.reduce((b, w) => b + syllables(w), 0),
    0,
  );

  const asl = totalWords / totalSents;
  const asw = totalSyls / totalWords;
  const ease = 206.835 - 1.015 * asl - 84.6 * asw;
  const grade = 0.39 * asl + 11.8 * asw - 15.59;
  const age = grade + 5;
  const over20 = sentences.filter((s) => s.length > 20).length;

  const visibleText = stripTags(scope);
  const jargonHits = BANNED_JARGON.filter((j) =>
    visibleText.toLowerCase().includes(j.toLowerCase()),
  );

  return {
    sentences: totalSents,
    words: totalWords,
    asl: Number(asl.toFixed(1)),
    ease: Number(ease.toFixed(1)),
    grade: Number(grade.toFixed(1)),
    age: Number(age.toFixed(1)),
    over20,
    squiggles,
    missing,
    jargonHits,
  };
}

const postsSource = readFileSync(new URL("../src/lib/data/posts.ts", import.meta.url), "utf8");
const routeMapSource = readFileSync(new URL("../src/lib/routeMap.ts", import.meta.url), "utf8");
const customPostPaths = new Map(
  Array.from(
    (routeMapSource.split("export const POST_PATHS")[1]?.split("};")[0] ?? "").matchAll(/"([^"]+)":\s*"([^"]+)"/g),
    ([, slug, pathname]) => [slug, pathname],
  ),
);
const INVESTIGATION_PATHS = new Set(
  postsSource
    .split("export const posts: Post[] = [")[1]
    .split(/\n  \{\n    slug: /)
    .slice(1)
    .filter((block) => /newsArticle:\s*true|category:\s*"politics-explained"/.test(block))
    .map((block) => block.match(/^"([^"]+)"/)?.[1])
    .filter(Boolean)
    .flatMap((slug) => {
      const custom = customPostPaths.get(slug);
      return custom ? ["/blog/" + slug, custom] : ["/blog/" + slug];
    }),
);

export const GUIDE_MAX_AGE = 10.5;
export const INVESTIGATION_MAX_AGE = 14.0;

export function maxAgeForPath(pathname = "") {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return INVESTIGATION_PATHS.has(clean) ? INVESTIGATION_MAX_AGE : GUIDE_MAX_AGE;
}

export function status(result, maxAge = GUIDE_MAX_AGE) {
  if (result.missing.length || result.jargonHits.length) return "FAIL";
  return result.age > maxAge ? "REVIEW" : "PASS";
}

export function auditBuild(folder = ".next") {
  const results = [];
  // Next's deployment adapter stores HTML under APP_PAGE/<owner hash>/$/
  // while a standard Next build writes route-relative files under app/.
  const cache = join(folder, "server", "route-cache", "APP_PAGE");
  for (const dir of [join(folder, "server", "app"), cache]) {
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir, { recursive: true })) {
      if (!file.endsWith(".html")) continue;
      const relative = file.replaceAll("\\", "/");
      const route = dir === cache ? relative.match(/^[^/]+\/\$\/(.+)$/)?.[1] : relative;
      if (!route || /^(?:_|private[/.]|api\/|review-moderation[/.])/.test(route)) continue;
      const html = readFileSync(join(dir, file), "utf8");
      if (!/<main\b/i.test(html)) continue;
      const pathname = "/" + route.slice(0, -5).replace(/^index$/, "");
      const report = analyseHtml(html);
      const maxAge = maxAgeForPath(pathname);
      results.push({ path: pathname, status: status(report, maxAge), maxAge, ...report });
    }
  }
  if (!results.length) throw new Error("No rendered public pages to audit.");
  writeFileSync(join(folder, "reading-age.json"), JSON.stringify(results, null, 2));
  const gaps = results.filter(r => r.status === "FAIL");
  const high = results.filter(r => r.status === "REVIEW");
  console.log("Content audit: " + results.length + " pages, " + high.length + " reading age reviews, " + gaps.length + " glossary or jargon issues. See " + folder + "/reading-age.json");
  for (const row of gaps.slice(0, 20)) console.warn(row.path, [...row.missing, ...row.jargonHits].join(", "));
  return results;
}

// Enforce clean pages and every advice guide on npm builds. Unchecked
// legacy routes remain in the report until their terms are reviewed.
const checkedPages = new Set(JSON.parse(readFileSync(new URL("./glossary-checked-pages.json", import.meta.url), "utf8")));

export function blocksBuild(row, checkedOnly = false) {
  return row.status === "FAIL" && (!checkedOnly || checkedPages.has(row.path) || row.path.startsWith("/advice/"));
}

async function run() {
  const urls = process.argv.slice(2);
  if (urls.includes("--built")) {
    const results = auditBuild();
    const failures = results.filter(row => blocksBuild(row, urls.includes("--checked-only")));
    if (failures.length) {
      console.error("Fix missing explanations or jargon on", failures.map(row => row.path).join(", "));
      process.exitCode = 1;
    }
    return;
  }
  const strict = urls.includes("--strict-age");
  const pages = urls.filter(url => url !== "--strict-age");
  if (!pages.length) throw new Error("Give the local preview URLs for the pages you changed.");
  let failed = false;
  for (const url of pages) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = await res.text();
      if (!/<main\b/i.test(html)) throw new Error("No main content found");
      const pathname = new URL(res.url).pathname;
      const maxAge = maxAgeForPath(pathname);
      const r = analyseHtml(html);
      const tag = status(r, maxAge);
      if (tag === "FAIL" || (strict && tag === "REVIEW")) failed = true;
      console.log(
        tag + " | Age " + r.age + " (max " + maxAge + ") | Grade " + r.grade + " | Avg " + r.asl + "w | >20w: " + r.over20 +
        " | Squiggles: " + r.squiggles + " | " + pathname +
        (r.missing.length ? " | Missing: " + r.missing.join(", ") : "") +
        (r.jargonHits.length ? " | Jargon: " + r.jargonHits.join(", ") : ""),
      );
    } catch (error) {
      console.error("FAIL " + url + ": " + error.message);
      failed = true;
    }
  }
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await run();
}
