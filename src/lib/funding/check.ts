import type { FundingPage } from "./guides.ts";

export const benefits = [
  "Adult Disability Payment", "Armed Forces Independence Payment", "Carer Support Payment",
  "Constant Attendance Allowance", "Council Tax Reduction", "Child Disability Payment",
  "Housing Benefit", "Income related Employment and Support Allowance",
  "Industrial Injuries Disablement Benefits", "Pension Age Disability Payment",
  "Pension Credit with Guarantee Credit", "Scottish Adult Disability Living Allowance",
  "Scottish Child Payment", "Severe Disablement Allowance", "Universal Credit",
  "War Pensions Mobility Supplement",
];

export const work = {
  warmer: "Help to heat my home",
  boiler: "Fix or replace a boiler",
  pump: "Fit a heat pump",
  insulation: "Keep heat in my loft, walls or floor",
  windows: "Fit new windows",
  solar: "Make power with solar panels",
} satisfies Partial<Record<FundingPage, string>>;

export type Answers = {
  tenure: "owner" | "rent" | "social" | "other";
  job: keyof typeof work;
  heating: "gas" | "electric" | "oil" | "pump" | "other" | "none";
  glass?: "single" | "other" | "unsure";
  household?: "benefit" | "older" | "medical" | "no" | "unsure";
  home?: "yes" | "no" | "unsure";
  started: "yes" | "no";
};

// This routes people to an adviser. Only Warmworks can assess the home.
export function fundingAdvice(a: Answers) {
  const tips: string[] = [];
  const owner = a.tenure === "owner";
  const tenant = a.tenure === "rent";
  const noHeat = a.heating === "none";
  if (a.started === "yes") {
    tips.push("If you’ve started work, tell the adviser what you’ve done. The Grant and Loan scheme needs a written offer first. Warmer Homes won’t pay for work you’ve had done.");
  }
  if (a.tenure === "social") {
    tips.push("Ask your council or housing group for a repair or a home upgrade. The two home schemes here don’t cover social rent. If you have no heat, use the urgent repairs line now.");
  } else if (a.tenure === "other") {
    tips.push("Both schemes here are for the home you live in most of the time. Ask Home Energy Scotland about other help for this property.");
  } else {
    if (tenant) tips.push("Tell your landlord about any fault with the heat. They must keep it in working order. Ask for their consent for any other work.");
    if (a.household === "medical") {
      tips.push("Tell Home Energy Scotland about the form when you call. The usual six month rule may not apply. If you have an SR1, ask which household rule applies as well.");
    } else if (a.home === "no") {
      tips.push("One of the home rules may rule out Warmer Homes Scotland. Ask an adviser to check before you pay for any work.");
    } else if (a.household === "no") {
      tips.push("You haven’t picked a route into Warmer Homes Scotland. Ask for a check of benefits you may have missed.");
    } else if (!a.household || !a.home || a.household === "unsure" || a.home === "unsure") {
      tips.push("Ask for a Warmer Homes Scotland check. You can still call if you don’t know your band, floor size or which benefits count.");
    } else {
      tips.push("Try Warmer Homes Scotland first. Your answers fit the first checks. Warmworks still needs to check the home, how well it holds heat and which work will help.");
    }
    if (tenant) tips.push("The Home Energy Scotland Grant and Loan is for owners who live in the home. Ask your landlord about any work the free scheme can’t cover.");
    if (owner && a.started === "no") {
      switch (a.job) {
        case "pump":
          tips.push(a.heating === "pump" ? "The main scheme won’t give you a grant to replace a heat pump. Ask about a replacement loan. Tell the team if you had public funds or heat incentive payments for the old pump." : "Ask about a heat pump grant of up to £7,500. In some areas the cap is £9,000. Your pump must meet all your heating and hot water needs.");
          break;
        case "solar":
          tips.push("The main scheme won’t fund new applications for standard solar panels. Ask about local help before you pay for a roof check.");
          break;
        case "windows":
          tips.push(a.glass === "single" ? "Ask about a loan of up to £8,000 to change single glazing. You pay it back, with a fee." : a.glass === "other" ? "The window loan won’t cover a swap from double, triple or secondary glazing. Ask about local help." : "Check how many panes you have. Only a change from single glazing can get the window loan.");
          break;
        case "insulation":
          tips.push("Ask about a grant for up to 75% of the cost. The cap depends on the job. Ask about loft and wall checks first.");
          break;
        case "boiler":
          tips.push("The main grant and loan scheme doesn’t list a new gas or oil boiler. Ask about Warmer Homes or a change to a heat pump.");
          break;
        case "warmer":
          tips.push("If Warmer Homes can’t help, ask about a grant for a heat pump or for work to keep heat in.");
      }
      if (a.heating === "oil" || a.heating === "electric") tips.push("Tell the adviser if you’re off the gas grid. They can check local help. Your council name alone can’t tell us what you can get.");
    }
  }
  return { tips, urgent: noHeat, showWarmer: owner || tenant };
}
