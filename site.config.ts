/**
 * Single source of truth for site identity.
 * Change these values and every page, meta tag, sitemap entry and
 * structured-data block updates with them.
 */

export const site = {
  name: "Scotland Counted",
  shortName: "Scotland Counted",

  /**
   * The permanent home. Used for canonical URLs, the sitemap, Open Graph tags
   * and JSON-LD, and by src/middleware.ts to decide which host may be indexed:
   * any host that is not this one is served noindex. No trailing slash.
   */
  url: "https://scotlandcounted.org.uk",

  tagline: "A free guide to poverty, work and living costs in Scotland.",
  description:
    "Scotland Counted is a free, independent guide to poverty, work and living costs across Scotland. See the facts for your area, understand who has the power to change things and open a ready-written email to your MP and MSP.",

  locale: "en_GB",
  themeColor: "#2a78d6",

  /**
   * Site publisher identity. All pages, articles and datasets publish under
   * Scotland Counted directly.
   */
  author: {
    name: "Scotland Counted",
    role: "Independent public data",
    url: "https://scotlandcounted.org.uk/methods",
  },

  organisation: {
    name: "Scotland Counted",
    url: "https://scotlandcounted.org.uk",
  },

  /**
   * The site publishes itself. Name comes from site.name, so there is nothing
   * here to fall out of step with it.
   *
   * Nothing in this block asserts a legal form, a qualification, an award or a
   * reviewer, because the site has none of those and structured data is not
   * the place to imply otherwise. The two policy paths are real pages, and a
   * test fails if either stops being one.
   */
  publisher: {
    /** 180x180 square mark from the app/apple-icon.png file convention. */
    logo: "/apple-icon.png",
    logoWidth: 180,
    logoHeight: 180,
    publishingPrinciples: "/methods",
    correctionsPolicy: "/corrections",
    description:
      "Independent public data for Scotland. Scotland Counted publishes what the official record shows about poverty, work, pay and living costs in every Scottish council area, with the source and the working set out beside each figure.",
  },

  /** Contact is handled through /contact rather than a published personal inbox. */
  contactEmail: "",

  /**
   * Handles only, no @ and no URL, the code adds both.
   *
   * The X handle does more than add a footer link: it becomes twitter:site and
   * twitter:creator, so a shared link renders a card attributed to the account
   * with a follow path back to it. Without it a post can travel and leave no
   * way to find who published the thing. It is also listed in sameAs, which is
   * how a search engine ties the profile and the site to one publisher.
   *
   * Leave any of these blank and the link and its tags disappear.
   */
  social: {
    x: "ScotlandCounted",
    facebook: "https://www.facebook.com/people/Scotland-Counted/61596689196491/",
    bluesky: "",
    linkedin: "",
  },

  /**
   * The old council alert form stays disabled. Registrations of interest use the contact form ID.
   */
  web3formsKey: "",

  /**
   * Analytics. Every field is off until you paste an ID in, and each one is
   * independent, filling in one does not switch on the others.
   *
   * Two things happen automatically when you do fill them in. The
   * Content-Security-Policy in next.config.ts opens up only the hosts that
   * the tools you enabled actually need, so the policy stays tight for
   * anything you leave blank. And the privacy page reads these values, so
   * what it tells people is always what is really running.
   *
   * GA4 only loads after explicit consent from CookieBanner. Clarity runs in
   * cookieless mode until accepted, then upgrades via consentv2. Keep these
   * IDs set and gate behaviour via src/lib/consent.ts and Analytics.tsx so the
   * privacy page disclosures stay accurate.
   */
  analytics: {
    /** GA4 measurement ID, looks like G-XXXXXXXXXX. */
    ga4: "G-5XZC7EX4KP",
    /** Microsoft Clarity project ID, from the Clarity dashboard URL. */
    clarity: "xvpsd85ara",
    /**
     * Search Console: the content="…" value from the HTML-tag method, not the
     * whole tag. Verification only, it sets no cookie and collects nothing.
     */
    googleSiteVerification: "",
  },

  /** Last full data refresh, shown in the footer. */
  dataUpdated: "July 2026",

  /**
   * The same refresh as an ISO date. This is the one source of truth for every
   * machine-readable date on the site, sitemap lastmod and the dateModified in
   * article structured data both read it, so they can never drift apart or fall
   * back to "whenever this happened to build". Update it with dataUpdated.
   */
  dataCheckedISO: "2026-07-31",
} as const;

export type Site = typeof site;
