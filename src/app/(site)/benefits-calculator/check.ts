import {
  creditByCouncil,
  exemptHmo,
  exemptionReasons,
  hmoQuestion,
  studentQuestion,
  studentResult,
  type Method,
  type Balance,
} from "../../../lib/data/energyCredit.ts";
import {
  ctrRates,
  monthToWeek,
  reductionFor,
  type CtrLine,
} from "./councilTaxReduction.ts";
// 2026/27. See research/benefits-engine for source links and supported scenarios.
export const weeklyMinimum = 238,
  jointMinimum = 363.25,
  severeDisabilityExtra = 86.05,
  carerExtra = 48.15,
  disabilityLower = 76.7,
  disabilityHigher = 114.6,
  scpWeekly = 28.2;
export const RATES_END = "2027-04-05";
export function ratesCurrent(now = new Date()) {
  return (
    now.getTime() >= Date.parse("2026-04-06T00:00:00+01:00") &&
    now.getTime() < Date.parse(RATES_END + "T00:00:00+01:00")
  );
}
export const AGE = {
  no: "Not yet",
  under75: "Yes, and under 75",
  over75: "Yes, 75 or over",
};
export const HOME = {
  council: "Council tenant",
  association: "Housing association tenant",
  private: "Private tenant",
  mortgage: "Homeowner with a mortgage",
  owner: "Homeowner without a mortgage",
  free: "Living rent free with family or friends",
  shared: "Shared ownership (part rent, part buy)",
  supported: "Temporary or supported housing",
  other: "Something else or not sure",
} as const;
export function fundingTenure(a: Answers) {
  switch (a.renting) {
    case HOME.council:
    case HOME.association:
      return "social";
    case HOME.private:
      return "rent";
    case HOME.mortgage:
    case HOME.owner:
      return "owner";
    default:
      return "";
  }
}
export const tenant = (a: Answers) =>
  fundingTenure(a) === "social" || a.renting === HOME.private;
export const needsHousingAdvice = (a: Answers) =>
  !fundingTenure(a) && a.renting !== HOME.free;

export const HELP = {
  either: "Yes, during the day or at night",
  both: "Yes, during the day and at night",
};
export const fields = [
  "council",
  "age",
  "household",
  "partnerAge",
  "partnerCare",
  "jointCarers",
  "sightLoss",
  "sameCare",
  "outsideCarer",
  "quickCare",
  "help",
  "disability",
  "component",
  "carerPaid",
  "caring",
  "carerAward",
  "carerAmount",
  "credit",
  "guarantee",
  "simple",
  "pension",
  "frequency",
  "savings",
  "renting",
  "liable",
  "band",
  "disabledBand",
  "reduction",
  "discount",
  "november",
  "oldCouncil",
  "oldBand",
  "oldReduction",
  "oldReason",
  "studentHome",
  "sharedHome",
  "creditMethod",
  "creditBalance",
  "workAge",
  "healthWork",
  "partnerWork",
  "healthAmount",
  "partnerAmount",
  "jobSearch",
  "uc",
  "children",
  "first",
  "childBenefit",
  "scp",
  "workSimple",
  "pay",
  "housing",
  "childcare",
  "careCount",
  "young",
  "rentEligible",
  "hb",
  "urgent",
  "circumstance",
  "mode",
  "carerPay",
  "carerQualifies",
  "access",
] as const;
export type Field = (typeof fields)[number];
export type Answers = Record<Field, string> & {
  compareCredit?: boolean;
  people?: string[];
  sharedAdults?: boolean;
  childSummary?: string;
  bestStart?: boolean;
  bestFoods?: boolean;
  awardName?: string;
  careReview?: boolean;
  careEvidence?: CareEvidence;
  rentalArea?: string;
  estimatedPay?: boolean;
  rentEstimate?: boolean;
  periodStart?: string;
  pensions?: import("./plain.ts").Income[];
  summaries?: Partial<Record<Field, string>>;
  childDisabled?: number;
  childSevere?: number;
  /** Counted in childSevere, but registered blind without a payment. */
  childSight?: number;
  childExempt?: boolean;
  childNeeds?: boolean;
  childUnknown?: boolean;
  partnerDisabled?: boolean;
  partnerHelp?: boolean;
  partnerComponent?: string;
  /** Working age only: the enhanced daily living or highest care rate. */
  enhanced?: string;
  partnerEnhanced?: string;
  partnerCarer?: string;
  partnerPaid?: string;
  ownSavingsAge?: SavingsAge;
  partnerSavingsAge?: SavingsAge;
  under35?: boolean;
  partner75?: boolean;
  childcareCount?: number;
  periodEnd?: string;
  recentPay?: boolean;
  payFrequency?: import("./plain").Period;

  ownBand?: string;
  partnerBand?: string;
};
export const pensioner = (a: Answers) =>
  [AGE.under75, AGE.over75].includes(a.age);
export const couple = (a: Answers) => a.household === "With a partner";
export const needsHelp = (a: Answers) =>
  a.help === HELP.either || a.help === HELP.both;
export const pensionRoute = (a: Answers) =>
  pensioner(a) && (!couple(a) || a.partnerAge === "Yes");
export const working = (a: Answers) =>
  a.age === AGE.no && (!couple(a) || a.partnerAge === "No");
export const jointCarers = {
  none: "No, nobody",
  one: "Yes, for one of the couple",
  both: "Yes, for both",
  unsure: "Not sure",
};
// Pension Credit pays the severe disability addition for a couple only when
// both partners have a qualifying award and no other adult lives with them.
// Council Tax Reduction has the same rule for couples under State Pension age.
const bothDisabled = (a: Answers) =>
  (pensionRoute(a) || working(a)) &&
  couple(a) &&
  !a.sharedAdults &&
  a.disability === "Yes" &&
  !!a.partnerDisabled;
export const asksJointCarers = (a: Answers) =>
  bothDisabled(a) && a.component === "Yes" && a.partnerComponent === "Yes";
export const sightLoss = {
  no: "No",
  unpaid: "Yes, and nobody is paid to care for the one with the payment",
  paid: "Yes, and someone is paid to care for the one with the payment",
  unsure: "Not sure",
};
// One award is enough when the other partner is blind or severely sight impaired.
export const asksSightLoss = (a: Answers) =>
  pensionRoute(a) &&
  couple(a) &&
  !a.sharedAdults &&
  (a.disability === "Yes" && a.component === "Yes") !==
    (!!a.partnerDisabled && a.partnerComponent === "Yes") &&
  !(a.disability === "Yes" && ["", "Not sure"].includes(a.component)) &&
  !(a.partnerDisabled && a.partnerComponent === "Not sure");
export function disabilityExtra(a: Answers) {
  if (asksSightLoss(a))
    return a.sightLoss === sightLoss.unpaid ? severeDisabilityExtra : 0;
  if (asksJointCarers(a))
    return a.jointCarers === jointCarers.none
      ? pence(severeDisabilityExtra * 2)
      : a.jointCarers === jointCarers.one
        ? severeDisabilityExtra
        : 0;
  return a.household === "Alone" &&
    !a.sharedAdults &&
    a.disability === "Yes" &&
    a.component === "Yes" &&
    a.carerPaid === "No"
    ? severeDisabilityExtra
    : 0;
}
export const qualifiesExtra = (a: Answers) => disabilityExtra(a) > 0;
// True while a couple's addition is possible but an answer is missing.
export const extraUnknown = (a: Answers) =>
  (asksSightLoss(a) && ["", sightLoss.unsure].includes(a.sightLoss)) ||
  (bothDisabled(a) &&
    a.component !== "No" &&
    a.partnerComponent !== "No" &&
    !(
      asksJointCarers(a) &&
      [jointCarers.none, jointCarers.one, jointCarers.both].includes(
        a.jointCarers,
      )
    ));
export const moneyFields = [
  "pension",
  "savings",
  "pay",
  "housing",
  "childcare",
  "rentEligible",
  "carerPay",
];
export const countFields = ["children", "young"];
export const numeric = (k: string) =>
  moneyFields.includes(k) || countFields.includes(k);
