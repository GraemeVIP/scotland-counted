import { flagsFromChoice, readCookieChoice } from "./consent.ts";
import { site } from "./site.ts";

export const GA4_READY = "sc:ga4-ready";
export type AdvertEnquiry = "advert" | "custom" | "sponsor";
export const advertLinks = 'a[href="/advertise"], a[href^="/advertise#"], a[href^="/advertise?"]';

// Attribution lasts only for the current navigation to the enquiry page.
let placement = "direct";

export function resetAdvertPlacement() {
  placement = "direct";
}

export function advertSlot(link: HTMLElement, path: string) {
  const slot = link.dataset.advertise;
  if (slot && ["home", "article", "menu", "header"].includes(slot)) return slot;
  if (link.closest("footer")) return "footer";
  if (["/about", "/contact", "/faq", "/browse"].includes(path)) return path.slice(1);
  return "other";
}

function canMeasure() {
  return typeof window !== "undefined" && site.analytics.ga4 &&
    typeof window.gtag === "function" && flagsFromChoice(readCookieChoice()).ga4;
}

export function measureAdvertLink(action: "view" | "click", slot: string, page: string) {
  if (!canMeasure() || page === "/advertise") return false;
  if (action === "click") placement = slot;
  window.gtag!("event", `advertise_${action}_${slot}`, { placement: slot, page_path: page });
  return true;
}

export function measureAdvertEnquiry(stage: "start" | "lead", kind: AdvertEnquiry, months: 6 | 12) {
  if (!canMeasure()) return false;
  const fields = { placement, enquiry_type: kind, booking_months: months };
  window.gtag!("event", `advertise_${stage}_${placement}`, fields);
  if (stage === "lead") window.gtag!("event", "generate_lead", { ...fields, lead_source: "advertising" });
  return true;
}
