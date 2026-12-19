"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { COOKIE_CONSENT_EVENT, flagsFromChoice, readCookieChoice } from "@/lib/consent";
import { advertLinks, advertSlot, GA4_READY, measureAdvertLink, resetAdvertPlacement } from "@/lib/advertisingAnalytics";

/*
 * Counts how often each "read more" nudge is seen and clicked, so we can tell
 * which ones actually move people on to another page.
 *
 * Every nudge's outer element carries data-nudge="<name>" (KeepReading, the
 * expenses rail, the "your MP" cards, next step strips and so on). This one
 * listener covers them all, including nudges that only appear after a tool
 * gives its answer. It sends:
 *   nudge_view_<name>  once per page, when half the nudge is on screen
 *   nudge_click_<name> when a link inside it is clicked
 * Both go to GA4 and Clarity through trackEvent.
 */
export default function NudgeTracker() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (pathname !== "/advertise") resetAdvertPlacement();
    const seen = new Set<string>();
    const visible = new Set<HTMLElement>();
    const recordViews = () => {
      if (document.visibilityState !== "visible") return;
      for (const link of visible) {
        if (!link.isConnected) {
          visible.delete(link);
          continue;
        }
        const slot = advertSlot(link, pathname);
        const key = "advertise_" + slot;
        if (!seen.has(key) && measureAdvertLink("view", slot, pathname)) seen.add(key);
      }
    };
    const consentChanged = () => {
      if (!flagsFromChoice(readCookieChoice()).ga4) resetAdvertPlacement();
      else recordViews();
    };
    window.addEventListener(GA4_READY, recordViews);
    window.addEventListener(COOKIE_CONSENT_EVENT, consentChanged);
    document.addEventListener("visibilitychange", recordViews);
    const watched = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target instanceof HTMLElement && e.target.matches(advertLinks)) {
            if (e.isIntersecting && e.intersectionRatio >= 0.5) visible.add(e.target);
            else visible.delete(e.target);
            continue;
          }
          if (!e.isIntersecting) continue;
          const name = (e.target as HTMLElement).dataset.nudge;
          io.unobserve(e.target);
          if (!name || seen.has(name)) continue;
          seen.add(name);
          trackEvent(`nudge_view_${name}`, { nudge: name, page_path: pathname });
        }
        recordViews();
      },
      { threshold: 0.5 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(`[data-nudge], ${advertLinks}`).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();
    // Nudges inside tool answers appear later, after a postcode lookup.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const onClick = (ev: MouseEvent) => {
      const link = (ev.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLElement && link.matches(advertLinks)) {
        recordViews();
        measureAdvertLink("click", advertSlot(link, pathname), pathname);
      }
      const box = link?.closest<HTMLElement>("[data-nudge]");
      const name = box?.dataset.nudge;
      if (!link || !name) return;
      const to = link.getAttribute("href") || "";
      trackEvent("nudge_click", { nudge: name, page_path: pathname, link_to: to });
      trackEvent(`nudge_click_${name}`, { nudge: name, page_path: pathname, link_to: to });
    };
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener(GA4_READY, recordViews);
      window.removeEventListener(COOKIE_CONSENT_EVENT, consentChanged);
      document.removeEventListener("visibilitychange", recordViews);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
