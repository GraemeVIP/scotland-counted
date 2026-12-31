/**
 * Official NHS Scotland performance, waiting times, buried metrics and patient
 * rights data.
 *
 * Public Health Scotland open data. Rolling totals use complete monthly
 * files. Cancer by health board uses the board providing treatment.
 *
 * Periods covered:
 * - A&E Activity & Waiting Times: Nov 2025 to Oct 2026 (12 months, AttendanceCategory = All)
 * - Stage of Treatment Waiting Times: snapshot as at 31 Oct 2026
 * - Waitlist Removals: Oct 2025 to Sep 2026 (4 quarters)
 * - Delayed Discharges: Nov 2025 to Oct 2026 (12 months; daily beds as at Oct 2026)
 * - Cancer Waiting Times: Oct 2025 to Sep 2026 (national and by cancer type)
 * - Health board explorer cancer figures: Oct 2025 to Sep 2026
 * - Cancelled Planned Operations: Nov 2025 to Oct 2026 (12 months)
 * - Diagnostic Scans & Endoscopy: snapshot as at 31 Oct 2026
 */

export type HealthBoardRecord = {
  code: string;
  slug: string;
  name: string;
  shortName: string;
  complaintsUrl: string;
  aeAttendances12m: number;
  aeWithin4hPct: number;
  aeType1Within4hPct: number | null;
  aeOver8h12m: number;
  aeOver12h12m: number;
  inpatientWaiting: number;
  inpatientOver12w: number;
  inpatientOver12wPct: number;
  inpatientOver52w: number;
  outpatientWaiting: number;
  outpatientOver12w: number;
  outpatientOver52w: number;
  cancer62Pct: number | null;
  cancer62Eligible: number;
  delayedBedDays12m: number;
  delayedBedsDaily: number;
  opsCancelledCapacity12m: number;
  opsCancelledTotal12m: number;
};

export type HospitalAeRecord = {
  code: string;
  name: string;
  board: string;
  attendances: number;
  within4hPct: number;
  over4h: number;
  over8h: number;
  over12h: number;
};

export type CancerTypeRecord = {
  type: string;
  eligible: number;
  within62: number;
  pct: number;
};

export const NHS_PERIODS = {
  ae12m: "November 2025 to October 2026",
  sotLatest: "31 October 2026",
  removals4q: "October 2025 to September 2026",
  delayedDischarges12m: "November 2025 to October 2026",
  delayedDischargesLatest: "October 2026",
  cancer4q: "October 2025 to September 2026",
  boardCancer4q: "October 2025 to September 2026",
  cancelledOps12m: "November 2025 to October 2026",
  diagnosticsLatest: "31 October 2026",
} as const;

export const NHS_PAGES_UPDATED = { iso: "2026-12-31", label: "31 December 2026" } as const;

export const NHS_TRACKER_UPDATED = { iso: "2026-12-31", label: "31 December 2026" } as const;

export const PLANNED_CARE_DEPRIVATION = {
  snapshot: "30 September 2026",
  source: "https://publichealthscotland.scot/publications/planned-care-in-scotland-waiting-times-and-inequalities/planned-care-in-scotland-waiting-times-and-inequalities-15-december-2026/",
  // Ongoing waits over 52 weeks per 100,000 residents, not per 100,000 referrals.
  rows: [
    { stage: "First consultant-led outpatient appointment", most: 138, least: 264 },
    { stage: "Inpatient or day-case treatment", most: 290, least: 248 },
  ],
  treatmentPreviousYear: { most: 667, least: 477 },
} as const;

