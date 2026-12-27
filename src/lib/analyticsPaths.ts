/**
 * Top-level route sections excluded from analytics or cookie prompts.
 *
 * Matched by the first path segment (without leading slashes) so client bundles
 * and inline scripts never emit literal "/private/", "/classroom/", or
 * "/review-moderation/" strings that crawlers scrape and fetch as 404 URLs.
 */
export const ANALYTICS_EXCLUDED_SECTIONS = [
  "benefits-calculator",
  "private",
  "classroom",
  "review-moderation",
] as const;

export const COOKIE_SKIP_SECTION = "review-moderation";

export function firstPathSegment(pathname: string): string {
  return pathname.split("/")[1] ?? "";
}

export function isAnalyticsExcludedPath(pathname: string): boolean {
  const section = firstPathSegment(pathname);
  return (ANALYTICS_EXCLUDED_SECTIONS as readonly string[]).includes(section);
}
