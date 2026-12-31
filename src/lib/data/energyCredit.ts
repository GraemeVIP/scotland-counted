export const creditChecked = "23 December 2026";
export const creditSource = "https://www.gov.scot/publications/local-government-finance-circular-11-2026-gbp100-energy-payment-guidance-for-local-authorities/";

export type LocalCredit = {
  checked?: string;
  url: string;
  phone?: string;
  email?: string;
  timing?: string;
  note?: string;
  ten?: string;
  twelve?: string;
  dd?: string;
  manual?: string;
  payroll?: string;
  standard?: string;
  low?: string;
  paid?: string;
  exempt?: string;
  move?: string;
  arrears?: string;
  direct?: boolean;
  refundDD?: boolean;
  bandWarning?: boolean;
  halls?: boolean;
  contactOnly?: boolean;
};

export const creditByCouncil: Record<string, LocalCredit> = {
  "aberdeen-city": {
    url: "https://www.aberdeencity.gov.uk/council-services/council-tax/",
    phone: "03000 200 292",
  },
  "aberdeenshire": {
    url: "https://www.aberdeenshire.gov.uk/council-tax/contact-council-tax",
    email: "council.tax@aberdeenshire.gov.uk",
  },
  "angus": {
    url: "https://www.angus.gov.uk/news/support_with_energy_costs_ps100_payment",
    timing: "Final instalment for Direct Debit customers",
    note: "Check for the credit on the council tax account before adjusting payments.",
    dd: "The council reduces the final Direct Debit automatically.",
    manual: "Check the credit first. Reduce the next payment by up to £100 and take any remainder off the following one.",
    paid: "Any credit left goes towards the 2027/28 bill.",
    exempt: "Look out for a letter in January 2027 explaining how to arrange payment.",
  },
  "argyll-and-bute": {
    url: "https://www.argyll-bute.gov.uk/council-tax-and-benefits/money-advice/scottish-government-ps100-energy-payment",
    timing: "Letters from 17 December 2026",
    note: "Check the letter for the new amounts. In serious hardship, you can ask for a direct payment using the council’s refund form.",
    ten: "The last Direct Debit falls by up to £100 in January 2027.",
    twelve: "The last Direct Debit falls by up to £100 in March 2027.",
    dd: "The council adjusts weekly Direct Debits automatically. Monthly payments change in January for 10 months or March for 12.",
    manual: "Use the new balance. Change a standing order yourself. If unsure, call before paying.",
    paid: "Ask for the remaining credit by bank transfer using the council’s refund form, or leave it for 2027/28.",
    exempt: "Use the council’s refund form to request a bank transfer once the account is in credit. Select Council Tax and have the account reference handy.",
    arrears: "Keep to any existing payment arrangement, including with Walker Love, unless the council tells you otherwise.",
    phone: "01546 605511",
  },
  "city-of-edinburgh": {
    url: "https://www.edinburgh.gov.uk/100-energy-payment",
    email: "energypayment@edinburgh.gov.uk",
    timing: "Bank payment or a message from the council by 1 February 2027",
    note: "Edinburgh pays the £100 into your bank account if it has your details. If it doesn’t, it will ask for them. Not heard by 1 February? Email the council. It plans to publish more in early January.",
    dd: "If Edinburgh has your bank details, it will pay the £100 straight to you by 1 February 2027.",
    manual: "If Edinburgh doesn’t have your bank details, it will ask for them by 1 February 2027.",
    paid: "If you don’t give your bank details, the £100 goes onto your council tax account.",
    exempt: "Edinburgh will pay you directly by 1 February 2027 if it has your bank details. If not, it will ask for them by then.",
    direct: true,
    bandWarning: true,
  },
  "clackmannanshire": {
    url: "https://www.clacks.gov.uk/housing/scottishenergypaymentfaq/",
    timing: "December credit for the first group",
    note: "Check the account online. First letters go out in early January 2027. Further checks may run to the end of January.",
    dd: "The council reduces the January Direct Debit automatically for the first group.",
    manual: "Once credited, take up to £100 off the next payment and the rest off the following one.",
    paid: "The credit goes towards 2027/28. There’s no automatic bank payment.",
    exempt: "Some exemptions are in the second group. The council aims to finish checks by the end of January 2027 and send letters afterwards.",
    move: "If you’ve moved or are no longer liable, the council puts you in the second group, with checks planned by the end of January 2027.",
    email: "energypayment@clacks.gov.uk",
  },
  "dumfries-and-galloway": {
    url: "https://www.dumfriesandgalloway.gov.uk/news/2026/ps100-household-energy-payment-0",
    timing: "The council aimed to add £100 on 22 December 2026",
    note: "Check your balance before changing what you pay. Look out for a letter or email from 23 December.",
    dd: "Remaining Direct Debits change automatically.",
    manual: "Use the balance in the notice to adjust your January payment.",
    paid: "Any credit left goes towards 2027/28. To get it back instead, use the council’s online refund form or follow the instructions in your letter.",
    exempt: "Check the account for the credit. If it’s in credit, you can use the online refund form or follow the instructions in the letter.",
  },
  "dundee-city": {
    url: "https://www.dundeecity.gov.uk/service-area/corporate-services/digital-and-customer-services/%C2%A3100-payment-to-support-households-energy-costs",
    timing: "Credit added. The last payment of 2026/27 changes.",
    note: "Check your account on MyDundee. The council plans to publish refund instructions in the new year.",
    ten: "The January 2027 Direct Debit falls by up to £100.",
    twelve: "January and February stay the same. The March 2027 Direct Debit falls by up to £100.",
    dd: "The last Direct Debit falls by up to £100. That’s January on a 10 month plan or March on a 12 month plan.",
    manual: "Apply the reduction to January if you pay over 10 months, or March if you pay over 12. Check MyDundee before changing the amount.",
    low: "If the final instalment is below £100, it falls to zero. Any credit left goes towards 2027/28.",
    paid: "Any credit left reduces the 2027/28 bill.",
    exempt: "Dundee is setting up a refund process for exempt homes. Check its payment page in the new year. You don’t need to contact them about a refund yet.",
    bandWarning: true,
  },
  "east-ayrshire": {
    url: "https://www.east-ayrshire.gov.uk/community/cost-of-living/energy/energy-payment.aspx",
    timing: "Account credit by 31 December 2026",
    note: "If you had a bill and no letter has come by 15 January 2027, call the council. Exempt homes have a separate timetable.",
    ten: "Your final Direct Debit falls in January 2027.",
    twelve: "Your final Direct Debit falls in March 2027. Contact the council if you’re struggling with energy bills and need help sooner.",
    dd: "The last monthly Direct Debit falls in January for a 10 month plan or March for a 12 month plan.",
    manual: "Adjust your remaining payments using the new balance confirmed by the council.",
    paid: "Any credit left moves to the 2027/28 account in April 2027. Contact the council if you’re struggling with energy bills and need help sooner.",
    low: "For a payment due on 28 December, the council says it reduces December and January instalments where the balance is under £100. Any credit left moves to April 2027.",
    exempt: "East Ayrshire will get in touch before 31 March 2027 to arrange a refund. Your bank may get the money later.",
    phone: "01563 554400",
    email: "council.tax@east-ayrshire.gov.uk",
  },
  "east-dunbartonshire": {
    url: "https://www.eastdunbarton.gov.uk/services/a-z-of-services/council-tax/council-tax-202627/",
    phone: "0141 578 8190",
    email: "counciltax@eastdunbarton.gov.uk",
  },
  "east-lothian": {
    url: "https://www.eastlothian.gov.uk/council-tax",
    phone: "01875 824314",
  },
  "east-renfrewshire": {
    url: "https://eastrenfrewshire.gov.uk/article/8251/Household-energy-payment",
    email: "ctax@eastrenfrewshire.gov.uk",
    timing: "Credit added to 2026/27 bills",
    note: "In My Council Tax Online, open Account activity to see the £100.",
    dd: "The council will take up to £100 off your last Direct Debit. Leave it in place.",
    manual: "Once you see the credit, you can pay up to £100 less next time. Or leave it for next year. If you pay by standing order, check the new sum with your bank.",
    low: "The credit clears what you owe. The rest comes off your 2027/28 bill.",
    paid: "The £100 comes off next year’s bill for 2027/28.",
    exempt: "The council will write to you. The letter will tell you how to get your £100.",
  },
  "falkirk": {
    url: "https://www.falkirk.gov.uk/benefits/100-energy-payment/100-energy-payment-frequently-asked-questions",
    timing: "Council contact in January 2027",
    note: "No initial application. Falkirk will tell you whether it will credit the bill, make a bank payment or invite you to request one. If nothing arrives by 12 February 2027, ask them to check.",
    dd: "Falkirk says it will use the bank account that pays the Direct Debit. Wait for confirmation before changing any payments.",
    exempt: "Wait for the January notice. It will explain whether you need to request a direct payment.",
    move: "The council for your old address should deal with the payment.",
    direct: true,
  },
  "fife": {
    url: "https://www.fife.gov.uk/housing/council-tax/100-energy-payment-council-tax-credit",
    timing: "Council credit targeted for mid December 2026",
    note: "Fife sends a letter explaining how the credit affects the bill. Check it before changing what you pay.",
    dd: "Fife reduces the January 2027 Direct Debit automatically.",
    manual: "Once confirmed, deduct up to £100 from the next instalment and any remainder from the following one.",
    paid: "Fife carries the remaining credit into 2027/28.",
    exempt: "Fife will write separately to explain how you’ll receive the money. We couldn’t confirm a date for that letter.",
  },
  "glasgow-city": {
    url: "https://www.glasgow.gov.uk/energypayment",
    timing: "Glasgow aims to add the credit by 31 January 2027",
    note: "The aim is to cut your January payment. Extra checks can take longer. In Council Tax Self Service, look for SGEP under Remaining Balance Breakdown.",
    dd: "The council will cut your January Direct Debit by up to £100. Leave it in place. Any credit left goes towards next year’s bill.",
    manual: "Check the balance first. If January’s bill is over £100, pay £100 less. Ask the council if you’re unsure what to pay.",
    low: "The credit clears what you owe. The rest goes towards your 2027/28 bill.",
    paid: "The credit goes towards your 2027/28 bill.",
    exempt: "Glasgow will contact you to arrange a bank transfer if the £100 leaves your account in credit. Check any request for bank details with the council first.",
    halls: true,
  },
  "highland": {
    url: "https://www.highland.gov.uk/council-tax/Winter-energy-costs-council-tax-credit",
    email: "operations.team@highland.gov.uk",
    timing: "Credit added in December 2026",
    note: "Highland has added the £100 to council tax accounts for 2026/27. Check your balance before you change what you pay.",
    dd: "Highland will take the credit off your final Direct Debit where it can. Leave the Direct Debit in place.",
    manual: "Once you see the credit, take it off your remaining payments.",
    paid: "Highland handles any credit left through its normal process. It may move to your 2027/28 bill, which goes out at the end of February 2027.",
    exempt: "Highland adds the £100 to the council tax account. Ask the council how to get the money if you have no bill to pay.",
    bandWarning: true,
  },
  "inverclyde": {
    url: "https://www.inverclyde.gov.uk/council-and-government/council-tax/100-energy-support-payment",
    timing: "Further details due in early January 2027",
    note: "Inverclyde says it will credit council tax accounts. January is when it plans to explain the arrangements. You don’t need to do anything just now.",
    contactOnly: true,
  },
  "midlothian": {
    url: "https://www.midlothian.gov.uk/council-tax",
    phone: "0131 271 3201",
    email: "revenues.enquiries@midlothian.gov.uk",
  },
  "moray": {
    url: "https://www.moray.gov.uk/council-tax/contact-us/",
    phone: "01343 563456",
  },
  "na-h-eileanan-siar": {
    url: "https://www.cne-siar.gov.uk/council-tax-benefits-and-grants/council-tax/energy-payment",
    checked: "31 December 2026",
    timing: "Council tax credit in January 2027",
    note: "The Comhairle will credit eligible accounts it can identify and send a letter. In exceptional circumstances you can ask for a bank payment through the Comhairle’s payment page.",
    phone: "01851 600501",
    dd: "The Comhairle will reduce your January Direct Debit by £100 automatically. Leave your Direct Debit in place.",
    manual: "Once the credit appears, reduce your January payment by £100. If the instalment is less than £100, pay nothing for that instalment and deduct the rest from the next one.",
    low: "Check your revised balance before paying. The Comhairle says unused credit on a fully paid bill goes towards 2027/28. Ask it to confirm how it will use any balance left after clearing this year’s bill.",
    paid: "If you’ve paid your 2026/27 bill in full, the £100 comes off your 2027/28 bill.",
    exempt: "The Comhairle will contact eligible exempt households separately to explain how they’ll receive the £100.",
  },
  "north-ayrshire": {
    url: "https://www.north-ayrshire.gov.uk/council-tax/energy-payment-council-tax-credit",
    timing: "Credit added in December 2026",
    note: "Use the bill dated 17 December. The 28 December Direct Debit stays the same.",
    ten: "The January 2027 Direct Debit falls by £100 if that much is due.",
    twelve: "The saving is split across January, February and March 2027.",
    payroll: "Look for a bill dated 17 December. The council passes the new amount to Payroll, which updates the deductions you have left.",
    dd: "The saving starts in January. The council spreads it across January to March for 12 month plans.",
    manual: "Adjust your payments to match the revised bill. Include your full 13 digit reference on bank transfers and standing orders.",
    paid: "Request a refund of any credit through MyNAC, the council’s online form or by phone.",
    exempt: "If the account shows a credit, you can request a refund through MyNAC, the council form or by phone.",
    phone: "01294 310000",
    bandWarning: true,
  },
  "north-lanarkshire": {
    url: "https://www.northlanarkshire.gov.uk/council-tax/ps100-energy-payment-support-energy-costs-winter",
    timing: "January 2027 for most households",
    note: "North Lanarkshire uses the way you pay council tax to decide how to send the £100.",
    dd: "The £100 goes directly into the bank account used for your Direct Debit in January 2027. You don’t need to apply or send bank details.",
    payroll: "Council employees paying through wages get the £100 in their February or March 2027 pay.",
    manual: "The council credits your account in January. Once confirmed, you can reduce January’s payment, request a refund or leave the credit for next year.",
    paid: "For a council tax credit, apply for a bank refund from January to 31 July 2027. Credit still there on 1 August reduces the 2027/28 bill.",
    exempt: "Look out for a separate letter in January 2027 explaining how you’ll get the payment.",
    direct: true,
  },
  "orkney-islands": {
    url: "https://www.orkney.gov.uk/benefits-council-tax-and-money/council-tax",
    phone: "01856 886322",
  },
  "perth-and-kinross": {
    url: "https://www.pkc.gov.uk/article/26065/100-energy-payment-Council-Tax-Credit",
    timing: "December 2026 council tax credit",
    note: "Check MyPKC. The council isn’t sending everyone a new bill or letter.",
    dd: "Your final Direct Debit payments are reduced automatically.",
    manual: "Once the credit shows, reduce your next payments by £100 in total. If the whole balance was below £100, check it’s cleared before paying.",
    paid: "The council checks overpayments in January 2027. If it has your bank details it will refund you directly. Otherwise it will send a bill showing the credit and how to claim it.",
    exempt: "Check for a credit on MyPKC. The council checks overpayments in January 2027 and refunds directly if it holds bank details. Otherwise look out for a bill with refund instructions.",
    arrears: "The credit reduces the outstanding balance. If a sheriff officer is collecting it, the council will notify them of the new amount.",
  },
  "renfrewshire": {
    url: "https://www.renfrewshire.gov.uk/news/2026/eligible-renfrewshire-households-receive-ps100-household-energy-payment",
    note: "No application needed. Renfrewshire will write to eligible households. Most get a credit against the 2026/27 bill, including water and sewerage. We couldn’t verify a payment date.",
  },
  "scottish-borders": {
    url: "https://www.scotborders.gov.uk/householdenergypayment",
    timing: "December 2026 target, subject to checks",
    note: "Scottish Borders aims to reduce instalments from January 2027 where possible. The council will contact you if it needs anything.",
    dd: "Remaining Direct Debits will change automatically where applicable.",
    manual: "Keep paying as usual until your letter confirms the new amount.",
  },
  "shetland-islands": {
    url: "https://www.shetland.gov.uk/council-tax",
    phone: "01595 744683",
    email: "local.taxation@shetland.gov.uk",
  },
  "south-ayrshire": {
    url: "https://south-ayrshire.gov.uk/energy-payment",
    timing: "December 2026 account credit",
    note: "Check your revised bill for the instalments due for the rest of the year.",
    dd: "The council adjusts Direct Debits automatically.",
    manual: "Use the new instalments shown on your revised bill.",
    paid: "Any credit left goes towards your 2027/28 bill.",
    exempt: "South Ayrshire will contact you separately to explain how you’ll receive the money. We couldn’t verify a date for that contact.",
  },
  "south-lanarkshire": {
    url: "https://www.southlanarkshire.gov.uk/council-tax-1/100-household-energy-payment/1",
    timing: "The council aimed to add £100 on 23 December 2026",
    note: "Check your account for the £100. South Lanarkshire will write in January 2027. Any credit left on 14 February 2027 goes towards 2027/28.",
    dd: "Your January 2027 Direct Debit falls by up to £100 automatically.",
    manual: "Once credited, you can reduce your January 2027 instalment by up to £100.",
    payroll: "Leave payroll deductions in place. The council will write separately to arrange a bank refund.",
    paid: "If you paid by Direct Debit, the council refunds any excess to that bank account. Otherwise it writes separately to arrange a refund.",
    exempt: "The council will write separately from January 2027 to explain how you’ll get the money.",
    refundDD: true,
  },
  "stirling": {
    url: "https://www.stirling.gov.uk/council-tax/100-household-energy-payment/",
    timing: "Target for account credits by 31 January 2027",
    note: "Check Council Tax Self Service. Allow up to 28 days for a move or a recent application for a reduction, discount or exemption to be processed.",
    exempt: "Stirling will contact you in January 2027 with instructions for applying and providing bank details. Exempt payments follow once the council has the information.",
    halls: true,
  },
  "west-dunbartonshire": {
    url: "https://www.west-dunbarton.gov.uk/council-tax/100-energy-payment",
    timing: "Credits and letters issued, some checks continuing",
    note: "Check MyAccount or a bill issued from 14 December 2026. Some cases still need checks.",
    ten: "January’s Direct Debit falls first. If that instalment is below £100, the rest reduces December’s payment.",
    twelve: "March’s Direct Debit falls first. Any saving left reduces February, then January.",
    dd: "On monthly plans the council starts with January for 10 months, or March for 12, and works backwards if necessary.",
    manual: "Use the latest bill and change your own standing order or manual payment. Bills from 14 December already include the credit.",
    payroll: "Payroll adjusts deductions automatically. Salary deductions for arrears continue until those arrears are cleared.",
    paid: "The council moves any year end credit to 2027/28 automatically.",
    exempt: "Phone 01389 737444 to arrange payment. The council can pay by bank transfer.",
    phone: "01389 737444",
    halls: true,
    bandWarning: true,
  },
  "west-lothian": {
    url: "https://www.westlothian.gov.uk/council-tax-credit",
    timing: "From 17 December 2026 or 5 January 2027",
    note: "Use the full amount due for 2026/27. Count water and sewerage too.",
    standard: "From 17 December 2026 the council takes £100 off the bill. It splits what you still owe over the payments left. Check the new bill.",
    paid: "If you owe less than £100 or have paid in full, look out for a letter or email. These go out from 5 January 2027 and tell you what to do.",
    exempt: "Look out for the notice for balances under £100 from 5 January 2027. It will explain any action needed.",
  },
};