export const NHS_SCOTLAND_SUMMARY = {
  ae: {
    attendances12m: 1_702_013,
    within4h12m: 1_134_242,
    over4h12m: 567_771,
    over8h12m: 210_652,
    over12h12m: 93_835,
    within4hPct: 66.6,
    type1Within4hPct: 62.7,
    type1Over12h12m: 90_996,
    targetPct: 95.0,
    dailyOver12h: 257,
  },
  waitingLists: {
    totalOngoing: 669_008,
    estimatedIndividuals: 592_106,
    outpatientOngoing: 513_693,
    outpatientOver12w: 266_916,
    outpatientOver52w: 11_779,
    outpatientOver104w: 1_040,
    outpatientOver156w: 119,
    outpatientMedianDays: 88,
    inpatientOngoing: 155_315,
    inpatientOver12w: 96_339,
    inpatientOver12wPct: 62.0,
    inpatientOver52w: 14_828,
    inpatientOver104w: 1_442,
    inpatientOver156w: 437,
    inpatientMedianDays: 129,
    totalOver52w: 26_607,
    totalOver104w: 2_482,
    totalOver156w: 556,
  },
  removalsWithoutTreatment: {
    totalRemovedWithoutTreatment: 585_953,
    outpatientRemovals: 1_848_878,
    outpatientAttended: 1_340_290,
    outpatientSentBackToGp: 182_000,
    outpatientNoLongerRequired: 148_927,
    outpatientOtherReasons: 152_627,
    inpatientRemovals: 359_676,
    inpatientAttended: 282_311,
    inpatientSentBackToGp: 9_538,
    inpatientNoLongerRequired: 38_343,
    inpatientOtherReasons: 22_832,
  },
  delayedDischarges: {
    bedDaysLost12m: 714_383,
    averageDailyBedsBlocked: 1_961,
  },
  cancer: {
    standard62Eligible: 18_865,
    standard62TreatedWithin: 13_737,
    standard62Missed: 5_128,
    standard62Pct: 72.8,
    standard62TargetPct: 95.0,
    standard31Eligible: 29_224,
    standard31TreatedWithin: 27_696,
    standard31Pct: 94.8,
    standard31TargetPct: 95.0,
  },
  cancelledOps: {
    totalScheduled12m: 308_053,
    totalCancelled12m: 27_105,
    cancelledByHospitalCapacity12m: 7_000,
    cancelledClinical12m: 9_777,
    cancelledByPatient12m: 9_261,
    dailyHospitalCapacityCancellations: 19,
  },
  diagnostics: {
    imagingTotal: 86_974,
    imagingOver6w: 22_351,
    imagingOver6wPct: 25.7,
    endoscopyTotal: 24_062,
    endoscopyOver6w: 10_877,
    endoscopyOver6wPct: 45.2,
    totalWaiting: 111_036,
    totalOver6w: 33_228,
  },
  accountability: {
    nhsComplaintsAnnual: 34_220,
    complaintsPeriod: "2024/25",
    boardComplaints: 24_531,
    independentComplaints: 9_689,
  },
} as const;

export const WORST_AE_HOSPITALS: HospitalAeRecord[] = [
  { code: "N101H", name: "Aberdeen Royal Infirmary", board: "Grampian", attendances: 63_256, within4hPct: 43.2, over4h: 35_912, over8h: 17_811, over12h: 6_541 },
  { code: "L302H", name: "University Hospital Hairmyres", board: "Lanarkshire", attendances: 65_575, within4hPct: 46.7, over4h: 34_930, over8h: 15_959, over12h: 8_038 },
  { code: "V217H", name: "Forth Valley Royal Hospital", board: "Forth Valley", attendances: 66_625, within4hPct: 47.1, over4h: 35_270, over8h: 16_294, over12h: 6_994 },
  { code: "G405H", name: "Queen Elizabeth University Hospital", board: "Greater Glasgow and Clyde", attendances: 104_192, within4hPct: 48.3, over4h: 53_840, over8h: 19_058, over12h: 7_097 },
  { code: "L106H", name: "University Hospital Monklands", board: "Lanarkshire", attendances: 65_145, within4hPct: 50.9, over4h: 31_994, over8h: 13_001, over12h: 5_343 },
  { code: "G107H", name: "Glasgow Royal Infirmary", board: "Greater Glasgow and Clyde", attendances: 86_241, within4hPct: 51.1, over4h: 42_162, over8h: 16_021, over12h: 4_892 },
  { code: "S314H", name: "Royal Infirmary of Edinburgh", board: "Lothian", attendances: 136_829, within4hPct: 53.4, over4h: 63_807, over8h: 20_882, over12h: 9_544 },
  { code: "L308H", name: "University Hospital Wishaw", board: "Lanarkshire", attendances: 72_128, within4hPct: 55.2, over4h: 32_337, over8h: 18_616, over12h: 10_316 },
  { code: "A210H", name: "University Hospital Ayr", board: "Ayrshire and Arran", attendances: 35_357, within4hPct: 57.5, over4h: 15_036, over8h: 7_290, over12h: 4_627 },
  { code: "A111H", name: "University Hospital Crosshouse", board: "Ayrshire and Arran", attendances: 64_615, within4hPct: 60.1, over4h: 25_771, over8h: 10_933, over12h: 6_835 },
];

