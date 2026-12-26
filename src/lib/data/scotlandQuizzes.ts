import { quiz as poverty, type QuizQuestion } from "./quiz.ts";

const sources = {
  nhs: ["See the NHS figures", "/nhs-scotland-waiting-times"],
  flights: ["See the London travel claims", "/blog/scottish-mps-flights-climate-expenses"],
  flats: ["See the housing claims", "/blog/msp-edinburgh-flats-commuter-belt"],
  papers: ["See the Holyrood claims", "/blog/msp-expenses-scotland-investigation"],
  rents: ["Compare the rent figures", "/blog/scotland-rent-gap-investigation"],
  census: ["Scotland’s Census", "https://www.scotlandscensus.gov.uk/2022-reports/scotlands-census-2022-rounded-population-estimates/"],
  language: ["Census language figures", "https://www.scotlandscensus.gov.uk/2022-reports/scotland-s-census-2022-ethnic-group-national-identity-language-and-religion/"],
  msp: ["Scottish Parliament", "https://www.parliament.scot/msps/about-msps"],
  powers: ["Scottish Parliament", "https://www.parliament.scot/about/how-parliament-works/devolved-and-reserved-powers"],
  pay: ["UK Government", "https://www.gov.uk/government/news/national-living-wage-increases-to-1271-per-hour"],
  tax: ["Scottish Government", "https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/pages/2026-to-2027/"],
  rates: ["Ofgem", "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges"],
  cap: ["Ofgem", "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-and-standing-charges-explained"],
  power: ["Energy Saving Trust", "https://energysavingtrust.org.uk/energy-jargon-buster?loc=scotland"],
  bands: ["Scottish Government", "https://www.gov.scot/publications/consultation-future-council-tax-scotland/pages/1/"],
  councils: ["Scottish Government", "https://www.gov.scot/policies/local-government/"],
  discount: ["Scottish Government", "https://www.gov.scot/publications/foi-202500459752/"],
  water: ["Scottish Water","https://www.scottishwater.co.uk/your-home/your-charges/your-charges-2026-2027/unmetered-charges-2026-2027"],
} as const;

type QuestionInput = [
  id: string, question: string, choices: [string,string,string],
  correct: 0|1|2, headline: string, reveal: string, source: keyof typeof sources
];
function questions(tag:string, items:QuestionInput[]):QuizQuestion[] {
  return items.map(([id,question,options,answer,headline,reveal,source])=>({
    id,tag,question,options,answer,headline,reveal,href:sources[source][1],hrefLabel:sources[source][0],
  }));
}

export type Topic = {
  id:string; title:string; image:string; intro:string; questions:QuizQuestion[];
};

