import {
  exemptionReasons,
  hmoQuestion,
  studentQuestion,
} from "../../../lib/data/energyCredit.ts";
import {
  workHealth,
  healthRates,
  HOME,
  AGE,
  HELP,
  jointCarers,
  sightLoss,
  fields,
  type Answers,
  type Field,
} from "./check.ts";
export const unsure = "Not sure",
  yesNo = ["Yes", "No", unsure];
const bands = [..."ABCDEFGH", unsure];
type Question = {
  section: string;
  label: string;
  title: (other: boolean) => string;
  hint?: (other: boolean) => string;
  options?: string[];
};
function ask(
  section: string,
  label: string,
  title: string,
  hint = "",
  options: string[] | undefined = yesNo,
): Question {
  const voice = (text: string, o: boolean) =>
    text
      .replaceAll("[you]", o ? "they" : "you")
      .replaceAll("[them]", o ? "them" : "you")
      .replaceAll("[your]", o ? "their" : "your")
      .replaceAll("[Your]", o ? "Their" : "Your")
      .replaceAll("[You]", o ? "They" : "You");
  return {
    section,
    label,
    title: (o) => voice(title, o),
    hint: hint ? (o) => voice(hint, o) : undefined,
    options: options.length ? options : undefined,
  };
}
const about = "Household",
  care = "Care and health",
  income = "Money",
  home = "Housing and bills",
  historic = "£100 energy payment",
  family = "Family";
export const QUESTIONS: Record<
  Exclude<Field, "frequency" | "mode">,
  Question