function pence(n: number) {
  return Math.round(n * 100 + 1e-7) / 100;
}
export function basicCredit(
  pension: number,
  savings: number,
  frequency: string,
  extra = 0,
  joint = false,
) {
  const payments =
    frequency === "month"
      ? 12
      : frequency === "four"
        ? 13
        : frequency === "fortnight"
          ? 26
          : frequency === "year"
            ? 1
            : 52;
  const weekly = Math.round((Math.round(pension * 100) * payments) / 52) / 100;
  const deemed = Math.max(
    0,
    Math.ceil((Math.round(savings * 100) - 1000000) / 50000),
  );
  const minimum = pence((joint ? jointMinimum : weeklyMinimum) + extra);
  return {
    minimum,
    weekly,
    deemed,
    amount: Math.max(0, pence(minimum - deemed - weekly)),
  };
}
// State Pension Credit Regulations 2002, reg. 7(4): round each part in the claimant's favour.
export type SavingsAge = "before" | "later" | "check";
export function savingsCredit(
  qualifying: number,
  income: number,
  minimum: number,
  joint: boolean,
) {
  const threshold = joint ? 32975 : 20807;
  const excess = Math.max(0, Math.round(qualifying * 100) - threshold);
  const first = Math.min(joint ? 2010 : 1796, Math.ceil((excess * 3) / 5));
  const over = Math.max(
    0,
    Math.round(income * 100) - Math.round(minimum * 100),
  );
  return Math.max(0, first - Math.floor((over * 2) / 5)) / 100;
}
export function savingsAge(a: Answers): SavingsAge {
  const ages = couple(a)
    ? [a.ownSavingsAge, a.partnerSavingsAge]
    : [a.ownSavingsAge];
  if (ages.every((v) => v === "before")) return "before";
  if (ages.includes("later")) return "later";
  return "check";
}

export const paidCarer = "Yes, money is paid",
  unpaidCarer = "Yes, but the award pays £0";
const knownAwards = [paidCarer, unpaidCarer];
export function carerStatus(a: Answers) {
  const partner = couple(a) ? a.partnerCarer : "";
  const own = a.caring === "Yes" ? a.carerAward : "";
  const paid = [
    ...(own === paidCarer ? [a.carerAmount] : []),
    ...(partner === paidCarer ? [a.partnerPaid] : []),
  ];
  const incomplete = paid.some(
    (n) =>
      !n || !Number.isFinite(Number(n)) || Number(n) <= 0 || Number(n) > 86.45,
  );
  const ownAward = knownAwards.includes(own),
    partnerAward = knownAwards.includes(partner ?? "");
  const unclaimed = own === "No" && a.carerQualifies === "Yes";
  const askOutside =
    (working(a) || pensionRoute(a)) &&
    (unclaimed || partner === "Eligible care");
  const ownUC = ownAward || (unclaimed && a.outsideCarer === "No");
  const otherUC =
    partnerAward || (partner === "Eligible care" && a.outsideCarer === "No");
  const ambiguous = ownUC && otherUC && !["Yes", "No"].includes(a.sameCare);
  const review =
    incomplete ||
    (working(a) && askOutside && a.outsideCarer !== "No") ||
    (ownAward && partnerAward && a.sameCare === "Yes") ||
    (working(a) && own === "No" && a.carerQualifies === "Not sure") ||
    [own, partner].some((n) => n === "Not sure" || n === "Yes") ||
    (ambiguous && (working(a) || (ownAward && partnerAward)));
  const count =
    Number(ownUC) +
    Number(otherUC) -
    Number(ownUC && otherUC && a.sameCare === "Yes");
  const weekly = review ? 0 : paid.reduce((sum, v) => sum + Number(v), 0);
  return {
    review,
    weekly,
    pcExtra: carerExtra * (Number(ownAward) + Number(partnerAward)),
    ucExtra: review ? 0 : pence(count * 209.34),
    monthly: pence((weekly * 52) / 12),
    ownUC,
    otherUC,
    both: ownUC && otherUC,
    askOutside,
  };
}
export const workHealth = {
  no: "No",
  pending: "Yes, no decision yet",
  decision: "Yes, the DWP has made a decision",
  unsure: "Not sure",
};
export const healthRates = {
  low: "LCWRA · £217.26 a month",
  high: "LCWRA · £429.80 a month",
  lcw: "LCW only, no extra payment",
  waiting: "LCWRA awarded, payments haven’t started",
  unknown: "Another amount or not sure",
};
export function healthStatus(a: Answers) {
  const people = [[a.healthWork, a.healthAmount]];
  if (couple(a)) people.push([a.partnerWork, a.partnerAmount]);
  const amounts = people.map(([state, rate]) => {
    if (state !== workHealth.decision || a.uc !== "Yes") return 0;
    if (rate === healthRates.high) return 429.8;
    if (rate === healthRates.low) return 217.26;
    return rate === healthRates.lcw ? 0 : null;
  });
  const amount = Math.max(...amounts.map((v) => v ?? 0));
  const pending = people.some(
    ([state]) =>
      state === workHealth.pending ||
      state === workHealth.unsure ||
      // Without a Universal Credit award there's no health amount to read, so
      // show the basic estimate and leave the possible extra out of totals.
      (state === workHealth.decision && a.uc !== "Yes"),
  );
  const status = carerStatus(a);
  const overlap = !!(
    (amounts[0] && status.ownUC) ||
    (amounts[1] && status.otherUC)
  );
  // A person cannot receive both elements. Different partners can qualify separately.
  const review =
    amounts.includes(null) ||
    (overlap && amounts.length === 2 && amounts.every(Boolean));
  // Someone with LCWRA can't also have the carer element, but a partner without
  // it can. Two people caring for the same person still share one element.
  const own = status.ownUC && !amounts[0],
    other = status.otherUC && !amounts[1];
  const carers =
    own && other && a.sameCare !== "Yes" ? 2 : Number(own || other);
  return {
    amount,
    pending,
    review,
    overlap,
    carer: status.review ? 0 : pence(carers * 209.34),
    limited:
      a.uc === "Yes" && people.some(([state]) => state === workHealth.decision),
  };
}
export function capExempt(a: Answers) {
  return Boolean(
    healthStatus(a).amount ||
    a.childExempt ||
    a.partnerDisabled ||
    (a.disability === "Yes" &&
      a.awardName &&
      a.awardName !== "Another payment") ||
    carerStatus(a).ucExtra,
  );
}
// The daily living or qualifying care component matters here. A mobility award
// alone can exempt a household from the benefit cap but not the shared rate.
export function under35RentRate(a: Answers) {
  if (
    a.renting !== HOME.private ||
    !a.under35 ||
    a.household !== "Alone" ||
    a.sharedAdults ||
    a.children !== "0"
  )
    return null;
  if (a.disability === "Not sure") return "check";
  if (a.disability === "Yes") {
    if (a.component === "Yes") return "one";
    if (a.component !== "No") return "check";
  }
  return "shared";
}
export const sharedRateApplies = (a: Answers) =>
  under35RentRate(a) === "shared";
export const childcarePlaces = (a: Answers) =>
  a.childcareCount ?? Number(a.children);
