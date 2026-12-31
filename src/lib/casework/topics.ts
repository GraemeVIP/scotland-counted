// The small directory is also used by the site search. Keep the letter text on the server.
export const topics = {
  "community-care-grant-scotland": ["Community Care Grant", "Apply, chase a delay or challenge a partial award", "Scottish Welfare Fund furniture white goods washing machine items list refusal"],
  "adp-redetermination": ["Adult Disability Payment", "Challenge a refusal, cut or stopped payment", "ADP review redetermination appeal tribunal Short term Assistance"],
  "missing-benefits-scotland": ["Missing benefits and sanctions", "Trace a late payment or challenge a deduction", "Scottish Child Payment Universal Credit mandatory reconsideration winter heating payment"],
  "council-tax-disputes-scotland": ["Council Tax disputes", "Check a bill, discount, band or reduction", "Council Tax arrears summary warrant sheriff officers energy payment"],
  "rent-arrears-scotland": ["Rent arrears and help with rent", "Ask for a review or explain a rent shortfall", "Discretionary Housing Payment DHP Housing Benefit Local Housing Allowance"],
  "damp-and-mould-scotland": ["Damp and mould", "Check repair dates under Awaab’s Law", "landlord council housing association mould repairs Right to Repair Repairing Standard"],
  "eviction-notice-scotland": ["Eviction and homelessness", "Check a Notice to Leave or a council refusal", "First tier tribunal housing Scotland eviction notice sheriff court homeless temporary accommodation"],
  "rent-increase-and-deposit-scotland": ["Rent increases and deposits", "Dispute a rent rise or a deduction", "Rent Service Scotland tenancy deposit scheme private tenants rights property factor complaints"],
  "council-complaints-scotland": ["Council complaints", "Get a reply or take a complaint to the SPSO", "Scottish Public Services Ombudsman complain about council housing repairs social work"],
  "blue-badge-and-social-care": ["Blue Badges and social care", "Ask for a fresh look at an assessment", "Blue Badge appeal refusal self directed support care package carer"],
  "school-appeals-scotland": ["School decisions", "Challenge transport, placement or support decisions", "placing request school appeal school transport additional support needs ASN tribunal"],
  "employment-rights-scotland": ["Pay and dismissal", "Query missing wages or appeal a dismissal", "Employment Tribunal Scotland Acas early conciliation unpaid holiday pay grievance constructive dismissal"],
  "energy-bill-complaints": ["Gas and electricity bills", "Challenge a catch up bill or take it further", "back billing energy ombudsman Scotland meter readings"],
  "consumer-complaints-scotland": ["Refunds and bank complaints", "Write to the seller, bank or ombudsman", "consumer rights Scotland chargeback Section 75 Financial Ombudsman"],
  "simple-procedure-scotland": ["Simple Procedure", "Make or respond to a small claim", "small claims court Scotland sheriff court Civil Online response form letter before action"],
  "private-parking-fines-scotland": ["Parking tickets", "Check the notice and prepare an appeal", "parking charge notice private parking fine Scotland Parkingeye Euro Car Parks council PCN"],
} as const;

export type Topic = keyof typeof topics;
export const topicSlugs = Object.keys(topics) as Topic[];
export function isTopic(value: string): value is Topic {
  return Object.hasOwn(topics, value);
}
export const guidePath = (slug: Topic) => `/advice/${slug}`;
