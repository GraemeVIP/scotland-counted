"use client";

import { Analytics } from "@vercel/analytics/next";

export default function VercelAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        if (url.pathname.startsWith("/benefits-calculator") || url.pathname.startsWith("/private/") || url.pathname === "/classroom" || url.pathname.startsWith("/classroom/") || url.pathname.startsWith("/review-moderation/")) return null;
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