// Band A homes with the disability reduction pay five ninths of band D.
// The reduction follows the adapted home, so nobody needs a disability award.
export const asksDisabledBand = (a: Answers) => a.band === "A";
export function bandChargeFor(
  a: Answers,
  rates?: Partial<Record<string, number>>,
) {
  if (!asksDisabledBand(a) || a.disabledBand === "No") return rates?.[a.band];
  return a.disabledBand === "Yes" && rates?.D
    ? pence((rates.D * 5) / 9)
    : undefined;
}
export function questionsFor(a: Answers): Field[] {
  const q: Field[] = ["council", "age"];
  if (!pensioner(a) && a.age !== AGE.no) return q;
  q.push("household");
  if (couple(a)) q.push("partnerAge");
  q.push("urgent");
  if (a.mode === "Quick check") q.push("quickCare");
  const checkCare = a.mode !== "Quick check" || a.quickCare !== "None of these";
  if (checkCare) q.push("help", "disability");
  if (couple(a)) q.push("partnerCare");
  if (
    !a.awardName &&
    a.disability === "Yes" &&
    pensioner(a) &&
    (a.household === "Alone" ||
      (pensionRoute(a) && couple(a) && !a.sharedAdults))
  ) {
    q.push("component");
  }
  if (asksJointCarers(a)) q.push("jointCarers");
  if (asksSightLoss(a)) q.push("sightLoss");
  if (
    a.household === "Alone" &&
    !a.sharedAdults &&
    (needsHelp(a) || (a.disability === "Yes" && a.component === "Yes"))
  )
    q.push("carerPaid");
  if (checkCare) q.push("caring");
  if (a.caring === "Yes") {
    q.push("carerAward");
    if (a.carerAward === paidCarer) q.push("carerAmount");
    if (a.carerAward === "No") {
      q.push("carerQualifies");
      if (a.carerQualifies === "Yes") q.push("carerPay");
    }
  }
  if (carerStatus(a).askOutside) q.push("outsideCarer");
  if (carerStatus(a).both) q.push("sameCare");
  q.push("renting");
  if (
    !a.people ||
    a.people.includes("Children or young people") ||
    a.people.includes("Not sure")
  )
    q.push("children");
  if (+a.children > 0) {
    if (!a.childSummary) q.push("young");
    q.push("childBenefit");
    if (+a.young > 0) q.push("scp");
  }
  const estimate = a.mode === "Full check" || a.mode === "Quick check";
  const noChildren = a.children === "0";
  if (pensioner(a)) {
    q.push("credit");
    if (a.credit === "Yes") q.push("guarantee");
    if (
      estimate &&
      pensionRoute(a) &&
      (a.credit === "No" || !!a.compareCredit) &&
      !carerStatus(a).review &&
      !a.sharedAdults &&
      a.household !== "With other adults" &&
      noChildren
    ) {
      q.push("simple");
      if (a.simple === "Yes") q.push("pension", "savings");
    }
    if (tenant(a)) {
      q.push("hb");
      if (
        estimate &&
        a.hb === "No" &&
        a.guarantee === "Yes" &&
        !a.sharedAdults &&
        a.household !== "With other adults"
      )
        q.push("rentEligible");
    }
  } else if (working(a)) {
    q.push("uc", "healthWork");
    if (a.healthWork === workHealth.decision && a.uc === "Yes")
      q.push("healthAmount");
    if (couple(a)) {
      q.push("partnerWork");
      if (a.partnerWork === workHealth.decision && a.uc === "Yes")
        q.push("partnerAmount");
    }
    if (
      estimate &&
      !carerStatus(a).review &&
      a.children !== "Not sure" &&
      !a.sharedAdults &&
      a.household !== "With other adults"
    ) {
      if (!a.ownBand || (couple(a) && !a.partnerBand)) q.push("workAge");
      if (
        a.workAge !== "Under 18" &&
        a.workAge !== "Not sure" &&
        !needsHousingAdvice(a)
      ) {
        q.push("workSimple");
        if (a.workSimple === "Yes") {
          q.push("pay");
          if (
            a.healthWork === workHealth.no &&
            a.pay !== "" &&
            Number(a.pay) === 0
          )
            q.push("jobSearch");
          if (+a.children) {
            if (!a.childSummary) q.push("first");
            if (childcarePlaces(a) > 0) q.push("childcare");
            if (childcarePlaces(a) > 1 && +a.childcare > 0) q.push("careCount");
          }
          if (tenant(a)) q.push("housing");
          q.push("savings");
        }
      }
    }
  }

  q.push("liable");
  if (a.liable === "Yes") {
    q.push("band");
    if (asksDisabledBand(a)) q.push("disabledBand");
    q.push("reduction");
    if (a.household === "Alone") q.push("discount");
  }
  return q;
}

export function jobSearchApplies(a: Answers) {
  return (
    working(a) &&
    a.ownBand !== "Under 18" &&
    a.workAge !== "Under 18" &&
    a.healthWork === workHealth.no &&
    (a.circumstance === "Lost a job or stopped work" ||
      (a.pay !== "" && Number(a.pay) === 0))
  );
}

// These answers refine the plan without blocking the first result.
export function optionalFields(a: Answers): Field[] {
  const fields: Field[] = ["circumstance"];
  // Final wages can arrive after a job ends. Ask on the results screen so
  // selecting the change doesn't restart the main questionnaire.
  if (
    a.circumstance === "Lost a job or stopped work" &&
    jobSearchApplies(a) &&
    (a.pay === "" || Number(a.pay) !== 0)
  )
    fields.push("jobSearch");
  if (a.age === AGE.no && !a.ownBand) fields.push("access");
  fields.push(...energyQuestions(a));
  return fields;
}
export function clean(a: Answers) {
  const next = { ...a };
  if (!couple(next)) {
    delete next.partnerBand;
    delete next.partner75;
    delete next.partnerSavingsAge;
  }
  if (!couple(next) || !next.partnerCare) {
    delete next.partnerDisabled;
    delete next.partnerHelp;
    delete next.partnerComponent;
    delete next.partnerEnhanced;
    delete next.partnerCarer;
    delete next.partnerPaid;
  }
  if (working(next) && next.ownBand && (!couple(next) || next.partnerBand)) {
    const bands = [next.ownBand, next.partnerBand];
    next.workAge = bands.includes("Under 18")
      ? "Under 18"
      : bands.includes("At least one aged 25 or over")
        ? "At least one aged 25 or over"
        : "All under 25";
  }
  for (let i = 0; i < fields.length; i++) {
    const asked = [...questionsFor(next), ...optionalFields(next)];
    let changed = false;
    for (const k of fields)
      if (
        !(
          k === "workAge" &&
          working(next) &&
          next.ownBand &&
          (!couple(next) || next.partnerBand)
        ) &&
        !(k === "access" && next.ownBand && next.age === AGE.no) &&
        !(k === "component" && next.awardName && next.disability === "Yes") &&
        !(
          k === "children" &&
          next.people &&
          !next.people.includes("Children or young people") &&
          !next.people.includes("Not sure")
        ) &&
        !(
          (k === "first" || k === "young") &&
          next.childSummary &&
          +next.children > 0
        ) &&
        k !== "frequency" &&
        k !== "mode" &&
        !asked.includes(k) &&
        next[k] !== ""
      ) {
        next[k] = "";
        changed = true;
      }
    if (!changed) break;
  }
  if (!questionsFor(next).includes("pension")) next.frequency = "four";
  if (+next.young > +next.children) {
    next.young = "";
    next.scp = "";
  }
  if (!next.pension) delete next.pensions;
  if (!next.pay) {
    delete next.periodStart;
    delete next.periodEnd;
    delete next.payFrequency;
    delete next.recentPay;

    delete next.estimatedPay;
  }
  if (!next.housing && !next.rentEligible) delete next.rentEstimate;
  if (!next.household) {
    delete next.people;
    delete next.sharedAdults;
  }
  if (!next.disability) delete next.awardName;
  if (next.disability !== "Yes" || !working(next)) delete next.enhanced;
  if (!working(next)) delete next.partnerEnhanced;
  if (!next.help || !needsHelp(next)) {
    delete next.careReview;
    delete next.careEvidence;
  }
  if (!next.children) delete next.childSummary;
  if (!next.childSummary) {
    delete next.childcareCount;
    delete next.bestStart;
    delete next.bestFoods;
    delete next.childDisabled;
    delete next.childSevere;
    delete next.childSight;
    delete next.childExempt;
    delete next.childNeeds;
    delete next.childUnknown;
  }
  if (next.summaries)
    next.summaries = Object.fromEntries(
      Object.entries(next.summaries).filter(([key]) => next[key as Field]),
    );
  return next;
}
// "Different bill" is the same home with a new band or reduction. Only people
// who moved get an old council's rules for homes people have left.
export const movedHome = (a: Answers) => a.november === "Moved home";
export const billChanged = (a: Answers) =>
  movedHome(a) || a.november === "Different bill";
