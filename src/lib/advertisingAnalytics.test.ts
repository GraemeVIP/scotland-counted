import test from "node:test";
import assert from "node:assert/strict";
import { measureAdvertLink, measureAdvertEnquiry, resetAdvertPlacement } from "./advertisingAnalytics.ts";

test("advertising events respect consent and keep form contents out of GA4", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  let choice = "rejected";
  const hits: unknown[][] = [];
  Object.defineProperty(globalThis, "window", { configurable: true, value: {
    localStorage: { getItem: () => choice },
    gtag: (...args: unknown[]) => hits.push(args),
  } });
  try {
    assert.equal(measureAdvertLink("view", "article", "/blog/a"), false);
    choice = "clarity-only";
    assert.equal(measureAdvertEnquiry("lead", "custom", 12), false);
    choice = "ga4-only";
    assert.equal(measureAdvertLink("view", "header", "/advertise"), false);
    measureAdvertLink("view", "article", "/blog/a");
    measureAdvertLink("click", "article", "/blog/a");
    measureAdvertEnquiry("start", "advert", 6);
    assert.deepEqual(hits.map(hit => hit[1]), [
      "advertise_view_article", "advertise_click_article", "advertise_start_article",
    ]);
    measureAdvertEnquiry("lead", "sponsor", 12);
    assert.equal(hits[3][1], "advertise_lead_article");
    assert.deepEqual(hits[4], ["event", "generate_lead", {
      placement: "article", enquiry_type: "sponsor", booking_months: 12, lead_source: "advertising",
    }]);
    resetAdvertPlacement();
    measureAdvertEnquiry("start", "custom", 6);
    assert.equal(hits[5][1], "advertise_start_direct");
    choice = "rejected";
    assert.equal(measureAdvertEnquiry("lead", "custom", 6), false);
    assert.equal(hits.length, 6);
  } finally {
    resetAdvertPlacement();
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