> = {
  council: ask(
    about,
    "Council",
    "What’s [your] postcode?",
    "We’ll find the council and suggest a rental area if we can. You can also choose the council yourself.",
    [],
  ),
  age: ask(about, "State Pension age", "What’s [your] date of birth?", "", []),
  household: ask(
    about,
    "Who lives here",
    "Who lives with [them]?",
    "Choose everyone who normally lives here. Include children, even if nobody claims benefits for them.",
    [],
  ),
  partnerAge: ask(
    about,
    "Partner’s State Pension age",
    "What’s [your] partner’s date of birth?",
    "",
    [],
  ),
  partnerCare: ask(
    care,
    "Partner’s support",
    "Does [your] partner need help or look after someone?",
    "Choose all that apply. Include help they need even if nobody is there to give it.",
    [],
  ),
  jointCarers: ask(
    care,
    "Carer payments for either partner",
    "Is anyone paid a benefit for looking after [them] or [your] partner?",
    "Count Carer Support Payment, Carer’s Allowance and the carer part of Universal Credit. Include money paid to either partner. Leave out awards that pay £0.",
    Object.values(jointCarers),
  ),
  sightLoss: ask(
    care,
    "Sight loss in a couple",
    "Only one of the couple gets a care or daily living payment. Is the other one blind or severely sight impaired?",
    "This can add £86.05 a week to Pension Credit. Paid to care means Carer Support Payment, Carer’s Allowance or the carer part of Universal Credit.",
    Object.values(sightLoss),
  ),
  outsideCarer: ask(
    care,
    "Another carer",
    "Does anyone else, apart from [you] or a partner, get a benefit for looking after the same person?",
    "Include Carer Support Payment, Carer’s Allowance and the carer part of Universal Credit. If someone else claims, check with an adviser before making changes.",
  ),
  sameCare: ask(
    care,
    "Who receives care",
    "Do both partners care for the same person?",
    "Only one person can normally get a carer payment for looking after the same person.",
  ),
  carerAmount: ask(
    care,
    "Carer payment",
    "How much Carer Support Payment or Carer’s Allowance is paid each week?",
    "Use the basic amount on the award letter. Leave out Scottish Carer Supplement and Carer Additional Person Payment.",
    [],
  ),
  circumstance: ask(
    about,
    "Recent change",
    "Has something changed recently?",
    "Pick the most relevant one. You can change this later.",
    [
      "No recent change",
      "Retirement",
      "Starting or changing work",
      "Lost a job or stopped work",
      "Separation or moving in together",
      "Expecting a baby",
      "Bereavement",
      "A refused claim",
    ],
  ),
  urgent: ask(
    about,
    "Immediate needs",
    "Do [you] have enough money for food and heating today?",
    "Choose No for help from [your] council now. You don’t need to finish the check first.",
  ),
  quickCare: ask(
    care,
    "Health and caring",
    "Do any of these apply to [them]?",
    "Do [you] need help with daily tasks, get a disability payment or look after someone who is ill or disabled? We’ll ask about a partner separately.",
    ["None of these", "Yes or I’m not sure"],
  ),
  help: ask(
    care,
    "Daily activities",
    "Do [you] find any of these things difficult?",
    "Choose everything that’s difficult because of illness or disability, even if nobody helps.",
    [],
  ),
  disability: ask(
    care,
    "Disability payment",
    "Which disability payment do [you] get?",
    "Choose the name on the latest letter. A Blue Badge on its own isn’t a payment.",
    [],
  ),
  component: ask(
    care,
    "Qualifying award",
    "Does the disability letter mention one of these?",
    "Pension Age Disability Payment, Attendance Allowance, the daily living part of PIP or Adult Disability Payment, or middle or highest rate care for DLA or Scottish Adult DLA. Mobility alone doesn’t count.",
  ),
  carerPaid: ask(
    care,
    "Carer payments",
    "Is anyone paid a benefit for looking after [them]?",
    "Such as Carer Support Payment, Carer’s Allowance or the carer part of Universal Credit. Unpaid family help doesn’t count.",
  ),
  caring: ask(
    care,
    "Time spent caring",
    "Do [you] look after someone who is ill or disabled?",
    "Include a partner, friend or relative. Leave out paid care work. A carer benefit doesn’t count as wages.",
    [],
  ),
  carerAward: ask(
    care,
    "Carer award",
    "Have [you] had a letter saying [you] can get Carer Support Payment or Carer’s Allowance?",
    "Check the current award letter. Choose the £0 option if another benefit, such as the State Pension, prevents payment.",
    ["Yes, money is paid", "Yes, but the award pays £0", "No", unsure],
  ),
  carerQualifies: ask(
    care,
    "Their disability payment",
    "Which payment does the person being cared for get?",
    "Check the payment name on their letter. If you don’t know, choose Not sure.",
    [],
  ),
  carerPay: ask(
    care,
    "Weekly pay",
    "How much do [you] earn from work?",
    "We’ll work out the weekly amount. Leave out pensions and benefits.",
    [],
  ),
  credit: ask(
    income,
    "Pension Credit",
    "Do [you] or a partner get Pension Credit?",
    "This is an extra payment for people on a low income. Getting the State Pension doesn’t mean [you] get Pension Credit.",
  ),
  guarantee: ask(
    income,
    "Pension Credit letter",
    "Can [you] check the latest Pension Credit letter?",
    "Look for the words Guarantee Credit. Here’s an example.",
    [],
  ),
  simple: ask(
    income,
    "Other income",
    "Do any of these apply to [them] or a partner?",
    "Leave out disability payments such as Attendance Allowance. If there’s only pension income and savings, choose None of these.",
    [],
  ),
  pension: ask(
    income,
    "Pensions",
    "How much do [you] get from pensions?",
    "Enter each pension separately after tax. Choose Weekly for the amount on a weekly pension letter. Only enter 0 if there’s no pension to claim.",
    [],
  ),
  savings: ask(
    income,
    "Money saved",
    "Roughly how much do [you] and any partner have saved?",
    "Include bank accounts, cash, ISAs and investments. Leave out the home.",
    [],
  ),
  renting: ask(
    home,
    "Housing situation",
    "Which best describes [your] home?",
    "Choose the type of tenancy even if Housing Benefit or Universal Credit pays all the rent directly to the landlord.",
    Object.values(HOME),
  ),
  hb: ask(
    home,
    "Housing Benefit",
    "Does Housing Benefit already cover some or all of [your] rent?",
    "Choose Yes even if the council pays the landlord directly or credits the rent account. Help with rent through Universal Credit is separate.",
  ),
  rentEligible: ask(
    home,
    "Weekly rent",
    "How much rent does the landlord charge?",
    "Use the rent before Housing Benefit. If the council pays it all, still enter the full rent.",
    [],
  ),
  liable: ask(
    home,
    "Council Tax bill",
    "Whose name is on the Council Tax bill?",
    "Include [your] partner. A bill can still have a name on it even when the amount due is £0.",
    [],
  ),
  band: ask(
    home,
    "Current band",
    "Which band is on the current Council Tax bill?",
    "Look for a letter from A to H. If the bill shows a lower band because of a disability, use that one.",
    bands,
  ),
  disabledBand: ask(
    home,
    "Disability reduction",
    "Does the band A bill show a reduction for disability?",
    "This is a lower charge for a home changed or used to meet a disabled person’s needs. In band A it cuts the council tax by a sixth.",
  ),
  reduction: ask(
    home,
    "Current reduction",
    "Does the current bill show Council Tax Reduction?",
    "This is help for people on a low income. Choose Yes for Second Adult Rebate too. The single person discount is separate.",
  ),
  discount: ask(
    home,
    "Single person discount",
    "Does the bill include a 25% single person discount?",
  ),
  november: ask(
    historic,
    "30 November 2026",
    "What applied to [your] main home on 30 November 2026?",
    "Choose Different bill if it’s the same home but the band or reduction has changed. A £0 bill can mean full Council Tax Reduction or an exemption. Check the letter.",
    [
      "Same bill and reduction",
      "Different bill",
      "Moved home",
      "Exempt",
      "Not responsible",
      unsure,
    ],
  ),
  oldCouncil: ask(
    historic,
    "November council",
    "Which council covered that address?",
    "Use the address on 30 November, even if [you] moved since then.",
    [],
  ),
  studentHome: ask(
    historic,
    "Student accommodation",
    studentQuestion.title,
    studentQuestion.hint,
    studentQuestion.choices.map(([label]) => label),
  ),
  sharedHome: ask(
    historic,
    "Shared home",
    hmoQuestion.title,
    hmoQuestion.hint,
    hmoQuestion.choices.map(([label]) => label),
  ),
  oldReason: ask(
    historic,
    "Reason for no bill",
    "Why was no council tax due?",
    "Look for the reason on the council letter. A bill for water alone can mean Council Tax Reduction covered all the tax.",
    [...exemptionReasons.keys()],
  ),
  creditMethod: ask(
    historic,
    "Payment method",
    "How did [you] pay that bill?",
    "Choose “I pay it myself” for cash, card or a standing order.",
    [],
  ),
  creditBalance: ask(
    historic,
    "Amount left",
    "How much was left before the £100?",
    "Use the full balance for 2026/27, including water and sewerage.",
    [],
  ),
  oldBand: ask(
    historic,
    "November band",
    "Which band was on the bill for 30 November?",
    "Use the band charged after any disability reduction. Choose a band only if [you] or a partner had the bill.",
    [...bands, "Exempt"],
  ),
  oldReduction: ask(
    historic,
    "November reduction",
    "Does the bill show Council Tax Reduction for 30 November?",
    "Include Second Adult Rebate and any later award that covers that date.",
  ),
  workAge: ask(
    income,
    "Age group",
    "Which ages apply to [them] and any partner?",
    "Choose Under 18 if either person is under 18.",
    ["All under 25", "At least one aged 25 or over", "Under 18", unsure],
  ),
  uc: ask(
    income,
    "Universal Credit",
    "Do [you] or a partner get Universal Credit?",
  ),
  children: ask(
    family,
    "Children",
    "How many children live with [them]?",
    "Include young people under 20 who are still at school or in training. Enter 0 if none.",
    [],
  ),
  young: ask(
    family,
    "Under 16",
    "How many of those children are under 16?",
    "Scottish Child Payment has a different age limit.",
    [],
  ),
  first: ask(
    family,
    "First child",
    "Was the oldest child born before 6 April 2017?",
  ),
  childBenefit: ask(
    family,
    "Child Benefit",
    "Does anyone get Child Benefit for these children?",
    "Include money paid to another parent or carer.",
    ["Yes, for all", "Yes, for some", "No, for none", unsure],
  ),
  scp: ask(
    family,
    "Scottish Child Payment",
    "How many of the children under 16 already get Scottish Child Payment?",
    "If payments have started for some children, we’ll leave the amount out until the remaining claims are checked.",
    ["All", "Some", "None", unsure],
  ),
  healthWork: ask(
    income,
    "Health and work",
    "Does an illness or disability limit the work [you] can do?",
    "Include a condition that stops [them] working. A disability payment by itself is separate from a DWP work capability decision.",
    Object.values(workHealth),
  ),
  partnerWork: ask(
    income,
    "Partner’s health and work",
    "Does an illness or disability limit the work [your] partner can do?",
    "Use the DWP decision for [your] partner, if there is one.",
    Object.values(workHealth),
  ),
  healthAmount: ask(
    income,
    "Health amount",
    "What does the latest Universal Credit statement show for [them]?",
    "LCWRA means limited capability for work and work-related activity. LCW means limited capability for work. Check the decision letter. Only choose a rate if it’s on the statement.",
    Object.values(healthRates),
  ),
  partnerAmount: ask(
    income,
    "Partner’s health amount",
    "What does the statement show for [your] partner?",
    "Only one LCWRA amount is paid per couple. If you can’t tell whose award it is, choose not sure.",
    Object.values(healthRates),
  ),
  jobSearch: ask(
    income,
    "Looking for work",
    "Are [you] looking for work and available to start?",
    "This helps us check New Style Jobseeker’s Allowance.",
  ),
  workSimple: ask(
    income,
    "Other circumstances",
    "Do any of these apply to [them] or a partner?",
    "Choose all that apply. We’ll work out which figures we can show safely.",
    [],
  ),
  pay: ask(
    income,
    "Wages",
    "How would [you] like to work out [your] pay?",
    "Include pay for [them] and any partner. Use take-home pay, hourly pay or payslips. For an exact month, use the assessment period dates on the Universal Credit statement.",
    [],
  ),
  housing: ask(
    home,
    "Rent",
    "How much rent does the landlord charge?",
    "Start with the full rent, even if Universal Credit pays the landlord directly. We’ll check how much is eligible. Private tenants can use the rent limit checker below.",
    [],
  ),
  access: ask(
    home,
    "Travel",
    "Which travel age group applies to [them]?",
    "This helps us check for a free bus pass.",
    ["Under 22", "22 to 59", "60 or over", unsure],
  ),
  careCount: ask(
    family,
    "Children in paid care",
    "How many children are these childcare costs for?",
    "The maximum depends on how many children need paid care.",
    ["One", "Two or more", unsure],
  ),
  childcare: ask(
    family,
    "Childcare",
    "Do [you] pay for childcare so [you] can work?",
    "This could be a nursery, a childminder or a club before or after school.",
    [],
  ),
};
export const blank: Answers = {
  ...(Object.fromEntries(fields.map((k) => [k, ""])) as Record<Field, string>),
  frequency: "four",
  mode: "Full check",
};
export const example: Answers = {
  ...blank,
  council: "north-ayrshire",
  age: AGE.under75,
  household: "Alone",
  circumstance: "No recent change",
  urgent: "Yes",
  help: HELP.either,
  careEvidence: {
    day: "Help several times throughout the day",
    night: "",
    duration: "Six months or more",
  },
  disability: "No",
  carerPaid: "No",
  caring: "No",
  credit: "Yes",
  guarantee: "Yes",
  children: "0",
  renting: HOME.owner,
  liable: "Yes",
  band: "B",
  reduction: "Yes",
  discount: "Yes",
  november: "Same bill and reduction",
};

