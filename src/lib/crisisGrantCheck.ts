import { getCrisisGrantCouncil } from "./data/crisisGrants.ts";
import {
  CRISIS_GRANT_INCOME_YEAR,
  noHousingCostsThresholds,
  rentingThresholds,
} from "./data/crisisGrantIncomeThresholds.ts";

export const GRANT_RULES = {
  act: "https://www.legislation.gov.uk/asp/2015/5/section/2",
  regulations: "https://www.legislation.gov.uk/ssi/2016/107/made",
  decision: "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/6/",
  crisis: "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/8/",
  excluded: "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/13/",
  priority: "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/4/",
  publicFunds: "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/7/",
  councilFinder: "https://www.mygov.scot/scottish-welfare-fund/crisis-grants",
  urgentHelp: "https://www.mygov.scot/urgent-help-food-fuel-money",
} as const;

type Answer<Options extends string> = Options | "" | "unsure";
type YesNo = Answer<"yes" | "no">;

export interface CrisisGrantAnswers {
  council: string;
  pastApplication: YesNo;
  age: Answer<"under16" | "16to24" | "25plus">;
  area: Answer<"local" | "homeless" | "stranded" | "other">;
  publicFundsRestriction: YesNo;
  needNow: YesNo;
  crisis: YesNo;
  harm: YesNo;
  cost: Answer<"essentials" | "disaster" | "travel" | "debt" | "other">;
  otherMoney: Answer<"enough" | "some" | "none">;
  benefit: YesNo;
  adults: Answer<"one" | "two">;
  children: Answer<"0" | "1" | "2" | "3" | "4" | "5" | "6" | "more">;
  housing: Answer<"rent" | "none" | "other">;
  monthlyEarnings: string;
  sameRequest: Answer<"no" | "changed" | "unchanged">;
  threeAwards: YesNo;
}

export const emptyCrisisGrantAnswers: CrisisGrantAnswers = {
  council: "",
  pastApplication: "",
  age: "",
  area: "",
  publicFundsRestriction: "",
  needNow: "",
  crisis: "",
  harm: "",
  cost: "",
  otherMoney: "",
  benefit: "",
  adults: "",
  children: "",
  housing: "",
  monthlyEarnings: "",
  sameRequest: "",
  threeAwards: "",
};

type CheckStatus = "fits" | "ask" | "rule";

export type GrantQuestion = keyof Pick<CrisisGrantAnswers,
  "pastApplication" | "needNow" | "crisis" | "harm" | "cost" | "age" | "area" |
  "otherMoney" | "benefit" | "sameRequest" | "threeAwards" | "publicFundsRestriction"
>;

type Check = {
  field: GrantQuestion;
  title: string;
  detail: string;
} & ({ status: "fits" } | { status: "ask"; action: string } | { status: "rule"; action: string });

export function getIncomeGuide(answers: CrisisGrantAnswers, date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "numeric",
  }).formatToParts(date);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const financialYear = month < 4 ? year - 1 : year;
  if (financialYear !== CRISIS_GRANT_INCOME_YEAR) return { status: "outOfDate" } as const;

  const { adults, children, housing, council } = answers;
  if (
    (adults !== "one" && adults !== "two") ||
    !/^[0-6]$/.test(children) ||
    (housing !== "rent" && housing !== "none")
  ) return { status: "noMatch" } as const;

  const values = housing === "none" ? noHousingCostsThresholds : rentingThresholds[council];
  const threshold = values?.[Number(children) * 2 + Number(adults === "two")];
  if (typeof threshold !== "number") return { status: "noMatch" } as const;

  const earnings = readPence(answers.monthlyEarnings);
  if (earnings === null) return { status: "amountMissing", threshold } as const;

  return { status: earnings <= threshold ? "withinGuide" : "aboveGuide", threshold } as const;
}