export function energyRoute(a: Answers) {
  if (a.november === "Exempt" || (billChanged(a) && a.oldBand === "Exempt"))
    return "exempt";
  const same = a.november === "Same bill and reduction";
  if (!same && !billChanged(a)) return "check";
  if (same && a.liable !== "Yes") return "check";
  const band = same ? a.band : a.oldBand;
  return ["A", "B", "C", "D"].includes(band) ||
    (same ? a.reduction : a.oldReduction) === "Yes"
    ? "credit"
    : "check";
}
// The old council is a separate answer. Never send a mover to their current
// council for the November payment just because it was selected earlier.
export function energyFacts(a: Answers) {
  const route = energyRoute(a);
  const slug = movedHome(a) ? a.oldCouncil : a.council;
  const exemption =
    route === "exempt" ? exemptionReasons.get(a.oldReason) : undefined;
  const reason =
    exemption?.kind === "student"
      ? studentResult(
          studentQuestion.choices.find(
            ([label]) => label === a.studentHome,
          )?.[1] ?? exemption,
          creditByCouncil[slug],
        )
      : exemption?.kind === "exempt" && creditByCouncil[slug]?.halls
        ? (hmoQuestion.choices.find(([label]) => label === a.sharedHome)?.[1] ??
          exemptHmo)
        : exemption;
  const eligible = route === "credit" || reason?.verdict === "yes";
  const local = eligible && slug ? creditByCouncil[slug] : undefined;
  const exempt = reason?.kind === "exempt" || reason?.kind === "student";
  const method = a.creditMethod as Method;
  const balance = a.creditBalance as Balance;
  const bank = !!local?.direct && ["ten", "twelve", "dd"].includes(method);
  const payroll = !!local?.payroll && method === "payroll";
  return {
    route,
    slug,
    reason,
    eligible,
    local,
    exempt,
    method,
    balance,
    bank,
    payroll,
  };
}
export function energyQuestions(a: Answers): Field[] {
  const fields: Field[] = ["november"];
  const { route, slug, local, exempt, bank, payroll } = energyFacts(a);
  if (billChanged(a)) {
    if (movedHome(a)) fields.push("oldCouncil");
    fields.push("oldBand");
    if (a.oldBand && !["A", "B", "C", "D", "Exempt"].includes(a.oldBand))
      fields.push("oldReduction");
  }
  if (route === "exempt") {
    fields.push("oldReason");
    if (exemptionReasons.get(a.oldReason)?.kind === "student")
      fields.push("studentHome");
    if (
      exemptionReasons.get(a.oldReason)?.kind === "exempt" &&
      creditByCouncil[slug]?.halls
    )
      fields.push("sharedHome");
  }
  if (local && !exempt && !local.contactOnly && local.note) {
    if (local.dd || local.manual || local.ten || local.twelve || local.payroll)
      fields.push("creditMethod");
    if (!bank && !payroll) fields.push("creditBalance");
  }
  return fields;
}
export function creditEstimate(a: Answers) {
  if (
    carerStatus(a).review ||
    !pensionRoute(a) ||
    (a.credit !== "No" && !a.compareCredit) ||
    a.simple !== "Yes" ||
    !a.pension ||
    !a.savings ||
    !Number.isFinite(+a.pension + +a.savings) ||
    !["Full check", "Quick check"].includes(a.mode) ||
    a.children !== "0" ||
    a.sharedAdults ||
    a.household === "With other adults"
  )
    return null;
  const carer = carerStatus(a);
  const base = basicCredit(
    +a.pension,
    +a.savings,
    a.frequency,
    disabilityExtra(a) + carer.pcExtra,
    couple(a),
  );
  const pendingExtra = extraUnknown(a);
  const guarantee = Math.max(0, pence(base.amount - carer.weekly));
  const income = pence(base.weekly + base.deemed + carer.weekly);
  const savings =
    savingsAge(a) === "before"
      ? savingsCredit(income, income, base.minimum, couple(a))
      : 0;
  // A possible disability addition could turn £0 into an award.
  if (pendingExtra && !guarantee && !savings) return null;
  return {
    ...base,
    pendingExtra,
    guarantee,
    savings,
    income,
    amount: pence(guarantee + savings),
    carer,
  };
}
export const childBenefitWeekly = (n: number) =>
  n > 0 ? pence(27.05 + (n - 1) * 17.9) : 0;
// These are components of a calculation, never an award in their own right.
export function ucStartingAmounts(a: Answers) {
  if (
    !working(a) ||
    !["All under 25", "At least one aged 25 or over"].includes(a.workAge)
  )
    return null;
  const under = a.workAge === "All under 25";
  const standard = couple(a)
    ? under
      ? 528.34
      : 666.97
    : under
      ? 338.58
      : 424.9;
  const count = +a.children;
  const known =
    Number.isInteger(count) && count > 0 && ["Yes", "No"].includes(a.first);
  const children = known
    ? pence(count * 303.94 + (a.first === "Yes" ? 47.94 : 0))
    : 0;
  const disability = known
    ? pence((a.childDisabled ?? 0) * 164.79 + (a.childSevere ?? 0) * 514.71)
    : 0;
  return { standard, children, disability };
}
export function universal(a: Answers, net = +a.pay) {
  const health = healthStatus(a);
  if (health.review) return null;
  if (
    !Number.isFinite(
      net + +a.savings + +a.childcare + +a.housing + +a.children,
    ) ||
    carerStatus(a).review ||
    !working(a) ||
    a.sharedAdults ||
    a.household === "With other adults" ||
    (childcarePlaces(a) > 1 &&
      +a.childcare > 0 &&
      !["One", "Two or more"].includes(a.careCount)) ||
    a.workSimple !== "Yes" ||
    !a.pay ||
    !a.savings ||
    !a.children ||
    !["Full check", "Quick check"].includes(a.mode) ||
    +a.savings > 16000 ||
    a.workAge === "Not sure" ||
    a.workAge === "Under 18" ||
    !a.workAge ||
    needsHousingAdvice(a) ||
    (tenant(a) && !a.housing) ||
    (+a.children > 0 &&
      ((childcarePlaces(a) > 0 && !a.childcare) ||
        !a.first ||
        a.first === "Not sure"))
  )
    return null;
  const parts = ucStartingAmounts(a);
  if (!parts) return null;
  const { standard, children, disability } = parts;
  const rent = tenant(a) ? +a.housing : 0;
  const status = carerStatus(a),
    carer = health.carer;
  const care =
    childcarePlaces(a) > 0
      ? Math.min(
          pence(+a.childcare * 0.85),
          childcarePlaces(a) === 1 || a.careCount === "One" ? 1071.09 : 1836.16,
        )
      : 0;
  const allowance = +a.children || health.limited ? (rent ? 427 : 710) : 0;
  const earnings = pence(Math.max(0, net - allowance) * 0.55);
  const capital = pence(
    Math.max(0, Math.ceil((Math.round(+a.savings * 100) - 600000) / 25000)) *
      4.35,
  );
  const amount = Math.max(
    0,
    pence(
      standard +
        rent +
        children +
        care +
        carer +
        disability +
        health.amount -
        status.monthly -
        earnings -
        capital,
    ),
  );
  const limit = couple(a) || +a.children ? 1835 : 1229.42;
  // Universal Credit Regulations 2013, reg. 81: the cap can't take the childcare part.
  const capRisk =
    !capExempt(a) &&
    net < 881 &&
    amount - care + (childBenefitWeekly(+a.children) * 52) / 12 > limit;
  return {
    standard,
    rent,
    children,
    care,
    carer,
    disability,
    health: health.amount,
    pendingHealth: health.pending,
    carerDeduction: status.monthly,
    allowance,
    earnings,
    capital,
    amount,
    capRisk,
  };
}
// Earnings the council leaves out each week, SSI 2021/249 sch. 3 paras. 4 to 11.
function earningsLeftOut(
  a: Answers,
  health: boolean,
  carers: number,
  ownCare: boolean,
) {
  if (!couple(a) && +a.children > 0) return 25;
  if (health) return 20;
  if (!carers) return couple(a) ? 10 : 5;
  if (!couple(a) || carers === 2) return 20;
  // One carer in a couple: £20 of their own pay, or £10 of their partner's.
  // We only know the carer's own pay when they told us, so stay cautious.
  const own = ownCare && +a.carerPay > 0 ? +a.carerPay : 0;
  return Math.min(20, own + 10);
}
const childcareCosts = "childcare costs",
  healthDecision = "a DWP decision about health and work";
export type Reduction = ReturnType<typeof reductionFor> & {
  route: "guarantee" | "pension" | "uc" | "work";
  /** The bill already has the 25% single person discount taken off. */
  discounted: boolean;
  levelLines: CtrLine[];
  incomeLines: CtrLine[];
  /** Facts still missing that could raise the amount. */
  unknown: string[];
  /** The DWP decision they're waiting for could lower the amount too. */
  mayFall: boolean;
  /** False when the estimate rests on rough pay or an unsettled award. */
  firm: boolean;
  /** Universal Credit has to include childcare for this figure to hold. */
  needsChildcare: boolean;
  /** The yearly help until a benefit we've assumed is paid, if different. */
  before: {
    benefit: string;
    yearly: number;
    /** Childcare could raise it, but we don't know if the council counts it. */
    childcare: boolean;
  } | null;
};
/**
 * Council Tax Reduction for homes where every fact the council needs is known.
 * Returns null when it isn't, so a missing answer never turns into a figure.
 *
 * `now` leaves out benefits they told us they don't get. That's the figure to
 * hold against a bill that already shows a reduction. Otherwise we assume the
 * Universal Credit or Pension Credit shown beside it has been claimed.
 */
