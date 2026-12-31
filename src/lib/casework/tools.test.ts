import test from "node:test";
import assert from "node:assert/strict";
import { buildDraft, checkDate, dampDates, monthlyGap } from "./tools.ts";
import { communityCouncils } from "./community.ts";
import { guides, nhsRoutes } from "./guides.ts";
import { isTopic, topicSlugs } from "./topics.ts";

test("each guide has independent metadata, working topic references and distinct letter choices", () => {
  assert.equal(topicSlugs.length, 16);
  assert.equal(isTopic("__proto__"), false);
  assert.equal(isTopic("toString"), false);
  assert.equal(new Set(Object.values(guides).map(g => g.title)).size, topicSlugs.length);
  assert.equal(new Set(Object.values(guides).map(g => g.description)).size, topicSlugs.length);
  for (const slug of topicSlugs) {
    const g = guides[slug];
    for (const date of [g.updated, g.checked]) {
      assert.equal(new Date(date).toISOString().slice(0, 10), date);
    }
    assert.ok(g.title.length <= 60 && g.description.length <= 165);
    assert.ok(g.routes.length >= 2 && g.sources.length >= 3);
    assert.ok(g.related.every(key => key !== slug && isTopic(key)));
    for (const [, url] of g.sources) assert.match(url, /^(https:\/\/|\/[a-z0-9])/);
  }
  for (const routes of [...Object.values(guides).map(g => g.routes), nhsRoutes]) {
    assert.equal(new Set(routes.map(r => r.label)).size, routes.length);
    for (const r of routes) {
      const draft = buildDraft(r, "", "", "");
      assert.ok(draft.includes(r.request) && draft.includes(r.detail));
      assert.ok(!draft.includes("undefined"));
      const filled = buildDraft(r, "2026-12-31", "My facts", "My request");
      assert.ok(filled.includes("My facts") && filled.includes("My request"));
      assert.equal(filled.includes("31 December 2026"), Boolean(r.date));
    }
  }
});

test("annual award figures and quarterly processing figures match by council", () => {
  assert.equal(communityCouncils.length, 32);
  assert.equal(new Set(communityCouncils.map(c => c.council)).size, 32);
  assert.ok(communityCouncils.every(c => c.awarded >= 0 && c.awarded <= 100 && c.onTime >= 0 && c.onTime <= 100 && c.url.startsWith("https://")));
  for (const [name, onTime] of [["Glasgow City", 82], ["Falkirk", 97], ["Western Isles (Na h-Eileanan Siar)", 79]] as const) {
    assert.equal(communityCouncils.find(c => c.council === name)?.onTime, onTime);
  }
});

test("Scottish holiday closures, commencement date and separate investigation clock", () => {
  assert.deepEqual(dampDates("2026-12-23", "2026-12-30", "2026-12-31"), {
    investigation: "2027-01-12", summary: "2027-01-06", start: "2027-01-08",
  });
  assert.equal(dampDates("2026-10-05", "", "2026-12-31"), null);
  assert.equal(dampDates("2026-10-06", "", "2026-12-31")?.investigation, "2026-10-20");
  assert.equal(dampDates("2026-12-21", "2026-12-20", "2026-12-31"), null);
  assert.equal(dampDates("2026-12-21", "2027-01-01", "2026-12-31"), null);
  assert.equal(checkDate("2028-12-18", { workingDays: 20 }, "2028-12-19"), null);
  assert.equal(checkDate("2027-01-31", { months: 1 }, "2027-02-01"), "2027-02-28");
  assert.equal(checkDate("2026-12-31", { days: 42 }, "2026-12-31"), "2027-02-11");
});

test("shortfall uses the same period and rounds at the end", () => {
  assert.equal(monthlyGap("750", "12", "100", "52"), 316.67);
  assert.equal(monthlyGap("750", "12", "400", "13"), 316.67);
  assert.equal(monthlyGap("750", "12", "200", "26"), 316.67);
  assert.equal(monthlyGap("120", "52", "0", "12"), 520);
  assert.equal(monthlyGap("650", "12", "800", "12"), 0);
  for (const amount of ["", "-4", "4.014", "NaN", "1e5"]) assert.equal(monthlyGap("750", "12", amount, "12"), null);
});
