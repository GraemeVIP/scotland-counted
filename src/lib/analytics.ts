import { site } from "./site.ts";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

export type ShareMethod =
  | "messenger"
  | "whatsapp"
  | "facebook"
  | "copy_tiktok"
  | "linkedin"
  | "bluesky"
  | "reddit"
  | "email"
  | "copy_link"
  | "native_share"
  | "download_image"
  | "copy_claim"
  | "copy_embed";

/**
 * Sends a custom event to GA4, and the same event name to Microsoft Clarity,
 * if each is configured and loaded.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function" && site.analytics.ga4) {
    window.gtag("event", eventName, params);
  }
  // The same moment as a Clarity custom event, so recordings can be filtered by it.
  if (typeof window.clarity === "function" && site.analytics.clarity) {
    window.clarity("event", eventName);
  }
}

/**
 * Tracks a built-in share action in both GA4 (standard `share` event with
 * method and page) and Microsoft Clarity (custom tags + aggregate and
 * per-platform events so shares can be filtered cleanly).
 */
export function trackShare(
  method: ShareMethod,
  {
    contentType = "page",
    itemId,
    pagePath,
  }: { contentType?: string; itemId?: string; pagePath?: string } = {},
) {
  if (typeof window === "undefined") return;
  const resolvedPath = pagePath || window.location.pathname || "/";
  const resolvedItem = itemId || resolvedPath;

  if (typeof window.gtag === "function" && site.analytics.ga4) {
    window.gtag("event", "share", {
      method,
      content_type: contentType,
      item_id: resolvedItem,
      page_path: resolvedPath,
    });
  }

  if (typeof window.clarity === "function" && site.analytics.clarity) {
    window.clarity("set", "share_method", method);
    window.clarity("set", "share_page", resolvedPath);
    window.clarity("event", "share_click");
    window.clarity("event", `share_${method}`);
  }
}
