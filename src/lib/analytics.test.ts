import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { trackShare } from "./analytics.ts";

describe("trackShare", () => {
  it("sends GA4 share event and Clarity tags/events cleanly", () => {
    const gtagCalls: unknown[][] = [];
    const clarityCalls: unknown[][] = [];

    const prevWindow = (globalThis as Record<string, unknown>).window;
    (globalThis as Record<string, unknown>).window = {
      location: { pathname: "/blog/euan-stainbank-mp-billboard-expenses-falkirk" },
      gtag: (...args: unknown[]) => gtagCalls.push(args),
      clarity: (...args: unknown[]) => clarityCalls.push(args),
    };

    try {
      trackShare("whatsapp", {
        contentType: "page",
        itemId: "/blog/euan-stainbank-mp-billboard-expenses-falkirk",
      });

      assert.deepEqual(gtagCalls, [
        [
          "event",
          "share",
          {
            method: "whatsapp",
            content_type: "page",
            item_id: "/blog/euan-stainbank-mp-billboard-expenses-falkirk",
            page_path: "/blog/euan-stainbank-mp-billboard-expenses-falkirk",
          },
        ],
      ]);

      assert.deepEqual(clarityCalls, [
        ["set", "share_method", "whatsapp"],
        ["set", "share_page", "/blog/euan-stainbank-mp-billboard-expenses-falkirk"],
        ["event", "share_click"],
        ["event", "share_whatsapp"],
      ]);
    } finally {
      if (prevWindow === undefined) {
        delete (globalThis as Record<string, unknown>).window;
      } else {
        (globalThis as Record<string, unknown>).window = prevWindow;
      }
    }
  });

  it("no-ops safely when window is undefined", () => {
    assert.doesNotThrow(() => trackShare("copy_link"));
  });
});
