import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { funding } from "../lib/funding/guides.ts";
import { BIN_PATHS, resolveTopLevel, topLevelSegments } from "../lib/routeMap.ts";
import { binCouncils } from "../lib/data/binCouncils.ts";
import { councils } from "../lib/data/councils.ts";
import { guides } from "../lib/lbtt/guides.ts";

/**
 * Every static page must appear in the sitemap.
 *
 * The sitemap is a hand-written list, so adding a route does not add it to the
 * sitemap and nothing complains. Four pages were built during the
 * repositioning work and all four were missing, which was only noticed because
 * an unrelated check quietly passed on a page it should have failed on.
 *
 * The source is read as text rather than imported, because sitemap.ts pulls in
 * the whole data layer through the "@/" alias, which `node --test` cannot
 * resolve. Reading it is enough: the question is whether the path is listed.
 */

const APP = fileURLToPath(new URL("./(site)/", import.meta.url));
const SITEMAP = readFileSync(fileURLToPath(new URL("./sitemap.ts", import.meta.url)), "utf8");

/** Static routes on disk, ignoring dynamic segments and route groups. */
function staticRoutes(dir = APP, prefix = ""): string[] {
  const out: string[] = [];
  if (existsSync(join(dir, "page.tsx"))) out.push(prefix || "/");
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("(")) continue;
    out.push(...staticRoutes(join(dir, entry.name), `${prefix}/${entry.name}`));
  }
  return out;
}

/** Pages the sitemap adds in a loop, so their addresses aren't typed out in it. */
const LOOPED = new Set(
  [
    ...Object.values(funding),
    guides.report,
    guides.costs,
    guides.fees,
    guides.first,
    guides.second,
  ].map(({ href }) => href),
);

for (const path of Object.values(BIN_PATHS)) LOOPED.add(path);

test("all 32 bin finders use a unique council URL in the sitemap", () => {
  assert.match(SITEMAP, /Object\.values\(BIN_PATHS\)\.map/);
  assert.equal(new Set(Object.values(BIN_PATHS)).size,32);
  assert.equal(binCouncils.length,32);
  for (const {slug,code} of councils) {
    const entry = binCouncils.find(c => c.slug===slug);
    assert.equal(entry?.code,code);
    const segment = BIN_PATHS[slug].slice(1);
    assert.equal(entry?.title.toLowerCase().startsWith(segment.replaceAll("-"," ")),true,slug);
    assert.equal(topLevelSegments().includes(segment),slug !== "north-ayrshire");
    assert.deepEqual(resolveTopLevel(segment),{kind:"bins",councilSlug:slug});
  }
});

test("the sitemap still loops over the grant and home buying guides", () => {
  assert.match(SITEMAP, /\.\.\.funding, report: guides\.report/);
  assert.match(SITEMAP, /guides\.costs, guides\.fees, guides\.first, guides\.second/);
});

/**
 * Pages deliberately kept out of the sitemap. Each needs a reason, so that
 * leaving something out stays a decision rather than an oversight.
 */
const DELIBERATELY_ABSENT: Record<string, string> = {
  "/bin-days/north-ayrshire": "permanently redirects to /north-ayrshire-bin-collection and preserves shared streets",
  "/advertise":
    "advertising and sponsorship closed ahead of SCIO charity application; page is noindexed",
  "/mp-register-of-interests-scotland":
    "redirects permanently to /mp-expenses-scotland after keyword slug upgrade",
};

test("every static page is listed in the sitemap", () => {
  const missing: string[] = [];
  for (const route of staticRoutes()) {
    if (route in DELIBERATELY_ABSENT || LOOPED.has(route)) continue;
    // The root is `site.url` with nothing appended, so it never appears as a
    // path and is checked separately below.
    if (route === "/") continue;
    if (!SITEMAP.includes(`\${site.url}${route}\``)) missing.push(route);
  }
  assert.deepEqual(
    missing,
    [],
    `these pages exist but are not in the sitemap:\n  ${missing.join("\n  ")}`,
  );
});

test("the homepage is in the sitemap", () => {
  assert.match(SITEMAP, /url:\s*site\.url\b/, "the root URL is missing from the sitemap");
});

test("the new section hubs are listed", () => {
  // Named explicitly: these are the entry points the whole repositioning
  // depends on, and a silent omission would strand them.
  for (const hub of ["/areas", "/money", "/councils", "/who-decides", "/poverty-in-scotland", "/accessibility"]) {
    assert.ok(SITEMAP.includes(`\${site.url}${hub}\``), `${hub} is missing from the sitemap`);
  }
});

test("anything left out of the sitemap has a recorded reason", () => {
  for (const [route, reason] of Object.entries(DELIBERATELY_ABSENT)) {
    assert.ok(reason.length > 10, `${route} needs a real reason for being excluded`);
    assert.ok(
      existsSync(join(APP, route.slice(1), "page.tsx")),
      `${route} is listed as deliberately absent but no longer exists`,
    );
  }
});
