import { binCouncil } from "./binCouncils";
import { localRecycling } from "./localRecycling";
import { collectionChange } from "./binChanges";
import { councils } from "./councils";
import { chargesFor } from "./councilTax";
import { homePrices } from "./homePrices";
import { COMPARE_EXTRA } from "./compareAreasData";
import { councilExtra } from "./councilExtra";
import { councilPerformanceRows } from "./councilPerformanceIndex";
import { HEALTH_BOARDS, NHS_PERIODS, NHS_SCOTLAND_SUMMARY as S } from "./nhsScotland";

export type PlainFaq = { q: string; a: string };

/**
 * 10 tailored bin FAQs for each of Scotland's 32 councils.
 * Every answer stays plain (Reading Age 8 to 10) and uses the council's real
 * bin colours and official rules so the 32 pages are genuinely local.
 */
export function binFaqs(slug: string): PlainFaq[] {
  const council = binCouncil(slug);
  const local = localRecycling[slug];
  const name = council.name;
  const binNames = local ? local.bins.map(([colour]) => colour).join(", ") : "your local bins";
  const festive = collectionChange(slug);

  return [
    {
      q: `How do I report a missed bin in ${name}?`,
      a: `Wait until the end of your bin day first, as crews can run late. If your bin is still full, use the missed bin link on this page to tell ${name} Council. Most councils ask you to report it within 48 hours and leave the bin out.`,
    },
    {
      q: `What time should I put my bins out in ${name}?`,
      a: `Put your bins out at the kerb by 7am on your bin day, or the night before. Make sure the lid shuts flat and the bin does not block the path. Crews can skip bins that are put out late.`,
    },
    {
      q: `What goes in each bin in ${name}?`,
      a: `${name} uses these main bins: ${binNames}. Use the search box above to type any item, like cans or glass, and see the right bin right away.`,
    },
    {
      q: `What bin does dog poo go in across Scotland?`,
      a: `Bagged dog poo always goes in your general rubbish bin, or in a public street bin. Never put dog waste in your food caddy or garden waste bin. Councils cannot compost pet waste.`,
    },
    {
      q: `Are there new bin rules in Scotland for 2026?`,
      a: `The new four-bin headlines in the news are for England, not Scotland. Scotland already runs separate home bins through each of its 32 councils. Your ${name} bin rules stay set by ${name} Council.`,
    },
    {
      q: `Do ${name} bin days change on bank holidays?`,
      a: festive
        ? `Most bank holidays run as normal, but Christmas and New Year often shift. Right now ${name} has a festive change: ${festive.detail}`
        : `Most Scottish bank holidays run as normal, with crews still coming out. Christmas and New Year are the main times dates move. Check this page in December for any holiday shifts in ${name}.`,
    },
    {
      q: `Do I need a permit for brown or garden waste in ${name}?`,
      a: `Many Scottish councils charge a yearly fee for garden waste bins, while food caddies stay free. Check the recycling guide link above to see if ${name} asks for a paid garden permit.`,
    },
    {
      q: `How do I book a bulky uplift in ${name}?`,
      a: `Do not leave sofas, fridges or big items on the street without booking first. Use the bulky uplift link above to book a pickup with ${name} Council, or book a free slot at a local tip.`,
    },
    {
      q: `What if my bin is broken, lost or stolen?`,
      a: `You can ask ${name} Council for a new or repaired bin through its website. Some councils swap broken bins for free, while others charge a small fee for a replacement.`,
    },
    {
      q: `Can I leave extra black bags beside my bin?`,
      a: `Most councils will not take extra bags left next to your bin. They only empty bins with the lid closed. If you have extra rubbish, take it to a local recycling centre or ask ${name} Council about a bigger bin.`,
    },
  ];
}

