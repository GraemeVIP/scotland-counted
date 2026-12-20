import { flagsFromChoice, readCookieChoice } from "./consent.ts";
import { site } from "./site.ts";

export type AdviceSlot = "banner" | "home" | "article" | "panel" | "menu" | "footer" | "content" | "guide" | "search";
type AdviceEvent =
  | "page_view" | "form_view" | "form_start" | "form_ready" | "form_invalid"
  | "submit_attempt" | "submit_failed" | "submit_retry" | "request_sent"
  | "topics_open" | "topics_used" | "example_open" | "examples_click" | "guide_click"
  | "hero_click" | "return_click" | "urgent_click" | "privacy_click" | "guidance_click";

// Only a fixed placement label survives the client-side navigation to /advice.
let entry: AdviceSlot | "direct" = "direct";

export function resetAdviceEntry() {
  entry = "direct";
}

function emit(event: string, placement: typeof entry) {
  if (typeof window === "undefined" || !site.analytics.ga4 || !flagsFromChoice(readCookieChoice()).ga4) {
    resetAdviceEntry();
    return false;
  }
  if (typeof window.gtag !== "function") return false;
  try {
    window.gtag("event", event, { placement });
    return true;
  } catch {
    // Analytics must never affect form delivery or a reader's navigation.
    return false;
  }
}

export function adviceEvent(event: AdviceEvent) {
  const measured = emit(`advice_${event}`, entry);
  // Standard event reports can break down completions without a custom dimension.
  // Only advice_request_sent should be marked as the key event.
  if (event === "request_sent" && measured) emit(`advice_via_${entry}`, entry);
  return measured;
}

export function adviceLink(action: "view" | "click", slot: AdviceSlot, navigate = true) {
  const measured = emit(`advice_${action}_${slot}`, slot);
  if (action === "click" && navigate) entry = measured ? slot : "direct";
  return measured;
}

export function adviceSlot(link: HTMLElement): AdviceSlot {
  if (link.closest("[data-advice-guide]")) return "guide";
  if (link.closest(".announce-top")) return "banner";
  if (link.closest("footer")) return "footer";
  if (link.closest("header, nav, [role=dialog]")) return "menu";
  if (link.closest("#free-advice")) return "home";
  if (link.closest("[data-advice-panel]")) return link.closest("main") ? "article" : "panel";
  return "content";
}