export function reductionEstimate(
  a: Answers,
  bandCharge?: number,
  now = a.reduction === "Yes",
): Reduction | null {
  if (
    a.liable !== "Yes" ||
    !bandCharge ||
    a.sharedAdults ||
    !["Alone", "With a partner"].includes(a.household)
  )
    return null;
  const pair = couple(a);
  // Round the discount first so the two amounts never exceed the bill by a penny.
  const bill = pair ? bandCharge : pence(bandCharge - pence(bandCharge / 4));
  const single = !pair && !+a.children;
  const unknown: string[] = [],
    level: CtrLine[] = [],
    income: CtrLine[] = [];
  let mayFall = false,
    splitUnknown = false;
  const put = (rows: CtrLine[], label: string, amount: number) => {
    if (amount) rows.push({ label, amount: pence(amount) });
  };
  const done = (
    route: Reduction["route"],
    firm = true,
    assumed = "",
    needsChildcare = false,
  ): Reduction => {
    const result = reductionFor({ bill, band: a.band, single, level, income });
    // Only the savings limit can leave no figure here, and that means no help.
    const current = assumed ? reductionEstimate(a, bandCharge, true) : null;
    const today = assumed ? (current?.yearly ?? 0) : result.yearly;
    const childcare = !!current?.unknown.includes(childcareCosts);
    return {
      ...result,
      route,
      discounted: !pair,
      levelLines: level,
      incomeLines: income,
      unknown,
      mayFall,
      // Knowing the split could only raise it, and full help can't go higher.
      firm: firm && (!splitUnknown || result.full),
      needsChildcare,
      before:
        childcare || Math.abs(today - result.yearly) >= 1
          ? { benefit: assumed, yearly: today, childcare }
          : null,
    };
  };
  const severe = disabilityExtra(a);
  const severeUnsure =
    !severe &&
    (extraUnknown(a) ||
      (!pair &&
        a.disability === "Yes" &&
        a.component !== "No" &&
        a.carerPaid !== "Yes"));
  if (a.disability === "Not sure" || (pair && a.partnerCare === "Not sure"))
    unknown.push("any disability payment");

  if (pensioner(a)) {
    if (pair && !pensionRoute(a)) return null;
    if (a.credit === "Yes" && a.guarantee === "Yes") return done("guarantee");
    const pc = creditEstimate(a);
    // An award in payment that we work out as £0 means something is missing.
    if (!pc || (a.credit === "Yes" && !pc.amount)) return null;
    // The letter wins over our estimate when the two disagree.
    const unclaimed = now && a.credit !== "Yes";
    const assumed = !now && a.credit !== "Yes";
    if (pc.guarantee && !unclaimed)
      return a.credit === "Yes"
        ? null
        : done(
            "guarantee",
            // Below the savings limit the answer is the same either way.
            a.credit === "No" || +a.savings <= ctrRates.savingsLimit,
            "Guarantee Credit",
          );
    if (+a.savings > ctrRates.savingsLimit) return null;
    put(
      level,
      pair ? "Pensioner couple" : "Single pensioner",
      pair ? ctrRates.pensionCouple : ctrRates.pensionSingle,
    );
    put(level, "Severe disability", severe);
    put(level, "Caring", pc.carer.pcExtra);
    put(income, "Pensions", pc.weekly);
    put(income, "Carer payments", pc.carer.weekly);
    if (!unclaimed) put(income, "Savings Credit", pc.savings);
    put(income, "Income assumed from savings", pc.deemed);
    if (pc.pendingExtra || severeUnsure)
      unknown.push("the severe disability addition");
    return done(
      "pension",
      !pc.savings || ["Yes", "No"].includes(a.credit),
      assumed && pc.savings ? "Pension Credit" : "",
    );
  }

  const uc = universal(a);
  // An award in payment that we work out as £0 means something is missing.
  if (!uc || (!uc.amount && a.uc === "Yes")) return null;
  const onUC = uc.amount > 0 && !(now && a.uc !== "Yes");
  const health = healthStatus(a),
    carer = carerStatus(a);
  const lcwra = health.amount > 0;
  // Without a Universal Credit statement we can't tell what the DWP decided.
  const states = [a.healthWork, pair ? a.partnerWork : ""];
  const decided = states.includes(workHealth.decision);
  const unread =
    (decided && a.uc !== "Yes") || states.includes(workHealth.unsure);
  put(
    level,
    pair ? "Couple" : +a.children ? "Lone parent" : "Single person",
    pair
      ? ctrRates.couple
      : !+a.children && a.workAge === "All under 25" && !health.limited
        ? ctrRates.young
        : ctrRates.single,
  );
  put(level, "Children", +a.children * ctrRates.child);
  put(
    level,
    "Disabled children",
    ((a.childDisabled ?? 0) + (a.childSevere ?? 0)) * ctrRates.disabledChild +
      // Sight loss without a payment only counts at the higher rate through
      // Universal Credit. Sch. 1 paras. 3 and 4.
      ((a.childSevere ?? 0) - (onUC ? 0 : (a.childSight ?? 0))) *
        ctrRates.severeChild,
  );
  // The premium follows a carer award or the carer part of Universal Credit,
  // which someone with LCWRA can't have.
  const gotLcwra = (state: string, rate: string) =>
    a.uc === "Yes" && state === workHealth.decision && rate !== healthRates.lcw;
  const ownCare =
      (a.caring === "Yes" && knownAwards.includes(a.carerAward)) ||
      (onUC && carer.ownUC && !gotLcwra(a.healthWork, a.healthAmount)),
    otherCare =
      pair &&
      (knownAwards.includes(a.partnerCarer ?? "") ||
        (onUC && carer.otherUC && !gotLcwra(a.partnerWork, a.partnerAmount)));
  const carers =
    ownCare && otherCare && a.sameCare !== "Yes"
      ? 2
      : Number(ownCare || otherCare);
  put(level, "Caring", carers * ctrRates.carer);

  const size = pair ? "couple" : "single";
  const award =
    (a.disability === "Yes" && a.awardName !== "Another payment") ||
    (pair && !!a.partnerDisabled);
  const premium = award && !decided && !unread;
  if (premium) put(level, "Disability", ctrRates.disability[size]);
  // A decision that someone has LCW swaps this for a smaller addition.
  mayFall = premium && health.pending;
  if (lcwra) put(level, "Health and work (LCWRA)", ctrRates.support);
  else if (health.limited)
    put(level, "Health and work (LCW)", ctrRates.workRelated);
  // A disability award with a decision we can't read brings one of three
  // additions. Use the smallest, unless a carer addition already covers it.
  else if (unread && award && !carers)
    put(level, "Disability or health, lowest rate", ctrRates.workRelated);
  const rates = [a.enhanced, pair ? a.partnerEnhanced : ""];
  if (lcwra || rates.includes("Yes"))
    put(level, "Higher rate disability", ctrRates.enhanced[size]);
  else if (rates.includes("Not sure"))
    unknown.push("the rate of the disability payment");
  put(level, "Severe disability", severe);
  if (severeUnsure) unknown.push("the severe disability addition");
  if (health.pending || unread) unknown.push(healthDecision);
  if (a.childUnknown) unknown.push("help for a disabled child");

  const leftOut = earningsLeftOut(
    a,
    premium || health.limited || severe > 0 || (unread && award),
    carers,
    ownCare,
  );
  put(
    income,
    "Take home pay, less the part the council ignores",
    Math.max(0, monthToWeek(+a.pay) - leftOut),
  );
  // Up to £20 of a carer's own pay is ignored, but only £10 of a partner's.
  splitUnknown =
    pair &&
    carers === 1 &&
    leftOut < 20 &&
    monthToWeek(+a.pay) > leftOut &&
    // "Skipped" isn't an amount.
    !(ownCare && a.carerPay && Number.isFinite(+a.carerPay));
  if (splitUnknown) unknown.push("how much of the pay the carer earns");
  put(income, "Carer payments", carer.weekly);
  if (onUC) {
    // Only the money for children and childcare counts, never the rest of the
    // award. Reg. 57(2)(d).
    put(
      income,
      "Universal Credit for children and childcare",
      monthToWeek(Math.min(uc.children + uc.disability + uc.care, uc.amount)),
    );
    put(income, "Income assumed from savings", monthToWeek(uc.capital));
    put(
      income,
      "Childcare costs",
      -Math.min(
        monthToWeek((uc.care / 85) * 100),
        childcarePlaces(a) === 1 || a.careCount === "One"
          ? ctrRates.childcare.one
          : ctrRates.childcare.more,
      ),
    );
  } else {
    put(
      income,
      "Income assumed from savings",
      Math.max(0, Math.ceil((Math.round(+a.savings * 100) - 600000) / 25000)),
    );
    // Reg. 38(2)(c) and (4). We don't ask about hours, so we only say so when
    // taking the costs off would change the answer.
    const costs = Math.min(
      monthToWeek(+a.childcare),
      childcarePlaces(a) === 1 || a.careCount === "One"
        ? ctrRates.childcareOutsideUC.one
        : ctrRates.childcareOutsideUC.more,
    );
    const facts = { bill, band: a.band, single, level };
    if (
      +a.pay > 0 &&
      costs > 0 &&
      reductionFor({
        ...facts,
        income: [...income, { label: "Childcare costs", amount: -costs }],
      }).yearly > reductionFor({ ...facts, income }).yearly
    )
      unknown.push(childcareCosts);
  }
  // The size of the award only matters when money for children counts.
  const awardUnsure =
    onUC && +a.children > 0 && !!(a.rentEstimate || uc.capRisk);
  return done(
    onUC ? "uc" : "work",
    ["Yes", "No"].includes(a.uc) &&
      !a.estimatedPay &&
      !a.childUnknown &&
      !unread &&
      !uc.pendingHealth &&
      !awardUnsure &&
      // They may be paying for childcare that isn't in the award yet.
      !(onUC && a.uc === "Yes" && uc.care > 0),
    onUC && a.uc !== "Yes" && !now ? "Universal Credit" : "",
    onUC && uc.care > 0,
  );
}
const pounds = (n: number) =>
  "£" +
  n.toLocaleString("en-GB", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  });