// Scottish Government finance circular 11/2026, paragraphs 10 to 17.
type Question = { help?: string; showBand?: boolean; title: string; hint?: string; choices: [string, Step][] };
export type Result = { kind?: "exempt" | "student" | "shared" | "reduction" | "unknownBill" | "water" | "moved" | "hmo"; showBand?: boolean; verdict: "yes" | "no" | "check"; reason: string };
export type Step = Question | Result;

const reduction: Result = { kind: "reduction", verdict: "yes", reason: "Council Tax Reduction counts in every band, even if it covers the whole bill. Second Adult Rebate counts too." };
const exempt: Result = { kind: "exempt", verdict: "yes", reason: "This exemption qualifies in every band, even if there’s no council tax to pay." };
const checkBill: Result = { kind: "unknownBill", verdict: "check", reason: "Check the bill or letter for “Council Tax Reduction” or “exemption”. If you’re unsure, ask the council why no tax was due on 30 November 2026. Then go back and pick the answer that fits." };
const bandCheck: Result = { showBand: true, verdict: "check", reason: "Check the band on the bill or look up the address below. If the council lowered the band due to a disability, use the band it charged." };
const shared: Result = {
  kind: "shared", verdict: "check",
  reason: "Ask whose name was on the bill on 30 November 2026. Check if the home had its own band or a student exemption. If your household had the bill, go back and use that bill. Paying tax through your rent may mean the landlord had the bill.",
};
const studentEligible: Result = { kind: "student", verdict: "yes", reason: "This student exemption covers bands A to D. There’s one payment for the home." };
const studentCheck: Result = { kind: "student", verdict: "check", reason: "Ask the council how it classed the home on 30 November 2026. Sharing a flat does not by itself tell you whether it was a house in multiple occupation (HMO)." };
const studentRestricted: Result = { ...studentCheck, reason: "Select the council for this address. Some councils exclude houses in multiple occupation (HMOs) and purpose-built student housing." };
export const studentQuestion = {
  title: "How did the council class the student home?",
  hint: "A shared flat may be a house in multiple occupation (HMO). If you don’t know, choose “I’m not sure” and check with the council.",
  choices: [
    ["An HMO or purpose-built student housing", studentRestricted],
    ["Neither of these", studentEligible],
    ["I’m not sure", studentCheck],
  ],
} satisfies Question;