export const LOCAL_GUIDES_FAQS: PlainFaq[] = [
  {
    q: "What dates are Scottish bank holidays in 2027?",
    a: "Scotland has nine bank days in 2027. They are 1 and 4 Jan, 26 Mar, 3 and 31 May, 2 Aug, 30 Nov, and 27 and 28 Dec. Our home and staff sheets list them all.",
  },
  {
    q: "When are Scottish school breaks in 2027?",
    a: "Each of the 32 councils sets its own school dates. Pick your area at the top of this page. Then tap School dates 2027 to see each break and back to school day.",
  },
  {
    q: "Is there an extra bank day in Scotland in 2027?",
    a: "No extra bank day is set for 2027. Some towns do have a local Monday off. Check with your job or school.",
  },
  {
    q: "Are these one page guides free?",
    a: "Yes. Every sheet is free to make, print and share. There is no paywall and no sign up.",
  },
  {
    q: "Can groups, schools or landlords add a logo?",
    a: "Yes. Pick advice, tenant, staff leave or school dates. In Step 3, type your web link or handle, or pick a file from your device.",
  },
  {
    q: "Can I swap the QR code to our own link?",
    a: "Yes. Open Step 3 and tap Change QR code. You can link it to your web page, phone line or email.",
  },
  {
    q: "How do I print or share on WhatsApp?",
    a: "In the last step, tap Save printable sheet for an A4 PDF file. Tap Save picture to grab a sharp photo for WhatsApp or Facebook.",
  },
  {
    q: "How much are school clothing grants in Scotland?",
    a: "Families who claim get at least £120 for a primary child and £150 for high school. Many councils pay more. Pick your council on the school sheet to check.",
  },
  {
    q: "Do these guides cover all 32 councils?",
    a: "Yes. All 32 councils have all five sheets. Each one has local bin rules, school dates, phone lines and free help.",
  },
  {
    q: "Do you save my postcode, phone or logo?",
    a: "No. Your own details, logo and QR code stay on your device while you make the sheet. We do not save them.",
  },
];

export function nhsWaitingFaqs(): PlainFaq[] {
  const sortedAe = [...HEALTH_BOARDS].sort((a, b) => a.aeWithin4hPct - b.aeWithin4hPct);
  const lowestAe = sortedAe[0];
  const highestAe = sortedAe[sortedAe.length - 1];

  return [
    {
      q: "How long are NHS waits in Scotland?",
      a: `At ${NHS_PERIODS.sotLatest}, there were ${S.waitingLists.totalOngoing.toLocaleString("en-GB")} ongoing waits. The median time already spent waiting was ${S.waitingLists.outpatientMedianDays} days for a new outpatient appointment and ${S.waitingLists.inpatientMedianDays} days for inpatient or day case treatment.`,
    },
    {
      q: "What can I do if my NHS wait is too long?",
      a: "Call the booking team on your letter. Ask if your spot is still live and if you can take a spare slot. If you feel worse, tell your GP right away.",
    },
    {
      q: "What are the longest NHS waits in Scotland?",
      a: `Official figures show ${S.waitingLists.totalOver52w.toLocaleString("en-GB")} waits past one year. There are ${S.waitingLists.totalOver104w.toLocaleString("en-GB")} past two years, and ${S.waitingLists.totalOver156w.toLocaleString("en-GB")} past three years.`,
    },
    {
      q: "How do I check my own NHS wait?",
      a: "Scotland has no one web page to check your place in the queue. Call the clinic line on your letter. Your GP can also tell you which team holds your case.",
    },
    {
      q: "What is the 12-week care law in Scotland?",
      a: `The guarantee normally covers eligible inpatient and day case treatment within 12 weeks of agreement. At ${NHS_PERIODS.sotLatest}, ${S.waitingLists.inpatientOver12w.toLocaleString("en-GB")} waits exceeded 12 weeks. These are not all confirmed breaches.`,
    },
    {
      q: "What is the A&E four hour goal in Scotland?",
      a: `The goal is for 95% of A&E visits to end within four hours. From ${NHS_PERIODS.ae12m}, Scotland recorded ${S.ae.within4hPct}%. In that time, ${S.ae.over12h12m.toLocaleString("en-GB")} visits took over 12 hours.`,
    },
    {
      q: "What is the 62-day cancer goal?",
      a: `People sent on an urgent cancer path should start care within 62 days. The goal is 95%. Scotland hit ${S.cancer.standard62Pct}% from ${NHS_PERIODS.cancer4q}.`,
    },
    {
      q: "Why are beds blocked in Scottish wards?",
      a: `In ${NHS_PERIODS.delayedDischargesLatest}, an average of ${S.delayedDischarges.averageDailyBedsBlocked.toLocaleString("en-GB")} beds a day were occupied by people waiting to leave hospital. Some were waiting for support at home or a care place.`,
    },
    {
      q: "How many planned ops get called off?",
      a: `From ${NHS_PERIODS.cancelledOps12m}, ${S.cancelledOps.totalCancelled12m.toLocaleString("en-GB")} planned ops were called off. Around ${S.cancelledOps.cancelledByHospitalCapacity12m.toLocaleString("en-GB")} were for capacity or other nonclinical reasons.`,
    },
    {
      q: "Which health board has the worst and best A&E waits?",
      a: `${lowestAe.name} had the lowest four hour score at ${lowestAe.aeWithin4hPct}%. ${highestAe.name} had the top score at ${highestAe.aeWithin4hPct}%. Use the board picker above to check your area.`,
    },
  ];
}

