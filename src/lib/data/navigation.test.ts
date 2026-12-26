import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { topLevelSegments } from "../routeMap.ts";
import { guides } from "../lbtt/guides.ts";
import { checkerPath, funding } from "../funding/guides.ts";
import { ABOUT, HOMES, EVIDENCE, EXPLAINERS, HUBS, INVESTIGATIONS, PRIMARY, hubForPath, investigationsMenu } from "./navigation.ts";

/**
 * The navigation registry feeds the header, both menus, /browse and the 404,
 * so a typo here breaks the same link in five places at once and none of them
 * fails a build.
 *
 * These check the hrefs against the routes that actually exist on disk. A
 * running server would be a stronger test, and scripts/check-indexability.mjs
 * does that, but this catches a bad path in a second without one.
 */

// fileURLToPath, not URL.pathname: the repository lives under a directory with
// a space in its name, and pathname leaves it percent-encoded.
const APP = fileURLToPath(new URL("../../app/(site)/", import.meta.url));

/** Every static route that exists, as a path. Dynamic segments are skipped. */
function staticRoutes(dir = APP, prefix = ""): string[] {
  const out: string[] = [];
  if (existsSync(join(dir, "page.tsx"))) out.push(prefix || "/");
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("[") || entry.name.startsWith("(")) continue;
    out.push(...staticRoutes(join(dir, entry.name), `${prefix}/${entry.name}`));
  }
  return out;
}

/* Exact match addresses served by the top level [slug] route, from routeMap.ts. */
const ROUTES = new Set([...staticRoutes(), ...topLevelSegments().map((segment) => `/${segment}`)]);

/** Dynamic routes we know exist, for hrefs that point at a specific instance. */
const DYNAMIC_PREFIXES = ["/blog/", "/areas/", "/councils/", "/constituencies/", "/indicators/"];

const menuItems = [
  ...HUBS.flatMap((hub) => [
    { href: hub.href, label: hub.label },
    { href: hub.feature.href, label: hub.feature.cta },
    ...hub.groups.flatMap((group) => group.items),
    ...hub.top,
  ]),
  INVESTIGATIONS,
  EXPLAINERS,
  ...EVIDENCE,
  ...ABOUT,
];
const allHrefs = menuItems.map((item) => item.href);

test("every navigation link points at a route that exists", () => {
  for (const href of allHrefs) {
    if (href === "https://www.gov.uk/benefits-calculators") continue;
    const isDynamic = DYNAMIC_PREFIXES.some((p) => href.startsWith(p) && href.length > p.length);
    assert.ok(ROUTES.has(href.split("#")[0]) || isDynamic, `${href} is in the navigation but has no page`);
  }
});

test("seven sections, each with three groups of real links", () => {
  assert.equal(HUBS.length, 7);
  assert.equal(new Set(HUBS.map((hub) => hub.id)).size, 7, "two sections share an id");
  for (const hub of HUBS) {
    assert.equal(hub.groups.length, 3, `${hub.label} should have three groups`);
    for (const group of hub.groups) assert.ok(group.items.length >= 2, `${hub.label}: ${group.heading} is nearly empty`);
    assert.ok(hub.top.length >= 2, `${hub.label} has no most searched links`);
  }
});

test("Homes & Energy owns the buying and grants guides without taking over area or council pages", () => {
  assert.deepEqual(HUBS.map(hub => hub.id), ["money", "benefits", "homes", "tax", "area", "reps", "schools"]);
  const links = HOMES.groups.flatMap(group => group.items.map(item => item.href));
  assert.equal(new Set(links).size, links.length);
  for (const page of [...Object.values(guides), ...Object.values(funding)]) {
    assert.ok(links.includes(page.href), page.href);
    assert.equal(hubForPath(page.href), "homes", page.href);
  }
  assert.ok(HUBS.find(hub => hub.id === "benefits")?.groups.some(group => group.items.some(item => item.href === checkerPath)));
  assert.equal(hubForPath("/check-council-tax-band"), "tax");
  assert.equal(hubForPath("/simd-postcode-checker"), "area");
  assert.equal(hubForPath("/electricity-cost-calculator-scotland"), "homes");
});

test("the short list holds every section front door, Investigations and Explainers", () => {
  assert.deepEqual(
    PRIMARY.map((item) => item.href),
    [...HUBS.map((hub) => hub.href), INVESTIGATIONS.href, EXPLAINERS.href],
  );
});

test("the tools people come for stay one click from any page", () => {
  for (const required of ["/take-home-pay-calculator-scotland", "/council-tax-bands-scotland", "/email-your-mp-and-msp", "/who-is-my-msp"]) {
    assert.ok(allHrefs.includes(required), `${required} has dropped out of the menu`);
  }
});