export function studentResult(result: Result, area?: LocalCredit): Result {
  if (result.kind !== "student" || result.verdict !== "check") return result;
  if (!area) return result;
  if (!area.halls)
    return result === studentRestricted
      ? { ...studentCheck, reason: "We couldn’t find a rule from this council that leaves out halls or houses in multiple occupation (HMOs). Ask how it classed your home on 30 November 2026 and whether it qualifies." }
      : studentCheck;
  const reason = "This council excludes houses in multiple occupation (HMOs) and purpose-built student housing.";
  return result === studentRestricted
    ? {kind: "student", verdict: "no", reason}
    : {kind: "student", verdict: "check", reason: reason + " Ask how it classed your home on 30 November 2026."};
}
// Some councils leave out every HMO, but national guidance includes homes with
// these exemptions. Ask, then point out the clash.
const exemptHome: Result = { ...exempt };
export const exemptHmo: Result = { kind: "hmo", verdict: "check", reason: "The Scottish Government’s rules include this exemption, but this council says homes classed as houses in multiple occupation (HMOs) don’t qualify. Ask how it classed your home on 30 November 2026. If it was an HMO, ask the council to check your address against paragraph 16 of the national guidance." };
export const hmoQuestion = {
  title: "Was the home a house in multiple occupation (HMO)?",
  hint: "That’s a home shared by three or more people from three or more families. It usually needs a licence from the council.",
  choices: [["No", exemptHome], ["Yes", exemptHmo], ["I’m not sure", exemptHmo]],
} satisfies Question;
/** Drop answers that only make sense for the council chosen before. */
export const withoutLocalAnswers = (steps: Step[]) =>
  steps.filter((step) => step !== exemptHome && step !== exemptHmo);
