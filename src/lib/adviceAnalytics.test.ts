import test from "node:test";
import assert from "node:assert/strict";
import { adviceEvent, adviceLink, adviceSlot, resetAdviceEntry } from "./adviceAnalytics.ts";

test("advice attribution uses only fixed labels and stops on consent withdrawal", () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  let consent = "clarity-only";
  const events: unknown[][] = [];
  const browser = {
    localStorage: { getItem: () => consent },
    gtag: (...args: unknown[]) => { events.push(args); },
  };
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  try {
    assert.equal(adviceLink("view", "home"), false);
    assert.equal(adviceEvent("form_start"), false);
    consent = "ga4-only";
    adviceLink("view", "article");
    adviceLink("click", "article");
    adviceLink("click", "footer", false);
    adviceEvent("form_start");
    adviceEvent("topics_used");
    adviceEvent("submit_attempt");
    adviceEvent("submit_failed");
    adviceEvent("submit_retry");
    adviceEvent("submit_attempt");
    adviceEvent("request_sent");
    assert.deepEqual(events.map(hit => hit[1]), [
      "advice_view_article", "advice_click_article", "advice_click_footer", "advice_form_start",
      "advice_topics_used", "advice_submit_attempt", "advice_submit_failed", "advice_submit_retry",
      "advice_submit_attempt", "advice_request_sent", "advice_via_article",
    ]);
    for (const event of events.slice(3)) assert.deepEqual(event[2], { placement: "article" });
    consent = "rejected";
    assert.equal(adviceEvent("request_sent"), false);
    assert.equal(events.length, 11);
    consent = "accepted";
    adviceEvent("page_view");
    assert.deepEqual(events.at(-1), ["event", "advice_page_view", { placement: "direct" }]);
    browser.gtag = () => { throw new Error("blocked"); };
    assert.equal(adviceEvent("request_sent"), false);
  } finally {
    resetAdviceEntry();
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
});

test("advice links are attributed to the visible placement, not the topic or URL", () => {
  function slot(...ancestors: string[]) {
    return adviceSlot({ closest: (selector: string) => ancestors.includes(selector) ? {} : null } as HTMLElement);
  }
  assert.equal(slot("[data-advice-guide]", "main"), "guide");
  assert.equal(slot(".announce-top"), "banner");
  assert.equal(slot("#free-advice", "[data-advice-panel]", "main"), "home");
  assert.equal(slot("footer", "header, nav, [role=dialog]"), "footer");
  assert.equal(slot("header, nav, [role=dialog]"), "menu");
  assert.equal(slot("[data-advice-panel]", "main"), "article");
  assert.equal(slot("[data-advice-panel]"), "panel");
  assert.equal(slot("main"), "content");
});