test("every planned keyword page that is live can be reached from the menu", () => {
  /*
   * A page nobody can navigate to only exists for search engines. Council tax
   * band pages and salary pages are reached through their own index pages,
   * which are in the menu, so those two clusters are checked by their index.
   */
  const plan = JSON.parse(readFileSync(fileURLToPath(new URL("../../../research/keywords/content-plan.json", import.meta.url)), "utf8")) as Array<{ slug: string; cluster: string }>;
  const reachable = new Set(allHrefs);
  for (const page of plan) {
    if (page.cluster === "Council tax" || page.cluster === "Salary after tax") continue;
    if (!ROUTES.has(page.slug)) continue;
    assert.ok(reachable.has(page.slug), `${page.slug} is live but not in the menu`);
  }
});

test("the phone menu opens on the section you are in", () => {
  assert.equal(hubForPath("/adult-disability-payment"), "benefits");
  assert.equal(hubForPath("/glasgow-council-tax-bands"), "tax");
  assert.equal(hubForPath("/30000-after-tax-scotland"), "money");
  assert.equal(hubForPath("/areas/fife"), "area");
  assert.equal(hubForPath("/representatives/msps"), "reps");
  assert.equal(hubForPath("/modern-studies"), "schools");
});

test("no navigation text uses an em dash or a hyphenated word", () => {
  // Matched as \u2014 rather than the character, so a sweep cannot rewrite the assertion.
  const EM_DASH = /\u2014/;
  const HYPHENATED = /[A-Za-z]-[A-Za-z]/;
  const texts = [
    ...menuItems.map((item) => item.label),
    ...HUBS.flatMap((hub) => [hub.intro, hub.feature.title, hub.feature.text, hub.feature.kicker, ...hub.groups.map((g) => g.heading)]),
  ];
  for (const text of texts) {
    assert.doesNotMatch(text, EM_DASH, text);
    assert.doesNotMatch(text, HYPHENATED, text);
  }
});

test("the evidence pages are on every page through the footer", () => {
  // These are the pages that make the site checkable. Losing one would leave it published but hidden.
  const hrefs = new Set(EVIDENCE.map((item) => item.href));
  for (const required of ["/data", "/methods", "/corrections", "/press", "/accessibility"]) {
    assert.ok(hrefs.has(required), `${required} has dropped out of the footer`);
  }
});

test("the latest investigations retain publication order without duplicating topic links", () => {
  const latest = [
    { href: "/blog/a-new-story", label: "A new story", tag: "24 Dec" },
    { href: "/blog/how-to-cut-homelessness-in-scotland", label: "The hostel bill", tag: "20 Dec" },
  ];
  const { groups } = investigationsMenu(latest);
  assert.deepEqual(groups[0].items.map(item => item.href), latest.map(item => item.href));
  assert.equal(groups[0].items[0].label, "A new story");
  assert.match(groups[0].items[1].label, /homelessness/);
  const links = groups.flatMap(group => group.items.map(item => item.href));
  assert.equal(new Set(links).size, links.length);
  assert.ok(links.includes("/mp-expenses-scotland/search"));
});

test("Investigations points at the investigations, not the whole blog", () => {
  /*
   * /blog is mostly explainers and guides, so it keeps the Explainers label.
   * The header's Investigations link goes to the Investigations category
   * (slug politics-explained), which holds the expenses probes and Branchform.
   */
  assert.equal(EXPLAINERS.href, "/blog");
  assert.equal(EXPLAINERS.label, "Explainers");
  assert.equal(INVESTIGATIONS.label, "Investigations");
  assert.equal(INVESTIGATIONS.href, "/blog/category/politics-explained");
  assert.ok(
    !menuItems.some((item) => item.label === "Investigations" && item.href === "/blog"),
    "the whole blog is labelled Investigations",
  );
});

test("Branchform is still classified as an investigation", () => {
  /*
   * The other half of the same rule. Relabelling the section must not
   * quietly demote the one piece that genuinely is an investigation.
   *
   * Read as source rather than imported: posts.ts resolves through the @/
   * alias, which the test runner cannot follow.
   */
  const source = readFileSync(fileURLToPath(new URL("./posts.ts", import.meta.url)), "utf8");

  const labels = source.match(/name: "Investigations"/g) ?? [];
  assert.equal(labels.length, 1, "expected exactly one Investigations category");

  const at = source.indexOf("operation-branchform-snp-money-timeline");
  assert.ok(at > 0, "the Branchform timeline is gone");
  const record = source.slice(at, at + 3000);
  const category = record.match(/category: "([a-z-]+)"/);
  assert.ok(category, "Branchform has no category");
  assert.equal(
    category[1],
    "politics-explained",
    "Branchform changed category without the Investigations label following it",
  );
});

