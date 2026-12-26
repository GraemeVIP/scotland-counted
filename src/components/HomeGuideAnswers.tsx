import Faq from "@/components/Faq";
import QuickAnswer, { type QuickAnswerData } from "@/components/QuickAnswer";
import { JsonLd, faqJsonLd } from "@/lib/seo";
import { sources, type FundingPage } from "@/lib/funding/guides";
import type { Guide } from "@/lib/lbtt/guides";

type Topic = FundingPage | Exclude<Guide, "lbtt">;
const energy = { publisher: "Home Energy Scotland", url: sources.grant };

const content: Record<Topic, { answer: QuickAnswerData; faq: { q: string; a: string }[] }> = {
  costs: {
    answer: {
      label: "How much cash do I need?",
      detail: "Take the loan away from your offer. Add tax, legal fees and the cost of moving. If you bid more than the bank thinks the home is worth, you may have to pay the gap in cash.",
    },
    faq: [
      { q: "Should I use the asking price or my offer?", a: "Enter what you plan to pay. For the other box, use the value your lender will accept. The asking price can be lower than both." },
      { q: "What if I’m buying without a mortgage?", a: "Tick the box for a cash purchase. We’ll leave out loan costs and count the full price of the home once. You still need money for tax and fees." },
    ],
  },
  fees: {
    answer: {
      label: "What will the final bill include?",
      detail: "Ask for the fee with VAT, plus all bills the firm pays for you. Using one Glasgow firm’s legal fee and the official register fees gives £1,554 before purchase tax and other costs.",
      source: { publisher: "The Glasgow Law Practice", url: "https://www.theglasgowlawpractice.co.uk/property/example-conveyancing-fees-buying/" },
    },
    faq: [
      { q: "Why can a lower fee cost more?", a: "If one firm quotes £900 plus VAT, that comes to £1,080. A second quote of £1,000 with VAT included costs £80 less if all other charges match." },
      { q: "Do I have to pay if my bid fails?", a: "Ask the firm what it charges for each offer. Get the terms in writing before it bids for you. Some costs can still fall due if you don’t get the keys." },
    ],
  },
  first: {
    answer: {
      label: "Who gets the tax cut?",
      detail: "Every buyer must qualify. If you do, the first £175,000 is free of Scottish property tax. You can save up to £600 on the bill.",
      source: { publisher: "Revenue Scotland", url: "https://revenue.scot/taxes/land-buildings-transaction-tax/lbtt-legislation-guidance/lbtt3001-exemptions-reliefs/lbtt3010-tax-reliefs/lbtt3048-first-time-buyer-relief" },
    },
    faq: [
      { q: "Does renting a flat count as owning it?", a: "An ordinary tenancy doesn’t count. A long lease on a home elsewhere in the UK can count. Tell your solicitor what rights you held." },
      { q: "Do I get £600 back if I buy for £140,000?", a: "No. At that price the usual tax bill is already zero. The relief cuts the tax you owe. You don’t get cash towards your deposit." },
    ],
  },
  second: {
    answer: {
      label: "What does the extra 8% apply to?",
      detail: "For a single home bought on its own, the extra tax can apply from £40,000. You pay it on the whole price, on top of the usual tax. The size of your loan makes no difference.",
      source: { publisher: "Revenue Scotland", url: "https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads" },
    },
    faq: [
      { q: "What if the home costs just under £40,000?", a: "For a single home bought on its own for £39,999, there’s no extra tax. At £40,000 the extra bill is £3,200 if the rules apply to you." },
      { q: "Can I leave the extra tax out if my old home is for sale?", a: "A sale sign won’t count as a sale. Check with your solicitor before you bid. You may need the full sum now even if you can claim it back later." },
    ],
  },
  report: {
    answer: {
      label: "What might a seller pay?", value: "£420 to £480", unit: "including VAT",
      detail: "This is one firm’s guide for a home worth £100,000 to £200,000. Ask for a written price for your own home. Buyers can ask the seller for a copy.",
      source: { publisher: "Shepherd Chartered Surveyors", url: "https://www.shepherd.co.uk/what-is-a-home-report/" },
    },
    faq: [
      { q: "Is the value in the report what I have to offer?", a: "No. It’s the surveyor’s view of what the home is worth. You choose what to bid. Check how much the bank will lend you first." },
      { q: "Does the report tell me what repairs will cost?", a: "It flags faults the surveyor can see. If it says the roof needs work, get a roofer to price the job before you decide what to bid." },
    ],
  },
  funding: {
    answer: {
      label: "Where should I start?",
      detail: "If you struggle to heat your home, try Warmer Homes Scotland first. Owners can also ask for a grant or a loan. Wait for a written offer before work starts.",
      source: energy,
    },
    faq: [
      { q: "Can I ask for a grant without a loan?", a: "Yes. If the grant covers £600 of an £800 job, you can pay the other £200 yourself. You don’t have to take out a loan." },
      { q: "Does my postcode prove I can get more help?", a: "Our postcode check finds your council. Only Home Energy Scotland can confirm if your address meets the rural rules. Two homes in the same council area can get different answers." },
    ],
  },
  warmer: {
    answer: {
      label: "Who pays for the work?",
      detail: "The scheme pays the full bill for most homes it helps. Warmworks checks your home and agrees the work with you. Ask if you’ll need to pay a share.",
      source: { ...energy, url: sources.warmer },
    },
    faq: [
      { q: "I’m 76 and my heating works. Is my age enough?", a: "No. The age rule is for people aged 75 or over who have no working heat. Check the benefits list too. Someone else in your home may meet a rule." },
      { q: "Does my single person discount count?", a: "No. Look for Council Tax Reduction on your bill. It’s a separate cut based on what you can afford to pay. You can get both at once." },
    ],
  },
  solar: {
    answer: {
      label: "Can I get the £5,000 loan for standard solar panels?",
      detail: "No. That solar loan is for systems that heat water, including some that also make power. The main scheme won’t fund a new application for ordinary solar panels or a battery.",
      source: energy,
    },
    faq: [
      { q: "Should I include a battery in the quote?", a: "Ask for two prices. Compare the extra cost of a battery with what you could save by using your own power after dark." },
      { q: "What if the roof needs work soon?", a: "Ask a roofer to check it first. Get a price for taking the panels off and putting them back if you’ll need repairs later." },
    ],
  },
  pump: {
    answer: {
      label: "How much can the grant cover?", value: "£7,500", unit: "usual maximum",
      detail: "Some rural and island homes can get up to £9,000 in total. You can’t get this grant to replace a heat pump you already have.",
      source: { ...energy, url: sources.terms },
    },
    faq: [
      { q: "Will I get the extra £1,500 if I use oil?", a: "Oil heating alone won’t tell you. The team checks the location of your home and, in some areas, whether you have access to mains gas." },
      { q: "Can I keep my boiler to help the pump on cold days?", a: "A system designed to share the work with your boiler is called a hybrid. It won’t qualify for this grant. Ask how the pump would heat your whole home on its own." },
    ],
  },
  insulation: {
    answer: {
      label: "How much of my quote could I get?", value: "Up to 75%",
      detail: "The limit for a loft is £1,500. A solid wall can get up to £7,500. If you need several jobs, a second limit applies to the whole grant.",
      source: energy,
    },
    faq: [
      { q: "Does a higher rural limit increase my loft grant?", a: "The higher limit applies to the total for all the work. The loft grant on its own still stops at £1,500." },
      { q: "Can I claim for spray foam in my loft?", a: "No. The scheme excludes spray foam. Ask which other materials would suit your roof before you accept a quote." },
    ],
  },
  windows: {
    answer: {
      label: "What does the £8,000 offer mean?",
      detail: "It’s the most you can borrow to replace single glazing. You pay it back with a fee. It won’t cover new glass for windows that already have double glazing.",
      source: { ...energy, url: sources.terms },
    },
    faq: [
      { q: "What does the fee add to a £4,000 loan?", a: "At 1.5% the fee is £60, so you pay back £4,060. Ask for a list of the monthly payments before you agree." },
      { q: "Can I apply if only the kitchen has single glazing?", a: "Ask the firm to price the kitchen windows on their own. The scheme can look at those windows even if the rest of the house has double glazing." },
    ],
  },
  boiler: {
    answer: {
      label: "Can I get help when ECO4 ends?",
      detail: "ECO4 ends on 31 December 2026. Warmer Homes Scotland is a separate scheme. It can pay for a new boiler in some homes after a check.",
      source: { publisher: "Ofgem", url: sources.eco },
    },
    faq: [
      { q: "Will the scheme pay a bill for work I’ve booked?", a: "Call before the firm starts. Warmer Homes Scotland uses firms approved by Warmworks. It won’t pay for work you’ve already had done." },
      { q: "What should I say if the boiler has just failed?", a: "Say when you lost heat and whether you still have hot water. Tell the team if anyone is 75 or over. If you rent, report the fault to your landlord straight away." },
    ],
  },
};

export function HomeAnswer({ topic, rows, example }: { topic: Topic; rows?: QuickAnswerData["rows"]; example?: string }) {
  const { answer } = content[topic];
  return <QuickAnswer answer={{ ...answer, label: example ?? answer.label, rows }} className="mb-8" />;
}

export function HomeQuestions({ topic }: { topic: Topic }) {
  const items = content[topic].faq;
  return <>
    <Faq items={items} className="mt-10" />
    <JsonLd data={faqJsonLd(items)} />
  </>;
}