// Each question gets its own result. A missing answer is never treated as a refusal.
function grantChecks(a: CrisisGrantAnswers, guide: ReturnType<typeof getIncomeGuide>) {
  const checks: Check[] = [];
  function fits(field: GrantQuestion, title: string, detail: string) {
    checks.push({ field, title, status: "fits", detail });
  }
  function flag(field: GrantQuestion, title: string, detail: string, action: string, status: "rule" | "ask" = "rule") {
    checks.push({ field, title, detail, action, status });
  }
  function uncertain(field: GrantQuestion, topic: string) {
    return a[field] === "unsure" ? `You’re unsure about ${topic}` : `You left out ${topic}`;
  }

  if (a.needNow === "yes") {
    fits("needNow", "You need help now", "The cost is for a need you have today.");
  } else {
    flag("needNow", a.needNow === "no" ? "You said you don’t need help right now" : uncertain("needNow", "when you need help"),
      "The grant covers a need you have now. It won’t usually pay you back for something you’ve bought or cover a bill you expect next month.",
      "Say when you’ll run out and when you next get paid. If you have food for tonight but none for tomorrow, you can ask for help now.",
      a.needNow === "no" ? "rule" : "ask");
  }

  if (a.crisis === "yes") {
    fits("crisis", "You’re facing an emergency", "Explain what happened and when you first needed help.");
  } else {
    flag("crisis", a.crisis === "no" ? "You said you’re not facing an emergency or disaster" : uncertain("crisis", "what counts as an emergency"),
      "An emergency can build up over time. For example, if your wages are late and you have no food left, that can count. You don’t need to have had a fire or flood.",
      "What’s left you short today? Give the date, what you have left and how long it has to last. If it’s a regular bill you can still pay, ask the council about help with bills.",
      a.crisis === "no" ? "rule" : "ask");
  }

  if (a.harm === "yes") {
    fits("harm", "You’ve told us someone is at risk", "Explain who could be harmed and how soon.");
  } else {
    flag("harm", a.harm === "no" ? "You said going without help wouldn’t put anyone at serious risk" : uncertain("harm", "who could be at risk"),
      "The council needs to know what harm a grant could prevent. For example, if your meter runs out tonight and you can’t heat the flat, the cold could make someone’s illness worse. Going without meals can also be a serious risk.",
      "What would happen if you got no help today? Say who would be affected, when and how. If you can safely wait until payday, this grant is unlikely to fit.",
      a.harm === "no" ? "rule" : "ask");
  }

  if (a.cost === "debt") {
    flag("cost", "You said you only need to pay off debt",
      "The fund won’t clear rent you owe or most other debts. It can cover food or heat in a crisis. There’s an exception for emergency credit on a prepaid fuel meter.",
      "Ask for debt advice about the money you owe. If you also need essentials today, list each cost separately and explain what you can afford.");
  } else if (a.cost === "travel") {
    flag("cost", "You need help with travel", "Some urgent trips can qualify. For example, you might be stuck away from home with no way to pay for the trip back.",
      "Give the route, the fare and why the trip can’t wait. If you’re stranded, ask the council where you are now.", "ask");
  } else if (a.cost === "essentials" || a.cost === "disaster") {
    fits("cost", "What the grant would pay for", "The fund can consider these costs. Give the price of each item if you know it.");
  } else {
    flag("cost", a.cost === "other" ? "You chose “Something else”" : uncertain("cost", "what you need to buy"),
      "The council can consider essentials such as food, heating or items you need after a fire or flood.",
      "List what you need, how much each item costs and why you need it now. Ask staff if the fund covers it.", "ask");
  }

  if (a.otherMoney === "enough") {
    flag("otherMoney", "You said you have enough to cover the cost",
      "The council looks at what you can actually use in time. If food costs £20 and you have £20 you can spend on it today, there’s no gap for the grant to cover.",
      "Check the dates and sums. If you have £5 today and the other £15 won’t arrive until Friday, explain that gap. Include any savings or help you can use.");
  } else if (a.otherMoney === "some" || a.otherMoney === "none") {
    fits("otherMoney", "You’re short of money", "Show how much you can use now and how much you still need.");
  } else {
    flag("otherMoney", uncertain("otherMoney", "what money you can use"),
      "You can still be short even if money is due later. Staff look at what you can get in time.",
      "Add up the cost and compare it with your cash, savings and other help. Give the date of your next payment if you know it.", "ask");
  }

  if (a.age === "16to24" || a.age === "25plus") {
    fits("age", "Age", "You meet the age rule of 16 or over.");
  } else {
    flag("age", a.age === "under16" ? "You said you’re under 16" : uncertain("age", "your age"),
      "The person applying for their own Crisis Grant must be at least 16. A parent or carer can ask for help with a family emergency.",
      "If you’re under 16 and need food, heat or somewhere safe today, tell a trusted adult or contact your council’s social work team now.",
      a.age === "under16" ? "rule" : "ask");
  }

  if (a.area === "local" || a.area === "homeless") {
    fits("area", "Council area", "You can apply where you live or are about to live. If you’re homeless, tell the council where you’re staying now.");
  } else if (a.area === "stranded") {
    flag("area", "You’re stranded away from home", "The council where you’re stuck can consider help to get you home.",
      "Check the council you picked covers the place where you’re stuck. Say where you need to get to and why you can’t get home.", "ask");
  } else {
    flag("area", a.area === "other" ? "You said you have no listed link to this area" : uncertain("area", "which council to ask"),
      "You can normally apply where you live or are about to live. You can also apply if you’re homeless.",
      "Tell staff where you’re staying now. If you’re unsure which council can help, ask them to check.", "ask");
  }

  if (a.benefit === "yes") {
    fits("benefit", "Benefits", "The listed benefits can meet the low income check. Tell staff which one applies to you.");
  } else if (guide.status === "withinGuide") {
    fits("benefit", "Pay", "The pay you entered is within the guide for your household.");
  } else if (guide.status === "aboveGuide") {
    flag("benefit", "Your pay is above the guide for your household",
      "The council checks if you’re on a low income. Usual pay may not show what you have now, for example if your shifts have been cut.",
      "Give your current take home pay. Explain any change and any money you can’t get to. Ask staff to check the figure for your home.", "ask");
  } else if (guide.status === "amountMissing" && a.monthlyEarnings.trim()) {
    flag("benefit", "We couldn’t read your pay figure", "We need your monthly pay after tax to compare it with the income guide.",
      "Enter pounds and pence, for example 950.50. Leave it blank if you’d like the council to check it.", "ask");
  } else {
    flag("benefit", a.benefit === "no" ? "You said none of the listed benefits apply" : uncertain("benefit", "benefits"),
      "You can work and still qualify. You don’t have to claim benefits. The council checks your income and what you can use now.",
      guide.status === "outOfDate" ? "Our pay figures are out of date. Ask the council to check your income." :
        "Give your take home pay and say who lives with you. If your pay varies or you can’t get to your money, explain why.", "ask");
  }

  if (a.sameRequest === "unchanged") {
    flag("sameRequest", "You said the council has already decided this claim",
      "If you asked in the last 28 days and nothing relevant has changed, the council can set the same claim aside. Food for this week is a different request from food for last week.",
      "Check which dates the first decision covered. If it was wrong, ask for a review. If you need help for new dates, give those dates.");
  } else if (a.sameRequest === "changed") {
    flag("sameRequest", "You said something has changed since the last decision",
      "The council can look at a new fact that affects your need, even within 28 days.",
      "Give the date of the last claim. Say what changed, when it changed and how that affects what you need now.", "ask");
  } else if (a.sameRequest === "no") {
    fits("sameRequest", "The last 28 days", "You haven’t reported a decision on the same request for the same dates.");
  } else {
    flag("sameRequest", uncertain("sameRequest", "a decision in the last 28 days"),
      "For living costs, the rule applies to the same things for the same dates. A new week can be a different need.",
      "Check the dates on your last letter or ask staff to check their records.", "ask");
  }

  if (a.threeAwards === "yes") {
    flag("threeAwards", "You said you’ve had at least three grants in 12 months",
      "Three Crisis Grants per person is the usual limit across Scotland. Staff must consider whether an exception applies. A new crisis such as a fire could be very different from the earlier claims.",
      "Give the dates of the awards. Explain what makes this crisis unusual for you and why you can’t manage it. If a benefit delay has gone on longer than expected, ask if the first claim can be reopened.");
  } else if (a.threeAwards === "no") {
    fits("threeAwards", "Grants in the last 12 months", "You haven’t reached the usual limit of three awards.");
  } else {
    flag("threeAwards", uncertain("threeAwards", "how many grants you’ve had"),
      "The usual limit is three Crisis Grants per person in 12 months. Refusals and grants paid to someone else don’t count towards your limit.",
      "Count grants from all Scottish councils. Ask staff to check the dates if you’re unsure.", "ask");
  }

  if (a.publicFundsRestriction === "no") {
    fits("publicFundsRestriction", "Public funds", "You haven’t flagged a restriction on public funds.");
  } else {
    flag("publicFundsRestriction", a.publicFundsRestriction === "yes" ? "You said you have a restriction on public funds" : uncertain("publicFundsRestriction", "access to public funds"),
      "Crisis Grants count as public funds. If your immigration status says you can’t use public funds, you may be unable to claim this grant.",
      "Ask a qualified immigration adviser what you can safely claim. If you need urgent help, ask the council’s social work team what else it can do.",
      a.publicFundsRestriction === "yes" ? "rule" : "ask");
  }
  if (a.pastApplication === "unsure" || !a.pastApplication) {
    flag("pastApplication", uncertain("pastApplication", "past household claims"),
      "We need this answer to estimate a percentage. A previous claim alone doesn’t rule you out.",
      "Count any Crisis Grant or Community Care Grant application in your household in the past 12 months, including refusals. You can still apply if you don’t know.", "ask");
  }
  return checks;
}

