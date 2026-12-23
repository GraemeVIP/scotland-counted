import {
  AGE,
  couple,
  carerStatus,
  healthStatus,
  jobSearchApplies,
  jointCarers,
  sightLoss,
  asksSightLoss,
  billChanged,
  movedHome,
  workHealth,
  savingsAge,
  careRate,
  HOME,
  tenant,
  needsHousingAdvice,
  scpWeekly,
  childBenefitWeekly,
  creditEstimate,
  disabilityExtra,
  energyFacts,
  needsHelp,
  pensioner,
  pensionRoute,
  qualifiesExtra,
  severeDisabilityExtra,
  universal,
  working,
  type Answers,
  type Link,
  type Reduction,
  type UnlockStep,
  reductionNote,
} from "./check.ts";
import { councilHelp } from "./councilHelp.ts";
import { hallsNote, paymentAdvice } from "../../../lib/data/energyCredit.ts";
import {
  CRISIS_GRANT_LINES,
  CARER_SUPPORT_PAYMENT as CARER,
  PENSION_AGE_WINTER_HEATING as WINTER,
  WINTER_HEATING_PAYMENT as WHP,
} from "../../../lib/data/benefits.ts";
export type IconName =
  "pound" | "heart" | "home" | "bolt" | "user" | "tv" | "list";
export type Card = {
  key: string;
  icon: IconName;
  title: string;
  badge: string;
  why: string;
  say?: string;
  ready?: string;
  note?: string;
  url: string;
  action: string;
  phone?: { label: string; number: string };
};

export const money = (n: number) =>
  n.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  });
export const roundMoney = (n: number) => money(Math.round(n));

// The same wording appears on screen, in print and in the shared text.
export function monthlyEstimate(
  a: Answers,
  uc: ReturnType<typeof universal>,
  total: number,
) {
  if (
    !uc ||
    uc.amount <= 0 ||
    !(
      a.estimatedPay ||
      a.rentEstimate ||
      a.childUnknown ||
      uc.capRisk ||
      a.uc === "Not sure"
    )
  )
    return null;
  const heading =
    "Universal Credit could be about " + money(uc.amount) + " a month";
  const reason =
    a.estimatedPay && a.rentEstimate
      ? "pay and rent"
      : a.estimatedPay
        ? "pay"
        : a.rentEstimate
          ? "rent"
          : a.childUnknown
            ? "the basic child amount"
            : "the details entered";
  const note = [
    "Rough estimate based on " +
      reason +
      ", before " +
      (uc.capRisk
        ? "the possible benefit cap and other deductions."
        : "any further deductions."),
    total ? "We’ve left it out of the yearly total." : "",
    a.recentPay
      ? "This uses the last 30 days. Pay dates can change the amount."
      : "",
    a.childUnknown ? "Any extra help for a disabled child needs checking." : "",
    a.uc === "Yes"
      ? "Compare this with the current award. It isn’t extra money."
      : a.uc !== "No"
        ? "Check whether this is already being paid."
        : "",
  ]
    .filter(Boolean)
    .join(" ");
  return { heading, note };
}

const PADP_URL =
  "https://www.mygov.scot/pension-age-disability-payment/how-to-apply";
const CLAIM_URL = "https://www.gov.uk/pension-credit/how-to-claim";
const CHANGE_URL = "https://www.gov.uk/pension-credit/change-of-circumstances";
const SOCIAL_SECURITY = {
  label: "Social Security Scotland",
  number: "0800 182 2222",
};
const CLAIM_LINE = {
  label: "Pension Credit claim line",
  number: "0800 99 1234",
};
const PENSION_SERVICE = { label: "Pension Service", number: "0800 731 0469" };

export const CHAIN_TITLE: Record<Link["key"], string> = {
  credit: "Pension Credit",
  discount: "Single person discount",
  uc: "Universal Credit",
  housing: "Housing Benefit",
};
const UC_URL = "https://www.gov.uk/universal-credit/how-to-claim";
const NHS =
  "https://www.nhsinform.scot/care-support-and-rights/health-rights/access/health-costs/help-with-health-costs-if-youre-on-a-low-income-or-benefits/";
export const grant = (a: Answers) =>
  CRISIS_GRANT_LINES.find((x) => x.councilSlug === a.council);
