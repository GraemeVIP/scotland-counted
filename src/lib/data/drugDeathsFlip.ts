/**
 * People serving a sentence whose main crime was a drug crime, 31 January 2025 (Council of Europe SPACE I 2025, Table 9),
 * and drug induced deaths of people aged 15 to 64 in the latest year (EUDA figures in NRS extra tables 2025, Table 2X).
 * Austria and Latvia are in the notes to Table 9. Czechia is the Czech Prison Service yearbook 2024, page 129: crimes of making or
 * handling drugs among people serving time on 31 December 2024. Belgium, Bulgaria, Czechia, Latvia and Türkiye can count one person
 * more than once, which makes their prison number too high. It would have to be several times too high to change the finding.
 * Scotland's 382 leaves out 265 prisoners whose crime was missing. Even if every one was a drug crime it would be 647.
 */
export const flipCountries: readonly (readonly [country: string, inPrison: number, deaths: number])[] = [
  ["Scotland", 382, 879], ["Austria", 1270, 255], ["Czechia", 2409, 68], ["Latvia", 930, 77], ["Belgium", 2517, 157], ["Bulgaria", 808, 48], ["Croatia", 250, 68], ["Cyprus", 193, 8],
  ["Denmark", 997, 145], ["Estonia", 364, 98], ["Finland", 544, 238], ["France", 7800, 705], ["Germany", 6389, 1861],
  ["Greece", 1507, 221], ["Hungary", 1241, 21], ["Ireland", 461, 262], ["Italy", 14673, 226], ["Lithuania", 816, 79],
  ["Luxembourg", 69, 12], ["Malta", 75, 11], ["Netherlands", 1172, 325], ["Norway", 475, 270], ["Poland", 3213, 298],
  ["Portugal", 1919, 101], ["Romania", 1467, 37], ["Slovakia", 1386, 39], ["Slovenia", 169, 78], ["Spain", 7556, 1270],
  ["Sweden", 2246, 364], ["Türkiye", 125179, 422],
];

/** Countries that count prisoners by a different rule in SPACE I, so their row gets a star. */
export const countsDifferently: readonly string[] = ["Belgium", "Bulgaria", "Czechia", "Latvia", "Türkiye"];

/** Deaths in a year for every 10 people serving time for drug crimes, highest first. */
export const flipRanked = flipCountries.map(([country, inPrison, deaths]) => ({ country, inPrison, deaths, perTen: (10 * deaths) / inPrison }))
  .sort((a, b) => b.perTen - a.perTen);

/**
 * Scotland: people locked up with dealing or making drugs as their main crime (Criminal Proceedings 2023-24, Table 9a, April to March)
 * and drug use deaths in the calendar year each court year starts in (NRS 2025, Table 1).
 */
export const jailedAndDied: readonly (readonly [court: string, year: number, jailed: number, died: number])[] = [
  ["2014/15", 2014, 752, 614], ["2015/16", 2015, 780, 706], ["2016/17", 2016, 786, 868], ["2017/18", 2017, 687, 934],
  ["2018/19", 2018, 666, 1187], ["2019/20", 2019, 588, 1280], ["2020/21", 2020, 260, 1339], ["2021/22", 2021, 355, 1330],
  ["2022/23", 2022, 393, 1051], ["2023/24", 2023, 420, 1172],
];

/**
 * Dealing cases. Share of people found guilty who got a prison sentence that was not suspended, and people found guilty
 * for every 100,000. European Sourcebook 7th edition, Tables 3.2.3.21 and 3.2.2.21, 2020. Scotland is Criminal Proceedings 2023-24.
 * Size is prison sentences for every 100,000 people, from Table 3.2.5.21. Portugal and Romania have none. Scotland’s is 28.4% of 26.9.
 * Denmark’s guilty rate (3.2) is from Table 3.2.3.21, matching the other countries. These separate tables count differently, so the
 * three views do not multiply together cleanly.
 */