export const CANCER_LATEST_QUARTER = {
  period: "July to September 2026",
  standard62Pct: 72.9,
  previous62Pct: 73.6,
  standard31Pct: 94.2,
  previous31Pct: 94.8,
} as const;

export const CANCER_62_BY_TYPE: CancerTypeRecord[] = [
  { type: "Urological (prostate, bladder, kidney)", eligible: 5_241, within62: 2_474, pct: 47.2 },
  { type: "Cervical", eligible: 166, within62: 90, pct: 54.2 },
  { type: "Colorectal (bowel)", eligible: 2_787, within62: 2_015, pct: 72.3 },
  { type: "Head and neck", eligible: 708, within62: 533, pct: 75.3 },
  { type: "Ovarian", eligible: 254, within62: 199, pct: 78.3 },
  { type: "Lymphoma", eligible: 355, within62: 288, pct: 81.1 },
];

export const HEALTH_BOARDS: HealthBoardRecord[] = [
  {
    code: "S08000031",
    slug: "greater-glasgow-and-clyde",
    name: "NHS Greater Glasgow and Clyde",
    shortName: "Greater Glasgow and Clyde",
    complaintsUrl: "https://www.nhsggc.scot/contact-us/complaints/",
    aeAttendances12m: 426_988,
    aeWithin4hPct: 67.9,
    aeType1Within4hPct: 62.6,
    aeOver8h12m: 44_459,
    aeOver12h12m: 14_378,
    inpatientWaiting: 40_784,
    inpatientOver12w: 25_560,
    inpatientOver12wPct: 62.7,
    inpatientOver52w: 3_616,
    outpatientWaiting: 146_213,
    outpatientOver12w: 77_203,
    outpatientOver52w: 2,
    cancer62Pct: 75.3,
    cancer62Eligible: 5_109,
    delayedBedDays12m: 155_185,
    delayedBedsDaily: 449,
    opsCancelledCapacity12m: 964,
    opsCancelledTotal12m: 5_627,
  },
  {
    code: "S08000024",
    slug: "lothian",
    name: "NHS Lothian",
    shortName: "Lothian",
    complaintsUrl: "https://www.nhslothian.scot/yourrights/feedback-and-complaints/",
    aeAttendances12m: 312_536,
    aeWithin4hPct: 64.6,
    aeType1Within4hPct: 64.7,
    aeOver8h12m: 34_815,
    aeOver12h12m: 16_471,
    inpatientWaiting: 22_161,
    inpatientOver12w: 12_636,
    inpatientOver12wPct: 57.0,
    inpatientOver52w: 1_402,
    outpatientWaiting: 82_584,
    outpatientOver12w: 40_235,
    outpatientOver52w: 2_683,
    cancer62Pct: 63.8,
    cancer62Eligible: 3_452,
    delayedBedDays12m: 86_412,
    delayedBedsDaily: 249,
    opsCancelledCapacity12m: 1_638,
    opsCancelledTotal12m: 4_905,
  },
  {
    code: "S08000032",
    slug: "lanarkshire",
    name: "NHS Lanarkshire",
    shortName: "Lanarkshire",
    complaintsUrl: "https://www.nhslanarkshire.scot.nhs.uk/contact-us/feedback-and-complaints/",
    aeAttendances12m: 202_848,
    aeWithin4hPct: 51.1,
    aeType1Within4hPct: 51.1,
    aeOver8h12m: 47_576,
    aeOver12h12m: 23_697,
    inpatientWaiting: 15_359,
    inpatientOver12w: 10_713,
    inpatientOver12wPct: 69.8,
    inpatientOver52w: 1_191,
    outpatientWaiting: 53_343,
    outpatientOver12w: 29_131,
    outpatientOver52w: 284,
    cancer62Pct: 93.6,
    cancer62Eligible: 1_652,
    delayedBedDays12m: 58_252,
    delayedBedsDaily: 150,
    opsCancelledCapacity12m: 536,
    opsCancelledTotal12m: 1_563,
  },
  {
    code: "S08000020",
    slug: "grampian",
    name: "NHS Grampian",
    shortName: "Grampian",
    complaintsUrl: "https://www.nhsgrampian.org/about-us/feedback/",
    aeAttendances12m: 137_009,
    aeWithin4hPct: 63.1,
    aeType1Within4hPct: 55.2,
    aeOver8h12m: 22_350,
    aeOver12h12m: 8_666,
    inpatientWaiting: 14_068,
    inpatientOver12w: 9_710,
    inpatientOver12wPct: 69.0,
    inpatientOver52w: 3_055,
    outpatientWaiting: 57_368,
    outpatientOver12w: 31_711,
    outpatientOver52w: 4_184,
    cancer62Pct: 54.2,
    cancer62Eligible: 1_985,
    delayedBedDays12m: 52_569,
    delayedBedsDaily: 154,
    opsCancelledCapacity12m: 643,
    opsCancelledTotal12m: 2_947,
  },
  {
    code: "S08000030",
    slug: "tayside",
    name: "NHS Tayside",
    shortName: "Tayside",
    complaintsUrl: "https://www.nhstayside.scot.nhs.uk/GoingToHospital/YourExperience/index.htm",
    aeAttendances12m: 98_789,
    aeWithin4hPct: 88.1,
    aeType1Within4hPct: 87.0,
    aeOver8h12m: 793,
    aeOver12h12m: 74,
    inpatientWaiting: 13_818,
    inpatientOver12w: 9_125,
    inpatientOver12wPct: 66.0,
    inpatientOver52w: 2_509,
    outpatientWaiting: 34_069,
    outpatientOver12w: 17_724,
    outpatientOver52w: 1_763,
    cancer62Pct: 64.3,
    cancer62Eligible: 1_265,
    delayedBedDays12m: 31_760,
    delayedBedsDaily: 73,
    opsCancelledCapacity12m: 361,
    opsCancelledTotal12m: 1_407,
  },
  {
    code: "S08000015",
    slug: "ayrshire-and-arran",
    name: "NHS Ayrshire and Arran",
    shortName: "Ayrshire and Arran",
    complaintsUrl: "https://www.nhsaaa.net/contact-us/feedback-and-complaints/",
    aeAttendances12m: 104_945,
    aeWithin4hPct: 61.0,
    aeType1Within4hPct: 59.2,
    aeOver8h12m: 18_223,
    aeOver12h12m: 11_462,
    inpatientWaiting: 9_993,
    inpatientOver12w: 6_544,
    inpatientOver12wPct: 65.5,
    inpatientOver52w: 1_089,
    outpatientWaiting: 44_221,
    outpatientOver12w: 23_854,
    outpatientOver52w: 806,
    cancer62Pct: 81.3,
    cancer62Eligible: 1_191,
    delayedBedDays12m: 89_902,
    delayedBedsDaily: 243,
    opsCancelledCapacity12m: 334,
    opsCancelledTotal12m: 1_633,
  },
  {
    code: "S08000029",
    slug: "fife",
    name: "NHS Fife",
    shortName: "Fife",
    complaintsUrl: "https://www.nhsfife.org/about-us/patient-experience/feedback-and-complaints/",
    aeAttendances12m: 99_553,
    aeWithin4hPct: 70.8,
    aeType1Within4hPct: 61.7,
    aeOver8h12m: 8_481,
    aeOver12h12m: 2_518,
    inpatientWaiting: 9_394,
    inpatientOver12w: 5_682,
    inpatientOver12wPct: 60.5,
    inpatientOver52w: 314,
    outpatientWaiting: 22_938,
    outpatientOver12w: 10_411,
    outpatientOver52w: 59,
    cancer62Pct: 77.5,
    cancer62Eligible: 915,
    delayedBedDays12m: 37_270,
    delayedBedsDaily: 93,
    opsCancelledCapacity12m: 380,
    opsCancelledTotal12m: 1_212,
  },
  {
    code: "S08000022",
    slug: "highland",
    name: "NHS Highland",
    shortName: "Highland",
    complaintsUrl: "https://www.nhshighland.scot.nhs.uk/contact/feedback-and-complaints/",
    aeAttendances12m: 111_915,
    aeWithin4hPct: 79.3,
    aeType1Within4hPct: 70.0,
    aeOver8h12m: 7_435,
    aeOver12h12m: 3_799,
    inpatientWaiting: 6_045,
    inpatientOver12w: 2_692,
    inpatientOver12wPct: 44.5,
    inpatientOver52w: 199,
    outpatientWaiting: 23_854,
    outpatientOver12w: 12_473,
    outpatientOver52w: 985,
    cancer62Pct: 71.8,
    cancer62Eligible: 1_215,
    delayedBedDays12m: 89_527,
    delayedBedsDaily: 235,
    opsCancelledCapacity12m: 626,
    opsCancelledTotal12m: 1_801,
  },
  {
    code: "S08000019",
    slug: "forth-valley",
    name: "NHS Forth Valley",
    shortName: "Forth Valley",
    complaintsUrl: "https://nhsforthvalley.com/about-us/feedback-and-complaints/",
    aeAttendances12m: 87_554,
    aeWithin4hPct: 59.6,
    aeType1Within4hPct: 47.1,
    aeOver8h12m: 16_296,
    aeOver12h12m: 6_994,
    inpatientWaiting: 7_704,
    inpatientOver12w: 5_026,
    inpatientOver12wPct: 65.2,
    inpatientOver52w: 231,
    outpatientWaiting: 17_755,
    outpatientOver12w: 6_832,
    outpatientOver52w: 17,
    cancer62Pct: 84.2,
    cancer62Eligible: 974,
    delayedBedDays12m: 41_424,
    delayedBedsDaily: 107,
    opsCancelledCapacity12m: 303,
    opsCancelledTotal12m: 1_019,
  },
  {
    code: "S08000017",
    slug: "dumfries-and-galloway",
    name: "NHS Dumfries and Galloway",
    shortName: "Dumfries and Galloway",
    complaintsUrl: "https://www.nhsdg.co.uk/feedback-and-complaints/",
    aeAttendances12m: 56_210,
    aeWithin4hPct: 72.9,
    aeType1Within4hPct: 72.9,
    aeOver8h12m: 4_805,
    aeOver12h12m: 2_113,
    inpatientWaiting: 4_936,
    inpatientOver12w: 2_846,
    inpatientOver12wPct: 57.7,
    inpatientOver52w: 186,
    outpatientWaiting: 13_930,
    outpatientOver12w: 7_657,
    outpatientOver52w: 106,
    cancer62Pct: 90.0,
    cancer62Eligible: 470,
    delayedBedDays12m: 36_147,
    delayedBedsDaily: 106,
    opsCancelledCapacity12m: 552,
    opsCancelledTotal12m: 1_979,
  },
  {
    code: "S08000016",
    slug: "borders",
    name: "NHS Borders",
    shortName: "Borders",
    complaintsUrl: "https://www.nhsborders.scot.nhs.uk/patients-and-visitors/feedback-and-complaints/",
    aeAttendances12m: 36_433,
    aeWithin4hPct: 66.4,
    aeType1Within4hPct: 66.4,
    aeOver8h12m: 5_249,
    aeOver12h12m: 3_641,
    inpatientWaiting: 2_060,
    inpatientOver12w: 1_226,
    inpatientOver12wPct: 59.5,
    inpatientOver52w: 23,
    outpatientWaiting: 9_926,
    outpatientOver12w: 5_506,
    outpatientOver52w: 2,
    cancer62Pct: 82.2,
    cancer62Eligible: 354,
    delayedBedDays12m: 17_606,
    delayedBedsDaily: 52,
    opsCancelledCapacity12m: 212,
    opsCancelledTotal12m: 438,
  },
  {
    code: "S08000028",
    slug: "western-isles",
    name: "NHS Western Isles",
    shortName: "Western Isles",
    complaintsUrl: "https://www.wihb.scot.nhs.uk/get-involved/feedback-and-complaints/",
    aeAttendances12m: 9_574,
    aeWithin4hPct: 94.1,
    aeType1Within4hPct: 92.3,
    aeOver8h12m: 20,
    aeOver12h12m: 1,
    inpatientWaiting: 307,
    inpatientOver12w: 79,
    inpatientOver12wPct: 25.7,
    inpatientOver52w: 1,
    outpatientWaiting: 1_512,
    outpatientOver12w: 361,
    outpatientOver52w: 7,
    cancer62Pct: 78.3,
    cancer62Eligible: 46,
    delayedBedDays12m: 9_927,
    delayedBedsDaily: 21,
    opsCancelledCapacity12m: 22,
    opsCancelledTotal12m: 138,
  },
  {
    code: "S08000026",
    slug: "shetland",
    name: "NHS Shetland",
    shortName: "Shetland",
    complaintsUrl: "https://www.shb.scot.nhs.uk/board/feedback.asp",
    aeAttendances12m: 9_060,
    aeWithin4hPct: 84.1,
    aeType1Within4hPct: 84.1,
    aeOver8h12m: 124,
    aeOver12h12m: 15,
    inpatientWaiting: 394,
    inpatientOver12w: 232,
    inpatientOver12wPct: 58.9,
    inpatientOver52w: 23,
    outpatientWaiting: 1_440,
    outpatientOver12w: 577,
    outpatientOver52w: 11,
    cancer62Pct: 65.8,
    cancer62Eligible: 73,
    delayedBedDays12m: 3_593,
    delayedBedsDaily: 12,
    opsCancelledCapacity12m: 36,
    opsCancelledTotal12m: 117,
  },
  {
    code: "S08000025",
    slug: "orkney",
    name: "NHS Orkney",
    shortName: "Orkney",
    complaintsUrl: "https://www.ohb.scot.nhs.uk/feedback-and-complaints",
    aeAttendances12m: 8_599,
    aeWithin4hPct: 93.1,
    aeType1Within4hPct: 93.1,
    aeOver8h12m: 26,
    aeOver12h12m: 6,
    inpatientWaiting: 364,
    inpatientOver12w: 168,
    inpatientOver12wPct: 46.2,
    inpatientOver52w: 12,
    outpatientWaiting: 1_368,
    outpatientOver12w: 681,
    outpatientOver52w: 4,
    cancer62Pct: 71.4,
    cancer62Eligible: 21,
    delayedBedDays12m: 4_809,
    delayedBedsDaily: 18,
    opsCancelledCapacity12m: 86,
    opsCancelledTotal12m: 319,
  },
];