/** What the chosen council's own rules do to a national answer. */
export function localStep(result: Result, area?: LocalCredit): Step {
  return area?.halls && result.kind === "exempt" && result !== exemptHome ? hmoQuestion : studentResult(result, area);
}
// These councils leave out some homes that the national band rule would include.
export function hallsNote(area?: LocalCredit) {
  return area?.halls
    ? "This council says houses in multiple occupation (HMOs) and housing built for students don’t qualify. If your home was either, check with the council before you count on the £100."
    : "";
}
const studentExcluded: Result = { verdict: "no", reason: "The student exemption only qualifies in bands A to D." };
const studentBand: Question = {
  showBand: true,
  title: "Which band was the student home in?",
  hint: "Use the band for the whole flat. Choose halls if you lived in a block built for students.",
  choices: [
    ["Band A, B, C or D", studentQuestion],
    ["Band E, F, G or H", studentExcluded],
    ["Halls or purpose built student accommodation", studentRestricted],
    ["I don’t know the band", bandCheck],
  ],
};
// Both checkers use these outcomes. An exemption is different from a bill
// that has been paid in full by Council Tax Reduction.
const anyBandReasons: [string, Result][] = [
  ["Everyone was under 18", exempt],
  ["Everyone was a care leaver", exempt],
  ["Everyone qualified for the severe mental impairment exemption", exempt],
];
const careMove: [string, Result] = ["It was exempt because the resident had moved out to give or receive care", exempt];
export const exemptionReasons = new Map<string, Result>([
  ...anyBandReasons,
  careMove,
  ["Student exemption in bands A to D", studentCheck],
  ["Student exemption in bands E to H", studentExcluded],
  ["Council Tax Reduction covered the bill", reduction],
  ["Another reason or not sure", checkBill],
]);
const exemption: Question = {
  title: "Why was there no council tax to pay?",
  help: "The council may use the term “severe mental impairment”. This is a specific exemption for people with serious difficulties with thinking or memory. Check the council’s letter. A diagnosis alone doesn’t tell you if the home was exempt.",
  hint: "If you’re helping someone else, answer for the people who lived there.",
  choices: [
    ["Council Tax Reduction covered the bill", reduction],
    ["The home had a student exemption", studentBand],
    ...anyBandReasons,
    ["Only water or sewerage charges were due", {
      title: "Did Council Tax Reduction cover all the council tax?",
      hint: "Water charges can still appear when Council Tax Reduction covers the whole tax bill.",
      choices: [
        ["Yes, it says Council Tax Reduction", { ...reduction, kind: "water" }],
        ["No or I’m not sure", checkBill],
      ],
    }],
    ["Another exemption or I’m not sure", checkBill],
  ],
};
const higher: Question = {
  title: "Did the household get Council Tax Reduction?",
  hint: "Look for “Council Tax Reduction” or “Second Adult Rebate” on the bill. The 25% discount for living alone doesn’t count on its own.",
  help: "Council Tax Reduction helps with the bill if you’re on a low income. Second Adult Rebate can help if another adult who lives with you has a low income.",
  choices: [
    ["Yes, including Second Adult Rebate", reduction],
    ["No", { verdict: "no", reason: "In bands E to H, a household with a bill needs Council Tax Reduction. If a later award covers 30 November 2026, ask the council to check again." }],
    ["I’m not sure or I’m waiting for a decision", { verdict: "check", reason: "Ask the council whether Council Tax Reduction or Second Adult Rebate covered 30 November 2026. A later decision can count if it covers that date." }],
  ],
};
const band: Question = {
  showBand: true,
  title: "Which council tax band did the council charge?",
  hint: "Use the band the council charged after any disability reduction. If E came down to D, choose D. If you were already in A and got a disability reduction, choose A.",
  choices: [
    ["Band A, B, C or D", { verdict: "yes", reason: "The household was responsible for council tax on its main home in bands A to D. Income and savings don’t affect this payment." }],
    ["Band E, F, G or H", higher],
    ["I don’t know the band", {
      title: "Did the household get Council Tax Reduction?",
      hint: "If so, you don’t need the band. Second Adult Rebate counts too. It can cut the bill if another adult in the home has a low income.",
      choices: [["Yes, or Second Adult Rebate", reduction], ["No or I’m not sure", bandCheck]],
    }],
  ],
};
export const creditStart: Question = {
  title: "Which best describes the home?",
  hint: "Use the address on 30 November 2026. If you’ve moved, use the old address. If you help a relative, answer for their household.",
  choices: [
    ["Main home", {
      title: "What was on the council tax bill or letter?",
      help: "Second Adult Rebate can cut your bill if another adult in your home has a low income. A charge in lieu means you pay a fee instead of council tax, for example in some armed forces homes. In some shared houses the landlord gets the bill. Check whose name is on it.",
      hint: "Use the original bill, even if you’ve paid in full. Ignore water and sewerage for this question. If you rent and your household had the bill, answer as usual.",
      choices: [
        ["There was council tax to pay, even with a discount", band],
        ["Council Tax Reduction or Second Adult Rebate", reduction],
        ["Exempt or no council tax to pay", exemption],
        ["Included in rent, landlord pays, shared house or halls", shared],
        ["A charge in lieu of council tax", { verdict: "no", reason: "A charge in lieu of council tax doesn’t qualify under the normal band rules. If you also had Council Tax Reduction, go back and choose that option." }],
        ["I’m not sure", checkBill],
      ],
    }],
    ["Second home", { verdict: "no", reason: "Second homes don’t qualify. Start again for the household’s main home on 30 November 2026." }],
    ["Empty home", {
      title: "Why was the home empty?",
      choices: [
        careMove,
        ["It was empty for another reason", { verdict: "no", reason: "Empty homes only qualify under the exemption for someone who left to give or receive care elsewhere." }],
        ["I’m not sure", { verdict: "check", reason: "Ask the council if the home was exempt on 30 November 2026 because the resident was giving or receiving care elsewhere." }],
      ],
    }],
    ["I moved and don’t know which address counts", { kind: "moved", verdict: "check", reason: "Check where you lived on 30 November 2026. Ask the council for that address to check the final bill or closed account and confirm it has your new contact details." }],
    ["I’m not sure", { verdict: "check", reason: "Ask which address the council had as your main home on 30 November 2026. Check whose name was on the bill." }],
  ],
};

