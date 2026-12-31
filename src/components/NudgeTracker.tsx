"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { adviceEvent, adviceLink, adviceSlot, resetAdviceEntry } from "@/lib/adviceAnalytics";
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
    const advicePage = pathname === "/advice";
    if (!advicePage) resetAdviceEntry();
    const adviceSelector = advicePage ? "#advice-heading, #advice-message" : 'a[href="/advice"], a[href="/advice#question"]';
    const seen = new Set<string>();
    const visible = new Set<HTMLElement>();
    const recordViews = () => {
      if (document.visibilityState !== "visible") return;
      if (advicePage && !seen.has("advice_page") && adviceEvent("page_view")) seen.add("advice_page");
      for (const link of visible) {
        if (!link.isConnected) {
          visible.delete(link);
          continue;
        }
        if (link.matches(adviceSelector)) {
          if (advicePage) {
            if (!seen.has("advice_form") && adviceEvent("form_view")) seen.add("advice_form");
          } else {
            const slot = adviceSlot(link);
            const key = "advice_" + slot;
            if (!seen.has(key) && adviceLink("view", slot)) seen.add(key);
          }
          continue;
        }
        const slot = advertSlot(link, pathname);
        const key = "advertise_" + slot;
        if (!seen.has(key) && measureAdvertLink("view", slot, pathname)) seen.add(key);
      }
    };
    const consentChanged = () => {
      if (!flagsFromChoice(readCookieChoice()).ga4) {
        resetAdvertPlacement();
        resetAdviceEntry();
      } else recordViews();
    };
    window.addEventListener(GA4_READY, recordViews);
    window.addEventListener(COOKIE_CONSENT_EVENT, consentChanged);
    document.addEventListener("visibilitychange", recordViews);
    const watched = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target instanceof HTMLElement && e.target.matches(`${advertLinks}, ${adviceSelector}`)) {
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
      document.querySelectorAll<HTMLElement>(`[data-nudge], ${advertLinks}, ${adviceSelector}`).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();
    recordViews();
    // Nudges inside tool answers appear later, after a postcode lookup.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    const onClick = (ev: MouseEvent) => {
      const link = (ev.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLElement && !advicePage && link.matches(adviceSelector)) {
        recordViews();
        adviceLink("click", adviceSlot(link), !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey);
      }
      if (advicePage && link) {
        const href = link.getAttribute("href");
        if (href === "#question") adviceEvent(link.closest("#examples") ? "return_click" : "hero_click");
        else if (href === "#examples") adviceEvent("examples_click");
        else if (href === "#how-we-help") adviceEvent("guidance_click");
        else if (href === "/privacy" && link.closest("#question")) adviceEvent("privacy_click");
        else if (href === "/struggling-right-now-scotland" && link.closest("main")) adviceEvent("urgent_click");
        else if (link.closest("#examples")) adviceEvent("guide_click");
      }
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
    const onToggle = (event: Event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.open && event.target.closest("#examples")) {
        adviceEvent("example_open");
      }
    };
    if (advicePage) document.addEventListener("toggle", onToggle, true);
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener(GA4_READY, recordViews);
      window.removeEventListener(COOKIE_CONSENT_EVENT, consentChanged);
      document.removeEventListener("visibilitychange", recordViews);
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("click", onClick, true);
    };
  }, [pathname]);

  return null;
}
