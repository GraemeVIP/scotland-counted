import assert from "node:assert/strict";
import test from "node:test";
import { countGuide, countTool } from "./toolCount.ts";
import { validAction, ukDay } from "./toolTotals.ts";
import { councils } from "./data/councils.ts";

test("counts only named milestones and public guide options", () => {
  for (const action of ["benefits_started", "benefits_completed", "energy_started",
    "energy_completed", "energy_council_lookup", "advice_accepted", "draft_started", "draft_exported"]) {
    assert.equal(validAction(action), true);
  }
  for (const { slug } of councils) {
    for (const format of ["print", "share", "image", "pdf"]) {
      assert.ok(validAction(`guide/charity/${slug}/${format}/logo`));
      assert.ok(validAction(`guide/home/${slug}/${format}/plain`));
    }
    assert.ok(validAction(`guide/bins/${slug}/calendar/plain`));
    assert.ok(validAction(`guide/family/${slug}/qr/plain`));
  }
  for (const value of ["", "__proto__", "draft_started/medical", "draft_exported?text=personal", "benefits_completed/100", "energy_completed/yes",
    "advice_accepted\n", "advice_accepted?email=someone", '{"answer":"no"}',
    "guide/home/angus/pdf/logo", "guide/housing/angus/qr/logo", "guide/work/angus/calendar/logo",
    "guide/charity/not-a-council/image/logo", "guide/work/angus/pdf/plain/anything",
    "guide/charity/angus/pdf/plain\n", "guide/bins/angus/print/plain"]) {
    assert.equal(validAction(value), false, value);
  }
});

test("the counter sends no cookies, answer fields, page path or identifiers", t => {
  const requests: RequestInit[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    assert.equal(url, "/api/tool-count");
    requests.push(options);
    return new Response(null, { status: 204 });
  });
  countTool("benefits_started");
  countTool("benefits_completed");
  countGuide("work", "angus", "pdf", true);
  countGuide("bins", "angus", "calendar");
  assert.deepEqual(requests.map(request => request.body), [
    "benefits_started", "benefits_completed", "guide/work/angus/pdf/logo", "guide/bins/angus/calendar/plain",
  ]);
  for (const request of requests) {
    assert.deepEqual(request, { method: "POST", mode: "same-origin", credentials: "omit",
      referrerPolicy: "origin", keepalive: true, body: request.body });
  }
});

test("a blocked counter never interrupts the visitor", t => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("blocked"); });
  assert.doesNotThrow(() => countTool("advice_accepted"));
});

test("the daily report follows UK midnight in winter and summer", () => {
  assert.equal(ukDay(new Date("2026-12-29T23:30:00Z")), "2026-12-29");
  assert.equal(ukDay(new Date("2026-06-29T23:30:00Z")), "2026-06-30");
});
