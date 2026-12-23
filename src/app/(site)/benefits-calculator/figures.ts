import {
  type Answers,
  type Field,
  type Link,
  type UnlockStep,
  type Reduction,
  carerStatus,
  healthStatus,
  working,
  childBenefitWeekly,
  couple,
  creditEstimate,
  jointMinimum,
  pensioner,
  pensionRoute,
  disabilityExtra,
  questionsFor,
  reductionNote,
  scpWeekly,
  ucStartingAmounts,
  universal,
  weeklyMinimum,
} from "./check.ts";
import { money, monthlyEstimate } from "./results.ts";
import { valid } from "./plain.ts";

export type Figure = { label: string; value: string; detail: string };
const weekly = (n: number) => money(n) + " a week";
const monthly = (n: number) => money(n) + " a month";

// Reference amounts explain the rules when an award cannot be calculated.
// They must never flow into the annual total or a claim for arrears.
export function referenceFigures(
  a: Answers,
  steps: UnlockStep[],
  reduction?: Reduction | null,
): Figure[] {
  const rows: Figure[] = [];
  // An award already on the bill, or one that rests on rough details, is for
  // comparing. It never goes into a total.
  if (
    reduction?.yearly &&
    reduction.route !== "guarantee" &&
    !steps.some((s) => s.key === "ctr")
  )
    rows.push({
      label:
        a.reduction === "Yes"
          ? (reduction.firm ? "" : "Rough ") +
            "Council Tax Reduction to compare"
          : reduction.firm
            ? "Council Tax Reduction"
            : "Rough Council Tax Reduction estimate",
      value: "About " + money(reduction.yearly) + " a year",
      detail:
        (a.reduction === "Yes"
          ? "Compare this with the reduction on the bill for a full year. It isn’t extra money. "
          : a.reduction === "No"
            ? "This rests on details that could change, so we’ve kept it out of the totals. "
            : "Check whether the bill already shows it. ") +
        reductionNote(reduction),
    });
  const health = healthStatus(a);
  if (
    working(a) &&
    (health.pending || health.review || (health.amount && !universal(a)))
  ) {
    rows.push({
      label: "Universal Credit health amount (LCWRA)",
      value:
        health.amount && !health.review
          ? monthly(health.amount)
          : "£217.26 or £429.80 a month",
      detail:
        "Only one health amount per couple. The rate depends on when the condition was reported and the DWP decision. Report the condition in the Universal Credit account. If it limits work for more than seven days, get a fit note and report its details there. The extra usually starts after three monthly assessment periods. Don’t add it to the estimate.",
    });
  }
  const uc = ucStartingAmounts(a);
  if (
    !universal(a) &&
    uc &&
    a.savings !== "Above limit" &&
    !(+a.savings > 16000)
  ) {
    rows.push({
      label: "Universal Credit standard allowance",
      value: monthly(uc.standard),
      detail:
        (couple(a) ? "For both partners together. " : "") +
        "This is the starting rate before rent, extra amounts and deductions. The payment could be £0.",
    });
    if (uc.children)
      rows.push({
        label: "Child amount in Universal Credit",
        value: monthly(uc.children),
        detail: "For the children in this check, before any deductions.",
      });
    if (uc.disability)
      rows.push({
        label: "Disabled child addition",
        value: monthly(uc.disability),
        detail:
          "Based on the disability awards entered. This forms part of Universal Credit.",
      });
    const care = carerStatus(a);
    if (!care.review && health.carer && !health.review)
      rows.push({
        label: "Carer amount in Universal Credit",
        value: monthly(health.carer),
        detail:
          "Carer Support Payment or Carer’s Allowance can reduce the award.",
      });
  }
  if (!creditEstimate(a) && pensionRoute(a)) {
    const carer = carerStatus(a);
    const minimum =
      (couple(a) ? jointMinimum : weeklyMinimum) +
      disabilityExtra(a) +
      (carer.review ? 0 : carer.pcExtra);
    rows.push({
      label: "Pension Credit income level",
      value: weekly(minimum),
      detail:
        (couple(a) ? "For both partners together. " : "") +
        "Guarantee Credit can top up the income counted to this level. The payment is only the difference. Savings and extra allowances can change it.",
    });
    if (+a.children > 0 && (a.first === "Yes" || a.first === "No")) {
      const amount =
        (+a.children * 6998 + (a.first === "Yes" ? 1109 : 0)) / 100;
      rows.push({
        label: "Pension Credit child addition",
        value: weekly(amount),
        detail:
          "If responsible for these children, this can raise the weekly income level. It isn’t a separate payment.",
      });
    }
    const disabled =
      ((a.childDisabled ?? 0) * 3793 + (a.childSevere ?? 0) * 11846) / 100;
    if (+a.children > 0 && disabled)
      rows.push({
        label: "Pension Credit disabled child addition",
        value: weekly(disabled),
        detail:
          "Based on the disability awards entered. This goes on top of the child addition and raises the weekly income level. Tell the Pension Service about each award.",
      });
  }
  if (+a.children > 0 && !["Yes", "Yes, for all"].includes(a.childBenefit)) {
    const none =
      a.childBenefit === "No, for none" ||
      (a.childBenefit === "No" && +a.children === 1);
    rows.push({
      label: none ? "Child Benefit" : "Child Benefit for all the children",
      value: weekly(childBenefitWeekly(+a.children)),
      detail:
        (none
          ? "If nobody claims for these children. "
          : "This is the full rate, including anything already paid. ") +
        "A tax charge may apply on higher incomes.",
    });
  }
  if (
    +a.young > 0 &&
    +a.young <= +a.children &&
    a.scp === "None" &&
    !steps.some((s) => s.key === "scp")
  ) {
    rows.push({
      label: "Scottish Child Payment",
      value: weekly(+a.young * scpWeekly),
      detail:
        "For children under 16. A qualifying benefit such as Universal Credit must be in place.",
    });
  }
  return rows;
}