const listed = (items: string[]) =>
  items.length < 2
    ? (items[0] ?? "")
    : items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
/** `later` is true when a bigger figure follows, so £0 isn't the last word. */
export function reductionNote(r: Reduction, later = false) {
  const facts =
    "We count " +
    pounds(r.income) +
    " a week of income. The level set for this household is " +
    pounds(r.level) +
    ". ";
  const until = !r.before
    ? ""
    : r.before.yearly
      ? "Until then it’s about " +
        pounds(r.before.yearly) +
        " a year" +
        (r.before.childcare
          ? ", or more if the council takes off the childcare costs."
          : ".")
      : "Until then there’s nothing to pay out" +
        (r.before.childcare
          ? ", unless the council takes off the childcare costs."
          : " on these figures.");
  const open =
    r.route === "guarantee"
      ? []
      : r.full
        ? r.unknown.filter((item) => r.mayFall && item === healthDecision)
        : r.unknown;
  const some = r.yearly || r.before?.yearly;
  return [
    r.route === "guarantee"
      ? "Guarantee Credit normally covers the whole council tax charge."
      : facts +
        (r.byBand
          ? "Bands E to H have a second rule, and it pays more here. It covers up to " +
            pounds(r.bandMost) +
            " a year when income is " +
            pounds(r.bandLimit) +
            " a week or less, and tapers off above that."
          : r.full
            ? "Income is no higher than that, so this covers the whole charge."
            : r.yearly
              ? "Every £1 above it takes 20p a week off the help."
              : "Help with this bill stops at about " +
                pounds(r.stopsAt) +
                " a week, " +
                (r.before?.yearly
                  ? "so it would end once " +
                    r.before.benefit +
                    " starts. " +
                    until
                  : open.length || r.before || later
                    ? "so these figures come to nothing."
                    : "so there’s nothing to pay out on these figures. Ask again if income drops.")),
    r.discounted && some ? "We took off the 25% discount first." : "",
    r.route === "uc"
      ? "Most Universal Credit doesn’t count as income here. Only the money for children and childcare does."
      : "",
    r.needsChildcare && r.yearly
      ? "This only holds if Universal Credit includes the childcare costs."
      : "",
    r.before && r.yearly
      ? "This assumes " +
        r.before.benefit +
        " is being paid. " +
        (r.route === "guarantee"
          ? "Until then savings over £16,000 rule it out."
          : until)
      : "",
    r.before && !r.yearly && !r.before.yearly
      ? "Until " +
        r.before.benefit +
        " starts there could be some help, if the council takes off the childcare costs."
      : "",
    open.length
      ? !r.yearly && r.before && r.before.yearly >= r.bill
        ? "You could still get help after " +
          r.before.benefit +
          " starts, depending on " +
          listed(open) +
          "."
        : (!some
            ? "There could be help once we know about "
            : r.mayFall
              ? "It could change once we know about "
              : "It could be higher once we know about ") +
          listed(open) +
          "."
      : "",
    some
      ? "Water charges are separate. Anyone who gets this can also get up to 35% off them."
      : "",
  ]
    .filter(Boolean)
    .join(" ");
}
export type Link = {
  key: "credit" | "discount" | "uc" | "housing";
  yearly: number;
  weekly: number | null;
};
export function moneyFor(a: Answers, bandCharge?: number): Link[] {
  const links: Link[] = [];
  const pc = creditEstimate(a),
    uc = universal(a);
  if (pc?.amount && a.credit === "No")
    links.push({
      key: "credit",
      weekly: pc.amount,
      yearly: pence(pc.amount * 52),
    });
  if (
    uc?.amount &&
    !uc.capRisk &&
    !uc.pendingHealth &&
    !a.childUnknown &&
    !a.estimatedPay &&
    !a.rentEstimate &&
    a.uc === "No"
  )
    links.push({ key: "uc", weekly: null, yearly: pence(uc.amount * 12) });
  if (
    a.hb === "No" &&
    !a.rentEstimate &&
    a.guarantee === "Yes" &&
    a.credit === "Yes" &&
    tenant(a) &&
    pensionRoute(a) &&
    !a.sharedAdults &&
    a.household !== "With other adults" &&
    Number.isFinite(+a.rentEligible) &&
    +a.rentEligible > 0
  )
    links.push({
      key: "housing",
      weekly: +a.rentEligible,
      yearly: pence(+a.rentEligible * 52),
    });
  if (
    a.household === "Alone" &&
    !a.sharedAdults &&
    a.liable === "Yes" &&
    a.reduction === "No" &&
    a.discount === "No" &&
    bandCharge
  )
    links.push({
      key: "discount",
      weekly: null,
      yearly: pence(bandCharge / 4),
    });
  return links;
}
export const yearlyTotal = (links: Link[]) =>
  pence(links.reduce((sum, l) => sum + l.yearly, 0));

// Separate day and night screens. This illustrates a possible rate, never an award.
export const careOptions = {
  day: [
    "Once a day or less",
    "Help several times throughout the day",
    "Continual supervision to prevent serious danger",
    "Not sure",
  ],
  night: [
    "Brief help once a night or less",
    "Repeated help or help for a long time at night",
    "Someone must stay awake for long periods or check often to prevent serious danger",
    "Not sure",
  ],
};
export type CareEvidence = { day: string; night: string; duration: string };
export function careRate(e?: CareEvidence) {
  if (!e || e.duration !== "Six months or more") return null;
  const day = careOptions.day.slice(1, 3).includes(e.day);
  const night = careOptions.night.slice(1, 3).includes(e.night);
  return day && night
    ? disabilityHigher
    : day || night
      ? disabilityLower
      : null;
}
export function socialRentExample(a: Answers, monthly: number) {
  if (
    (a.renting !== HOME.council && a.renting !== HOME.association) ||
    !working(a) ||
    a.workSimple !== "Yes" ||
    !Number.isFinite(monthly) ||
    monthly <= 0
  )
    return null;
  return { housing: monthly.toFixed(2), rentEstimate: true };
}