export const topics: Topic[] = [
  {
    id:"scotland", title:"Scotland in numbers", image:"glasgow-everyday-street",
    intro:"People, places and languages",
    questions:questions("Scotland",[
      ["population","Roughly how many people lived in Scotland at the 2022 census?",["4.4 million","5.4 million","6.4 million"],1,"5.4 million","The first census estimate was 5,436,600 people. That was a record for Scotland.","census"],
      ["older","Which group was bigger in Scotland in 2022?",["People aged 65 and over","Children under 15","They were the same size"],0,"People aged 65 and over","There were more people aged 65 and over than children under 15. The older group had grown since 2011.","census"],
      ["gaelic","How many people aged three and over reported some Gaelic skills in 2022?",["1 in 10","1 in 20","1 in 40"],2,"1 in 40","That’s 2.5%. The census counted people who could understand, speak, read or write Gaelic.","language"],
      ["growth","How much did Scotland’s population grow between the 2011 and 2022 censuses?",["About 14,000","About 141,000","About 410,000"],1,"About 141,000","The first results showed a rise of 2.7%, slower than in the previous decade.","census"],
      ["young","Which council area had the smallest share of people aged 65 and over in 2022?",["Glasgow City","Highland","Argyll and Bute"],0,"Glasgow City","In Glasgow, 14 in every 100 people were aged 65 or over.","census"],
      ["older-area","Where was the share of people aged 65 and over highest in 2022?",["Dundee City","City of Edinburgh","Argyll and Bute"],2,"Argyll and Bute","Just over a quarter of people there were aged 65 or over, almost double Glasgow’s share.","census"],
    ]),
  },
  {
    id:"pay",title:"Pay and tax",image:"minimum-wage-take-home-scotland",
    intro:"From your hourly rate to take-home pay",
    questions:questions("Pay",[
      ["hourly","What’s the UK minimum hourly rate for most workers aged 21 or over from April 2026?",["£12.71","£12.21","£13.45"],0,"£12.71 an hour","The National Living Wage rose by 50p an hour. That’s £18.75 more before tax for a 37½-hour week.","pay"],
      ["under21","What’s the minimum hourly rate for a 19-year-old who isn’t an apprentice from April 2026?",["£8.00","£12.71","£10.85"],2,"£10.85 an hour","The rate for 18 to 20 year olds rose by 85p an hour in April 2026.","pay"],
      ["weekly","You work 20 paid hours at £12.71 an hour. What’s your pay before tax?",["£241.20","£254.20","£264.20"],1,"£254.20","Multiply £12.71 by 20. This is your gross pay, before anything comes off.","pay"],
      ["allowance","What’s the standard tax-free personal allowance for 2026/27?",["£10,570","£12,570","£15,570"],1,"£12,570","With the full allowance, the first £12,570 of your yearly income is free of income tax.","tax"],
      ["starter","What’s Scotland’s first income tax rate on wages above the standard allowance in 2026/27?",["19%","20%","21%"],0,"19%","The starter rate applies to the slice of pay from £12,571 to £16,537 if you get the standard allowance.","tax"],
      ["bands","How many different Scottish income tax rates apply to wages in 2026/27?",["Three","Five","Six"],2,"Six rates","The rates are 19%, 20%, 21%, 42%, 45% and 48%. Each applies only to the part of your pay in that band.","tax"],
    ]),
  },
  {
    id:"politics",title:"Who runs Scotland?",image:"msp-edinburgh-flats-holyrood",
    intro:"Holyrood, Westminster and your vote",
    questions:questions("Politics",[
      ["representation","How many MSPs represent your address?",["One","Two","Eight"],2,"Eight MSPs","One represents your constituency. Seven more represent your region. You can contact any of them.","msp"],
      ["ballots","How many votes do you get in a Scottish Parliament election?",["Two","One","Three"],0,"Two votes","You pick a constituency candidate and make a separate regional choice.","msp"],
      ["seats","How many seats are there in the Scottish Parliament?",["73","129","150"],1,"129 seats","There are 73 constituency seats and 56 regional seats.","msp"],
      ["defence","Which of these is a UK Parliament responsibility?",["Schools","The NHS in Scotland","Defence"],2,"Defence","Defence is decided at UK level. Health and education in Scotland are devolved to Holyrood.","powers"],
      ["first-minister","Who votes to nominate Scotland’s First Minister?",["MSPs","Scottish MPs at Westminster","Council leaders"],0,"MSPs","MSPs vote for one of their own members. The public elects MSPs at the Scottish Parliament election.","msp"],
      ["bins","Who organises the bin collections on your street?",["Your local MP","Your council","The Scottish Parliament"],1,"Your council","Councils also run local services such as libraries and schools.","councils"],
    ]),
  },
  {
    id:"energy",title:"Energy bills",image:"energy-price-cap-scotland",
    intro:"What your meter and bill really mean",
    questions:questions("Energy",[
      ["cap","If you’re on a capped tariff, can your annual bill still go above the headline price cap figure?",["Only if you move home","Yes","No"],1,"Yes","The headline figure uses a typical level of energy use. If you use more, you can pay more.","cap"],
      ["charge","You switch everything off for a week. Which charge can still appear on your bill?",["An extra winter fee","A usage charge","The daily standing charge"],2,"The standing charge","On a tariff with a standing charge, you pay it every day, even on days you use no energy.","rates"],
      ["kwh","What does kWh stand for on your bill?",["Kilowatt-hour","Kilowatts per house","Kilowatt heat"],0,"Kilowatt-hour","A kWh is a unit of energy. A 1,000 watt appliance running at full power for one hour uses 1 kWh.","power"],
      ["heater","A 2 kW heater runs at full power for 30 minutes. How much electricity does it use?",["0.5 kWh","1 kWh","2 kWh"],1,"1 kWh","Two kilowatts multiplied by half an hour gives one kilowatt-hour.","power"],
      ["example","At 25p a unit, how much does 4 kWh of electricity cost before the standing charge?",["£1","£2","£4"],0,"£1","Four units at 25p each cost 100p. You can use the same sum with the rate on your own bill.","rates"],
      ["region","Why might the same amount of electricity cost more in a different part of Scotland?",["The age of the house","The number of people in it","Rates can vary by region"],2,"Regional rates","Your region and the way you pay can both affect the unit rate and standing charge.","rates"],
    ]),
  },
  {
    id:"council-tax",title:"Council tax and water",image:"guide-water-rates-scotland",
    intro:"What makes up your council bill",
    questions:questions("Council tax",[
      ["valuation","Which year’s house prices are used to set council tax bands in Scotland?",["1991","2001","The current year"],0,"1991","The key date is 1 April 1991. Even a newer home is valued as if it had been sold then.","bands"],
      ["local-authorities","How many councils are there in Scotland?",["24","32","40"],1,"32 councils","Scotland has had 32 local authorities since 1996.","councils"],
      ["band-count","How many Scottish council tax bands are there?",["Six","Seven","Eight"],2,"Eight bands","They run from A to H. You’ll find your band on your council tax bill.","bands"],
      ["discount","You’re the only adult living in your home. What’s the usual single person council tax discount?",["10%","25%","50%"],1,"25%","That’s a quarter off the council tax part of the bill. Apply through your council.","discount"],
      ["band-d","What do water and waste water cost together for an unmetered Band D home in 2026/27, before discounts?",["About £300","About £435","About £652"],2,"£652.32","The charge is £301.95 for water and £350.37 for waste water. The council collects both.","water"],
      ["water-band","What sets the standard water charge for an unmetered home in Scotland?",["Its council tax band","How many taps it has","The number of bedrooms"],0,"The council tax band","Scottish Water publishes a charge for each band. A metered home is billed differently.","water"],
    ]),
  },
  {
    id:"nhs", title:"NHS Scotland", image:"scotland-ae-waiting-times",
    intro:"A&E, waiting lists and operations",
    questions:questions("NHS",[
      ["ae-volume","How many A&E visits did Scotland record in the year to September 2026?",["About 700,000","About 1.7 million","About 3.7 million"],1,"1.7 million visits","There were 1,694,140 attendances. Someone who went twice counts twice.","nhs"],
      ["ae-standard","What share of A&E visits should end in admission, transfer or discharge within four hours?",["80%","90%","95%"],2,"95%","The national standard is 95 in every 100 A&E visits.","nhs"],
      ["ae-time","How many A&E visits lasted over 12 hours in the year to September 2026?",["About 92,000","About 9,200","About 920"],0,"91,717 visits","Across Scotland that was about 251 visits a day.","nhs"],
      ["wait-count","Can one person appear more than once in NHS waiting list figures?",["No","Yes","Only after a cancellation"],1,"Yes","Someone can be waiting for more than one kind of care. Counting waits and counting people give different totals.","nhs"],
      ["ops","How many planned operations were cancelled in Scotland in the year to September 2026?",["About 2,700","About 7,300","About 27,400"],2,"27,377 operations","The total includes cancellations by patients and hospitals, as well as those for clinical reasons.","nhs"],
      ["wait-year","At the end of October 2026, how many waits for planned inpatient or outpatient care were over a year?",["About 26,600","About 2,600","About 66,000"],0,"26,607 waits","That includes 11,779 outpatient waits and 14,828 inpatient waits. Some people had more than one wait.","nhs"],
    ]),
  },
  {
    id:"expenses", title:"MP and MSP expenses", image:"mp-expenses-scotland-hub",
    intro:"What the receipts show",
    questions:questions("Expenses",[
      ["air","How much did the 55 Scottish MPs we checked claim for flights to London in 2025/26?",["£150,000","£480,000","£868,000"],2,"£868,378","That covers London flights for the 55 MPs in our comparison. The same group claimed £150,170 for trains.","flights"],
      ["air-share","For every £100 those MPs claimed for London planes and trains, how much went on flights?",["About £85","About £50","About £30"],0,"About £85","Flights accounted for 85% of those travel costs in 2025/26.","flights"],
      ["rent-msp","How many MSPs claimed rent for flats in Edinburgh in 2024/25?",["16","36","76"],1,"36 MSPs","The total comes from the Scottish Parliament’s published rent claims for that year.","flats"],
      ["flat-cost","What did those Edinburgh flats cost in 2024/25, including council tax and bills?",["About £624,000","About £224,000","About £1.2 million"],0,"£623,696","That covers rent and household bills for the flats. It excludes MSP salaries.","flats"],
      ["papers","How much did MSPs claim for papers and magazines in 2024/25?",["About £3,600","About £13,000","About £36,000"],2,"£35,987","That was the amount for one financial year. Our investigation also looked at claims over several years.","papers"],
      ["papers-total","What was the total for MSP newspapers and magazines from May 2021 to June 2025?",["About £74,000","About £128,000","About £328,000"],1,"£127,627","That figure adds up the published claims across the whole period.","papers"],
    ]),
  },
  {
    id:"housing", title:"Housing and rent", image:"edinburgh-rental-listings",
    intro:"What a home costs across Scotland",
    questions:questions("Housing",[
      ["rent-regions","How many rental areas does Scotland use to set local rent limits for benefits?",["18","32","57"],0,"18 rental areas","Rental areas can cross council boundaries. Dundee and Angus share one, for example.","rents"],
      ["rent-top","Which area had the highest average two-bedroom private rent in the year to September 2026?",["Greater Glasgow","Lothian","Fife"],1,"Lothian","The average was £1,337.76 a month. Lothian includes Edinburgh.","rents"],
      ["rent-fife","What was the average monthly rent for a two-bedroom home in Fife in the year to September 2026?",["£590","£754","£886"],2,"£885.65","The recorded average was about £131 more than a year earlier. The mix of rents used in the survey also changed.","rents"],
      ["rent-gap","If rent is £1,150 a month and the rent limit used for benefits is £970, what’s the monthly gap?",["£180","£80","£280"],0,"£180 a month","That’s £2,160 over a year. These figures come from the cheaper end of the two-bedroom market in Lothian.","rents"],
      ["rent-ayr","How much was the average monthly two-bedroom private rent in the Ayrshires in the year to September 2026?",["£421","£821","£621"],2,"£621 a month","The recorded average was £621.13, compared with £1,118.77 in Greater Glasgow.","rents"],
      ["rent-gla","In Greater Glasgow, how far above the local rent limit was the average two-bedroom rent in our 2026 comparison?",["About £69","About £269","About £569"],1,"£268.77 a month","The average rent was £1,118.77 and the monthly limit we used was £850. The limit is only one part of a benefit calculation.","rents"],
    ]),
  },
  {id:"poverty", title:"Poverty in Scotland",image:"scotland-working-family",intro:"Work, family budgets and the poverty line",questions:poverty},
];

export const mixed = {id:"mixed",title:"The mixed round",image:"guide-minimum-wage-in-edinburgh-scotland",intro:"Six questions from six topics"};
export function topicPath(id:string, round=0) {
  if (id==="poverty") return "/poverty-in-scotland-quiz";
  return "/quiz?topic="+id+(id==="mixed" && round ? "&round="+round : "");
}
export function mixedQuestions(round:number) {
  return Array.from({length:6},(_,i)=>{
    const index=(round+i)%topics.length;
    const bank=topics[index].questions;
    return bank[(i+2*index)%bank.length];
  });
}
