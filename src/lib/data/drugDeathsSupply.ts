import { europeRates } from "./drugDeathsPlan.ts";

/**
 * Sentenced prisoners whose main crime was a drug crime, 31 January 2025: Council of Europe SPACE I 2025, Table 9.
 * People are in millions: Eurostat 1 January 2025 for Italy and Poland, NRS mid 2024 for Scotland.
 * Deaths are per million people aged 15 to 64, matching europeRates in drugDeathsPlan.ts.
 */
export const prisonCompare = [
  { name: "Italy", inPrison: 14673, people: 58.93, deaths: 6 },
  { name: "Poland", inPrison: 3213, people: 36.5, deaths: 13 },
  { name: "Scotland", inPrison: 382, people: 5.55, deaths: 246 },
] as const;

/** People in prison for drug crimes out of every 100,000 people who live there. */
export const prisonRate = (c: { inPrison: number; people: number }) => c.inPrison / (c.people * 10);

/** NRS 2025, drugs implicated in drug use deaths. One death can count under several drugs. */
export const tracedDrugs = [
  {
    name: "Cocaine", deaths: 589, source: "drugs-supply-nca",
    from: "It starts in South America. Gangs hide it in shipping containers, or drop it in the sea for small boats to pick up.",
    lately: "UK seizures went from 3.4 tonnes in 2015 to 18.5 tonnes in 2025. Cocaine still got cheaper in 2025.",
    stop: "Ports matter, but they can’t do it alone. Go after the big importers, and help more people stop using it.",
  },
  {
    name: "Heroin", deaths: 468, source: "drugs-supply-nca",
    from: "Heroin is made from poppies. Afghanistan banned growing them in 2022, but heroin has kept coming into the UK.",
    lately: "UK sellers are mixing in stronger drugs made in labs. Lots of buyers have no idea.",
    stop: "Test what police seize and warn people quickly. More people on methadone also means fewer people buying heroin.",
  },
  {
    name: "Street tablets", deaths: 300, source: "drugs-supply-shed",
    from: "Many are made to look like Valium. Gangs mix a powder and press it into tablets. Police found one press in a garden shed in Dalkeith, with enough for 1.5 million tablets.",
    lately: "These played a part in 879 deaths in 2020. By 2025 it was down to 300.",
    stop: "Go for the machine. Without a press, you can’t turn out tablets by the million.",
  },
  {
    name: "Nitazenes", deaths: 247, source: "drugs-supply-nitazenes",
    from: "They’re made in labs. In Scotland they mostly turn up mixed into heroin. Police have found two suspected labs here, one in Ayrshire and one in Midlothian.",
    lately: "China banned the whole family of drugs in July 2025. There are early signs that less is reaching Europe.",
    stop: "Find the labs. Check what comes into the country. Watch for the next drug that takes over.",
  },
] as const;

/**
 * For every 100,000 people: police officers, recorded drug crimes of any kind, and sentenced prisoners whose main crime was a drug crime.
 * Police: Eurostat crim_just_job, 2023 (France 2022, Italy 2020, Norway 2014). Drug crimes: Eurostat crim_off_cat ICCS0601, 2023.
 * Prison: Council of Europe SPACE I, 31 January 2025, over Eurostat population on 1 January 2025.
 * Scotland: Scottish Government, 16,553 officers in September 2026 and 25,344 drug crimes in 2023/24.
 */
export const enforcement: Record<string, readonly [police: number | null, crimes: number | null, prison: number | null]> = {
  "Austria": [351.41, 392.51, null],
  "Belgium": [346.54, 517.96, 21.18],
  "Bulgaria": [451.63, 88.26, 12.55],
  "Croatia": [528.01, 268.92, 6.45],
  "Cyprus": [565.91, 115.27, 19.63],
  "Czechia": [363.02, 39.97, null],
  "Denmark": [192.53, 504.56, 16.64],
  "Estonia": [268.91, 241.67, 26.57],
  "Finland": [139.45, 482.96, 9.65],
  "France": [361.25, 507.76, 11.32],
  "Germany": [316.98, 417.33, 7.64],
  "Greece": [543.72, 122.08, 14.53],
  "Hungary": [377.29, 68.64, 13.01],
  "Ireland": [334.69, 316.14, 8.47],
  "Italy": [398.9, 51.47, 24.89],
  "Latvia": [208.73, 71.69, null],
  "Lithuania": [262.31, 133.38, 28.23],
  "Luxembourg": [387.71, 473.51, 10.12],
  "Malta": [392.03, 36.9, 13.06],
  "Netherlands": [286, 76.44, 6.5],
  "Norway": [168.42, 294.15, 8.49],
  "Poland": [263.1, 183.24, 8.8],
  "Portugal": [440.18, 72.85, 16.85],
  "Romania": [266.57, 67.04, 7.7],
  "Scotland": [298, 461, 6.88],
  "Slovakia": [369.09, 25.64, 25.57],
  "Slovenia": [334.58, 61.22, 7.93],
  "Spain": [378.04, 43.74, 15.38],
  "Sweden": [218.41, 1094.55, 21.21],
  "Türkiye": [566.19, null, 146.13],
};

