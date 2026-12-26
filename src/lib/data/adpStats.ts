/**
 * How Adult Disability Payment claims, checks and appeals turn out.
 *
 * Source: Social Security Scotland, Adult Disability Payment statistics to
 * 31 October 2026, published December 2026, Tables 1, 9, 26 and 29.
 * "This year" is April to October 2026. Update when the next quarter lands.
 */
export const ADP_STATS_URL =
  "https://www.socialsecurity.gov.scot/publications/2026/12/adult-disability-payment-statistics-to-31-october-2026";

export const adpStats = {
  /** 19,475 awarded and 41,010 refused of 61,650 decided. */
  claimsAwardedPct: 32,
  claimsRefusedPct: 67,
  /** Working days from getting part 2, the middle case, October 2026. */
  waitWorkingDays: 82,
  /** 6,480 allowed of 18,915 finished. */
  checksChangedPct: 34,
  /** All appeal hearings, 960 of 1,780. Also 54% since the benefit began. */
  appealsWonPct: 54,
} as const;

/** Tribunals Statistics Quarterly, July to September 2026. Cases decided at a hearing across Great Britain. */
export const TRIBUNAL_STATS_URL =
  "https://www.gov.uk/government/statistics/tribunals-statistics-quarterly-july-to-september-2026/tribunal-statistics-quarterly-july-to-september-2026";
export const tribunalWins = { universalCredit: 45, pip: 67 } as const;
