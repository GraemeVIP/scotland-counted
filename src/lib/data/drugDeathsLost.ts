/**
 * Scotland's score for keeping people in drug treatment (MAT standard 5), and what more treatment might save.
 *
 * Score: people in treatment six months or more, as a share of everyone in treatment on one day. The benchmark is 75%.
 * The example starts with 86 long stayers and 14 newer people, because the real share in February 2026 was 86.2%.
 */
export const passMark = 75;
export const teams = [
  { id: "stay", label: "Everyone stays", long: 86, newer: 14, gone: 0, text: "86 of the 100 people have been here for six months or more." },
  { id: "drop", label: "All 14 new people drop out", long: 86, newer: 0, gone: 14, text: "Full marks. All 14 new patients have dropped out. The score doesn’t count a single one of them." },
  { id: "more", label: "Everyone stays and 20 more start", long: 86, newer: 34, gone: 0, text: "This team lost nobody and helped 20 more people. It gets the worst score." },
] as const;

export const score = (t: { long: number; newer: number }) => Math.round((100 * t.long) / (t.long + t.newer));

/**
 * Overdose deaths were 12.7 for every 1,000 person years out of methadone treatment and 2.6 in it (Sordo and others, BMJ 2017).
 * That is about 10 fewer for every 1,000 people on treatment for a year. It shows the scale. It isn't a forecast for Scotland.
 */
export const fewerPerThousandYears = Math.round(12.7 - 2.6);
export const fewerDeaths = (people: number, months: number) => Math.round((people * months * fewerPerThousandYears) / 12_000);

/** Ministers' target for 2024, less the number in the year to June 2026, rounded to the nearest 100. */
export const promiseGap = Math.round((32_000 - 26_308) / 100) * 100;

export const impact = [
  { change: "Find people who drop out of treatment", get: "21 more people back in every 100", why: "That’s what happened in Philadelphia. We don’t know how long they stayed, so we can’t turn it into lives yet.", kind: "reach" },
  { change: "Keep more people on their medicine", get: "About 10 fewer overdose deaths for every 1,000 people", why: "That’s if they stay on it for a whole extra year. It comes from studies of methadone in several countries, so it could be less here.", kind: "lives" },
  { change: "What if another 5,700 people got methadone?", get: "About 57 fewer overdose deaths", why: "That’s how many people short we are of the 32,000 ministers promised. They’d each need a full year of treatment. At six months each, it’s about 29.", kind: "lives" },
  { change: "Visit people after an overdose", get: "We can’t say how many lives", why: "At least 148 people who died in 2022 had survived an overdose in their last six months. They’re who we’d be trying to reach.", kind: "reach" },
  { change: "No gaps when you leave prison", get: "We can’t say how many lives", why: "In 2022, 44 of the people who died had been in prison in their last six months. In England, people who left on their medicine were far less likely to die in the first four weeks.", kind: "reach" },
  { change: "The 28 day rule", get: "Every report police get has a decision in 28 days", why: "Nobody has tested if this cuts drug deaths, so we won’t make up a number.", kind: "reach" },
  { change: "Jail as big a share of dealers as in 2014/15", get: "About 165 more prison sentences a year", why: "That’s using the 1,479 people found guilty in 2023/24. We tested prison and deaths across Europe, and there was no clear link.", kind: "reach" },
  { change: "200 more NHS rehab places a year", get: "About 70 more people finish rehab", why: "That’s if people leave as often as they do now. Nobody has proved how many lives rehab saves.", kind: "reach" },
  { change: "Help 300 families early", get: "It’ll take years to know", why: "The children are still growing up. We’d check how they’re doing after a year, then keep checking.", kind: "reach" },
] as const;
