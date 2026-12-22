/**
 * Official NHS Scotland performance, waiting times, buried metrics and patient
 * rights data.
 *
 * Every figure below is extracted directly from official Public Health Scotland
 * (PHS) Open Data CSVs (opendata.nhs.scot), the NHS Scotland Central Legal
 * Office CNORIS Annual Report, and the Scottish Public Services Ombudsman
 * (SPSO). Zero estimates or synthetic numbers.
 *
 * Periods covered:
 * - A&E Activity & Waiting Times: Oct 2025 to Sep 2026 (12 months, AttendanceCategory = All)
 * - Stage of Treatment Waiting Times: snapshot as at 31 Oct 2026
 * - Waitlist Removals: Oct 2025 to Sep 2026 (4 quarters)
 * - Delayed Discharges: Oct 2025 to Sep 2026 (12 months; daily beds as at Sep 2026)
 * - Cancer Waiting Times: Oct 2025 to Sep 2026 (national and by cancer type)
 * - Health board explorer cancer figures: Jul 2025 to Jun 2026
 * - Cancelled Planned Operations: Oct 2025 to Sep 2026 (12 months)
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
  ae12m: "October 2025 to September 2026",
  sotLatest: "31 October 2026",
  removals4q: "October 2025 to September 2026",
  delayedDischarges12m: "October 2025 to September 2026",
  delayedDischargesLatest: "September 2026",
  cancer4q: "October 2025 to September 2026",
  boardCancer4q: "July 2025 to June 2026",
  cancelledOps12m: "October 2025 to September 2026",
  diagnosticsLatest: "31 October 2026",
} as const;

export const NHS_PAGES_UPDATED = { iso: "2026-12-15", label: "15 December 2026" } as const;

export const NHS_TRACKER_UPDATED = { iso: "2026-12-22", label: "22 December 2026" } as const;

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
    attendances12m: 1_694_140,
    within4h12m: 1_134_372,
    over4h12m: 559_768,
    over8h12m: 206_407,
    over12h12m: 91_717,
    within4hPct: 67.0,
    type1Within4hPct: 63.0,
    type1Over12h12m: 89_031,
    targetPct: 95.0,
    dailyOver12h: 251,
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
    bedDaysLost12m: 715_004,
    averageDailyBedsBlocked: 1_973,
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
    totalScheduled12m: 309_720,
    totalCancelled12m: 27_377,
    cancelledByHospitalCapacity12m: 7_305,
    cancelledClinical12m: 9_729,
    cancelledByPatient12m: 9_270,
    dailyHospitalCapacityCancellations: 20,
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
    cnorisAnnualPayoutsM: 54,
    cnorisTotalClaims: 945,
    cnorisClinicalClaims: 603,
    cnorisLiabilityProvisionBn: 1.1,
  },
} as const;

export const WORST_AE_HOSPITALS: HospitalAeRecord[] = [
  { code: "N101H", name: "Aberdeen Royal Infirmary", board: "Grampian", attendances: 62_038, within4hPct: 42.7, over4h: 35_557, over8h: 17_881, over12h: 6_529 },
  { code: "V217H", name: "Forth Valley Royal Hospital", board: "Forth Valley", attendances: 66_117, within4hPct: 46.9, over4h: 35_128, over8h: 16_346, over12h: 7_113 },
  { code: "L302H", name: "University Hospital Hairmyres", board: "Lanarkshire", attendances: 65_275, within4hPct: 47.5, over4h: 34_250, over8h: 15_597, over12h: 7_953 },
  { code: "G405H", name: "Queen Elizabeth University Hospital", board: "Greater Glasgow and Clyde", attendances: 104_177, within4hPct: 48.6, over4h: 53_544, over8h: 18_399, over12h: 6_578 },
  { code: "L106H", name: "University Hospital Monklands", board: "Lanarkshire", attendances: 65_185, within4hPct: 51.3, over4h: 31_715, over8h: 12_682, over12h: 5_157 },
  { code: "G107H", name: "Glasgow Royal Infirmary", board: "Greater Glasgow and Clyde", attendances: 85_639, within4hPct: 51.4, over4h: 41_599, over8h: 15_857, over12h: 4_978 },
  { code: "S314H", name: "Royal Infirmary of Edinburgh", board: "Lothian", attendances: 136_228, within4hPct: 54.3, over4h: 62_204, over8h: 20_192, over12h: 9_202 },
  { code: "L308H", name: "University Hospital Wishaw", board: "Lanarkshire", attendances: 71_758, within4hPct: 55.4, over4h: 31_980, over8h: 18_350, over12h: 10_165 },
  { code: "A210H", name: "University Hospital Ayr", board: "Ayrshire and Arran", attendances: 35_136, within4hPct: 58.1, over4h: 14_736, over8h: 7_153, over12h: 4_555 },
  { code: "A111H", name: "University Hospital Crosshouse", board: "Ayrshire and Arran", attendances: 64_810, within4hPct: 61.2, over4h: 25_178, over8h: 10_672, over12h: 6_721 },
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
    aeAttendances12m: 425_308,
    aeWithin4hPct: 68.2,
    aeType1Within4hPct: 62.9,
    aeOver8h12m: 43_190,
    aeOver12h12m: 13_729,
    inpatientWaiting: 40_784,
    inpatientOver12w: 25_560,
    inpatientOver12wPct: 62.7,
    inpatientOver52w: 3_616,
    outpatientWaiting: 146_213,
    outpatientOver12w: 77_203,
    outpatientOver52w: 2,
    cancer62Pct: 72.7,
    cancer62Eligible: 5_156,
    delayedBedDays12m: 154_666,
    delayedBedsDaily: 423,
    opsCancelledCapacity12m: 969,
    opsCancelledTotal12m: 5_594,
  },
  {
    code: "S08000024",
    slug: "lothian",
    name: "NHS Lothian",
    shortName: "Lothian",
    complaintsUrl: "https://www.nhslothian.scot/yourrights/feedback-and-complaints/",
    aeAttendances12m: 311_029,
    aeWithin4hPct: 65.2,
    aeType1Within4hPct: 65.3,
    aeOver8h12m: 33_678,
    aeOver12h12m: 15_796,
    inpatientWaiting: 22_161,
    inpatientOver12w: 12_636,
    inpatientOver12wPct: 57.0,
    inpatientOver52w: 1_402,
    outpatientWaiting: 82_584,
    outpatientOver12w: 40_235,
    outpatientOver52w: 2_683,
    cancer62Pct: 63.4,
    cancer62Eligible: 3_407,
    delayedBedDays12m: 85_302,
    delayedBedsDaily: 256,
    opsCancelledCapacity12m: 1_620,
    opsCancelledTotal12m: 4_919,
  },
  {
    code: "S08000032",
    slug: "lanarkshire",
    name: "NHS Lanarkshire",
    shortName: "Lanarkshire",
    complaintsUrl: "https://www.nhslanarkshire.scot.nhs.uk/contact-us/feedback-and-complaints/",
    aeAttendances12m: 202_218,
    aeWithin4hPct: 51.6,
    aeType1Within4hPct: 51.6,
    aeOver8h12m: 46_629,
    aeOver12h12m: 23_275,
    inpatientWaiting: 15_359,
    inpatientOver12w: 10_713,
    inpatientOver12wPct: 69.8,
    inpatientOver52w: 1_191,
    outpatientWaiting: 53_343,
    outpatientOver12w: 29_131,
    outpatientOver52w: 284,
    cancer62Pct: 93.6,
    cancer62Eligible: 1_646,
    delayedBedDays12m: 59_372,
    delayedBedsDaily: 162,
    opsCancelledCapacity12m: 545,
    opsCancelledTotal12m: 1_631,
  },
  {
    code: "S08000020",
    slug: "grampian",
    name: "NHS Grampian",
    shortName: "Grampian",
    complaintsUrl: "https://www.nhsgrampian.org/about-us/feedback/",
    aeAttendances12m: 135_684,
    aeWithin4hPct: 63.1,
    aeType1Within4hPct: 54.9,
    aeOver8h12m: 22_386,
    aeOver12h12m: 8_577,
    inpatientWaiting: 14_068,
    inpatientOver12w: 9_710,
    inpatientOver12wPct: 69.0,
    inpatientOver52w: 3_055,
    outpatientWaiting: 57_368,
    outpatientOver12w: 31_711,
    outpatientOver52w: 4_184,
    cancer62Pct: 59.0,
    cancer62Eligible: 1_927,
    delayedBedDays12m: 52_959,
    delayedBedsDaily: 145,
    opsCancelledCapacity12m: 946,
    opsCancelledTotal12m: 3_190,
  },
  {
    code: "S08000030",
    slug: "tayside",
    name: "NHS Tayside",
    shortName: "Tayside",
    complaintsUrl: "https://www.nhstayside.scot.nhs.uk/GoingToHospital/YourExperience/index.htm",
    aeAttendances12m: 98_548,
    aeWithin4hPct: 88.0,
    aeType1Within4hPct: 86.9,
    aeOver8h12m: 785,
    aeOver12h12m: 69,
    inpatientWaiting: 13_818,
    inpatientOver12w: 9_125,
    inpatientOver12wPct: 66.0,
    inpatientOver52w: 2_509,
    outpatientWaiting: 34_069,
    outpatientOver12w: 17_724,
    outpatientOver52w: 1_763,
    cancer62Pct: 63.9,
    cancer62Eligible: 1_205,
    delayedBedDays12m: 32_244,
    delayedBedsDaily: 67,
    opsCancelledCapacity12m: 408,
    opsCancelledTotal12m: 1_422,
  },
  {
    code: "S08000015",
    slug: "ayrshire-and-arran",
    name: "NHS Ayrshire and Arran",
    shortName: "Ayrshire and Arran",
    complaintsUrl: "https://www.nhsaaa.net/contact-us/feedback-and-complaints/",
    aeAttendances12m: 104_958,
    aeWithin4hPct: 61.8,
    aeType1Within4hPct: 60.1,
    aeOver8h12m: 17_825,
    aeOver12h12m: 11_276,
    inpatientWaiting: 9_993,
    inpatientOver12w: 6_544,
    inpatientOver12wPct: 65.5,
    inpatientOver52w: 1_089,
    outpatientWaiting: 44_221,
    outpatientOver12w: 23_854,
    outpatientOver52w: 806,
    cancer62Pct: 75.9,
    cancer62Eligible: 1_206,
    delayedBedDays12m: 89_586,
    delayedBedsDaily: 251,
    opsCancelledCapacity12m: 342,
    opsCancelledTotal12m: 1_657,
  },
  {
    code: "S08000029",
    slug: "fife",
    name: "NHS Fife",
    shortName: "Fife",
    complaintsUrl: "https://www.nhsfife.org/about-us/patient-experience/feedback-and-complaints/",
    aeAttendances12m: 98_859,
    aeWithin4hPct: 71.3,
    aeType1Within4hPct: 62.3,
    aeOver8h12m: 8_187,
    aeOver12h12m: 2_473,
    inpatientWaiting: 9_394,
    inpatientOver12w: 5_682,
    inpatientOver12wPct: 60.5,
    inpatientOver52w: 314,
    outpatientWaiting: 22_938,
    outpatientOver12w: 10_411,
    outpatientOver52w: 59,
    cancer62Pct: 75.1,
    cancer62Eligible: 940,
    delayedBedDays12m: 38_031,
    delayedBedsDaily: 98,
    opsCancelledCapacity12m: 375,
    opsCancelledTotal12m: 1_186,
  },
  {
    code: "S08000022",
    slug: "highland",
    name: "NHS Highland",
    shortName: "Highland",
    complaintsUrl: "https://www.nhshighland.scot.nhs.uk/contact/feedback-and-complaints/",
    aeAttendances12m: 111_196,
    aeWithin4hPct: 79.6,
    aeType1Within4hPct: 70.4,
    aeOver8h12m: 7_263,
    aeOver12h12m: 3_738,
    inpatientWaiting: 6_045,
    inpatientOver12w: 2_692,
    inpatientOver12wPct: 44.5,
    inpatientOver52w: 199,
    outpatientWaiting: 23_854,
    outpatientOver12w: 12_473,
    outpatientOver52w: 985,
    cancer62Pct: 71.9,
    cancer62Eligible: 1_262,
    delayedBedDays12m: 89_456,
    delayedBedsDaily: 246,
    opsCancelledCapacity12m: 612,
    opsCancelledTotal12m: 1_775,
  },
  {
    code: "S08000019",
    slug: "forth-valley",
    name: "NHS Forth Valley",
    shortName: "Forth Valley",
    complaintsUrl: "https://nhsforthvalley.com/about-us/feedback-and-complaints/",
    aeAttendances12m: 87_032,
    aeWithin4hPct: 59.5,
    aeType1Within4hPct: 46.9,
    aeOver8h12m: 16_348,
    aeOver12h12m: 7_113,
    inpatientWaiting: 7_704,
    inpatientOver12w: 5_026,
    inpatientOver12wPct: 65.2,
    inpatientOver52w: 231,
    outpatientWaiting: 17_755,
    outpatientOver12w: 6_832,
    outpatientOver52w: 17,
    cancer62Pct: 85.8,
    cancer62Eligible: 920,
    delayedBedDays12m: 41_782,
    delayedBedsDaily: 116,
    opsCancelledCapacity12m: 293,
    opsCancelledTotal12m: 1_040,
  },
  {
    code: "S08000017",
    slug: "dumfries-and-galloway",
    name: "NHS Dumfries and Galloway",
    shortName: "Dumfries and Galloway",
    complaintsUrl: "https://www.nhsdg.co.uk/feedback-and-complaints/",
    aeAttendances12m: 55_875,
    aeWithin4hPct: 73.2,
    aeType1Within4hPct: 73.2,
    aeOver8h12m: 4_672,
    aeOver12h12m: 2_014,
    inpatientWaiting: 4_936,
    inpatientOver12w: 2_846,
    inpatientOver12wPct: 57.7,
    inpatientOver52w: 186,
    outpatientWaiting: 13_930,
    outpatientOver12w: 7_657,
    outpatientOver52w: 106,
    cancer62Pct: 90.4,
    cancer62Eligible: 479,
    delayedBedDays12m: 35_975,
    delayedBedsDaily: 106,
    opsCancelledCapacity12m: 538,
    opsCancelledTotal12m: 2_005,
  },
  {
    code: "S08000016",
    slug: "borders",
    name: "NHS Borders",
    shortName: "Borders",
    complaintsUrl: "https://www.nhsborders.scot.nhs.uk/patients-and-visitors/feedback-and-complaints/",
    aeAttendances12m: 36_305,
    aeWithin4hPct: 66.1,
    aeType1Within4hPct: 66.1,
    aeOver8h12m: 5_269,
    aeOver12h12m: 3_635,
    inpatientWaiting: 2_060,
    inpatientOver12w: 1_226,
    inpatientOver12wPct: 59.5,
    inpatientOver52w: 23,
    outpatientWaiting: 9_926,
    outpatientOver12w: 5_506,
    outpatientOver52w: 2,
    cancer62Pct: 85.4,
    cancer62Eligible: 335,
    delayedBedDays12m: 17_395,
    delayedBedsDaily: 48,
    opsCancelledCapacity12m: 204,
    opsCancelledTotal12m: 437,
  },
  {
    code: "S08000028",
    slug: "western-isles",
    name: "NHS Western Isles",
    shortName: "Western Isles",
    complaintsUrl: "https://www.wihb.scot.nhs.uk/get-involved/feedback-and-complaints/",
    aeAttendances12m: 9_483,
    aeWithin4hPct: 94.0,
    aeType1Within4hPct: 92.2,
    aeOver8h12m: 19,
    aeOver12h12m: 1,
    inpatientWaiting: 307,
    inpatientOver12w: 79,
    inpatientOver12wPct: 25.7,
    inpatientOver52w: 1,
    outpatientWaiting: 1_512,
    outpatientOver12w: 361,
    outpatientOver52w: 7,
    cancer62Pct: 83.0,
    cancer62Eligible: 47,
    delayedBedDays12m: 10_074,
    delayedBedsDaily: 25,
    opsCancelledCapacity12m: 34,
    opsCancelledTotal12m: 143,
  },
  {
    code: "S08000026",
    slug: "shetland",
    name: "NHS Shetland",
    shortName: "Shetland",
    complaintsUrl: "https://www.shb.scot.nhs.uk/board/feedback.asp",
    aeAttendances12m: 9_016,
    aeWithin4hPct: 83.9,
    aeType1Within4hPct: 83.9,
    aeOver8h12m: 126,
    aeOver12h12m: 15,
    inpatientWaiting: 394,
    inpatientOver12w: 232,
    inpatientOver12wPct: 58.9,
    inpatientOver52w: 23,
    outpatientWaiting: 1_440,
    outpatientOver12w: 577,
    outpatientOver52w: 11,
    cancer62Pct: 73.0,
    cancer62Eligible: 63,
    delayedBedDays12m: 3_490,
    delayedBedsDaily: 11,
    opsCancelledCapacity12m: 42,
    opsCancelledTotal12m: 119,
  },
  {
    code: "S08000025",
    slug: "orkney",
    name: "NHS Orkney",
    shortName: "Orkney",
    complaintsUrl: "https://www.ohb.scot.nhs.uk/feedback-and-complaints",
    aeAttendances12m: 8_629,
    aeWithin4hPct: 93.0,
    aeType1Within4hPct: 93.0,
    aeOver8h12m: 30,
    aeOver12h12m: 6,
    inpatientWaiting: 364,
    inpatientOver12w: 168,
    inpatientOver12wPct: 46.2,
    inpatientOver52w: 12,
    outpatientWaiting: 1_368,
    outpatientOver12w: 681,
    outpatientOver52w: 4,
    cancer62Pct: 66.7,
    cancer62Eligible: 18,
    delayedBedDays12m: 4_672,
    delayedBedsDaily: 18,
    opsCancelledCapacity12m: 93,
    opsCancelledTotal12m: 317,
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
    label: "NHS Inform: Charter of Patient Rights and Responsibilities",
    href: "https://www.nhsinform.scot/care-support-and-rights/health-rights/charter-of-patient-rights-and-responsibilities/",
  },
] as const;