export function checkCrisisGrant(answers: CrisisGrantAnswers, date: Date) {
  const incomeGuide = answers.benefit === "yes" ? { status: "noMatch" } as const : getIncomeGuide(answers, date);
  const checks = grantChecks(answers, incomeGuide);
  const result: CheckStatus = checks.some(({ status }) => status === "rule") ? "rule"
    : checks.some(({ status }) => status === "ask") ? "ask" : "fits";
  const conflict = answers.pastApplication === "no" &&
    (answers.threeAwards === "yes" || answers.sameRequest === "changed" || answers.sameRequest === "unchanged");
  const council = getCrisisGrantCouncil(answers.council);
  const history = answers.pastApplication;
  const estimate = council && !conflict && result !== "rule" &&
    answers.needNow === "yes" && answers.crisis === "yes" && answers.harm === "yes" &&
    (answers.otherMoney === "none" || answers.otherMoney === "some") &&
    (answers.age === "16to24" || answers.age === "25plus") &&
    (history === "yes" || history === "no")
    ? modelGrantRate(council.acceptanceRate, history === "yes")
    : null;
  return { result, checks, incomeGuide, conflict, estimate };
}

// Illustrative scenario, not a fitted personal risk model. The 2019/20 review
// (Annex 2, A-16) reports adjusted odds, not a relative probability. Assume
// that contrast still holds between groups and use Scotland's 2025/26 share
// of repeat applications (Table 74) as a proxy for the local decision mix.
// Solve for the two rates whose weighted mean matches the council rate.
// Never divide repeat awards by repeat applications: the cohorts differ.
export function modelGrantRate(councilPercent: number, repeat: boolean) {
  const repeatShare = 0.71;
  const oddsRatio = 0.59;
  const repeatRate = (p: number) => (oddsRatio * p) / (1 - p + oddsRatio * p);
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i++) {
    const p = (low + high) / 2;
    const average = (1 - repeatShare) * p + repeatShare * repeatRate(p);
    if (average < councilPercent / 100) low = p;
    else high = p;
  }
  const firstRate = (low + high) / 2;
  return 100 * (repeat ? repeatRate(firstRate) : firstRate);
}

