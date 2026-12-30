import type { NextConfig } from "next";
import { site } from "./site.config";
import { exactMatchRedirects } from "./src/lib/routeMap";
import { pageHeaderRules } from "./src/headerRules";

/**
 * Next's dev server compiles modules through eval(), so a script-src without
 * 'unsafe-eval' stops React hydrating, silently. Every page still renders,
 * because the HTML is server-produced, but nothing is interactive: no button
 * has a handler, and the console says nothing. It looks like broken features
 * rather than a blocked policy.
 *
 * Production never uses eval, so the deployed policy stays strict. This is the
 * one difference between the two.
 */
const isDev = process.env.NODE_ENV === "development";

/*
 * Analytics hosts are added to the policy only for the tools that are
 * switched on in site.config.ts. Leave an ID blank and its hosts never enter
 * the header, so the policy is never looser than what is actually running.
 *
 * This is also the failure mode worth knowing about: a blocked analytics
 * script does not warn anybody. The tool simply reports no traffic, which
 * reads as "nobody visited" rather than "the browser refused to load it".
 */
const ga4 = Boolean(site.analytics.ga4);
const clarity = Boolean(site.analytics.clarity);

const analyticsScript = [
  ...(ga4
    ? [
        "https://www.googletagmanager.com",
        "https://*.googletagmanager.com",
        "https://*.google-analytics.com",
        "https://*.analytics.google.com",
      ]
    : []),
  ...(clarity ? ["https://www.clarity.ms", "https://*.clarity.ms"] : []),
];

const analyticsConnect = [
  ...(ga4
    ? [
        "https://*.google-analytics.com",
        "https://*.analytics.google.com",
        "https://*.googletagmanager.com",
      ]
    : []),
  // Clarity ingests through Bing's collector as well as its own host.
  ...(clarity ? ["https://*.clarity.ms", "https://c.bing.com"] : []),
];

const analyticsImg = [
  ...(ga4 ? ["https://*.google-analytics.com", "https://*.googletagmanager.com"] : []),
  ...(clarity ? ["https://*.clarity.ms", "https://c.bing.com"] : []),
];

const join = (base: string[], extra: string[]) => [...base, ...extra].join(" ");

const captchaHosts = ["https://hcaptcha.com", "https://*.hcaptcha.com"];
const scriptSrc = join(
  ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
  [...analyticsScript, ...captchaHosts]
);

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self' https://api.web3forms.com",
      `connect-src ${join(
        ["'self'", "https://api.postcodes.io", "https://api.web3forms.com", "https://tiles.openfreemap.org"],
        [...analyticsConnect, ...captchaHosts]
      )}`,
      "font-src 'self' data:",
      `img-src ${join(["'self'", "data:", "blob:"], analyticsImg)}`,
      `script-src ${scriptSrc}`,
      `style-src 'self' 'unsafe-inline' ${captchaHosts.join(" ")}`,
      "object-src 'none'",
      // Both frames load only after the visitor interacts with the relevant control.
      `frame-src 'self' https://www.youtube-nocookie.com ${captchaHosts.join(" ")}`,
      "manifest-src 'self'",
      "worker-src 'self' blob:",
    ].join("; "),
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/private/briefing/files/*": ["./src/app/private/briefing/_pack/**/*"],
  },
  async redirects() {
    return [
      /* Old addresses to their exact match replacements. See src/lib/routeMap.ts. */
      ...exactMatchRedirects().map((r) => ({ ...r, statusCode: 301 as const })),
      {
        /*
         * The receipts page was merged into the MP expenses scandal roundup
         * (22 Nov 2026). Everything it held now lives on that page.
         */
        source: "/mp-expenses-scotland/receipts",
        destination: "/blog/worst-scottish-mp-expenses",
        statusCode: 301 as const,
      },
      {
        /*
         * This URL promised a finder and served a letter writer for months.
         * The letter writer now lives at /email-your-mp-and-msp, and this
         * address does what it always said: people searching "find my MP"
         * land on the page that finds their MP.
         */
        source: "/find-my-mp-and-msp",
        destination: "/who-is-my-msp",
        statusCode: 301 as const,
      },
      {
        /* Screaming Frog caught an old internal link pointing here. */
        source: "/representatives/mps",
        destination: "/representatives",
        statusCode: 301 as const,
      },
      {
        /* Malformed slash variant observed in Search Console. */
        source: "/blog/council-tax-rises-scotland-2026/27",
        destination: "/council-tax-increase-scotland",
        statusCode: 301 as const,
      },
      {
        /* Expanded from North Ayrshire to all 32 Scottish councils (24 Nov 2026). */
        source: "/blog/north-ayrshire-school-taxi-spending",
        destination: "/blog/scottish-councils-school-taxi-spending",
        statusCode: 301 as const,
      },
      {
        /* MSP star ratings archived ahead of OSCR charity application (25 Nov 2026). */
        source: "/msp-reviews/:slug*",
        destination: "/representatives/msps",
        statusCode: 301 as const,
      },
      {
        /* Consolidate thin city minimum wage spin offs into the main Scottish hub after Dec 2026 core update. */
        source: "/minimum-wage-in-glasgow-scotland",
        destination: "/minimum-wage-scotland",
        statusCode: 301 as const,
      },
      {
        source: "/blog/minimum-wage-in-glasgow-scotland",
        destination: "/minimum-wage-scotland",
        statusCode: 301 as const,
      },
      {
        source: "/minimum-wage-in-edinburgh-scotland",
        destination: "/minimum-wage-scotland",
        statusCode: 301 as const,
      },
      {
        source: "/blog/minimum-wage-in-edinburgh-scotland",
        destination: "/minimum-wage-scotland",
        statusCode: 301 as const,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      /*
       * noindex off the real domain, frame protection, moderation pages. Static
       * rules, so Vercel applies them without running a function per request.
       */
      ...pageHeaderRules(new URL(site.url).host),
    ];
  },
};

export default nextConfig;