export const NHS_SOURCES = [
  {
    label: "Public Health Scotland: Monthly A&E Activity and Waiting Times (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/monthly-accident-and-emergency-activity-and-waiting-times",
  },
  {
    label: "Public Health Scotland: Stage of Treatment Waiting Times (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/stage-of-treatment-waiting-times",
  },
  {
    label: "Public Health Scotland: Delayed Discharges in NHSScotland (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/delayed-discharges-in-nhsscotland",
  },
  {
    label: "Public Health Scotland: Cancer Waiting Times (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/cancer-waiting-times",
  },
  {
    label: "Public Health Scotland: Cancelled Planned Operations (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/cancelled-planned-operations",
  },
  {
    label: "Public Health Scotland: Diagnostic Waiting Times (CSV)",
    href: "https://www.opendata.nhs.scot/dataset/diagnostic-waiting-times",
  },
  {
    label: "Patient Rights (Scotland) Act 2011 (legislation.gov.uk)",
    href: "https://www.legislation.gov.uk/asp/2011/5/contents",
  },
  {
    label: "Public Health Scotland: NHS complaints in 2024/25",
    href: "https://www.publichealthscotland.scot/publications/annual-report-on-nhs-complaints/annual-report-on-nhs-complaints-2024-to-2025/",
  },
  {
    label: "Scottish Government: Charter of Patient Rights and Responsibilities",
    href: "https://www.gov.scot/publications/charter-patient-rights-responsibilities-revised-june-2022/",
  },
] as const;