function reductionRoute(a: Answers) {
  const c = councilHelp[a.council];
  return {
    url: c?.reductionUrl || "/council-tax-reduction-scotland",
    action: c ? "Council Tax help from " + c.name : "Check with the council",
    phone: c?.reductionPhone ?? c?.phone,
  };
}
export function claimCards(a: Answers, other: boolean, links: Link[]): Card[] {
  const who = other ? "someone I’m helping" : "myself";
  return links.map(({ key, yearly, weekly }): Card => {
    const title = CHAIN_TITLE[key];
    const badge = weekly
      ? money(weekly) + " a week"
      : key === "uc"
        ? money(yearly / 12) + " a month"
        : money(yearly) + " a year";
    const base = { key, title, badge };
    if (key === "credit") {
      const pc = creditEstimate(a)!;
      return {
        ...base,
        icon: "pound",
        why: [
          pc.guarantee > 0
            ? "Guarantee Credit could bring the weekly income we count up to " +
              money(pc.minimum) +
              "."
            : "The income we counted is too high for basic Guarantee Credit.",
          pc.savings > 0
            ? "The Savings Credit part could pay " +
              money(pc.savings) +
              " a week."
            : "",
          pc.savings > 0 && pc.guarantee === 0
            ? "Savings Credit alone does not mean the council will cover the full Council Tax bill."
            : "",
          savingsAge(a) === "check"
            ? "Ask the Pension Service to check whether the older Savings Credit rules also apply."
            : "",
        ]
          .filter(Boolean)
          .join(" "),
        say:
          "Could you check Pension Credit for " +
          who +
          " and see how far back the claim can start?",
        ready:
          "National Insurance numbers, pension letters, bank balances and details of any changes over the last three months.",
        note: "Backdating can cover up to three months if the conditions were met then. Ask now, even if another claim is pending.",
        phone: CLAIM_LINE,
        url: CLAIM_URL,
        action: "Check and claim Pension Credit",
      };
    }
    if (key === "discount")
      return {
        ...base,
        icon: "user",
        why: "One adult usually gets 25% off. This is a full year at the current band, before any new Council Tax Reduction. Water and sewerage are separate.",
        say: "Could you check the single person discount and when it should start?",
        ready: "The account number and date the household changed.",
        phone: councilHelp[a.council]?.phone,
        url: "/single-person-discount-council-tax-scotland",
        action: "Check the discount",
      };
    if (key === "housing")
      return {
        ...base,
        icon: "home",
        why: "Guarantee Credit can cover the eligible rent through Housing Benefit. This assumes the council has confirmed the eligible rent and there are no other deductions.",
        say: "Could you check Housing Benefit and the earliest date it can start?",
        ready:
          "The tenancy, eligible rent decision and Guarantee Credit letter.",
        url: "https://www.gov.uk/housing-benefit",
        action: "Check Housing Benefit",
        phone: reductionRoute(a).phone,
      };
    return {
      ...base,
      icon: "pound",
      why: "An estimate for one assessment month before debt repayments, sanctions or advances. The yearly figure assumes twelve identical months.",
      note: "A new claim can end existing benefits. Get advice before switching, especially after a migration notice.",
      url: UC_URL,
      action: "How to claim Universal Credit",
      say: "Please check which benefits would stop if I claimed Universal Credit.",
      ready:
        "Payslips, housing costs, childcare invoices, bank statements and current award letters.",
      phone: { label: "Money Talk Team", number: "0800 028 1456" },
    };
  });
}
export function checkCards(
  a: Answers,
  other: boolean,
  links: Link[],
  reduction?: Reduction | null,
  steps: UnlockStep[] = [],
): Card[] {
  const cards: Card[] = [];
  // Full help that waits on Guarantee Credit, when it differs from today's.
  const full = steps.find((s) => s.key === "ctr" && s.opensAfter);
  const later = full && full.yearly !== reduction?.yearly ? full : undefined;
  const has = (key: string) => links.some((l) => l.key === key);
  const add = (
    key: string,
    icon: IconName,
    title: string,
    badge: string,
    why: string,
    url: string,
    action: string,
    extra: Partial<Card> = {},
  ) => cards.push({ key, icon, title, badge, why, url, action, ...extra });
  const age = pensioner(a),
    pc = creditEstimate(a),
    uc = universal(a);
  const person = other ? "they" : "you";
  const line = grant(a);
  if (a.urgent !== "Yes")
    add(
      "crisis",
      "bolt",
      "Crisis Grant",
      "Ask today",
      "Tell the council why " +
        person +
        " need emergency help with food or heating today.",
      line?.url || "/crisis-grant-scotland",
      "Find emergency help",
      {
        note: [line?.note, line?.hours].filter(Boolean).join(" "),
        phone: line?.phone
          ? { label: line.council + " Crisis Grants", number: line.phone }
          : undefined,
      },
    );
  if (a.circumstance === "A refused claim")
    add(
      "challenge",
      "list",
      "Challenge a decision",
      "Check the deadline today",
      "Keep the decision letter. The review route and deadline depend on the benefit.",
      "/benefit-or-crisis-grant-rejected-scotland",
      "Find the right review process",
    );
  if (a.circumstance === "Bereavement")
    add(
      "bereaved",
      "heart",
      "Bereavement support",
      "Check dates promptly",
      "Age when a partner died and family circumstances affect the help available. Ask about Funeral Support Payment too.",
      "https://www.gov.uk/bereavement-support-payment/eligibility",
      "Check bereavement support",
    );
  if (a.circumstance === "Separation or moving in together")
    add(
      "change",
      "home",
      "Change of household",
      "Report the change",
      "Use the date you started or stopped living together. Ask for a fresh benefits and Council Tax assessment.",
      "https://www.gov.uk/report-benefits-change-circumstances",
      "Find who to tell",
    );
  if (a.circumstance === "Retirement")
    add(
      "retire",
      "pound",
      "Retirement planning",
      "Check the forecast",
      "Use the forecast and any workplace pension statements in the retirement comparison below.",
      "https://www.gov.uk/check-state-pension",
      "Get a State Pension forecast",
    );
  if (a.circumstance === "Starting or changing work")
    add(
      "wages",
      "pound",
      "Changes to pay",
      "Compare hours and wages",
      "Check take home pay after Scottish tax and National Insurance. Pay dates can change the amount of Universal Credit in a particular month.",
      "/take-home-pay-calculator-scotland",
      "Calculate take home pay",
    );
  if (a.outsideCarer === "Yes" || a.outsideCarer === "Not sure")
    add(
      "shared-care",
      "heart",
      "Check who can claim for caring",
      "Check before changing benefits",
      "Usually only one person can get a carer amount for the same person. Ask an adviser to check both households before claiming.",
      age
        ? "https://www.mygov.scot/carer-support-payment/who-can-apply"
        : "https://www.gov.uk/universal-credit/what-youll-get",
      "Check the caring rules",
      { phone: { label: "Money Talk Team", number: "0800 028 1456" } },
    );
  if (a.credit === "Yes" && a.guarantee === "Not sure")
    add(
      "letter",
      "list",
      "Check the Pension Credit letter",
      "Ask which part is paid",
      "The Pension Service can confirm whether the award includes Guarantee Credit. That can change help with rent and health costs.",
      CHANGE_URL,
      "Contact the Pension Service",
      { phone: PENSION_SERVICE },
    );
  if (jobSearchApplies(a) && a.jobSearch === "Yes")
    add(
      "jsa",
      "pound",
      "New Style Jobseeker’s Allowance",
      "Check National Insurance contributions",
      "If you’re available for work, looking for a job and working under 16 hours a week on average, check your recent employee National Insurance record. Savings and a partner’s income don’t rule this out. Earnings and pensions can affect it. Any award may reduce Universal Credit.",
      "https://www.gov.uk/guidance/new-style-jobseekers-allowance",
      "Check New Style JSA",
    );
  const health = healthStatus(a);
  if (working(a) && (health.pending || health.limited)) {
    add(
      "health-work",
      "heart",
      "Universal Credit and health",
      uc?.health
        ? money(uc.health) + " a month included in the estimate"
        : "Check the DWP work capability decision",
      "In the Universal Credit account, choose Report a change and select health. If work is limited for more than seven days, get a fit note and report its details. Keep reporting fit notes until a decision. A disability payment alone doesn’t qualify. LCWRA means limited capability for work and work-related activity. It usually starts after three monthly assessment periods from the start of medical evidence.",
      "https://www.gov.uk/guidance/universal-credit-what-you-could-get-if-you-have-a-health-condition-or-disability",
      "Check the health rules",
    );
  }
  if (
    working(a) &&
    [a.healthWork, a.partnerWork].some(
      (value) => value === workHealth.pending || value === workHealth.decision,
    )
  )
    add(
      "esa",
      "heart",
      "New Style Employment and Support Allowance",
      "If illness limits work",
      "Recent National Insurance contributions matter. It can reduce Universal Credit and cannot be paid alongside Statutory Sick Pay.",
      "https://www.gov.uk/guidance/new-style-employment-and-support-allowance",
      "Check New Style ESA",
    );
  if (a.childNeeds || a.childUnknown)
    add(
      "child-disability",
      "heart",
      "Child Disability Payment",
      "Check care or mobility needs",
      "A child who needs extra help may qualify. Ask Social Security Scotland which payment applies for their age. If a disability payment is awarded, tell Universal Credit so it can check the disabled child addition.",
      "https://www.mygov.scot/child-disability-payment",
      "Check Child Disability Payment",
      { phone: SOCIAL_SECURITY },
    );
  if (!pensionRoute(a) && (a.childDisabled || a.childSevere))
    add(
      "child-extra",
      "heart",
      "Disabled child addition",
      "Tell Universal Credit about the award",
      "The monthly addition can be £164.79 or £514.71 per qualifying child. If included in the Universal Credit figure, don’t add it again.",
      "https://www.gov.uk/universal-credit/what-youll-get",
      "Check the child addition",
    );
  if (
    pensionRoute(a) &&
    couple(a) &&
    a.partnerDisabled &&
    a.disability === "Yes" &&
    !a.sharedAdults &&
    a.component !== "No" &&
    a.partnerComponent !== "No" &&
    a.jointCarers !== jointCarers.both
  )
    add(
      "joint-disability",
      "pound",
      "Pension Credit for a disabled couple",
      "Ask about both disability awards",
      "If both partners get a qualifying payment, the Pension Credit minimum can rise by £172.10 a week. It’s £86.05 if someone is paid a carer benefit for one of the couple. " +
        (creditEstimate(a) && qualifiesExtra(a)
          ? "We’ve included " +
            money(disabilityExtra(a)) +
            " a week in the estimate."
          : "We haven’t included this in the estimate."),
      CLAIM_URL,
      "Check both awards",
      { phone: a.credit === "Yes" ? PENSION_SERVICE : CLAIM_LINE },
    );
  if (
    asksSightLoss(a) &&
    [sightLoss.unpaid, sightLoss.unsure].includes(a.sightLoss)
  )
    add(
      "sight-loss",
      "pound",
      "Pension Credit when a partner has sight loss",
      money(severeDisabilityExtra) + " a week more in the minimum",
      "If one of a couple gets a qualifying care or daily living payment and the other is blind or severely sight impaired, the Pension Credit minimum goes up. Nobody can be paid a carer benefit for the one with the payment. " +
        (creditEstimate(a) && qualifiesExtra(a)
          ? "We’ve included this in the estimate."
          : "We haven’t included this in an estimate."),
      CLAIM_URL,
      "Tell the Pension Service",
      { phone: a.credit === "Yes" ? PENSION_SERVICE : CLAIM_LINE },
    );
  if (a.partnerHelp || a.partnerDisabled)
    add(
      "partner-support",
      "heart",
      "Disability help for a partner",
      "Check their own entitlement",
      "A partner can have a separate disability claim. Check daily living needs, the current award and whether it changes help for the couple.",
      a.partnerAge === "Yes" ? PADP_URL : "/adult-disability-payment",
      "Check disability help",
      { phone: SOCIAL_SECURITY },
    );
  if (carerStatus(a).review && !["Yes", "Not sure"].includes(a.outsideCarer))
    add(
      "carer-review",
      "heart",
      "Check the carer payment",
      "An individual calculation is needed",
      "We need the actual payment without supplements and whether both partners care for the same person. We haven’t guessed this amount.",
      "/carer-support-payment",
      "Check carer payments",
      { phone: SOCIAL_SECURITY },
    );
  if (age && !has("credit") && a.credit !== "Yes")
    add(
      "pc",
      "pound",
      "Pension Credit",
      pc ? "Check additions" : "Ask for an assessment",
      a.sharedAdults || a.household === "With other adults"
        ? "Other adults live here. Their relationship and circumstances can affect extra amounts and housing help. This checker cannot give a reliable total. Living with an adult child does not automatically rule out Pension Credit. Ask for an individual check."
        : !pensionRoute(a)
          ? "New claims usually require both partners to be over State Pension age. Get advice about existing awards and pension age Housing Benefit before changing anything."
          : pc
            ? carerStatus(a).askOutside
              ? "A carer award could change this calculation, even if State Pension means the carer payment is £0. Ask the Pension Service to check again if there’s an award."
              : "We couldn’t find a payment from the amounts you gave us. Ask about disability, housing costs or older Savings Credit rules before ruling it out."
            : +a.children > 0
              ? "Pension Credit can include extra money for children. Ask the Pension Service to check the family amount and possible backdating."
              : "Ask about the full household calculation, disability additions and up to three months of backdating.",
      CLAIM_URL,
      "How to claim Pension Credit",
      { phone: CLAIM_LINE },
    );
  if (
    !pensionRoute(a) &&
    a.credit !== "Yes" &&
    !has("uc") &&
    (a.uc !== "Yes" || !uc)
  )
    add(
      "uc-check",
      "pound",
      "Universal Credit",
      uc?.capRisk
        ? "Check the benefit cap"
        : uc
          ? uc.amount > 0
            ? money(uc.amount) + " a month before any further deductions"
            : "What could change this estimate"
          : "What could change the amount",
      a.sharedAdults || a.household === "With other adults"
        ? "A shared home needs a check of which adults count as a couple and how the rent is split."
        : !working(a)
          ? "Ask an adviser about mixed age couples before making a claim. A new claim can end other benefits."
          : a.savings === "Above limit" || +a.savings > 16000
            ? "Savings above £16,000 usually prevent a claim. Special rules can apply to managed migration and disregarded capital."
            : uc && uc.amount > 0
              ? "This is the estimate shown above. Have your pay details and rent statement ready. A new claim can end other benefits, so check these before you apply."
              : "Check which earnings, housing costs and extra amounts count. A new claim can end other benefits. The Money Talk Team can check this with you for free.",
      UC_URL,
      "How to claim Universal Credit",
      { phone: { label: "Money Talk Team", number: "0800 028 1456" } },
    );
  if (a.liable !== "No" && a.reduction !== "Yes") {
    const route = reductionRoute(a);
    add(
      "ctr",
      "home",
      "Council Tax Reduction",
      reduction?.yearly
        ? (reduction.firm ? "About " : "Rough estimate ") +
            money(reduction.yearly) +
            " a year" +
            (later
              ? " now"
              : reduction.route === "guarantee" && reduction.before
                ? " with Guarantee Credit"
                : "")
        : later
          ? money(later.yearly) + " a year with Guarantee Credit"
          : reduction?.before?.yearly
            ? (reduction.firm ? "About " : "Rough estimate ") +
              money(reduction.before.yearly) +
              " a year until " +
              reduction.before.benefit +
              " starts"
            : "Ask for a check",
      reduction
        ? reductionNote(reduction, !!later) +
            (later
              ? " It could cover " +
                money(later.yearly) +
                " a year. That depends on " +
                later.opensAfter +
                "."
              : "") +
            (reduction.yearly || reduction.before?.yearly
              ? " Apply straight away, even while waiting for Pension Credit or Universal Credit."
              : "")
        : (a.savings === "Above limit" || +a.savings > 16000) &&
            !(a.credit === "Yes" && a.guarantee === "Yes")
          ? "Savings above £16,000 rule this out unless Guarantee Credit is paid. If another adult lives there, ask about Second Adult Rebate, which ignores those savings."
          : "If money is tight, apply straight away, even while waiting for Pension Credit or Universal Credit. Guarantee Credit can cover the full Council Tax charge. Other adults can affect this and water charges are separate.",
      route.url,
      route.action,
      {
        phone: route.phone,
        say: "Could you check Council Tax Reduction now and see if it can be backdated?",
        ready:
          "The latest bill, income and savings details and any award letters.",
      },
    );
  }
  if (
    a.household === "Alone" &&
    a.liable !== "No" &&
    a.discount !== "Yes" &&
    !has("discount")
  )
    add(
      "spd",
      "user",
      "Single person discount",
      "Check for 25% off",
      "Check the latest bill. If Council Tax Reduction covers it all, there may be no further saving.",
      "/single-person-discount-council-tax-scotland",
      "Check the discount",
    );
  if (a.liable === "No" || a.disability === "Yes")
    add(
      "exempt",
      "home",
      "Council Tax exemptions and disability relief",
      "Ask the council",
      "A qualifying home adaptation may reduce the charged band. A disregard or exemption can also change who pays.",
      "https://www.mygov.scot/council-tax/discounts-exemptions-and-reductions",
      "Check exemptions",
      { phone: councilHelp[a.council]?.phone },
    );
  if (a.renting === HOME.mortgage || a.renting === HOME.shared)
    add(
      "mortgage",
      "home",
      "Support for Mortgage Interest",
      "A loan, paid back with interest",
      "If " +
        person +
        " get a qualifying benefit, ask about help with mortgage interest. This is a loan that normally has to be repaid with interest when the home is sold or transferred. It’s excluded from the estimate.",
      "https://www.gov.uk/support-for-mortgage-interest",
      "Check the loan terms",
    );
  if (needsHousingAdvice(a))
    add(
      "housing-advice",
      "home",
      "Help with housing costs",
      "Ask for a housing check",
      a.renting === HOME.shared
        ? "Ask about the rent on the share that isn’t owned. We’ve left this out of the estimate."
        : "Ask the council which housing costs can be covered. In some temporary or supported homes, Housing Benefit can help with rent even if Universal Credit covers living costs.",
      "https://www.gov.uk/housing-and-universal-credit",
      "Check housing support",
      { phone: reductionRoute(a).phone },
    );
  if (tenant(a) && (a.hb === "Yes" || a.uc === "Yes"))
    add(
      "shortfall",
      "home",
      "Help with a rent shortfall",
      "Discretionary Housing Payment",
      "If Housing Benefit or the housing part of Universal Credit leaves a gap, ask the council about a discretionary payment.",
      "/blog/discretionary-housing-payment-scotland",
      "Check rent support",
      { phone: reductionRoute(a).phone },
    );
  if (tenant(a) && !has("housing") && a.hb !== "Yes")
    add(
      "rent",
      "home",
      pensionRoute(a) ? "Housing Benefit" : "Help with rent",
      "Check the eligible rent",
      a.renting === HOME.council || a.renting === HOME.association
        ? "Ask the housing team to check the rent account for any support paid directly to the landlord. Check the full rent charged, even if there’s nothing left to pay."
        : pensionRoute(a)
          ? "Ask the council to check the rent limit and any deductions. Apply promptly, even while waiting for a Pension Credit decision."
          : "Usually rent support comes through Universal Credit. Temporary or supported accommodation can follow different rules.",
      pensionRoute(a)
        ? "https://www.gov.uk/housing-benefit"
        : "https://www.gov.uk/housing-and-universal-credit",
      "Check housing help",
      { phone: reductionRoute(a).phone },
    );
  if ((needsHelp(a) || a.help === "Not sure") && a.disability !== "Yes")
    add(
      "disability",
      "heart",
      age ? "Pension Age Disability Payment" : "Adult Disability Payment",
      age ? "Worth checking" : "Daily living rates of £76.70 or £114.60 a week",
      age && !careRate(a.careEvidence)
        ? "It’s worth asking Social Security Scotland about help with personal care or staying safe. We haven’t estimated a payment. Tell them how often help is needed and for how long. Special rules apply for terminal illness."
        : age
          ? "The weekly rates are £76.70 and £114.60. The frequency and type of help needed by day or night matter. Needs usually have to last 26 weeks. Special rules apply for terminal illness. Check any existing award first."
          : "Mobility rates are £30.30 or £80 a week. An assessment decides whether either part is payable. We haven’t assumed an award.",
      age ? PADP_URL : "/adult-disability-payment",
      "Check how to apply",
      {
        phone: SOCIAL_SECURITY,
        say: "Can you help me check which disability payment applies and how to start?",
        ready:
          "A note of typical days and nights, variations, supervision, medicines and professional contacts.",
      },
    );
  if (
    (age &&
      ((needsHelp(a) && careRate(a.careEvidence)) ||
        ["Yes", "Not sure"].includes(a.disability)) &&
      // Couples only get the addition when both partners have an award.
      (!couple(a) || (!!a.partnerDisabled && a.disability !== "Yes")) &&
      !qualifiesExtra(a) &&
      a.component !== "No" &&
      a.carerPaid !== "Yes") ||
    (age && !couple(a) && qualifiesExtra(a) && !has("credit"))
  ) {
    add(
      "extra",
      "pound",
      "Disability addition to Pension Credit",
      "Check the award letter",
      "A qualifying care or daily living award can increase the minimum by " +
        money(severeDisabilityExtra) +
        " a week per qualifying person. Mobility alone doesn’t count. Household members and carer awards matter. Ask for a reassessment after any new award.",
      a.credit === "Yes" ? CHANGE_URL : CLAIM_URL,
      "How to report the new award",
      { phone: a.credit === "Yes" ? PENSION_SERVICE : CLAIM_LINE },
    );
  }
  if (
    a.caring === "Yes" ||
    a.caring === "Not sure" ||
    (a.partnerCarer && a.partnerCarer !== "No qualifying payment")
  ) {
    const within =
      a.caring === "Yes" &&
      a.carerQualifies === "Yes" &&
      a.carerPay !== "" &&
      +a.carerPay <= CARER.earningsLimit;
    add(
      "carer",
      "heart",
      "Carer Support Payment",
      age &&
        a.guarantee === "Yes" &&
        carerStatus(a).askOutside &&
        a.outsideCarer === "No" &&
        (within || a.partnerCarer === "Eligible care")
        ? "Ask about an extra £48.15 a week in Pension Credit if the carer award pays £0"
        : within && !age
          ? "Check up to " + money(CARER.weekly) + " a week"
          : "Check overlap and earnings",
      "The earnings limit for Carer Support Payment is £204 a week after allowed deductions. " +
        (age
          ? "State Pension can reduce the payment to £0. Even then, a carer award can raise the Pension Credit minimum by £48.15 a week. Tell the Pension Service about the award."
          : "Ask about the Scottish Carer Supplement and the carer part of Universal Credit, which has different earnings rules.") +
        " Get advice first as another person’s support could fall.",
      "/carer-support-payment",
      "Check the caring rules",
      { phone: SOCIAL_SECURITY },
    );
  }
  if (a.children === "Not sure")
    add(
      "child-review",
      "user",
      "Help for children",
      "Check who can claim",
      "Shared care, a change of home or someone staying on at school can change who can claim. Ask for a family check.",
      "https://www.mygov.scot/get-help-money-child",
      "Check help for families",
      { phone: SOCIAL_SECURITY },
    );
  if (+a.children > 0 && !["Yes", "Yes, for all"].includes(a.childBenefit))
    add(
      "cb",
      "user",
      "Child Benefit",
      money(childBenefitWeekly(+a.children)) +
        " a week for all qualifying children",
      "This is the full household rate before existing payments. A tax charge can apply if either partner’s adjusted net income exceeds £60,000.",
      "https://www.gov.uk/child-benefit/what-youll-get",
      "Check Child Benefit",
    );
  if (+a.young > 0 && a.scp !== "All")
    add(
      "scp",
      "heart",
      "Scottish Child Payment",
      a.scp === "None"
        ? "Up to " + money(+a.young * scpWeekly * 4) + " every four weeks"
        : "Check which children are covered",
      "Check the award letter for each child under 16. Responsibility for the child and a qualifying benefit such as Universal Credit or Pension Credit matter.",
      "/scottish-child-payment",
      "Check qualifying benefits",
      { phone: SOCIAL_SECURITY },
    );
  const expecting = a.circumstance === "Expecting a baby";
  const foods = expecting || (!!a.bestFoods && +a.children > 0);
  if (foods || (a.bestStart && +a.children > 0))
    add(
      "family",
      "heart",
      foods ? "Best Start Grant and Best Start Foods" : "Best Start Grant",
      "Check application dates",
      foods
        ? "Best Start Foods can help during pregnancy and until a child turns 3. Check which Best Start Grant payments are due and when to apply."
        : "Check the dates for the Early Learning Payment and School Age Payment. The school payment goes by date of birth, even if the child starts school later.",
      "/best-start-grant",
      "Check dates and amounts",
    );
  if (+a.children)
    add(
      "school",
      "list",
      "School meals and clothing",
      "Local help for families",
      "Check the school year, council rules and application deadline.",
      "/blog/free-school-meals-clothing-grant-scotland",
      "Find school support",
    );
  if (
    a.guarantee === "Yes" ||
    (a.credit === "No" && pc?.guarantee) ||
    a.uc === "Yes" ||
    uc?.amount ||
    a.urgent === "No"
  )
    add(
      "nhs",
      "heart",
      "NHS dental care, glasses and travel",
      a.guarantee === "Yes"
        ? "Show the Guarantee Credit letter"
        : "Check the income rules",
      "Guarantee Credit covers NHS dental treatment and can help with glasses and reasonable hospital travel costs. Universal Credit has a separate earnings test. Keep receipts.",
      NHS,
      "Check NHS costs",
    );
  if (
    a.guarantee === "Yes" ||
    a.uc === "Yes" ||
    a.credit === "Yes" ||
    a.urgent !== "Yes"
  )
    add(
      "tariff",
      "bolt",
      "Cheaper broadband and phone bills",
      "Ask about social tariffs",
      "Check the provider’s accepted benefits and monthly price before changing a contract.",
      "https://www.ofcom.org.uk/phones-and-broadband/saving-money/social-tariffs",
      "Compare social tariffs",
    );
  if (needsHelp(a) || a.disability === "Yes")
    add(
      "adapt",
      "home",
      "Help to adapt the home",
      "Ask for an assessment",
      "The council can assess equipment or changes to make washing, moving around and getting in and out safer.",
      "https://www.mygov.scot/care-equipment-adapt-home/how-to-apply",
      "Request an assessment",
    );
  if (
    ((a.age === AGE.over75 || a.partner75) && a.credit !== "No") ||
    ((a.age === AGE.over75 || a.partner75) && pc?.amount)
  )
    add(
      "tv",
      "tv",
      "Free TV licence",
      "Age 75 or over and receiving Pension Credit",
      "The person aged 75 or over or their partner living at the same address must receive Pension Credit. Once it’s awarded, apply for the free licence.",
      "https://www.gov.uk/free-discount-tv-licence",
      "Check TV Licensing",
    );
  if (age || a.access === "60 or over" || a.disability === "Yes")
    add(
      "bus",
      "user",
      "Free bus travel",
      "National Entitlement Card",
      "People aged 60 or over and eligible disabled people can apply for a card.",
      "https://www.transport.gov.scot/concessionary-travel/how-to-apply-for-or-renew-your-national-entitlement-card/",
      "Find the application",
    );
  if (+a.children || a.access === "Under 22")
    add(
      "youngbus",
      "user",
      "Free bus travel for under 22s",
      "Check travel cards",
      "Check the application route for anyone under 22.",
      "https://www.mygov.scot/under-22-bus-pass",
      "Get a travel card",
    );
  return cards;
}
export function paidCards(a: Answers, other: boolean): Card[] {
  const { route, slug, reason, eligible, local, exempt, method, balance } =
    energyFacts(a);
  const cards: Card[] = [];
  const subject = other ? "they" : "you";
  const changed = billChanged(a);
  const higher = ["E", "F", "G", "H"].includes(changed ? a.oldBand : a.band);
  const noReduction = (changed ? a.oldReduction : a.reduction) === "No";
  const excluded =
    (changed ||
      (a.november === "Same bill and reduction" && a.liable === "Yes")) &&
    higher &&
    noReduction;
  const guide = "/100-energy-payment-scotland";
  if (!eligible) {
    const why =
      reason?.reason ??
      (route === "exempt"
        ? "Some exempt homes qualify in every band. Choose the reason on the letter to check this home."
        : a.november === "Not responsible"
          ? "There’s one payment per home. Ask the person named on the bill to check. Some exempt homes also qualify."
          : excluded
            ? "These answers don’t meet the usual band or Council Tax Reduction rules. Check any disability band change or reduction backdated to 30 November 2026 before expecting a credit."
            : changed
              ? movedHome(a)
                ? "Use the bill for the old address. Check its band and any Council Tax Reduction on 30 November 2026."
                : "Check the band and any Council Tax Reduction on the bill for 30 November 2026."
              : "Most homes don’t need to apply. Check the bill for 30 November 2026. Even if the bill was £0, the home may qualify.");
    cards.push({
      key: "energy",
      icon: "bolt",
      title: "£100 energy payment",
      badge:
        excluded || reason?.verdict === "no"
          ? "The usual rules don’t cover this home"
          : "Check the household’s bill",
      why,
      url: guide + "#eligibility",
      action: "Check the full £100 rules",
    });
  } else {
    const council = councilHelp[slug];
    // Some councils check homes people have left in a later group, so the
    // dates for current bills don't apply to them.
    const moved = movedHome(a) && !exempt && local?.move;
    const lines = local
      ? moved
        ? []
        : [
            ...paymentAdvice(local, method, balance, reason?.kind),
            route === "credit" ? hallsNote(local) : "",
          ]
      : [];
    const why = [
      // Some councils ask exempt homes for bank details, so "no need to apply" would mislead.
      exempt
        ? "This home looks eligible. You may need to give the council bank details or ask for the payment."
        : "This home looks eligible. No need to apply.",
      council?.name ?? "",
      !local
        ? "Choose the council for the November address to see its payment details."
        : exempt
          ? ""
          : moved
            ? moved
            : local.note
              ? [
                  local.timing && local.timing.replace(/\.$/, "") + ".",
                  local.note,
                ]
                  .filter(Boolean)
                  .join(" ")
              : "We couldn’t confirm a local date. Check with the council before changing what you pay.",
      ...lines,
    ]
      .filter(Boolean)
      .join("\n\n");
    cards.push({
      key: "energy",
      icon: "bolt",
      title: "£100 energy payment",
      badge: "One payment per home",
      why,
      url:
        local?.note && !local.contactOnly
          ? local.url
          : guide + "#council-check",
      action:
        local?.note && !local.contactOnly
          ? "Read the council notice"
          : "Check council dates and refunds",
      phone: local?.phone
        ? { number: local.phone, label: council?.name ?? "Council Tax team" }
        : council?.phone,
    });
  }
  if (a.credit === "Yes" || a.uc === "Yes" || a.urgent === "No")
    cards.push({
      key: "warm",
      icon: "bolt",
      title: "Warm Home Discount",
      badge: "£150 if eligible",
      why: "Check the electricity account, supplier and qualifying benefit on 23 August 2026. Some Scottish households need to apply through their supplier.",
      url: "/warm-home-discount-scotland",
      action: "Check supplier rules",
    });
  if (pensioner(a) || a.partnerAge === "Yes")
    cards.push({
      key: "winter",
      icon: "bolt",
      title: "Pension Age Winter Heating Payment",
      badge:
        money(WINTER.min) + " to " + money(WINTER.max) + " for winter 2026/27",
      why:
        "Check if " +
        (pensioner(a) ? subject + " were" : "the partner was") +
        " born on or before " +
        WINTER.bornOnOrBefore +
        " and met the residence rules in September. Payments started in November. If missing by " +
        WINTER.chaseBy +
        ", contact Social Security Scotland. Income over £35,000 can mean repayment.",
      url: WINTER.source.url,
      action: "Check the winter payment",
      phone: SOCIAL_SECURITY,
    });
  if (a.credit === "Yes" || a.uc === "Yes")
    cards.push({
      key: "whp",
      icon: "bolt",
      title: "Winter Heating Payment",
      badge: money(WHP.amount) + " for winter 2026/27 if eligible",
      why: "Check the benefit award for 2 to 8 November 2026. Additional conditions apply to some Universal Credit households.",
      url: "/winter-heating-payment",
      action: "Check the qualifying week",
    });
  return cards;
}