export function compareAreasFaqs(): PlainFaq[] {
  const names = Object.fromEntries(councils.map((c) => [c.slug, c.name]));
  const bandD = councils
    .map((c) => ({ name: c.name, v: chargesFor(c.slug)?.find((x) => x.band === "D")?.councilTax ?? 0 }))
    .sort((a, b) => a.v - b.v);
  const prices = Object.entries(homePrices)
    .map(([slug, v]) => ({ name: names[slug] ?? slug, v }))
    .sort((a, b) => a.v - b.v);
  const extra = Object.fromEntries(COMPARE_EXTRA.map((m) => [m.id, m]));
  const rents = councils
    .map((c) => ({ name: c.name, v: extra.rent?.values?.[c.slug] ?? 0 }))
    .filter((x) => x.v > 0)
    .sort((a, b) => a.v - b.v);
  const crimes = councils
    .map((c) => ({ name: c.name, v: extra.crime_total?.values?.[c.slug] ?? 0 }))
    .filter((x) => x.v > 0)
    .sort((a, b) => a.v - b.v);
  const pays = councils
    .map((c) => ({ name: c.name, v: councilExtra[c.slug]?.pay.at(-1) ?? 0 }))
    .filter((x) => x.v > 0)
    .sort((a, b) => b.v - a.v);
  const topCouncil = councilPerformanceRows[0];

  const lowestTax = bandD[0];
  const highestTax = bandD[bandD.length - 1];
  const cheapestHome = prices[0];
  const dearestHome = prices[prices.length - 1];
  const lowestRent = rents[0];
  const highestRent = rents[rents.length - 1];
  const lowestCrime = crimes[0];
  const highestCrime = crimes[crimes.length - 1];
  const highestPay = pays[0];
  const lowestPay = pays[pays.length - 1];

  return [
    {
      q: "Which council area in Scotland has the lowest council tax?",
      a: `In 2026/27, ${lowestTax.name} has the lowest Band D council tax at £${Math.round(lowestTax.v).toLocaleString("en-GB")} before water. ${highestTax.name} is highest at £${Math.round(highestTax.v).toLocaleString("en-GB")}.`,
    },
    {
      q: "Where are the cheapest house prices in Scotland?",
      a: `${cheapestHome.name} has the lowest average house price at £${cheapestHome.v.toLocaleString("en-GB")}. ${dearestHome.name} is highest at £${dearestHome.v.toLocaleString("en-GB")}, based on the UK House Price Index.`,
    },
    {
      q: "Where is private rent cheapest and dearest in Scotland?",
      a: `${lowestRent.name} has the lowest average monthly rent at £${Math.round(lowestRent.v).toLocaleString("en-GB")}. ${highestRent.name} has the highest at £${Math.round(highestRent.v).toLocaleString("en-GB")} a month.`,
    },
    {
      q: "Which area in Scotland has the lowest recorded crime?",
      a: `${lowestCrime.name} has the lowest police recorded crime rate at ${Math.round(lowestCrime.v)} crimes per 10,000 people. The Scottish average is 569 per 10,000 people.`,
    },
    {
      q: "Which council area has the highest recorded crime rate?",
      a: `${highestCrime.name} has the highest rate at ${Math.round(highestCrime.v)} recorded crimes per 10,000 people. Busy city centres often have higher rates than rural areas because more visitors pass through.`,
    },
    {
      q: "Which council area is ranked top in Scotland?",
      a: `${topCouncil.name} sits at number 1 out of 32 in our council chart. It scores local views, care, spend and value for cash.`,
    },
    {
      q: "Which area has the best and worst full-time pay?",
      a: `Full-time staff in ${highestPay.name} earn the top pay at £${Math.round(highestPay.v)} a week. ${lowestPay.name} is lowest at £${Math.round(lowestPay.v)} a week.`,
    },
    {
      q: "Where is the cheapest place to live in Scotland?",
      a: "Low cost areas for homes, rent and tax include Inverclyde, North Ayrshire, East Ayrshire and Dumfries. Pick any two councils above to check.",
    },
    {
      q: "Why can two streets in one council be so different?",
      a: "One council score mixes rich and poor streets together. Use our SIMD postcode tool to check one exact street.",
    },
    {
      q: "Where do the figures on this page come from?",
      a: "Every number comes from public files from Holyrood, ONS, NHS Scotland and Police Scotland. Each row links straight to its source.",
    },
  ];
}