export function canCompareCredit(a: Answers) {
  return (
    a.credit !== "No" &&
    !a.compareCredit &&
    pensionRoute(a) &&
    questionsFor({ ...a, compareCredit: true }).includes("simple")
  );
}

export type MainAmount = {
  title: string;
  amount: number;
  period: "a month" | "a week";
  note: string;
  edit: Field;
};

export function mainAmount(
  a: Answers,
  links: Link[],
  total: number,
): MainAmount | null {
  const uc = universal(a);
  if (uc) {
    const rough = monthlyEstimate(a, uc, total);
    const note =
      (uc.pendingHealth
        ? "The DWP decision could change this. See the health amounts below. "
        : "") +
      (rough?.note ||
        [
          uc.amount === 0
            ? "The amounts entered leave no Universal Credit for this month. A change in pay, rent or extra allowances can change this."
            : "Before repayments, sanctions or advances.",
          a.uc === "Yes"
            ? "This is the whole award to compare with the statement. It isn’t extra money."
            : a.uc !== "No"
              ? "Check if this is already being paid."
              : "",
        ]
          .filter(Boolean)
          .join(" "));
    return {
      title: uc.pendingHealth
        ? "Provisional Universal Credit estimate"
        : uc.capRisk
          ? "Universal Credit before the benefit cap"
          : a.uc === "Yes"
            ? "Universal Credit to compare"
            : rough
              ? "Rough Universal Credit estimate"
              : "Universal Credit estimate",
      amount: uc.amount,
      period: "a month",
      note,
      edit: "pay",
    };
  }
  const pc = creditEstimate(a);
  if (pc) {
    const counted = links.some((l) => l.key === "credit");
    const note = [
      pc.amount === 0
        ? "The income counted reaches the minimum used in this check. Disability, caring or housing costs can change the result."
        : pc.savings && !pc.guarantee
          ? "This estimate is Savings Credit only."
          : pc.savings
            ? "Includes both Guarantee Credit and Savings Credit."
            : "Estimated Guarantee Credit after counting income and savings.",
      pc.pendingExtra ? "This leaves out any disability addition." : "",
      !counted && a.credit !== "No"
        ? "Compare this with the whole award on the letter. It isn’t an extra payment."
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    return {
      title:
        a.credit === "No"
          ? "Pension Credit estimate"
          : "Pension Credit to compare",
      amount: pc.amount,
      period: "a week",
      note,
      edit: "pension",
    };
  }
  return null;
}

export function rentIllustration(a: Answers): Figure | null {
  if (
    !a.rentEstimate ||
    !a.rentEligible ||
    !Number.isFinite(+a.rentEligible) ||
    +a.rentEligible <= 0 ||
    a.hb !== "No" ||
    a.credit !== "Yes" ||
    a.guarantee !== "Yes" ||
    !pensioner(a) ||
    !questionsFor(a).includes("rentEligible")
  )
    return null;
  return {
    label: "Housing Benefit if the whole rent counts",
    value: "Up to " + weekly(+a.rentEligible),
    detail:
      "This is the rent entered. The council checks eligible charges and deductions. We’ve kept it out of the yearly total.",
  };
}

export function periodInPlan(lead: MainAmount) {
  return (
    lead.title +
    " · " +
    money(lead.amount) +
    " " +
    lead.period +
    ". " +
    lead.note
  );
}

// Deliberately illustrate only full weeks within the active rate year.
// The legal backdating limit is three calendar months, not a fixed week count.
export function availableWeeks(today: string) {
  const since = (Date.parse(today) - Date.parse("2026-04-06")) / 604800000;
  return Number.isFinite(since)
    ? Math.min(12, Math.max(0, Math.floor(since)))
    : 0;
}
export function pastPayment(weekly: number, weeks: number, today: string) {
  if (
    !Number.isFinite(weekly) ||
    weekly <= 0 ||
    !Number.isInteger(weeks) ||
    weeks < 1 ||
    weeks > availableWeeks(today)
  )
    return null;
  return (Math.round(weekly * 100) * weeks) / 100;
}

export function compareAward(
  lead: MainAmount,
  actual: string,
  frequency: string,
) {
  if (!valid(actual)) return null;
  const weekly = lead.period === "a week";
  if (
    weekly
      ? !["Weekly", "Every four weeks"].includes(frequency)
      : frequency !== "Monthly"
  )
    return null;
  const divisor = weekly && frequency === "Every four weeks" ? 4 : 1;
  return (
    (Math.round(lead.amount * 100) -
      Math.round(Math.round(+actual * 100) / divisor)) /
    100
  );
}