// Only the individual carer's State Pension offsets Carer Support Payment.
// Workplace pensions and the other partner's State Pension do not offset it.
function withPossibleCarerAward(a: Answers): Answers | null {
  const status = carerStatus(a);
  if (
    !pensionRoute(a) ||
    !status.askOutside ||
    a.outsideCarer !== "No" ||
    (status.both && a.sameCare !== "No") ||
    status.review ||
    !a.pensions?.length
  )
    return null;
  const next = { ...a };
  function payment(kind: string) {
    const state = a.pensions?.find((row) => row.kind === kind);
    const weekly = state
      ? basicCredit(+state.amount, 0, state.period).weekly
      : 0;
    return Math.max(0, pence(86.45 - weekly));
  }
  if (
    a.caring === "Yes" &&
    a.carerAward === "No" &&
    a.carerQualifies === "Yes" &&
    a.carerPay === "0"
  ) {
    const due = payment(
      couple(a) ? "First person · State Pension" : "State Pension",
    );
    next.carerAward = due ? paidCarer : unpaidCarer;
    next.carerAmount = String(due);
  }
  // The simple pension route also rules out paid work by a partner.
  if (couple(a) && a.partnerCarer === "Eligible care") {
    const due = payment("Partner · State Pension");
    next.partnerCarer = due ? paidCarer : unpaidCarer;
    next.partnerPaid = String(due);
  }
  return next;
}

export type UnlockStep = {
  key: "padp" | "sda" | "ctr" | "scp" | "carer";
  title: string;
  weekly: number | null;
  yearly: number;
  opensAfter: string | null;
  note: string;
};

/**
 * Potential extra money that depends on a new assessment or claim succeeding.
 * Kept strictly separate from moneyFor() so unconfirmed awards are never mixed
 * into a confirmed annual estimate.
 */
export function unlockableFor(a: Answers, bandCharge?: number): UnlockStep[] {
  const steps: UnlockStep[] = [];
  const alone = a.household === "Alone" && !a.sharedAdults;
  const weekly = careRate(a.careEvidence);
  const applyingPadp =
    !!weekly &&
    !a.careReview &&
    pensioner(a) &&
    needsHelp(a) &&
    a.disability === "No";

  if (applyingPadp && weekly) {
    steps.push({
      key: "padp",
      title: "Pension Age Disability Payment",
      weekly,
      yearly: pence(weekly * 52),
      opensAfter: null,
      note: "Subject to Social Security Scotland assessment. Income and savings do not count.",
    });
  }

  if (
    applyingPadp &&
    alone &&
    a.carerPaid === "No" &&
    a.credit === "Yes" &&
    a.guarantee === "Yes"
  ) {
    steps.push({
      key: "sda",
      title: "Extra Pension Credit for severe disability",
      weekly: severeDisabilityExtra,
      yearly: pence(severeDisabilityExtra * 52),
      opensAfter: "Pension Age Disability Payment",
      note: "If the disability award is made, contact the Pension Service to check the addition. A carer’s benefit can affect it.",
    });
  }

  const pcNow = a.credit === "No" ? creditEstimate(a) : null;
  let scenario = a;
  let pcAfter = pcNow;
  let condition: string | null = null;
  if (applyingPadp && alone && a.carerPaid === "No" && pcNow) {
    scenario = { ...a, disability: "Yes", component: "Yes" };
    pcAfter = creditEstimate(scenario)!;
    const extra = pence(pcAfter.amount - pcNow.amount);
    if (extra > 0) {
      steps.push({
        key: "sda",
        title: "Possible extra Pension Credit",
        weekly: extra,
        yearly: pence(extra * 52),
        opensAfter: "Pension Age Disability Payment",
        note: pcAfter.guarantee
          ? "This shows only the increase if the disability award is made and the severe disability rules are met. Ask about Pension Credit now and report any new award."
          : "If the disability award is made and the severe disability rules are met, this increase would be Savings Credit only. Ask the Pension Service to check it.",
      });
    }
    if (pcAfter.guarantee && !pcNow.guarantee) condition = "a disability award";
  }
  // Recalculate the whole award, including Savings Credit, at each step.
  // This keeps the income gap and any existing entitlement out of the increase.
  const future = pcAfter && withPossibleCarerAward(scenario);
  if (future && pcAfter) {
    const withCare = creditEstimate(future);
    // Money paid for looking after either partner can cut a couple's addition.
    const cutsExtra =
      couple(scenario) &&
      qualifiesExtra(scenario) &&
      !!withCare &&
      withCare.carer.weekly > pcAfter.carer.weekly;
    if (withCare && !cutsExtra && withCare.amount > pcAfter.amount) {
      const extra = pence(withCare.amount - pcAfter.amount);
      const combined = scenario !== a;
      const payment = pence(withCare.carer.weekly - pcAfter.carer.weekly);
      const after = combined
        ? "both the disability and carer awards"
        : "a carer award";
      if (withCare.guarantee && !pcAfter.guarantee) condition = after;
      steps.push({
        key: "carer",
        title: "Extra Pension Credit for caring",
        weekly: extra,
        yearly: pence(extra * 52),
        opensAfter: after,
        note:
          (combined
            ? "This is the further increase after the disability award. "
            : "") +
          (payment > 0
            ? "We’ve allowed for £" +
              payment.toFixed(2) +
              " a week in new carer payments when working out Pension Credit."
            : "This assumes a carer award that pays £0 because of State Pension. The award can still increase Pension Credit.") +
          " Ask Social Security Scotland about Carer Support Payment and tell the Pension Service about any award. Get advice first as the other person could lose support.",
      });
      pcAfter = withCare;
    }
  }
  const reduced =
    a.reduction === "No" ? reductionEstimate(a, bandCharge) : null;
  const hasOrUnlocksGuarantee =
    (a.credit === "Yes" && a.guarantee === "Yes") ||
    Boolean(pcAfter?.guarantee);
  // Nothing hangs on a later award when income already brings full help.
  if (reduced?.full) condition = null;
  const pair = couple(a) && !a.sharedAdults && pensionRoute(a);
  // Guarantee Credit lifts the £16,000 savings limit, so nothing's due before it.
  const needsGuarantee =
    a.credit !== "Yes" && +a.savings > ctrRates.savingsLimit;
  if (
    (pair || (alone && pensioner(a))) &&
    a.liable === "Yes" &&
    a.reduction === "No" &&
    bandCharge &&
    hasOrUnlocksGuarantee
  ) {
    // Round the discount first so the two amounts never exceed the bill by a penny.
    const netBill = pair
      ? bandCharge
      : pence(bandCharge - pence(bandCharge / 4));
    steps.push({
      key: "ctr",
      title: pair
        ? "Council Tax Reduction"
        : "Council Tax Reduction after the single person discount",
      weekly: null,
      yearly: netBill,
      opensAfter: condition
        ? "Guarantee Credit after " + condition
        : needsGuarantee
          ? "Guarantee Credit"
          : null,
      note:
        "Ask the council now, even if a Pension Credit claim is pending. " +
        (pair
          ? "This example assumes full help with the bill."
          : "This example assumes a 25% discount and full help with the balance.") +
        " Water charges are separate." +
        (needsGuarantee
          ? " Savings over £16,000 normally rule this out. Guarantee Credit lifts that limit."
          : "") +
        (condition
          ? (pair
              ? " We’ve shown the full bill here only if "
              : " We’ve shown the full balance here only if ") +
            condition +
            (condition.startsWith("both") ? " lead" : " leads") +
            " to Guarantee Credit." +
            (reduced?.yearly
              ? " Without that we work out " +
                pounds(reduced.yearly) +
                " a year from the income entered."
              : "")
          : ""),
    });
  } else if (reduced?.firm && reduced.yearly) {
    steps.push({
      key: "ctr",
      title: reduced.discounted
        ? "Council Tax Reduction after the single person discount"
        : "Council Tax Reduction",
      weekly: null,
      yearly: reduced.yearly,
      opensAfter:
        reduced.before &&
        !reduced.before.childcare &&
        reduced.before.yearly < reduced.yearly
          ? reduced.before.benefit
          : null,
      note: reductionNote(reduced),
    });
  }

  const uc = universal(a);
  const eligibleScp =
    +a.young > 0 &&
    +a.young <= +a.children &&
    a.scp === "None" &&
    (a.credit === "Yes" ||
      a.uc === "Yes" ||
      Boolean(
        uc?.amount &&
        !uc.capRisk &&
        !uc.pendingHealth &&
        !a.estimatedPay &&
        !a.rentEstimate &&
        !a.childUnknown,
      ));
  if (eligibleScp) {
    const weekly = pence(+a.young * scpWeekly);
    steps.push({
      key: "scp",
      title: `Scottish Child Payment (${a.young} under 16)`,
      weekly,
      yearly: pence(weekly * 52),
      opensAfter:
        a.credit === "Yes" || a.uc === "Yes" ? null : "Universal Credit",
      note: "£28.20 a week per child under 16 once a qualifying benefit is in place.",
    });
  }

  return steps;
}

