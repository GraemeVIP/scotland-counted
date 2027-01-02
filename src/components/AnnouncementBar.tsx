"use client";

import { FollowLinks } from "@/components/SocialFollow";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BAR_STORAGE_KEY } from "@/lib/announcement";
import { skipAdvicePromotion } from "@/lib/adviceTopics";
import { trackEvent } from "@/lib/analytics";

export default function AnnouncementBar() {
  const pathname = usePathname() || "/";
  const hidden = pathname === "/local-guides" || skipAdvicePromotion(pathname);

  useEffect(() => {
    if (hidden) return;
    const timer = window.setTimeout(() => {
      if (document.documentElement.matches("[data-bar-closed], [data-night-offer]")) return;
      try {
        if (window.sessionStorage.getItem("sc-bar-seen-advice")) return;
        window.sessionStorage.setItem("sc-bar-seen-advice", "1");
      } catch {
        // Private browsing can block storage.
      }
      trackEvent("banner_view_advice", { page_path: pathname, banner_variant: "advice" });
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [pathname, hidden]);

  if (hidden) return null;

  function click() {
    trackEvent("announcement_banner_click", { page_path: pathname, banner_variant: "advice" });
    trackEvent("banner_click_advice", { page_path: pathname, banner_variant: "advice" });
  }

  function close() {
    trackEvent("announcement_banner_close", { page_path: pathname, banner_variant: "advice" });
    trackEvent("banner_close_advice", { page_path: pathname, banner_variant: "advice" });
    document.documentElement.setAttribute("data-bar-closed", "");
    try {
      window.localStorage.setItem(BAR_STORAGE_KEY, "closed");
    } catch {
      // The strip stays closed for the current page.
    }
  }

  return (
    <aside
      aria-label="Featured on Scotland Counted"
      className="announce-top no-print relative z-[60] text-white"
    >
      <div className="ui mx-auto flex min-h-12 max-w-[1440px] items-center gap-2 px-3 sm:gap-4 sm:px-5">
        <Link
          href="/advice"
          onClick={click}
          className="group flex min-h-11 min-w-0 flex-1 items-center gap-3 py-2 text-[15px] leading-snug text-white no-underline"
        >
          <svg className="hidden shrink-0 text-[#ffda80] sm:block" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 14a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4zM7.5 8.5h9M7.5 12.5h5" />
          </svg>
          <span className="font-[550]">
            Need free, private help with an everyday problem?{" "}
            <span className="hidden font-normal text-[#c6d6f3] lg:inline">We’ll reply within 48 hours.</span>
          </span>
          <span className="ml-auto shrink-0 font-semibold text-[#ffda80] underline-offset-4 group-hover:underline sm:ml-1">Free advice →</span>
        </Link>
        <Link
          className="hidden shrink-0 items-center rounded-full border border-[#ffda80]/55 bg-[#ffda80]/12 px-3 py-1 text-[14px] font-semibold text-[#ffda80] no-underline transition-colors hover:bg-[#ffda80]/22 md:inline-flex"
          href="/the-count"
        >
          Free weekly email
        </Link>
        <div className="hidden shrink-0 items-center gap-2 text-[#c6d6f3] xl:flex">
          <FollowLinks placement="banner" />
          <span aria-hidden="true" className="h-4 w-px bg-white/25" />
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close this message"
          title="Close"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-[#d3dff7] transition-colors hover:bg-white/10 hover:text-white"
        >
          <span className="sr-only">Close</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