export const dealerCourts = [
  { name: "Denmark", jailed: 92.8, guilty: 3.2, size: 2.9 }, { name: "Poland", jailed: 49.9, guilty: 4.4, size: 2.2 }, { name: "Romania", jailed: 47.5, guilty: 2.9, size: null },
  { name: "Croatia", jailed: 44.4, guilty: 14.9, size: 6.6 }, { name: "Sweden", jailed: 41.1, guilty: 25, size: 7.0 }, { name: "Portugal", jailed: 37.9, guilty: 20.9, size: null },
  { name: "Czechia", jailed: 28.5, guilty: 21.1, size: 6.0 }, { name: "Scotland", jailed: 28.4, guilty: 26.9, size: 7.6 }, { name: "Finland", jailed: 15.9, guilty: 84.1, size: 13.3 },
] as const;

/**
 * Times each word is in motion S7M-01766 as amended and agreed on 29 October 2026 (76 for, 24 against, 14 abstained).
 * The agreed text is 391 words. "Police" doesn't count "policy", which is in it once.
 */
export const motionWords = [
  { word: "Health", times: 4 }, { word: "Families", times: 4 }, { word: "Rehab", times: 3 }, { word: "Recovery", times: 3 },
  { word: "Dealers", times: 0 }, { word: "Gangs", times: 0 }, { word: "Police", times: 0 }, { word: "Courts", times: 0 }, { word: "Prison", times: 0 },
] as const;

/** Key votes on motion S7M-01766 and its amendments on 29 October 2026. */
export const holyroodVotes = [
  {
    what: "Labour amendment: add “tackling the drug gangs”",
    catchNote: "Also blamed the SNP for over 7,000 deaths and proposed taking supermarket alcohol profits for rehab.",
    yes: "Labour (13), Lib Dems (9)",
    no: "SNP (53), Greens (14), Reform UK (14), Conservatives (9), Independent (1)",
    abstained: "None",
    outcome: "Voted down, 91 to 22",
    source: "drugs-flip-labour",
  },
  {
    what: "Conservative amendment: add “a strong justice response” and targets",
    catchNote: "Also criticised the SNP record, pushed a legal right to recovery and asked for a methadone review.",
    yes: "Reform UK (14), Conservatives (9), Lib Dems (9), Independent (1)",
    no: "SNP (53), Greens (14)",
    abstained: "Labour (14)",
    outcome: "Voted down, 67 to 33",
    source: "drugs-flip-con",
  },
  {
    what: "Green amendment: roll out more safe consumption rooms",
    catchNote: "Backed spreading Glasgow’s Thistle model to other councils on thin early numbers, with no proof yet that it cuts city deaths.",
    yes: "SNP (53), Greens (14), Lib Dems (9)",
    no: "Reform UK (14), Conservatives (9), Independent (1)",
    abstained: "Labour (14)",
    outcome: "Passed, 76 to 24",
    source: "drugs-flip-green",
  },
  {
    what: "Final motion: use “every lever available”",
    catchNote: "Mentions dealers, gangs, police, courts and prison zero times.",
    yes: "SNP (53), Greens (14), Lib Dems (9)",
    no: "Reform UK (14), Conservatives (9), Independent (1)",
    abstained: "Labour (14)",
    outcome: "Passed, 76 to 24",
    source: "drugs-flip-motion",
  },
] as const;