export type Method = "" | "ten" | "twelve" | "dd" | "manual" | "payroll";
export type Balance = "" | "standard" | "low" | "paid" | "water";

export const creditMethods = {
  ten: "Direct Debit, 10 months", twelve: "Direct Debit, 12 months",
  dd: "Other Direct Debit", manual: "I pay it myself", payroll: "Council payroll",
} as const;
export const creditBalances = {
  paid: "Paid up or in credit", low: "1p to £99.99", standard: "£100 or more", water: "Water charges only",
} as const;
export function paymentAdvice(area: LocalCredit, method: Method, balance: Balance, kind?: Result["kind"]) {
  const exempt = kind === "exempt" || kind === "student";
  const debit = method === "ten" || method === "twelve" || method === "dd";
  const short = balance === "low" || balance === "paid";
  const viaBank = area.direct && debit;
  const wages = method === "payroll" && area.payroll;
  const lines: string[] = [];
  if (exempt) {
    lines.push(area.exempt ?? "We couldn’t confirm how or when this council pays exempt homes. Ask if you need to give bank details or request the payment.");
    if (kind === "exempt" && area.bandWarning) {
      lines.push("The council page mentions bands A to D. Paragraph 16 of the Scottish Government guidance covers this exemption in every band. If you’re in E to H, ask the council to check paragraph 16 before ruling you out.");
    }
    return lines;
  }
  if (viaBank && area.dd) return [area.dd];
  if (wages && (!short || area.direct || area.refundDD)) return [wages];
  if (balance === "water" || kind === "water") {
    lines.push("The £100 can pay for water and sewerage on this year’s bill. Check the balance before you expect a refund.");
  }
  if (short) {
    if (area.refundDD && debit) {
      lines.push("South Lanarkshire refunds the amount left after clearing this year’s bill to the bank account used for your Direct Debit. It hasn’t given a separate refund date.");
    } else if (area.refundDD && method === "manual") {
      lines.push("South Lanarkshire will write separately to arrange a bank refund for the amount left after clearing this year’s bill.");
    } else if (balance === "low" && area.low) lines.push(area.low);
    else if (area.direct && !method) lines.push("Choose how you paid the bill. A bank payment may still apply even if there’s nothing left to pay.");
    else if (area.paid) lines.push(area.paid);
    else lines.push("We couldn’t confirm what happens to unused credit here. Ask whether it will be refunded or taken off next year’s bill, and whether you have to request it.");
    return lines;
  }
  if (area.standard) {
    if (!balance) return [...lines, "Choose the amount left on the bill to check the date."];
    if (balance === "standard") return [...lines, area.standard];
    lines.push("If £100 or more was due for water, the credit applies from 17 December 2026. If less was due, look for a letter or email from 5 January 2027.");
    return lines;
  }
  const detail = method && (area[method] || (debit && area.dd));
  if (detail) lines.push(detail);
  else if (!method && balance === "standard" && area.dd) lines.push("Choose how you pay to check which payment changes.");
  else if (method && !area.contactOnly && area.timing) lines.push("We couldn’t confirm separate instructions for this way of paying. Check the latest notice before changing a payment.");
  if (method === "manual" && area.direct && area.paid) lines.push(area.paid);
  return lines;
}

// Use whole pennies and only illustrate a confirmed account credit, never a cash award.
export function splitCredit(value: string) {
  const amount = value.trim().replace(/^£\s*/, "");
  if (!/^\d{1,2}(?:\.\d{1,2})?$/.test(amount)) return null;
  const due = Math.round(Number(amount) * 100);
  if (due <= 0 || due >= 10000) return null;
  return { cleared: due / 100, credit: (10000 - due) / 100 };
}