export const unlockTotal = (steps: UnlockStep[]) =>
  pence(steps.reduce((sum, step) => sum + step.yearly, 0));

// Reconfirm combined finances when the people covered by them change.
export function revised(a: Answers, k: Field, value: string) {
  const next = { ...a, [k]: value };
  if (
    ["credit", "age", "household", "partnerAge"].includes(k) &&
    a[k] !== value
  )
    delete next.compareCredit;
  if (k === "quickCare" && value === "None of these") {
    if (
      a.under35 &&
      a.renting === HOME.private &&
      a.rentEstimate &&
      a.disability === "Yes"
    )
      next.housing = "";
    next.help = next.disability = next.caring = next.component = "";
    delete next.awardName;
    delete next.enhanced;
  }
  if (a[k] !== value && ["age", "household", "partnerAge", "uc"].includes(k)) {
    next.healthWork =
      next.partnerWork =
      next.healthAmount =
      next.partnerAmount =
      next.jobSearch =
        "";
  }
  if (k === "help") {
    delete next.careEvidence;
    delete next.careReview;
  }
  if (k === "children") {
    delete next.childSummary;
    delete next.childcareCount;
  }
  if (k === "household") {
    delete next.people;
    delete next.sharedAdults;
  }
  if (k === "disability") {
    delete next.awardName;
    delete next.enhanced;
    next.component = "";
  }
  if (k === "housing" || k === "rentEligible") delete next.rentEstimate;
  if (k === "pay") {
    delete next.estimatedPay;
    delete next.periodStart;
    delete next.periodEnd;
    delete next.payFrequency;
    delete next.recentPay;
  }
  if (k === "pension") delete next.pensions;
  if (k === "council" && a.council !== value) {
    delete next.rentalArea;
    next.housing = "";
    next.rentEligible = "";
  }

  if (a[k] !== value) {
    if (
      [
        "council",
        "household",
        "november",
        "oldCouncil",
        "oldBand",
        "oldReason",
        "oldReduction",
      ].includes(k)
    ) {
      next.studentHome = next.sharedHome = "";
      next.creditMethod = "";
      next.creditBalance = "";
    }
    if (["november", "council", "household"].includes(k)) {
      next.oldCouncil = next.oldBand = next.oldReason = next.oldReduction = "";
      if (k !== "november") next.november = "";
    }
  }
  if (k === "carerAward" && a[k] !== value) next.carerAmount = "";
  if (k === "age" || k === "partnerAge") {
    if (k === "age") {
      delete next.ownBand;
      delete next.under35;
      delete next.ownSavingsAge;
      next.access = "";
    } else {
      delete next.partnerBand;
      delete next.partnerSavingsAge;
    }
    next.workAge = "";
  }
  if (a[k] && a[k] !== value) {
    if (k === "household" || k === "partnerAge" || k === "age") {
      if (k === "partnerAge" || k === "household") next.partnerCare = "";
      for (const key of [
        "credit",
        "guarantee",
        "simple",
        "pension",
        "savings",
        "pay",
        "uc",
        "workAge",
        "workSimple",
        "rentEligible",
        "housing",
        "childcare",
        "hb",
        "childBenefit",
        "scp",
        "liable",
        "discount",
        "reduction",
      ] as const)
        next[key] = "";
    }
    if (k === "children" || k === "household" || k === "age") {
      if (a.rentEstimate && a.renting === HOME.private) next.housing = "";
    }
    if (["disability", "component", "partnerCare", "caring"].includes(k))
      next.jointCarers = next.sightLoss = "";
    if (["caring", "partnerCare", "carerAward", "carerQualifies"].includes(k)) {
      next.sameCare = "";
      next.outsideCarer = "";
    }
    if (k === "renting") {
      next.hb = "";
      next.housing = "";
      next.rentEligible = "";
    }
    if (k === "liable" && value !== "Yes") {
      next.band = "";
      next.reduction = "";
      next.discount = "";
    }
    if (k === "young") next.scp = "";
    if (k === "children") {
      if (next.rentEstimate && next.renting === HOME.private) next.housing = "";
      next.young = "";
      next.first = "";
      next.childcare = "";
      next.childBenefit = "";
      next.scp = "";
    }
    if (
      ["liable", "band", "disabledBand", "reduction"].includes(k) &&
      next.november === "Same bill and reduction"
    )
      next.november = "";
    if (k === "council") {
      next.band = "";
      next.november = "";
      next.reduction = "";
      next.discount = "";
    }
  }
  return clean(next);
}

const stages: Field[][] = [
  ["council", "age", "household", "partnerAge", "urgent"],
  [
    "quickCare",
    "help",
    "disability",
    "component",
    "carerPaid",
    "caring",
    "carerAward",
    "carerAmount",
    "outsideCarer",
    "sameCare",
    "partnerCare",
    "jointCarers",
    "sightLoss",
    "carerQualifies",
    "carerPay",
  ],
  ["renting", "children", "young", "childBenefit", "scp"],
  [
    "credit",
    "guarantee",
    "simple",
    "pension",
    "hb",
    "rentEligible",
    "uc",
    "healthWork",
    "healthAmount",
    "partnerWork",
    "partnerAmount",
    "workAge",
    "workSimple",
    "first",
    "childcare",
    "careCount",
    "housing",
    "pay",
    "jobSearch",
    "savings",
  ],
  ["liable", "band", "disabledBand", "reduction", "discount"],
];

export const stageNames = [
  "Household",
  "Care and health",
  "Home and family",
  "Money",
  "Council Tax",
];
export function stageFor(k: Field) {
  const stage = stages.findIndex((group) => group.includes(k));
  return stage + 1;
}

// Commit derived facts together. Birth dates, postcodes and individual wage dates
// stay in the current input component and never enter the household record.
export function guidedAnswer(
  a: Answers,
  k: Field,
  value: string,
  patch: Partial<Answers> = {},
  summary?: string,
): Answers {
  const next = revised(a, k, value);
  if (k === "household") {
    if (a.people?.slice().sort().join() === patch.people?.slice().sort().join())
      return a;
    if (a.people?.join() !== patch.people?.join()) {
      next.children = "";
      next.childSummary = undefined;
      next.young = "";
      next.first = "";
      next.scp = "";
      next.childBenefit = "";
      next.childcare = "";
      next.careCount = "";
      if (a.rentEstimate && a.renting === HOME.private) next.housing = "";
      if (a.sharedAdults !== patch.sharedAdults) {
        next.housing = "";
        next.rentEligible = "";
        next.workSimple = "";
        next.simple = "";
      }
    }
  }
  if (
    k === "children" &&
    (a.children !== value ||
      a.young !== patch.young ||
      a.childSummary !== patch.childSummary) &&
    a.renting === HOME.private
  )
    next.housing = "";
  if (k === "children") {
    if (a.people)
      next.sharedAdults =
        a.people.includes("Parents") || a.people.includes("Other adults");
    if (a.young !== patch.young) next.scp = "";
    if (a.children !== value || a.childcareCount !== patch.childcareCount) {
      next.childcare = "";
      next.childBenefit = "";
      next.careCount = "";
    }
  }
  if (k === "council" && a.rentalArea !== patch.rentalArea) {
    next.housing = "";
    delete next.rentEstimate;
  }
  if (
    k === "pay" &&
    (a.periodStart !== patch.periodStart ||
      a.periodEnd !== patch.periodEnd ||
      value !== a.pay)
  )
    next.childcare = "";
  if (k === "disability" && a.awardName !== patch.awardName)
    next.carerPaid = "";
  const summaries = { ...next.summaries };
  if (summary) summaries[k] = summary;
  else delete summaries[k];
  const updated = clean({ ...next, ...patch, summaries });
  if (
    k === "disability" &&
    a.rentEstimate &&
    under35RentRate(a) !== under35RentRate(updated)
  ) {
    updated.housing = "";
    delete updated.rentEstimate;
    delete updated.summaries?.housing;
  }
  return updated;
}