/** Every MSP who voted on the final amended motion S7M-01766 on 29 October 2026. */
export const finalVoteByParty = [
  {
    party: "SNP",
    vote: "53 for",
    names: "George Adam, Karen Adam, Clare Adamson, Heather Anderson, Tom Arthur, David Barratt, Dawn Black, Gary Bouse, Alan Brown, Siobhian Brown, Kate Campbell, Michelle Campbell, Angela Constance, Martyn Day, Bob Doris, Jackie Dunbar, Jim Fairlie, Stephen Flynn, Stephen Gethins, Zen Ghani, Patricia Gibson, Jenny Gilruth, Hannah Mary Goodlad, Neil Gray, Katie Hagmann, Clare Haughey, Jamie Hepburn, Alex Kerr, Calum Kerr, Simita Kumar, David Linden, Fulton MacGregor, Ben Macpherson, Gillian Martin, Màiri McAllan, Ivan McKee, Paul McLennan, Stuart McMillan, Marie McNair, Lloyd Melville, Colm Merrick, Jack Middleton, Jenni Minto, Laura Mitchell, Kirsten Oswald, Emma Roddick, Alyn Smith, Shirley-Anne Somerville, Pauline Stafford, Collette Stevenson, Alison Thewliss, Maree Todd, David Torrance.",
  },
  {
    party: "Scottish Greens",
    vote: "14 for",
    names: "Holly Bruce, Ariane Burgess, Maggie Chapman, Iris Duane, Ross Greer, Patrick Harvie, Kayleigh Kinross-O’Neill, Kristopher Leask, Gillian Mackay, Q Manivannan, Cara McKee, Laura Moodie, Mark Ruskell, Lorna Slater.",
  },
  {
    party: "Scottish Liberal Democrats",
    vote: "9 for",
    names: "Yi-pei Chou Turvey, Alex Cole-Hamilton, Sanne Dijkstra-Downie, Duncan Dunlop, David Green, Adam Harley, Morven-May MacCallum, Liam McArthur, Willie Rennie.",
  },
  {
    party: "Scottish Labour",
    vote: "14 abstained",
    names: "Irshad Ahmed, Jackie Baillie, Claire Baker, Neil Bibby, Katy Clark, Joe Fagan, Mark Griffin, Joe Long, Donald MacKinnon, Pauline McNeill, Carol Mochan, Katherine Sangster, Paul Sweeney, Jenny Young.",
  },
  {
    party: "Reform UK",
    vote: "14 against",
    names: "Senga Beresford, Victor Currie, Thomas Kerr, David Kirkwood, Jamie Langan, Amanda Lindsay, Julie MacDougall, Duncan Massey, Helen McDade, Malcolm Offord, Angela Ross, Kim Schmulian, Graham Simpson, Mark Simpson.",
  },
  {
    party: "Scottish Conservatives",
    vote: "9 against",
    names: "James Adams, Miles Briggs, Alexander Burnett, Finlay Carson, Tim Eagle, Murdo Fraser, Craig Hoy, Liam Kerr, Stephen Kerr.",
  },
  {
    party: "Independent",
    vote: "1 against",
    names: "Amanda Bland.",
  },
] as const;

export const letters = {
  msp: `Dear [their name],

On 29 October 2026, MSPs agreed to use “every lever available” to save lives from drugs and alcohol. What they agreed doesn’t mention dealers, gangs, police, courts or prison once.

Scotland Counted checked 30 countries. Scotland is the only one where drugs kill more people in a year than are in prison for drug crimes.

There’s a problem with drug treatment as well. Scotland’s test for keeping people in treatment only counts the ones who are still there. A drug team could lose every new patient and score 100 out of 100.

Please ask the Scottish Government these four questions for me.

1. In 2014/15, 40 out of every 100 people found guilty of dealing were sent to prison. By 2023/24 it was 28. Why?

2. Crimestoppers got 15,000 reports about making and supplying drugs in Scotland in 2024/25. How many led to a search or an arrest?

3. Will the government make a 28 day rule the law? Police would have to look into every report of dealing and decide what to do within 28 days. Everyone could see if they did.

4. Will the government change that test, so it counts the people who stop coming? How many stopped last year, and how many were found?

Please tell me what they say.

[Your name and postcode]`,
  mp: `Dear [their name],

Scotland Counted checked 30 countries. Scotland is the only one where drugs kill more people in a year than are in prison for drug crimes.

Please ask the Home Secretary these two questions for me.

1. Parliament passed a law in 2025 to stop gangs having machines that make tablets. That part still hasn’t started. Is there a date for it?

2. How much heroin and cocaine do you think gets into the UK without being caught, and is it going up or down?

Please tell me what they say.

[Your name and postcode]`,
  local: `Dear [their name],

I’d like to know what help people in our area get after an overdose. Please find out the answers to these three questions for me.

1. After an overdose here, how many people get seen in three days?

2. Who makes sure people here get help after an overdose?

3. Will you ask the government for a goal to cut drug deaths, with a date on it?

Please tell me what they say.

[Your name and postcode]`,
} as const;
