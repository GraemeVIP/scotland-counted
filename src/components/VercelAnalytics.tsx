"use client";

import { Analytics } from "@vercel/analytics/next";
import { isAnalyticsExcludedPath } from "@/lib/analyticsPaths";

export default function VercelAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        if (isAnalyticsExcludedPath(url.pathname)) return null;
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      }}
    />
  );
}