test("only evidence-led investigations are filed under the investigations category", () => {
  /*
   * A guide is not an investigation. An allowlist, not a head-count. The original assertion pinned the count
   * at one, which broke the moment a second genuine investigation, the
   * Crisis Grant piece, was published. The invariant worth keeping is that
   * nothing gets filed here casually: every slug in the category must be
   * named below, so adding an investigation is a deliberate two-line change
   * and misfiling an explainer still fails.
   */
  const INVESTIGATIONS = [
    "snp-ministerial-cars-scotland",
    "maree-todd-miami-car-hire",
    "scotland-drug-deaths-worst-in-europe",
    "scotland-ae-waiting-times",
    "how-to-cut-homelessness-in-scotland",
    "rough-sleeping-scotland-christmas",
    "nhs-grampian-cancer-surgery",
    "scotland-rent-gap-investigation",
    "north-ayrshire-crime-fell-scotland",
    "scottish-councils-school-taxi-spending",
    "scottish-mp-msp-expenses-what-it-could-buy",
    "msp-expenses-scotland-investigation",
    "msp-edinburgh-flats-commuter-belt",
    "meghan-gallacher-msp-low-expenses",
    "energy-minister-michael-shanks-flights-rutherglen",
    "scottish-mps-flights-climate-expenses",
    "scottish-mps-london-homes-152-sitting-days",
    "kilmarnock-mp-23437-electricity-bill",
    "zubir-ahmed-mp-london-hotels-glasgow",
    "torcuil-crichton-mp-coaching-expenses-western-isles",
    "christine-jardine-mp-christmas-lunch-expenses",
    "gregor-poynton-mp-four-tv-licences-livingston",
    "euan-stainbank-mp-billboard-expenses-falkirk",
    "chris-law-mp-3090-broadband-expenses-dundee",
    "angus-macdonald-mp-speech-coach-drains-expenses",
    "pamela-nash-mp-furniture-expenses-motherwell",
    "john-lamont-mp-iphone-expenses-borders",
    "graeme-downie-mp-dinner-expenses-dunfermline",
    "scottish-mps-tv-licence-expenses",
    "scottish-mp-expenses-and-freebies-investigation",
    "worst-scottish-mp-expenses",
    "operation-branchform-snp-money-timeline",
    "crisis-grant-acceptance-rates-scotland-councils",
    "crisis-grant-refused-review-scotland",
    "glasgow-sex-crime-rise-migrants",
    "shoplifting-scotland-record-high",
    "best-performing-councils-scotland",
  ];
  const source = readFileSync(fileURLToPath(new URL("./posts.ts", import.meta.url)), "utf8");
  /*
   * For each category marker, the record's slug is the nearest one BEFORE
   * it. A forward-looking span regex matched the category definition block
   * and skipped records longer than its window, which reported the wrong
   * slugs with complete confidence.
   */
  const slugs = [...source.matchAll(/category: "politics-explained"/g)].map((hit) => {
    const before = source.slice(0, hit.index);
    const last = [...before.matchAll(/slug: "([a-z0-9-]+)"/g)].at(-1);
    return last ? last[1] : "(no slug found)";
  });
  assert.ok(slugs.length >= 1, "the investigations category is empty");
  for (const slug of slugs) {
    assert.ok(
      INVESTIGATIONS.includes(slug),
      `${slug} is filed as an investigation but not named in the allowlist`,
    );
  }
});

test("every post date is a real ISO date", () => {
  /*
   * A metadata script once rewrote "2026-10-29" as "2026/10-29", and every
   * upgraded post showed "Figures checked Invalid Date" on the live site.
   * Read as source: posts.ts resolves through the @/ alias, which the test
   * runner cannot follow.
   */
  const source = readFileSync(fileURLToPath(new URL("./posts.ts", import.meta.url)), "utf8");
  const dates = [...source.matchAll(/\n    (date|updated|checked): "([^"]*)"/g)];
  assert.ok(dates.length > 40, "expected to find the post dates");
  for (const [, field, value] of dates) {
    assert.match(value, /^\d{4}-\d{2}-\d{2}$/, `${field} "${value}" is not YYYY-MM-DD`);
    assert.ok(!Number.isNaN(new Date(`${value}T12:00:00Z`).getTime()), `${field} "${value}" is not a real date`);
  }
});