export const explain: Partial<Record<Field, string>> = {
  household:
    "Choose Partner if you live together as a couple, even if you aren’t married. Include grown up children who have left education under Other adults.",
  help: "Think about a typical week, including bad days. Help includes reminders and someone staying nearby to keep you safe, even when nobody is available.",
  disability:
    "Daily living means help with everyday tasks. Mobility means help getting around. They appear separately on an award letter.",
  carerPaid:
    "Someone can help for free or get wages as a care worker. We only mean a benefit paid to them because they look after you.",
  carerAward:
    "Sometimes the letter says “underlying entitlement”. That means the claim was accepted but another payment, such as the State Pension, may reduce what is paid to £0.",
  carerPay:
    "Social Security Scotland looks at work earnings after tax, National Insurance and certain costs. Only half of a pension contribution normally comes off for this check.",
  credit:
    "Look for a Pension Credit letter from the Pension Service. State Pension and Pension Credit are different payments.",
  simple:
    "Other income can change the amount. If the calculator can’t safely give a figure, we’ll still show who can check it.",
  workSimple:
    "If a letter mentions “transitional protection”, this means an extra amount to soften the move to Universal Credit. We can’t work that out from wages alone.",
  pay: "An assessment period is the month Universal Credit uses to work out a payment. For example, a period starting on 12 May ends on 11 June. It can include five weekly paydays.",
  childcare:
    "Registered childcare can include a nursery, childminder or after school club. Use the dates on the childcare invoice and the Universal Credit statement.",
  liable:
    "Check the names at the top of the bill. If someone else pays it for you, the name on the bill can still be yours.",
  reduction:
    "Look for a line saying Council Tax Reduction or CTR. A single person discount is a separate 25% reduction.",
  band: "The band is a letter from A to H, usually near the top of the bill. You can carry on without it.",
  rentEligible:
    "The rent the council uses can be lower than the full rent. Some charges, such as personal heating, may be left out.",
  housing:
    "Look for Housing on the Universal Credit statement. The rent amount used in the calculation can be different from the amount that lands in your bank.",
};
