import {
  carerStatus,
  healthStatus,
  workHealth,
  creditEstimate,
  asksJointCarers,
  asksSightLoss,
  couple,
  extraUnknown,
  moneyFor,
  pensioner,
  pensionRoute,
  questionsFor,
  universal,
  working,
  type Answers,
  type Field,
} from "./check.ts";
import { money, type Card } from "./results.ts";

export type Entry = { label: string; amount: number };
export function monthlyLines(
  uc: NonNullable<ReturnType<typeof universal>>,
): Entry[] {
  return [
    { label: "Standard allowance", amount: uc.standard },
    { label: "Health amount (LCWRA)", amount: uc.health },
    { label: "Housing", amount: uc.rent },
    { label: "Children", amount: uc.children },
    { label: "Disabled child addition", amount: uc.disability },
    { label: "Childcare", amount: uc.care },
    { label: "Caring", amount: uc.carer },
    { label: "Carer payments already paid", amount: -uc.carerDeduction },
    { label: "Reduction for earnings", amount: -uc.earnings },
    { label: "Reduction for savings", amount: -uc.capital },
  ].filter((row) => row.amount !== 0);
}
export function weeklyLines(
  pc: NonNullable<ReturnType<typeof creditEstimate>>,
): Entry[] {
  return [
    { label: "Weekly minimum including additions", amount: pc.minimum },
    { label: "Pension income", amount: -pc.weekly },
    { label: "Carer payments already paid", amount: -pc.carer.weekly },
    { label: "Income assumed from savings", amount: -pc.deemed },
  ].filter((row) => row.amount !== 0);
}
export const careWarning =
  "Before claiming for caring, get advice for both households. The person receiving care could lose extra money for severe disability.";
export function calculationGap(
  a: Answers,
): { message: string; edit?: Field } | null {
  const pension = pensioner(a);
  const name = pension ? "Pension Credit" : "Universal Credit";
  if (!working(a) && !pensionRoute(a))
    return {
      message:
        "A couple with different pension ages needs an individual check. Ask about existing benefits before making a new claim.",
    };
  if (
    pension &&
    a.credit === "Yes" &&
    !a.compareCredit &&
    a.rentEligible === "Skipped"
  )
    return {
      message: "Add the rent to check Housing Benefit here.",
      edit: "rentEligible",
    };
  if (pension && a.credit === "Yes" && !a.compareCredit)
    return a.guarantee === "Not sure"
      ? {
          message:
            "Check the Pension Credit letter. Guarantee Credit can also affect help with rent and Council Tax.",
          edit: "guarantee",
        }
      : null;
  if (a.sharedAdults || a.household === "With other adults")
    return {
      message:
        "We haven’t estimated " +
        name +
        " because other adults live here. An adviser can check whose income counts and how rent is split.",
    };
  if (a.children === "Not sure" || (pension && +a.children > 0))
    return {
      message:
        "Ask an adviser to check support for the children. We haven’t assumed a household amount for " +
        name +
        ".",
    };
  if (working(a) && healthStatus(a).review)
    return {
      message:
        "We need the current work capability decision and the amount in payment before we can give a reliable total. A waiting period, an older award or overlapping care can change it.",
      edit: a.healthWork === workHealth.decision ? "healthWork" : "partnerWork",
    };
  if (carerStatus(a).review)
    return {
      message:
        "We can’t give a reliable " +
        name +
        " figure until the carer payments are clear. Check the award letter or call for advice.",
    };
  if (pension && couple(a) && extraUnknown(a) && !+a.children) {
    const estimate = creditEstimate(a);
    if (estimate || (a.simple === "Yes" && +a.pension >= 0 && a.pension))
      return {
        message:
          asksSightLoss(a)
            ? "Pension Credit could be £86.05 a week higher if the partner without a disability payment is blind or severely sight impaired."
            : "Pension Credit could be up to £172.10 a week higher if both partners get a qualifying disability payment. Check both letters and whether anyone is paid a carer benefit for either partner.",
        edit: asksSightLoss(a)
          ? "sightLoss"
          : asksJointCarers(a)
          ? "jointCarers"
          : a.component === "Yes"
            ? "partnerCare"
            : "disability",
      };
  }
  if (pension && a.credit === "Not sure" && !a.compareCredit)
    return {
      message:
        "Check whether Pension Credit is already being paid. We can still work out an amount to compare.",
      edit: "credit",
    };
  if (pension && a.simple && a.simple !== "Yes")
    return {
      message:
        "Other income or circumstances can change Pension Credit. We can show the income level but can’t safely calculate the difference here.",
      edit: "simple",
    };
  if (!pension && a.workSimple && a.workSimple !== "Yes")
    return {
      message:
        "The circumstances selected can change Universal Credit. We can show standard rates, but the award needs a separate check.",
      edit: "workSimple",
    };
  if (!pension && (a.workAge === "Under 18" || a.workAge === "Not sure"))
    return {
      message:
        "If either person is under 18, special rules apply. Get a personal check before claiming.",
    };
  if (!pension && (a.savings === "Above limit" || +a.savings > 16000))
    return {
      message:
        "Savings above £16,000 usually rule out Universal Credit. Special rules may apply if you’ve moved from another benefit.",
    };
  const missing = questionsFor(a).find(
    (k) =>
      [
        "savings",
        "pension",
        "pay",
        "childcare",
        "housing",
        "rentEligible",
        "careCount",
        "renting",
      ].includes(k) && ["Skipped", "Not sure"].includes(a[k]),
  );
  if (missing)
    return {
      message:
        "Add the skipped details here to work out " +
        (missing === "rentEligible" ? "Housing Benefit" : name) +
        ". We haven’t treated a blank answer as £0.",
      edit: missing,
    };
  if (pension ? !creditEstimate(a) : !universal(a))
    return {
      message:
        "Your circumstances need a fuller " +
        name +
        " check. The Money Talk Team can work through it with you for free.",
    };
  return null;
}
export function actionKey(key: string) {
  return (
    (
      { padp: "disability", sda: "extra", ctr: "ctr", scp: "scp" } as Record<
        string,
        string
      >
    )[key] ?? key
  );
}
export function priorityCards(cards: Card[], keys: string[]) {
  const order = [
    "crisis",
    "challenge",
    ...keys.map(actionKey),
    "carer-review",
    "shared-care",
    "health-work",
    "esa",
    "jsa",
    "letter",
    "pc",
    "uc-check",
    "ctr",
    "rent",
  ];
  const rank = (key: string) => {
    const i = order.indexOf(key);
    return i < 0 ? order.length : i;
  };
  return [...cards].sort((a, b) => rank(a.key) - rank(b.key));
}
export function payLabel(key: ReturnType<typeof moneyFor>[number]) {
  if (key.key === "uc") return money(key.yearly / 12) + " a month";
  if (key.weekly) return money(key.weekly) + " a week";
  return money(key.yearly) + " a year";
}