export const emptyGrantDraft = {
  event: "", when: "", need: "", cost: "", available: "", help: "", next: "", risk: "",
};
export type GrantDraft = typeof emptyGrantDraft;

function readPence(input: string) {
  const clean = input.trim().replace(/^£\s*/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(clean)) return null;
  const value = Math.round(Number(clean.replaceAll(",", "")) * 100);
  return Number.isSafeInteger(value) ? value : null;
}

const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const money = (pence: number) => currency.format(pence / 100);

export type GrantScoreTarget = { question: GrantQuestion } | { draft: keyof GrantDraft };
type GrantPoint = { earned: boolean; label: string; target: GrantScoreTarget };
type GrantSection = { title: string; points: [GrantPoint, GrantPoint] };

// A completeness checklist. No point depends on the direction of a yes/no
// answer, the size of the shortfall, or the outcome of the eligibility checks.
export function prepareGrantDraft(draft: GrantDraft, answers: CrisisGrantAnswers) {
  const { otherMoney } = answers;
  const cost = readPence(draft.cost);
  const available = readPence(draft.available);
  const gap = cost !== null && available !== null ? Math.max(0, cost - available) : null;
  const conflict = available !== null && (
    (otherMoney === "none" && available !== 0) ||
    (otherMoney === "some" && (available === 0 || gap === 0)) ||
    (otherMoney === "enough" && gap !== null && gap > 0)
  );
  const prompts: Partial<Record<keyof GrantDraft, string>> = {};
  if (!draft.event.trim() || /^(?:i(?:'m|’m| am) (?:skint|broke|struggling|short of money)|(?:i (?:have|have got) )?no (?:money|cash)|i need (?:help|money|a grant))[.! ]*$/i.test(draft.event.trim())) {
    prompts.event = "What has left you short? Say what happened, even if the problem built up over time.";
  }
  if (!draft.when.trim()) prompts.when = "Give a day or a rough date if you can.";
  if (!draft.need.trim() || /^(?:i need )?(?:help|money|cash|a grant|support)[.! ]*$/i.test(draft.need.trim())) {
    prompts.need = "What would you spend the money on today?";
  }
  if (cost === null && draft.cost.trim()) prompts.cost = "Check the cost. Use pounds and pence, such as 24.50, or leave it blank.";
  if (available === null && draft.available.trim()) prompts.available = "Check the amount. Enter 0 if you have nothing, or leave it blank if unsure.";
  if (!draft.help.trim() && available === null) prompts.help = "Say what money or help you can get in time, even if you don’t know the exact sum.";
  if (!draft.next.trim()) prompts.next = "When is money due? If you don’t know, say so.";
  if (!draft.risk.trim() || /^(?:it would be (?:bad|hard|difficult)|i(?:'ll|’ll| will) struggle|i need help)[.! ]*$/i.test(draft.risk.trim())) {
    prompts.risk = "What will you or your family have to go without? How soon?";
  }

  const council = getCrisisGrantCouncil(answers.council)?.council;
  function choice(question: GrantQuestion, supplied: string, missing: string): GrantPoint {
    const earned = !!answers[question] && answers[question] !== "unsure";
    return { earned, label: earned ? supplied : missing, target: { question } };
  }
  function note(key: keyof GrantDraft, supplied: string, missing: string): GrantPoint {
    const earned = !!draft[key].trim() && !prompts[key];
    return { earned, label: earned ? supplied : missing, target: { draft: key } };
  }

  const sections: GrantSection[] = [
    { title: "Where and when you need help", points: [
      choice("area", "Your link to the area", "Tell us your link to the council area"),
      choice("needNow", "How soon you need help", "Say if you need help now"),
    ] },
    { title: "What happened", points: [
      note("event", "What left you short", "Explain what left you short"),
      note("when", "When it happened", "Add the day or a rough date"),
    ] },
    { title: "What you need", points: [
      choice("cost", "Type of cost", "Choose the type of cost"),
      note("need", "What the money is for", "List what you need to buy"),
    ] },
    { title: "How much you’re short", points: [
      { earned: cost !== null, label: cost !== null ? "Total cost" : prompts.cost || "Add the total cost if you know it", target: { draft: "cost" } },
      { earned: !conflict && !prompts.available && !prompts.help,
        label: conflict ? "Check the sums against your earlier answer" : prompts.available || (prompts.help ? "Give the amount you can use or explain it in words" : "Money you can use"),
        target: { draft: "available" } },
    ] },
    { title: "Getting by until your next payment", points: [
      choice("otherMoney", "Whether you can cover the cost", "Say if you can cover the cost in time"),
      note("next", "Your next payment", "Say when money is due or if you don’t know"),
    ] },
    { title: "Who could be affected", points: [
      choice("harm", "Whether anyone is at risk", "Say if anyone is at risk"),
      note("risk", "What would happen without help", "Explain what would happen without help"),
    ] },
  ];
  const points = sections.flatMap((section) => section.points);
  const earned = points.filter((point) => point.earned).length;
  const hasErrors = conflict || !!prompts.cost || !!prompts.available;
  const subject = answers.needNow === "yes" ? "Urgent request for a Crisis Grant" : "Request for a Crisis Grant";
  const preview = grantLetter(answers, draft, council, cost, available, gap);
  const wording = hasErrors ? "" : preview;
  return { sections, earned, total: points.length, council, hasErrors, subject, wording, preview, prompts, gap, conflict };
}

function sentence(value: string) {
  const text = value.trim();
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1) + (/[.!?…]["’”)]?$/.test(text) ? "" : ".");
}

// A short date can follow a sentence. Keep full explanations and uncertain dates intact.
function datedAnswer(raw: string, nextPayment: boolean) {
  const text = raw.trim().replace(/\.$/, "");
  if (!text) return "";
  if (/^(?:unknown|not sure|unsure|no idea|don['’]t know|not known)$/i.test(text)) {
    return nextPayment ? "I don’t know when my next payment will arrive." : "I’m not sure of the exact date.";
  }
  const date = /^(?:(?:mon|tues|wednes|thurs|fri|satur|sun)day\b|\d{1,2}(?:st|nd|rd|th)?(?:[ /.-]|$))/i.test(text) &&
    !/^(?:today|yesterday)$/i.test(text) ? "on " + text : text;
  if (/^(?:on |at |in |around |about |this |last |next |early |late |today|tomorrow|yesterday|tonight|\d+ .*ago|[a-z]+ ago)/i.test(date)) {
    const time = date.replace(/^(On|At|In|Around|About|This|Last|Next|Today|Tomorrow|Yesterday|Tonight)\b/, (word) => word.toLowerCase());
    return sentence((nextPayment ? "I expect my next payment " : "This happened ") + time);
  }
  return sentence(text);
}

function grantLetter(
  answers: CrisisGrantAnswers, draft: GrantDraft, council: string | undefined,
  cost: number | null, available: number | null, gap: number | null,
) {
  const office = council === "Na h-Eileanan Siar" ? "Comhairle nan Eilean Siar" : council && `${council} Council`;
  const greeting = office ? `Dear Scottish Welfare Fund team at ${office},` : "Dear Scottish Welfare Fund team,";
  const category = {
    essentials: "essential living costs", disaster: "essentials after a disaster", travel: "urgent travel",
    debt: "a debt I owe", other: "", unsure: "", "": "",
  }[answers.cost];
  const need = draft.need.trim().replace(/\.$/, "");
  const item = /^(?:food|groceries|shopping|electricity|gas|heating|heat|fuel|a bus|a train|a taxi|travel|transport|nappies|toiletries|clothes|clothing|rent|bedding|a replacement|a top up)\b/i.test(need)
    && !/[.!?\n]/.test(need);
  const purpose = item ? need[0].toLowerCase() + need.slice(1) : need ? "" : category;
  const request = answers.cost === "debt" || answers.needNow === "no" || answers.publicFundsRestriction === "yes" || answers.age === "under16"
    ? "Could you tell me whether a Crisis Grant or another type of help is available to me?"
    : `I’d like to apply for a Crisis Grant${purpose ? " to help with " + purpose : ""}.`;
  const context = [
    need && !item ? sentence(need) : "",
    answers.area === "stranded" ? "I’m stranded and need help to get home." : "",
    answers.sameRequest === "changed" ? "My circumstances have changed since my last application." : "",
    answers.threeAwards === "yes" ? "I’ve received at least three Crisis Grants in the last 12 months. Could you check whether an exception applies in my case?" : "",
  ];
  if (purpose && request.endsWith("?")) context.unshift(`I need help with ${purpose}.`);
  const event = sentence(draft.event);
  const timing = datedAnswer(draft.when, false);
  const reason = event && timing.startsWith("This happened ") && !/[.?!\n]/.test(event.slice(0, -1)) && event.endsWith(".")
    ? event.slice(0, -1) + timing.slice("This happened".length)
    : [event, timing].filter(Boolean).join(" ");
  const budget = [
    cost !== null ? `The total cost is ${money(cost)}.` : "",
    available === 0 ? "I have no money I can use towards it." :
      available !== null ? `I have ${money(available)} available.` :
      !draft.help.trim() && answers.otherMoney === "some" ? "I can cover part of the cost but I’m still short." :
      !draft.help.trim() && answers.otherMoney === "none" ? "I have no money or other help I can use in time." : "",
    gap !== null && gap > 0 ? `That leaves me ${money(gap)} short.` : "",
    sentence(draft.help),
    datedAnswer(draft.next, true),
  ].filter(Boolean).join(" ");
  const followUp = answers.needNow === "yes"
    ? "Could you please look at this today and let me know if you need anything else from me?"
    : "Please let me know if you need any more information.";
  return [
    greeting,
    [request, ...context].filter(Boolean).join(" "),
    reason,
    budget,
    sentence(draft.risk),
    followUp,
    "Thank you for your help.",
    "Kind regards,\n[Your name]",
  ].filter(Boolean).join("\n\n");
}

// When both sums are known, the applicant has already answered the shortfall question.
export function grantAnswersWithBudget(answers: CrisisGrantAnswers, draft: GrantDraft): CrisisGrantAnswers {
  const cost = readPence(draft.cost);
  const available = readPence(draft.available);
  if (cost === null || available === null) return answers;
  return { ...answers, otherMoney: available >= cost ? "enough" : available === 0 ? "none" : "some" };
}

// Keep a person's own paragraphs (for example their sign-off) while updating
// separate parts of the letter. Ask before changing a paragraph they edited.
export function mergeGrantLetter(original: string, edited: string, updated: string): string | null {
  if (original === updated || edited === updated) return edited;
  if (original === edited) return updated;
  const before = original.split("\n\n");
  const manual = edited.split("\n\n");
  const after = updated.split("\n\n");
  if (manual.length !== before.length) {
    // A new paragraph, such as an extra request before the sign-off, is safe
    // to keep if both the original insertion point and its neighbours remain.
    let start = 0;
    while (start < before.length && before[start] === manual[start]) start++;
    const extra = manual.length - before.length;
    if (extra <= 0 || before.slice(start).some((value, i) => value !== manual[start + extra + i])) return null;
    const left = before[start - 1];
    const right = before[start];
    const index = right === undefined ? after.length : after.indexOf(right);
    if (index < 0 || after[index - 1] !== left || (right !== undefined && index !== after.lastIndexOf(right))) return null;
    after.splice(index, 0, ...manual.slice(start, start + extra));
    return after.join("\n\n");
  }
  const output = [...after];
  for (const [index, paragraph] of before.entries()) {
    if (manual[index] === paragraph) continue;
    const position = after.indexOf(paragraph);
    if (position === -1 || after.lastIndexOf(paragraph) !== position || before.indexOf(paragraph) !== before.lastIndexOf(paragraph)) return null;
    output[position] = manual[index];
  }
  return output.join("\n\n");
}