/** Every country with both numbers. Scotland is left out of the score, as in cluePoints, because we are testing what explains it. */
export const enforcementPoints = (test: number) => europeRates.flatMap(([country, y]) => {
  const x = enforcement[country]?.[test];
  return country !== "Scotland" && typeof x === "number" ? [{ country, x, y }] : [];
});

/**
 * Why people keep quiet about dealers, what the law or services offer today, and what we would build.
 * `tested` is true only where a trial backs the idea. Everything else is our proposal, shaped by the
 * Scottish Government study of communities living with organised crime (2018).
 */
export const quietReasons = [
  {
    say: "They’ll know it was me", tested: false,
    today: "Crimestoppers won’t ask who you are. But if you’re the only neighbour who could know, it still feels risky.",
    build: "Nobody asks for your name, and no police turn up at your door. Police have to find their own proof. They must never tell the dealer anything that could give you away. If acting now would put you in danger, they make you safe first.",
    trick: "People speak up when they feel safe. So keeping you safe comes before catching the dealer.",
  },
  {
    say: "I’m not a grass", tested: false,
    today: "Young people told researchers they’d be finished at school if anyone found out they’d told.",
    build: "Change what we ask. If someone was selling heroin to your child, you’d want a neighbour to tell you. So that’s what the posters should say. They’d also show how many people across Scotland spoke up this month, and how many dealers were stopped.",
    trick: "We copy the people around us. If you think nobody tells, you won’t either. If you know hundreds of people did, you’re just one of them.",
  },
  {
    say: "Nothing will happen", tested: false,
    today: "You can report a dealer and never find out what police did about it.",
    build: "You get a secret code to check if your report’s been read and dealt with. Police have to meet a deadline, and everyone can see when they miss one.",
    trick: "If you can see it worked last time, it feels worth doing again.",
  },
  {
    say: "They’ll come after my family", tested: false,
    today: "Researchers heard about doors being kicked in and houses set on fire.",
    build: "One phone number for anyone who’s been threatened, day or night. The same officer sticks with you. If you aren’t safe at home, you get somewhere else to live that day.",
    trick: "You can’t talk somebody out of a real fear. You have to protect them.",
  },
  {
    say: "I might be wrong", tested: false,
    today: "You might see people at a door all night and still not be sure what’s going on.",
    build: "Just say what you saw and when. It’s up to police to check it. One report on its own should never be enough to kick in a door, because some people will lie to get at a neighbour.",
    trick: "“Tell us what you saw” is a lot easier than “tell us who’s guilty”.",
  },
  {
    say: "I don’t trust the police", tested: true,
    today: "Fewer than half of adults here, 43 in every 100, are confident their local police can prevent crime.",
    build: "Give each area the same officers, and get them out saying hello when nothing’s wrong. Somebody outside the police then picks reports at random and checks they were dealt with.",
    trick: "In an American trial, one friendly visit from an officer made people trust police more. They still did three weeks later.",
  },
] as const;

/** The follow up we propose for a report of dealing. The days are our own proposal, not a police target. */
export const reportSteps = [
  { day: "Today", code: "We’ve got it", next: "You tap a few answers on your phone, or phone up. It takes about a minute. You don’t give your name. You get a secret code to keep. Nobody texts, emails or phones you back." },
  { day: "Within 2 days", code: "An officer has read it", next: "Every report is checked for danger straight away. If a child’s at risk or someone’s been threatened, police act now. An officer has to read all the others within two days." },
  { day: "Within 14 days", code: "We’ve checked it", next: "Police look for other reports about the same place and go and see for themselves. The more people who speak up, the harder it is to pin it on one of them." },
  { day: "Within 28 days", code: "We’ve made a decision", next: "Police have to choose. They act, they keep watching, or they stop and write down why. If they miss the deadline, a senior officer from another area takes over. If they keep watching, someone senior has to check every month why the dealing hasn’t stopped." },
  { day: "Every 3 months", code: "See the results", next: "Everyone gets to see the numbers. How many reports came in? How many dealers were charged? How many reports were closed without doing anything? How many deadlines were missed? How many places were still selling three months later? They’d never show a street, or an area so small you could guess who spoke up." },
] as const;
