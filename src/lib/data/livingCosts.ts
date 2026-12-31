/**
 * What full-time minimum wage actually buys in Glasgow.
 *
 * Everything here is either published or is arithmetic on published figures,
 * and the arithmetic is shown so anyone can check it. Take-home is computed
 * from the published Scottish bands and the published National Insurance
 * rates rather than quoted from a calculator, so the working is auditable
 * rather than asserted.
 */

import { calculate } from "@/lib/tax/engine";
import { councilTaxByBand, waterCharges2026 } from "@/lib/data/councilTax";
import { MINIMUM_WAGE } from "@/lib/data/quickAnswers";
import { CITY_PAY, PRIVATE_RENTS, FULL_TIME } from "@/lib/data/money";

const HOURLY = MINIMUM_WAGE.current.over21;
const HOURS = FULL_TIME.hours;
const WEEKS = FULL_TIME.weeks;

export const minimumWage = {
  hourly: HOURLY,
  hours: HOURS,
  weeklyGross: HOURLY * HOURS,
  annualGross: HOURLY * HOURS * WEEKS,
  monthlyGross: (HOURLY * HOURS * WEEKS) / 12,
  from: "1 April 2026",
  sourceId: "minimum-wage-2026",
};

/**
 * Take-home comes from the shared tax engine in src/lib/tax/engine.ts, which
 * also powers the public calculator. It used to be worked out here from a
 * second copy of the Scottish bands, with National Insurance taken on the
 * weekly threshold (£242) rather than the annual one (£12,570). Those two
 * bases do not reconcile (£242 × 52 is £12,584), so the same wage came out
 * £1.12 apart depending on which page you read. One engine, one answer.
 */
export const minimumWageTakeHome = (() => {
  const gross = minimumWage.annualGross;
  const r = calculate(gross, "scotland");
  return {
    gross,
    tax: r.tax.total,
    ni: r.ni.total,
    annual: r.net,
    monthly: r.net / 12,
    sourceIds: ["scottish-tax-2026", "ni-rates-2026"],
  };
})();

/**
 * The same ONS rent the city minimum wage pages use, so every Glasgow budget
 * on the site starts from one figure. The Scottish Government's advertised
 * rent (£865 in 2025) is a different measure, new lets only, and is kept for
 * the Local Housing Allowance comparison where that is the right one.
 */
export const glasgowRent = {
  monthly: CITY_PAY["glasgow-city"].rent.oneBed,
  scotlandMonthly: PRIVATE_RENTS.scotland.oneBed,
  size: "one bedroom",
  area: CITY_PAY["glasgow-city"].rentArea,
  period: PRIVATE_RENTS.month,
  sourceId: "ons-pipr-2026-12",
};

/** Rent as a share of gross pay, before a penny of tax comes off. */
export const rentShareOfGross = glasgowRent.monthly / minimumWage.monthlyGross;

/** Rent as a share of what actually reaches the bank account. */
export const rentShareOfTakeHome = glasgowRent.monthly / minimumWageTakeHome.monthly;

/** What is left each month once rent is paid, out of take home pay. */
export const leftAfterRentMonthly = minimumWageTakeHome.monthly - glasgowRent.monthly;

/**
 * The Minimum Income Standard is the rigorous version of this calculation:
 * what the public agrees a household needs for a decent life, priced up by
 * Loughborough. Better than anything we could assemble ourselves.
 */
export const minimumIncomeStandard = [
  {
    household: "A single adult",
    covers: 73,
    note: "Working full time at the legal minimum still left them 27% short of a basic, decent standard of living.",
  },
  {
    household: "A lone parent renting privately with two young children",
    covers: 67,
    note: "A third short in the 2026 study, even in full time work at the legal minimum.",
  },
];

/** Earnings taper and 2026/27 Universal Credit allowances. */
export const benefitsComparison = {
  taperPence: 55,
  keptPence: 45,
  workAllowanceWithHousing: 427,
  workAllowanceWithoutHousing: 710,
  singleOver25Monthly: 424.9,
  healthElementMonthly: 429.8,
  get outOfWorkMaxMonthly() {
    return this.singleOver25Monthly + this.healthElementMonthly;
  },
  get outOfWorkMaxAnnual() {
    return this.outOfWorkMaxMonthly * 12;
  },
  sourceIds: ["uc-what-youll-get", "uc-earnings"],
};


/**
 * What the bills have done, then against now.
 *
 * People do not experience inflation as a percentage. They experience it as
 * the same shop costing more, so these are shown as what changed and over
 * what period, with the comparison period named.
 */
export const costsThenAndNow = [
  {
    what: "Energy",
    now: "£2,166 a year from January 2027",
    detail: "Ofgem cap for a typical dual fuel home paying by direct debit, January to March 2027",
    change: "26% higher",
    against: "than October to December 2026 (£1,723 on the same typical use)",
    sourceId: "ofgem-cap-jan-2027",
  },
  {
    what: "Food",
    now: "37.3% dearer",
    detail: "The price of food and non alcoholic drinks across the UK, November 2021 to November 2026",
    change: "1.5% higher in a year",
    against: "from November 2025 to November 2026",
    sourceId: "ons-cpi-food-nov-2026",
  },
];

/**
 * Council tax and water, Glasgow Band A.
 *
 * Glasgow's own site blocks automated access, so these come from the national
 * dataset instead: the Scottish Government publishes council tax by band for
 * all 32 councils, and Scottish Water publishes the unmetered charges. Between
 * them the whole bill is traceable to source without going near the council.
 */
export const councilTax = {
  band: "A",
  councilTax2026: councilTaxByBand["glasgow-city"].A,
  water: waterCharges2026.A.water,
  wasteWater: waterCharges2026.A.wasteWater,
  get waterCombined() {
    return this.water + this.wasteWater;
  },
  get annualTotal() {
    return this.councilTax2026 + this.waterCombined;
  },
  get monthly() {
    return this.annualTotal / 12;
  },
  sourceIds: ["council-tax-scotland", "scottish-water-2026"],
};

/** The Ofgem cap, as a monthly figure for the budget. */
export const energyMonthly = 2166 / 12;

/** Monthly examples use the same net earnings as the pay guide. */
const netEarnings = Math.round(minimumWageTakeHome.monthly * 100) / 100;
const taper = benefitsComparison.taperPence / 100;
const single = benefitsComparison.singleOver25Monthly;
const allowance = benefitsComparison.workAllowanceWithHousing;
const child = 303.94;
const childAward = single + 2 * child - (netEarnings - allowance) * taper;
export const universalCredit = {
  taper,
  standardAllowance: single,
  childElement: child,
  workAllowanceWithHousing: allowance,
  scenarios: [
    {
      who: "Single adult aged 25 or over, no children or housing costs",
      workAllowance: 0,
      maxUcBeforeHousing: single,
      taperCut: netEarnings * taper,
      award: Math.max(0, single - netEarnings * taper),
      note: "Without a work allowance, the deduction for earnings exceeds the standard allowance. If you pay rent you could still qualify for help.",
    },
    {
      who: "Single parent aged 25 or over, two children and help with rent",
      workAllowance: allowance,
      maxUcBeforeHousing: single + 2 * child,
      taperCut: (netEarnings - allowance) * taper,
      award: childAward,
      note: "This is what remains of the standard allowance and two ordinary child elements after the earnings deduction. Add the eligible housing amount separately.",
    },
  ],
  sourceIds: ["uc-what-youll-get", "uc-earnings"],
};
