import type { Topic } from "./topics.ts";
import type { Limit } from "../data/challengeDeadlines.ts";

export type Scenario = {
  label: string;
  action: string;
  opening: string;
  detail: string;
  request: string;
  date?: [label: string, limit: Limit, result: string];
};

export type Guide = {
  checked: string;
  updated: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  priority: string;
  steps: [string, string][];
  evidence: string[];
  routes: Scenario[];
  sources: [string, string][];
  related: Topic[];
};

const spso = ["Check if the SPSO can investigate", "https://www.spso.org.uk/form/complaint-checker"] as [string, string];
const homeless = ["Scottish Government guidance on homelessness reviews", "https://www.gov.scot/publications/code-guidance-homelessness-2/pages/11/"] as [string, string];
const shortTerm = "https://www.mygov.scot/short-term-assistance";

export const guides: Record<Topic, Guide> = {
  "community-care-grant-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Community Care Grant Scotland | Apply or ask for a review",
    description: "Find your council’s Community Care Grant application, check what you can get and how long it takes. Write a review request if the council missed an essential item.",
    heading: "Community Care Grants in Scotland",
    intro: "A flat with no bed, cooker or washing machine can be impossible to move into. A Community Care Grant can pay for essentials to help you set up home or stay there. You don’t pay it back.",
    priority: "If you need food or power today, ask your council for a Crisis Grant now. A Community Care Grant can take 15 working days once the council has the information it needs.",
    steps: [
      ["Who can apply?", "You must be at least 16 and on a low income. You might be leaving care or prison, settling after homelessness, trying to stay out of care or facing exceptional pressure at home. You can be working. You don’t have to receive benefits."],
      ["What goes on the items list?", "List each essential separately. A bed, bedding, curtains, a fridge or flooring may be considered. Explain what you have now, who uses it and what happens without it. If someone offered a second hand cooker but you can’t afford delivery or fitting, say that too."],
      ["What if the council only awarded part of it?", "Check what is being supplied. If the council awarded a bed but left out a mattress, ask for a review of that item. Explain why any suggested alternative won’t work. The council can provide goods instead of money."],
      ["If the council still says no", "In 2025/26 Scottish councils changed 41% of the 3,285 Community Care Grant decisions they reviewed. A different decision maker should review your award within 15 working days. If you still disagree, ask the Scottish Public Services Ombudsman for an independent Welfare Fund review within one month of getting the review decision. Call 0800 014 7299."],
    ],
    evidence: ["The date you can move in or need the item", "What you have and what you still need", "Any decision letter, prices and delivery costs"],
    routes: [
      { label: "I’m applying", action: "Use this wording in your council’s application. Explain why you need each item now.", opening: "I would like to apply for a Community Care Grant to help me live in my own home.", detail: "I need [items]. My circumstances are [what has changed]. Without these items [what happens at home].", request: "Please consider each item, including any delivery and fitting costs. Please let me know if you need anything else." },
      { label: "Refused or given too little", action: "Send your review to the council that decided the claim. Include the reference and sign the request. If you’re late, explain why and ask them to accept it.", opening: "I am requesting a first tier review of my Community Care Grant decision.", detail: "The council decided [decision]. Please look again at [items] because [facts or evidence missed].", request: "Please arrange for a different decision maker to review the award and explain the decision on each item in writing.", date: ["Date you heard the decision", { workingDays: 20 }, "Ask the council for a review by"] },
      { label: "I’m still waiting", action: "Find out when the council had all the information. Ask for a decision date and explain any immediate risk.", opening: "Please check the progress of my Community Care Grant application.", detail: "I applied on [date] and supplied [information] on [date]. The delay means [impact].", request: "Please tell me what is outstanding, when you had enough information and when I can expect a decision." },
      { label: "The review didn’t resolve it", action: "Use the SPSO Welfare Fund service. Give them the council’s review decision and the reasons you still disagree.", opening: "Please independently review the council’s Community Care Grant decision.", detail: "The council reviewed my application but [explain what is still wrong and why].", request: "Please consider [items and evidence] and let me know what happens next.", date: ["Date you received the review decision", { months: 1 }, "Ask the SPSO for a review by"] },
    ],
    sources: [
      ["How many reviews changed a decision", "https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-31-march-2026/pages/reviews/"], ["Apply through mygov.scot", "https://www.mygov.scot/scottish-welfare-fund/community-care-grants"],
      ["What the fund covers", "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/9/"],
      ["Council review rules", "https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/10/"],
      ["Independent Welfare Fund review", "https://swf.spso.org.uk/information-advisers"],
      ["Council figures, tables 15 and 23", "https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-31-march-2026/"],
      ["Emergency Crisis Grants", "/crisis-grant-scotland"],
    ],
    related: ["rent-arrears-scotland", "missing-benefits-scotland"],
  },
  "adp-redetermination": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "ADP redetermination and Adult Disability Payment appeals",
    description: "Challenge an Adult Disability Payment decision in Scotland. Check the ADP re-determination timescale, write your reasons and ask about Short-term Assistance.",
    heading: "Challenge an Adult Disability Payment decision",
    intro: "Read the reasons for each score on your letter. Does it say you can cook on your own? If someone has to stay with you to keep you safe, say so. Give an example of what could go wrong.",
    priority: "You usually have 42 calendar days to ask for a re-determination. Count from when you were told. Ask now, even if you still need proof. Your award can go up, go down or stay the same.",
    steps: [
      ["What did they miss?", "Take one task at a time. What help do you need? How often? How long does it take? Say if you can do it safely and as often as you need to. Include help you need but don’t get."],
      ["Has an existing award been cut or stopped?", "Ask for Short-term Assistance too. It can cover the sum you lost while you challenge the cut. Ask again if you appeal. If this was your first claim, there’s no past award to replace."],
      ["What happens after a redetermination?", "Social Security Scotland usually has 56 calendar days to look at a valid ADP request. You can appeal if you disagree or they run out of time. You usually have 31 calendar days from when they tell you either of these things. Send your appeal through Social Security Scotland."],
      ["How often is a decision changed?", "From April to October 2026, Social Security Scotland allowed 6,480 out of 18,915 ADP re-determinations. That’s 34%. This includes new claims and reviews of existing awards. Focus on the reasons in your own letter."],
    ],
    evidence: ["The activity and points in the decision", "One example from a typical day and how often it happens", "Evidence from someone who sees the help you need"],
    routes: [
      { label: "New claim or too few points", action: "Call Social Security Scotland on 0800 182 2222 or use its form. If you’re late, say why now.", opening: "I want Social Security Scotland to redetermine my Adult Disability Payment award.", detail: "For [activity] the decision says [reason]. I need [help] on [how often]. For example [what actually happens].", request: "Please look again at the points awarded for this activity and consider [supporting evidence].", date: ["Date you were notified of the decision", { days: 42 }, "Request a re-determination by"] },
      { label: "My award was cut or stopped", action: "Ask them to log both requests. Check they’ve done so.", opening: "I want to challenge the reduction or end of my Adult Disability Payment and apply for Short-term Assistance.", detail: "Before this review I received [award]. I still need [help] because [example]. The review missed [evidence].", request: "Please register my re-determination and confirm whether I can receive Short-term Assistance while it is considered.", date: ["Date you were notified of the review decision", { days: 42 }, "Request a re-determination by"] },
      { label: "I need to appeal", action: "Use the appeal form or call Social Security Scotland. Say which letter you mean and why you disagree. You still need to send your appeal.", opening: "I want to appeal the Adult Disability Payment decision to the First-tier Tribunal for Scotland.", detail: "My re-determination outcome or delay letter is dated [date]. I disagree because [activity, help needed and example].", request: "Please confirm receipt, tell me how to send further evidence and check whether Short-term Assistance is available during my appeal.", date: ["Date you were notified of the outcome or missed deadline", { days: 31 }, "Normally appeal by"] },
    ],
    sources: [
      ["Time allowed for the ADP decision", "https://www.socialsecurity.gov.scot/publications/2017/02/adult-disability-payment-decision-making-guide/pages/re-determinations-for-adult-disability-payment/duty-to-re-determine"], ["Request a re-determination or appeal", "https://www.mygov.scot/disagree-decision/request-redetermination-or-appeal"],
      ["Check the time limits", "https://www.mygov.scot/disagree-decision/how-to-challenge-decision"],
      ["Short-term Assistance", shortTerm],
      ["ADP figures to October 2026", "https://www.socialsecurity.gov.scot/publications/2026/12/adult-disability-payment-statistics-to-31-october-2026"],
      ["ADP application and phone help", "/adult-disability-payment-phone-number"],
    ],
    related: ["missing-benefits-scotland", "blue-badge-and-social-care"],
  },
  "missing-benefits-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Missing benefits in Scotland | Universal Credit sanctions",
    description: "Check a late Scottish benefit, a missing winter payment or a Universal Credit sanction. Prepare a message to trace the money or ask for mandatory reconsideration.",
    heading: "Has your benefit been missed or reduced?",
    intro: "First check the date you expected the money and what your latest statement says. A payment that hasn’t reached your bank needs a different response from a deduction on your statement.",
    priority: "If you have no money for food or heat today, contact your council about a Crisis Grant now. Don’t wait for an email reply.",
    steps: [
      ["A Scottish payment hasn’t arrived", "Check the letter, the bank holiday dates and the account you asked them to use. Call Social Security Scotland on 0800 182 2222. Ask whether the payment was issued, returned by the bank or held for a check."],
      ["A winter payment is missing", "Check which scheme the letter names. Winter Heating Payment and Pension Age Winter Heating Payment have different rules and payment windows. If you missed Winter Heating Payment you think you were due, you can request it by phone or on paper."],
      ["Universal Credit looks wrong", "Check your assessment period against the dates your employer paid you. Look for deductions and any split payments. Use your journal or call 0800 328 5644. Ask for a breakdown if the figures don’t match."],
      ["If you’ve been sanctioned", "Complete any action needed to end the sanction. If you disagree, ask for mandatory reconsideration, normally within one month of the decision letter. Ask about a repayable hardship payment if you can’t cover essentials. You may need to reapply for each affected payment."],
    ],
    evidence: ["The payment name and normal date", "What the statement says should have arrived", "The date and reason on any decision letter"],
    routes: [
      { label: "No payment", action: "Use the contact route for the organisation that pays you. Don’t include bank details in a message.", opening: "Please trace my missing [benefit] payment.", detail: "I expected [amount] on [date]. My statement or award letter says [details].", request: "Please confirm when it was issued, whether it was returned and what you can do to put this right." },
      { label: "Unexpected deduction", action: "Send this through your Universal Credit journal. If you already have a decision, check its challenge deadline too.", opening: "Please explain how you worked out my Universal Credit for [assessment period].", detail: "My statement shows [amount or deduction] but [what my payslip or other record shows].", request: "Please check the figures and give me the decision, reasons and how I can challenge it." },
      { label: "Challenge a sanction", action: "Send your reasons in your Universal Credit journal or contact DWP. Explain any delay if the month has passed.", opening: "I am asking for mandatory reconsideration of the Universal Credit sanction decision.", detail: "The reason given was [reason]. What happened was [facts and dates]. I can provide [evidence of good reason].", request: "Please reconsider the sanction, correct any missed payments and send the mandatory reconsideration notice.", date: ["Date on the decision letter", { months: 1 }, "Normally ask DWP by"] },
    ],
    sources: [["Scottish payment dates", "/social-security-scotland-payment-dates"], ["Request Winter Heating Payment", "https://www.mygov.scot/winter-heating-payment/make-request"], ["Universal Credit contacts", "https://www.gov.uk/universal-credit/contact-universal-credit"], ["Sanctions", "https://www.gov.uk/guidance/universal-credit-sanctions"], ["Hardship payments", "https://www.gov.uk/universal-credit-advance-hardship-payment/payments-stopped-reduced"], ["Urgent help today", "/struggling-right-now-scotland"]],
    related: ["adp-redetermination", "rent-arrears-scotland"],
  },
  "council-tax-disputes-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Council Tax appeals in Scotland | Wrong bill or reduction",
    description: "Challenge your Council Tax band, bill, discount or Council Tax Reduction decision. Check who deals with each problem and draft a review request to your council.",
    heading: "Is your Council Tax bill wrong?",
    intro: "Check three things on the bill. Is it for the right address and dates? Is the band right? Has the council applied every discount and reduction you qualify for?",
    priority: "Keep paying what’s due while the dispute is looked at. If you can’t pay or have a summary warrant or a letter from sheriff officers, contact the council and a free debt adviser today.",
    steps: [
      ["The name, dates or discount are wrong", "Write to the council. If you disagree with its reply or hear nothing for two months, you can normally appeal to the Local Taxation Chamber. The usual four months runs from your original written notice to the council."],
      ["The band looks wrong", "Check the valuation list for similar homes nearby. The assessor handles the band. You normally have six months after becoming liable to make a proposal. Other grounds can apply. A review could increase the band."],
      ["Council Tax Reduction is missing", "Ask the council in writing for a review within two months of the determination. If still unhappy, normally apply to the Local Taxation Chamber within 42 days of the review decision being sent. You can also apply if more than two months pass without a reply."],
      ["What about the £100 energy payment?", "If a later decision shows you qualified for Council Tax Reduction on 30 November 2026, ask the council to check your £100 payment too. Even a small reduction can matter in bands E to H."],
    ],
    evidence: ["Bills for the period in dispute", "Move dates, tenancy or discount evidence", "Your original email to the council and its reply"],
    routes: [
      { label: "Bill or discount", action: "Send the correction to Council Tax billing. Keep the sent date for any appeal.", opening: "I dispute the Council Tax bill for [period and property].", detail: "The bill says [details]. The correct position is [dates, household or exemption] as shown by [evidence].", request: "Please correct the bill or explain your decision in writing, including how to appeal." },
      { label: "Reduction refused", action: "Send this to the council’s Council Tax Reduction team.", opening: "Please review my Council Tax Reduction decision.", detail: "You used [figures]. My circumstances for that period were [income and household details]. I can show this with [proof].", request: "Please recalculate the award for the affected dates, check any linked payments and send your reasons and review rights.", date: ["Date of the determination", { months: 2 }, "Request a council review by"] },
      { label: "Wrong band", action: "Use the Scottish Assessors site to check your grounds and submit the official proposal. An informal query won’t protect a proposal deadline.", opening: "I am querying the Council Tax band for [property].", detail: "Comparable homes at [addresses] are in band [band]. They are similar because [size, layout and location].", request: "Please explain the valuation and confirm how to make a formal proposal and the time limit that applies." },
      { label: "Arrears or recovery letter", action: "Ask for a breakdown now. Contact the sender as well. A query does not stop recovery.", opening: "Please urgently check the Council Tax balance being recovered.", detail: "Your notice covers [period]. The disputed payment, reduction or liability is [details].", request: "Please provide an itemised balance, check my evidence and confirm whether you will pause recovery while you investigate." },
    ],
    sources: [["Check your band", "/check-council-tax-band"], ["Council Tax Reduction", "/council-tax-reduction-scotland"], ["£100 payment by council", "/100-energy-payment-scotland"], ["Formal band proposals", "https://www.saa.gov.uk/council-tax/council-tax-proposals/"], ["Chamber forms and deadlines", "https://www.localtaxationchamber.scot/apply"], ["Free debt advice", "https://www.moneyhelper.org.uk/en/money-troubles/dealing-with-debt/debt-advice-locator"]],
    related: ["council-complaints-scotland", "rent-arrears-scotland"],
  },
  "rent-arrears-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Rent arrears Scotland | Discretionary Housing Payment help",
    description: "Work out your rent shortfall, ask for a Discretionary Housing Payment review or challenge Housing Benefit. Get help writing to your landlord or council.",
    heading: "When your housing payment doesn’t cover the rent",
    intro: "Put the rent and your housing support side by side for the same period. If you get a weekly amount and pay monthly, multiply the weekly figure by 52 and divide by 12.",
    priority: "If you have a notice or hearing date, use the eviction guide now. Asking for rent help won’t put an eviction on hold.",
    steps: [
      ["Explain the gap", "Say how much you have to find each month, what you’ve already paid and why you can’t cover the rest. Show any change in earnings or essential costs. Give your landlord the date you contacted the council."],
      ["Discretionary Housing Payment refused or ending", "You can apply to your council if you get Housing Benefit or the housing costs element of Universal Credit. Ask for written reasons and a review by someone else. Each council sets its own timescale. There is no appeal to a Social Security Tribunal for this payment."],
      ["Housing Benefit is wrong", "Write to the council, usually within one month of the decision letter. Say clearly if you want to appeal. If the housing figure is on a Universal Credit statement, contact DWP through your journal instead."],
    ],
    evidence: ["Current rent and the payment period", "Housing award and latest rent statement", "Extra costs and any date your landlord gave you"],
    routes: [
      { label: "Explain arrears", action: "Send this to the landlord or housing officer and keep a copy.", opening: "I am writing about my rent account and the shortfall in my housing payment.", detail: "My rent is [amount] and my housing support is [amount] for the same period. I have asked [organisation] for help on [date].", request: "Please send an up to date rent statement and tell me what support you can offer while this is looked at." },
      { label: "Review rent help", action: "Follow your council’s Discretionary Housing Payment review process and check the deadline on the letter.", opening: "Please review the decision on my Discretionary Housing Payment.", detail: "My rent shortfall is [amount]. The decision missed [essential cost or circumstances]. Losing this help means [impact on my tenancy].", request: "Please ask a different officer to consider this information and give me a written decision with reasons." },
      { label: "Housing Benefit appeal", action: "Follow the appeal instructions in the council letter, including how to sign it.", opening: "I wish to appeal the Housing Benefit decision.", detail: "The decision used [figure or dates]. I disagree because [reason and proof].", request: "Please correct the award or forward my appeal to the tribunal and confirm receipt.", date: ["Date on the Housing Benefit decision", { months: 1 }, "Normally appeal by"] },
    ],
    sources: [["How to apply for a Discretionary Housing Payment", "/blog/discretionary-housing-payment-scotland"], ["Rent shortfall by area", "/blog/local-housing-allowance-rent-shortfall-scotland"], ["Scottish review rules", "https://www.gov.scot/publications/scottish-discretionary-housing-payments-guidance-manual/pages/4/"], ["Housing Benefit appeal example", "https://www.highland.gov.uk/benefits-money-help/housing-benefit/6"]],
    related: ["eviction-notice-scotland", "missing-benefits-scotland"],
  },
  "damp-and-mould-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Awaab’s Law Scotland | Damp and mould repair deadlines",
    description: "Check when your landlord should investigate damp or mould in Scotland. Calculate the dates, write a repair complaint and find the right route for your tenancy.",
    heading: "Damp and mould in your rented home",
    intro: "A phone call can start the clock. Note the date your landlord first knew about the damp or mould. You might have got a repair number days later.",
    priority: "Is there a risk to you right now? Call the emergency repairs team. Awaab’s Law doesn’t give your landlord more time to deal with urgent risks.",
    steps: [
      ["What should happen first?", "From 6 October 2026, the rules cover most private and social landlords. They have 10 working days to check the problem. They then have three working days to send you a written report."],
      ["When should repairs start?", "If the check finds that work is needed to make your home safe, it should start within five working days of that check. A social landlord normally has 20 working days to finish once work starts. A private landlord must finish as soon as reasonably practicable."],
      ["Has the landlord been delayed?", "Some delays may be outside your landlord’s control. Ask them to put the reasons and new dates in writing. Ask what they can do to keep you safe now. Keep a note of when you offered access and any visits they missed."],
      ["If a formal complaint doesn’t resolve it", "Rent from the council or a housing association? Ask about compensation under the Right to Repair scheme. You can take the complaint to the SPSO. If you rent privately, try the council’s environmental health team. You can also ask the Housing and Property Chamber to check the Repairing Standard."],
    ],
    evidence: ["Dated photos of each affected room", "When the landlord knew and repair reference", "Visit dates, reports, work started and any continuing risk"],
    routes: [
      { label: "Report it for the first time", action: "Tell the landlord or agent where you’ve seen it. Keep proof you sent the report.", opening: "I am reporting damp or mould in my home.", detail: "It affects [rooms and surfaces]. I first noticed it on [date]. It is affecting the household in this way [impact].", request: "Please confirm when a competent person will investigate, what you can do immediately and when I will receive your written findings." },
      { label: "Council or housing association", action: "Make a formal complaint. Ask for a written reply about your Right to Repair claim.", opening: "Please record a formal complaint about the handling of damp or mould in my home.", detail: "I first reported this on [date]. Since then [visits, work or delays]. The problem still affects [rooms and impact].", request: "Please give me the investigation findings, repair dates and interim measures. Please also check whether Right to Repair compensation is due." },
      { label: "Private landlord", action: "Write to your landlord. Keep a copy and proof they got it. You may need both for the tribunal.", opening: "I am giving written notice of a damp or mould problem that remains unresolved.", detail: "The problem is [location and extent]. You were told on [date]. Since then [action or lack of action].", request: "Please send the written investigation summary and explain when work will begin and finish to meet the Repairing Standard. Tell me what you can do in the meantime." },
    ],
    sources: [["Scottish tenant guidance", "https://www.gov.scot/publications/awaabs-law-guidance-tenants-scotland/pages/4/"], ["Scope and exceptions", "https://www.gov.scot/publications/awaabs-law-guidance-landlords-scotland/pages/2/"], ["Repair rules and timescales", "https://www.legislation.gov.uk/ssi/2026/173/made"], ["Enforcement and compensation", "https://www.gov.scot/publications/awaabs-law-guidance-landlords-scotland/pages/7/"], spso],
    related: ["council-complaints-scotland", "eviction-notice-scotland"],
  },
  "eviction-notice-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Eviction notice Scotland | Notice to Leave and tribunal help",
    description: "Received a Notice to Leave or sheriff court papers? Check the eviction process for your tenancy, prepare for the Housing Tribunal or challenge a homeless decision.",
    heading: "Your landlord wants you to leave",
    intro: "Look at the top of the letter. Is it a notice from your landlord? Has your landlord asked a tribunal to evict you? Or has it already made an eviction order?",
    priority: "No safe place to stay? Call your council’s homelessness team now. Check any dates in your court or tribunal papers. Get housing advice today. Don’t wait for our reply.",
    steps: [
      ["Private residential tenancy", "A Notice to Leave should say why your landlord wants you to leave. Check when they can first apply to the Housing and Property Chamber. You’ll usually get 28 or 84 days. It depends on the reason and how long you’ve lived there. You don’t have to go just because you got a notice. If you stay, your landlord needs an eviction order."],
      ["Council or housing association", "With a Scottish secure tenancy, you’ll usually get a notice of proceedings before the sheriff court hears the case. If you owe rent, ask for a rent statement. Ask what help they offered first. The rules can differ for lodgers, older tenancies and temporary accommodation."],
      ["Already got hearing papers?", "Check when you must reply. Look for a hearing or case management discussion date. Go even if you’re in talks with the landlord. Ask a housing adviser to check the grounds and the proof. Would it be reasonable to make you leave?"],
      ["The council turned down my homeless application", "Ask the council to put its reasons in writing. You normally have 21 days from when they tell you to ask for a review. Ask for a place to stay while they check. Get advice before you turn down a home. It could change the help you get."],
    ],
    evidence: ["Your tenancy agreement and start date", "The notice, envelope, grounds and hearing papers", "Rent record, payments and attempts to resolve the issue"],
    routes: [
      { label: "Notice to Leave", action: "Ask the landlord for more details. Show the notice to a housing adviser now.", opening: "I have received a Notice to Leave. I am seeking advice about it.", detail: "I received the notice on [date]. It gives [ground] and [date]. I need clarification of [issue].", request: "Please send the evidence behind the grounds and explain how you calculated the notice period. I have not agreed to end my tenancy." },
      { label: "Council or housing association notice", action: "Send this to your housing officer. Reply to any court papers as well.", opening: "Please urgently review the proposed action against my tenancy.", detail: "I received [notice] on [date]. My circumstances are [details]. I have already tried [steps].", request: "Please send the evidence and account records you rely on, explain the steps taken to avoid eviction and confirm whether you will pause the action." },
      { label: "Tribunal or court papers", action: "Ask a housing adviser for urgent help. You must still reply to the court or tribunal as directed.", opening: "I need urgent advice about an eviction case.", detail: "The papers are from [court or tribunal]. My response is due [date]. The hearing is [date]. The landlord says [grounds]. I disagree because [facts].", request: "Can you check the notice and evidence, help me respond and confirm whether you can represent me before the hearing?" },
      { label: "Homelessness decision", action: "Send this to the council’s homelessness team now. If you’re late, say why and ask them to accept it.", opening: "I request a review of the homelessness decision.", detail: "I disagree with [decision] because [facts or circumstances missed]. I currently have [where I can stay and for how long].", request: "Please arrange a review by a senior officer who was not involved and confirm temporary accommodation while it is considered.", date: ["Date the council told you", { days: 21 }, "Normally request a review by"] },
    ],
    sources: [["Urgent local contacts", "/struggling-right-now-scotland"], ["Private residential tenancies", "https://www.mygov.scot/tenant-eviction/private-residential-tenancy"], ["Social housing and court", "https://scotland.shelter.org.uk/housing_advice/eviction/social/court"], ["Tribunal hearings and representation", "https://housingandpropertychamber.scot/apply-tribunal/evictions-civil-proceedings/eviction-civil-proceedings-faq"], homeless],
    related: ["rent-arrears-scotland", "rent-increase-and-deposit-scotland"],
  },
  "rent-increase-and-deposit-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Rent increase notice and tenancy deposit disputes Scotland",
    description: "Check a private rent increase notice in Scotland, contact Rent Service Scotland or challenge a tenancy deposit deduction. Prepare a letter to your landlord.",
    heading: "Rent increases and tenancy deposits",
    intro: "Start with your tenancy agreement. If it says private residential tenancy, your landlord normally needs to give at least three months’ notice in the right form and can only raise rent once in 12 months.",
    priority: "For a private residential tenancy, check the date you received the rent notice. A letter to your landlord alone won’t refer the increase to Rent Service Scotland.",
    steps: [
      ["Challenging a rent rise", "For notices received before 1 April 2027 the usual referral window is 21 days from receipt. Return Part 3 and apply to Rent Service Scotland in time. The rent officer can set a higher rent. From 1 April 2027 the new rules allow 30 days and cap the decision at the proposed rent. Check which rules apply to your notice."],
      ["A deduction from the deposit", "Ask for an itemised list, photos and receipts. Compare the inventory at the start with the one at the end. If you disagree, open a dispute with the deposit scheme by its deadline."],
      ["The deposit was never protected", "Unless exempt, the landlord normally has 30 working days from the tenancy starting to lodge the deposit with an approved scheme. You can apply to the Housing and Property Chamber during the tenancy or within three months of it ending. Don’t let correspondence run down that time."],
      ["Are you an owner disputing a property factor’s work?", "Write to the factor with the duty or part of the Code of Conduct you believe they failed to meet. Give them a reasonable opportunity to sort it out. Keep their response for a possible application to the Housing and Property Chamber."],
    ],
    evidence: ["Tenancy, rent and deposit amounts", "Date the notice arrived or tenancy ended", "Inventory, photographs and scheme reference"],
    routes: [
      { label: "Rent increase", action: "Use the official referral route if disputing the amount. This asks for clarification only.", opening: "Please clarify the rent increase notice I received.", detail: "The current rent is [rent]. The proposed amount is [rent] from [date]. My last increase was [date].", request: "Please confirm the notice dates, basis for the amount and any comparable rents you have used." },
      { label: "Deposit deductions", action: "Send this to the landlord or agent and open the scheme dispute promptly.", opening: "I dispute the proposed deductions from my tenancy deposit.", detail: "You propose retaining [amount] for [item]. My inventory and photographs show [condition].", request: "Please provide the cost breakdown and supporting receipts and arrange release of the undisputed amount." },
      { label: "No scheme details", action: "Check with all three approved schemes and keep their replies.", opening: "Please confirm where you protected my tenancy deposit.", detail: "I paid [amount] on [date] for the tenancy starting [date]. I have not been able to confirm protection.", request: "Please send the name of the scheme, date lodged, amount and reference immediately." },
      { label: "Owner with a factor complaint", action: "Check the written statement of services and use the factor’s complaints procedure. Keep proof that they received it.", opening: "I am notifying you of a complaint about your duties as property factor.", detail: "Your written statement or the Code of Conduct says [duty]. On [dates] you [what happened]. My evidence is [records].", request: "Please investigate, explain the charge or failure and set out what you will do to resolve it and when." },
    ],
    sources: [["Property factor complaints", "https://housingandpropertychamber.scot/apply-tribunal/property-factors/property-factors-faq"], ["Rent Service Scotland procedure", "https://www.mygov.scot/tenant-rent-increase/private-residential-tenancy"], ["Changes from April 2027", "https://www.gov.scot/policies/private-renting/tenant-rights-and-protections/"], ["Getting your deposit back", "https://www.mygov.scot/tenant-deposits/get-deposit-back"], ["Unprotected deposits", "https://www.mygov.scot/tenant-deposits/deposit-not-protected"]],
    related: ["rent-arrears-scotland", "eviction-notice-scotland"],
  },
  "council-complaints-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "How to complain about your council in Scotland | SPSO",
    description: "Write a council complaint, ask for a stage 2 investigation or contact the Scottish Public Services Ombudsman. Check when to request a review or appeal instead.",
    heading: "Complain about your council in Scotland",
    intro: "If the council hasn’t done what it promised, ask it to put that right. If you need a decision changed, check for a review or appeal first. You may need to do both.",
    priority: "A complaint won’t extend an appeal deadline. Check your letter now, especially for homelessness, school places, Council Tax or benefits.",
    steps: [
      ["Start with what you want fixed", "Give the date, the service and what went wrong. If you reported a broken boiler three times, list the dates and missed appointments. Ask for a repair date and what the council will do in the meantime."],
      ["Ask for a formal investigation", "Normally complain within six months of the event or finding out about it. Early resolution usually takes five working days. Ask for stage 2 promptly if the reply misses the point. Normally ask for stage 2 within the original six months or within two months of the first reply, whichever is later. The usual investigation target is 20 working days. Ask for a revised date if they need longer."],
      ["After the final reply", "Send the SPSO your original complaint, the final response and the points still unanswered. The usual 12 months starts when you first knew about the problem. If the council is delaying, contact the SPSO before that time runs out."],
      ["Which decisions have another route?", "A refused Crisis Grant or Community Care Grant has its own Scottish Welfare Fund review. A homelessness decision normally has a 21 day review period. For a school place or Council Tax dispute use the appeal route on the letter."],
    ],
    evidence: ["Dates of contact and reference numbers", "What the council said it would do", "What remains unresolved and the effect on you"],
    routes: [
      { label: "First complaint", action: "Send this through the council’s complaints service. Ask for a reference.", opening: "Please record a formal complaint about [service].", detail: "On [date] I reported [problem]. I was told [promise]. Since then [events and impact].", request: "Please put this right by [practical action], tell me who is dealing with it and confirm when I can expect a reply." },
      { label: "Stage 2", action: "Use the instructions in the first reply to request an investigation now.", opening: "Please move my complaint to stage 2 for investigation.", detail: "Your response dated [date] says [answer]. It does not address [specific points]. The attached record shows [evidence].", request: "Please investigate each outstanding point and send me your findings, proposed remedy and the next steps if I disagree." },
      { label: "Final response received", action: "Check the SPSO can look at it, then use its complaint form. Explain any delay.", opening: "I would like the Scottish Public Services Ombudsman to look at how the council dealt with my complaint.", detail: "I first knew about the problem on [date]. I complained on [date] and received the final response on [date]. The outstanding issue is [failure and impact].", request: "Please consider whether the council followed the correct process and whether it should [remedy].", date: ["Date you first knew about the problem", { months: 12 }, "Normally contact the SPSO by"] },
    ],
    sources: [["Find your council", "https://www.mygov.scot/find-your-local-council"], ["Example of the council deadlines", "https://www.edinburgh.gov.uk/downloads/file/22145/complaints-procedure-for-customer"], ["Scottish Government complaints guide", "https://www.gov.scot/publications/local-government-make-a-complaint/"], ["SPSO time limit", "https://www.spso.org.uk/there-time-limit-for-sending-complaint-to-you"], spso, ["Benefit and grant reviews", "/benefit-or-crisis-grant-rejected-scotland"], ["Homelessness reviews", "/advice/eviction-notice-scotland"], ["Council Tax appeals", "/advice/council-tax-disputes-scotland"]],
    related: ["blue-badge-and-social-care", "school-appeals-scotland", "damp-and-mould-scotland"],
  },
  "blue-badge-and-social-care": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Blue Badge refusals and social care reviews in Scotland",
    description: "Ask your council to look again at a Blue Badge refusal, a care assessment or a cut to your support. Prepare evidence and a written request for a review.",
    heading: "When a Blue Badge or care assessment misses the point",
    intro: "If the council turned down your Blue Badge or cut your care, check its reasons. Your report might say you can use the stairs. Do you need someone beside you each time? Tell the council that.",
    priority: "Check how to ask for a review in your letter. If you’re left without care you need today, call the council’s social work duty team now.",
    steps: [
      ["Blue Badge refused", "Ask which test the council used. Check the refusal letter for how to ask them to look again. Give an example that relates to that test. Ask for a senior officer who had no part in the first decision. There’s no general 28 day appeal for every Blue Badge refusal."],
      ["Care hours cut or support refused", "Ask for the care assessment, the goals you agreed and how they worked out the budget. Compare your old care plan with the new one. If your needs have changed, ask for a fresh check. Tell them what you’re left without today."],
      ["Self-directed support", "Ask how each Self-directed Support option would meet your needs. Check what the budget will cover. If the council got the process wrong, make a complaint. If that doesn’t work, ask the SPSO if it can help."],
    ],
    evidence: ["What the assessment actually says", "A recent journey or day when you needed help", "What support was withdrawn and any immediate risk"],
    routes: [
      { label: "Blue Badge refusal", action: "Follow the steps in the letter. Send any new proof that backs up your case.", opening: "Please reconsider my Blue Badge application.", detail: "The decision says [reason]. On a typical journey [what happens, distance, stops and help needed]. The assessment missed [fact].", request: "Please confirm the criteria used and ask a senior officer who was not involved to review this evidence." },
      { label: "Social care decision", action: "Send this to your social worker or the council. If you’re at risk, call them now.", opening: "Please review my care assessment and support plan.", detail: "I was receiving [support]. The change means [specific unmet need and risk]. My circumstances have changed in these ways [details].", request: "Please send the assessment and budget calculation, arrange a review and confirm how my essential needs will be met in the meantime." },
    ],
    sources: [["Blue Badge eligibility", "https://www.mygov.scot/apply-blue-badge"], ["Scottish Blue Badge guidance", "https://www.gov.scot/publications/foi-202400445985/"], ["Social care guidance", "https://www.gov.scot/publications/statutory-guidance-accompany-social-care-self-directed-support-scotland-act-2013-updated-2025/pages/11/"], ["Disability support", "/disability-support-scotland"]],
    related: ["council-complaints-scotland", "adp-redetermination"],
  },
  "school-appeals-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "School placing request appeals and transport in Scotland",
    description: "Check the appeal route for a refused school placing request, school transport or additional support needs. Prepare the facts and write to the right team.",
    heading: "Challenge a school decision in Scotland",
    intro: "You may need to challenge more than one decision. The school place, the journey and help in class each have their own rules. Start with the letter you want to challenge.",
    priority: "You usually have 28 days from getting a placing refusal to appeal. Some cases go to a tribunal instead. Check your route now. Don’t wait for a school meeting.",
    steps: [
      ["Placing request refused", "Follow the steps in your letter to contact the education appeal committee. Say which reason you disagree with and why. What would the move mean for your child? If the school says it’s full, ask to see the figures."],
      ["Additional support needs", "Some cases go to the Additional Support Needs Tribunal. These include special school places and some cases with a co-ordinated support plan. For a refused place you usually have two months. Check what the tribunal can hear. For other disputes, ask about mediation or independent adjudication."],
      ["Transport refused", "Ask your council for its rules and the route it used. Walk the route if it’s safe. Note any gaps in the pavement, busy crossings and poor lighting. Explain any help your child needs. Check the local time limit in your letter."],
    ],
    evidence: ["The decision and date you received it", "The rule or refusal ground the council used", "Specific facts about access, distance or support"],
    routes: [
      { label: "School place", action: "Check which body hears your appeal. Use these notes to fill in its form.", opening: "I wish to appeal the refusal of my placing request for [school].", detail: "The reason given is [ground]. I disagree because [facts]. The impact on my child is [effect].", request: "Please confirm receipt and send the evidence relied on, the hearing arrangements and the date for submitting further information." },
      { label: "Transport", action: "Check the council’s deadline. Send a map if you think it used the wrong route.", opening: "I request a review of the school transport decision.", detail: "The council used [route or policy]. The issue at [location] is [risk or barrier]. My child needs [support].", request: "Please explain how the route and needs were assessed and reconsider eligibility under the local policy." },
      { label: "Support in school", action: "Write to the school and the council. You must still apply to the tribunal if you want it to hear the case.", opening: "Please review the support in place for my child.", detail: "The agreed support is [plan]. In practice [what is missing]. This affects learning or attendance by [example].", request: "Please confirm who will provide the support, when it will start and how we can formally challenge the decision if we disagree." },
    ],
    sources: [["Placing request legislation", "https://www.legislation.gov.uk/ukpga/1980/44/section/28C"], ["Specialist tribunal", "https://www.healthandeducationchamber.scot/additional-support-needs/54"], ["Resolving support disputes", "https://www.gov.scot/publications/supporting-childrens-learning-code-practice-statutory-guidance-education-additional-support-learning-scotland-act-2004-fourth-edition-2026/pages/8/"], ["Scottish schools", "/schools"]],
    related: ["council-complaints-scotland", "blue-badge-and-social-care"],
  },
  "employment-rights-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Unpaid wages and unfair dismissal in Scotland | Acas help",
    description: "Check missing wages, prepare a grievance letter or appeal a dismissal. Find the Acas early conciliation and Employment Tribunal time limits for Scottish workers.",
    heading: "Missing wages or lost your job?",
    intro: "Start with the date your pay was due or your job ended. You could run out of time to make a claim while you wait for a reply from work.",
    priority: "Contact Acas now. An appeal at work or a grievance won’t stop the clock. For some claims you have just seven days to ask for interim relief.",
    steps: [
      ["Pay, holiday pay or final wages missing", "Check your hours, rate and days off against your payslip. Look at gross pay first, before tax or other sums come off. Show the pay team what’s missing. Ask when they’ll pay it."],
      ["Appealing a dismissal", "Ask why you lost your job. Get the reasons in writing and check the time limit to appeal. Point out any mistakes, proof they missed or unfair steps. Thinking of leaving and claiming constructive dismissal? Get advice before you resign."],
      ["Acas early conciliation", "For most unfair dismissal and unpaid wage claims, the date matters. From 1 October 2026, you usually have six months less one day to notify Acas. For earlier cases it was usually three months less one day. Check your own claim. A formal notice in time normally pauses the clock. A call to the helpline alone won’t."],
      ["What about length of service?", "For ordinary unfair dismissal, you usually need two years in the job if it ends before 1 January 2027. From then, you usually need six months. Different rules can apply to discrimination, whistleblowing and some other claims."],
    ],
    evidence: ["Contract, rotas and payslips", "The disputed payday or last day of employment", "Grievance, meeting notes and dismissal or appeal letter"],
    routes: [
      { label: "Pay shortfall", action: "Write to your manager or the pay team. Keep a copy you can get to after you leave.", opening: "Please check my pay for [period].", detail: "I worked [hours] at [rate]. My expected gross pay was [amount]. My payslip shows [amount], leaving [shortfall].", request: "Please send me your calculation, correct the payslip and confirm by [date] when any shortfall will be paid." },
      { label: "Formal grievance", action: "Use the grievance process at work. Check your Acas deadline too.", opening: "I am raising a formal grievance under the company procedure.", detail: "On [dates] the following happened [events]. I raised this with [role] and the response was [reply]. The effect has been [impact].", request: "Please investigate, arrange a meeting and confirm your decision and right of appeal in writing. I am asking for [outcome]." },
      { label: "Dismissal appeal", action: "Write to the person named in your letter. Contact Acas too if you may have a claim.", opening: "I am appealing the decision to dismiss me.", detail: "I was told [reason] on [date]. I disagree because [facts, evidence or procedural problem].", request: "Please arrange an appeal hearing, share the evidence relied upon and reconsider the decision. The outcome I am seeking is [outcome]." },
    ],
    sources: [["Check minimum wage", "/minimum-wage-scotland"], ["Acas on unpaid wages", "https://www.acas.org.uk/if-your-wages-are-not-paid/raising-an-issue-with-your-employer"], ["Tribunal time limits", "https://www.acas.org.uk/employment-tribunal-time-limits"], ["Changes to dismissal law", "https://www.acas.org.uk/dismissals/law-changes"], ["Notify Acas", "https://www.acas.org.uk/early-conciliation"]],
    related: ["missing-benefits-scotland", "rent-arrears-scotland"],
  },
  "energy-bill-complaints": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Energy bill complaints in Scotland | Energy Ombudsman",
    description: "Dispute a gas or electricity bill, check the 12 month back billing rules and prepare a complaint for your supplier or the Energy Ombudsman.",
    heading: "Challenge a gas or electricity bill",
    intro: "If a bill suddenly jumps, check the meter serial number, the opening and closing readings and whether they were estimated. A wrong starting reading can leave you paying for somebody else’s usage.",
    priority: "If you’re about to lose supply, contact your supplier now. Ask for emergency support and tell them if anyone relies on powered medical equipment.",
    steps: [
      ["Check the dates and readings", "Photograph the reading and meter number. Compare them with the bill and the reading you took when you moved in. Ask for the charges to be split by date, unit rate, standing charge and payment."],
      ["Can they bill you for more than a year?", "Ofgem’s back billing rules can protect you against newly billed usage over 12 months old where the supplier failed to bill correctly. An accurate bill already sent can still be owed. Obstructing access or ignoring payment requests can affect protection."],
      ["When can the Energy Ombudsman help?", "Raise a formal complaint with the supplier first. After eight weeks without a resolution, or sooner if you get a deadlock letter, you can normally take the dispute to the Energy Ombudsman. Refer within 12 months of the deadlock letter."],
    ],
    evidence: ["Meter number and dated reading", "Bills and amounts already paid", "First complaint date and any deadlock letter"],
    routes: [
      { label: "Wrong reading or charges", action: "Send to the supplier’s complaints team and ask for a complaint number.", opening: "I am making a formal complaint about my energy bill.", detail: "The bill for [dates] uses [reading]. My meter number and actual reading on [date] are [details]. The difference is [amount or units].", request: "Please check the meter details, provide a breakdown and issue a corrected bill. Please confirm what will happen to the disputed amount while you investigate." },
      { label: "Old charges added", action: "Ask for the original bills and which charges appeared for the first time.", opening: "Please investigate the backdated charges on my bill under Ofgem’s back billing rules.", detail: "The bill dated [date] includes charges for [period]. Previous bills and meter readings show [details].", request: "Please identify when each amount was first billed, explain how the 12 month rule applies and remove any charges I am protected against." },
      { label: "Escalate the complaint", action: "Use the Energy Ombudsman process and include the original complaint and supplier’s response.", opening: "Please investigate my unresolved energy complaint.", detail: "I complained on [date]. The supplier’s response was [reply or lack of response]. The issue still outstanding is [facts and effect].", request: "I would like [correction, refund or other remedy]. My supporting evidence is [list]." },
    ],
    sources: [["Ofgem back billing protection", "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/what-do-if-you-get-back-bill"], ["Energy Ombudsman process", "https://www.energyombudsman.org/our-process"], ["Calculate electricity costs", "/electricity-cost-calculator-scotland"], ["Emergency help", "/struggling-right-now-scotland"]],
    related: ["consumer-complaints-scotland", "missing-benefits-scotland"],
  },
  "consumer-complaints-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Consumer rights Scotland | Refunds and bank complaints",
    description: "Ask for a refund, check chargeback and Section 75, or complain to your bank. Write a letter and check the Financial Ombudsman deadline.",
    heading: "When a company won’t refund you",
    intro: "Start with what you bought, what the seller agreed to supply and what you actually received. Keep a copy of the advert before it disappears.",
    priority: "If money is being taken fraudulently, call your bank now using the number on your card. Don’t wait for a reply from the seller or from us.",
    steps: [
      ["Faulty goods or a change of mind?", "Faulty goods normally have a 30 day period to reject them for a refund. Perishables can have less time. For many online purchases you can tell the seller you’re cancelling within 14 days of delivery and have another 14 days to return the goods. Exceptions apply, including some personalised items."],
      ["How did you pay?", "Ask your card provider promptly about chargeback. The usual window is around 120 days but the start date varies. With qualifying credit, Section 75 can cover breach of contract or misrepresentation where the cash price of the item is over £100 and no more than £30,000, even if you paid only a deposit on credit."],
      ["Taking a bank complaint further", "Give the financial firm the chance to investigate. Most complaints have an eight week response period. Some payment complaints have shorter limits. You normally have six months from the date on the final response to refer to the Financial Ombudsman. It deals with the financial firm’s actions."],
    ],
    evidence: ["Receipt, advert or agreed specification", "Delivery photos and any repair or return record", "How you paid, dates of contact and the final response"],
    routes: [
      { label: "Ask the seller", action: "Send the complaint to the business that sold you the goods or service.", opening: "I am making a complaint about [goods or service] purchased on [date].", detail: "I paid [amount] for [what was agreed]. What I received was [problem]. I raised this on [date].", request: "Please arrange [refund, repair or other remedy] and confirm your response by [reasonable date]." },
      { label: "Ask the card provider", action: "Use your provider’s secure channel. Never put your full card number or security code in this draft.", opening: "Please consider a claim in respect of my purchase from [seller].", detail: "The item cost [amount]. I paid [amount and method] on [date]. The problem is [breach or misrepresentation]. The seller has [response].", request: "Please consider chargeback and any applicable Section 75 rights. Confirm what evidence you need and any deadlines." },
      { label: "Financial Ombudsman", action: "Use the Financial Ombudsman complaint process. Check the time limit in the firm’s response.", opening: "Please look at my complaint about [financial firm].", detail: "The firm did [action]. I complained on [date]. I disagree with the outcome because [facts]. My loss or inconvenience is [impact].", request: "Please consider [specific remedy] in light of [evidence].", date: ["Date on the firm’s final response", { months: 6 }, "Normally refer to the ombudsman by"] },
    ],
    sources: [["Scottish consumer advice", "https://www.mygov.scot/consumer-rights"], ["Refunds and returns", "https://www.gov.uk/accepting-returns-and-giving-refunds"], ["Chargeback and Section 75", "https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/goods-services-bought-credit"], ["Financial Ombudsman time limits", "https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/expect/time-limits"], ["Complaining to a financial firm", "https://www.fca.org.uk/consumers/how-complain"]],
    related: ["simple-procedure-scotland", "energy-bill-complaints"],
  },
  "simple-procedure-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Small claims court Scotland | Simple Procedure help",
    description: "Making or defending a Simple Procedure claim in the sheriff court? Write a letter before action, check the response form and prepare evidence for Civil Online.",
    heading: "Small claims and Simple Procedure in Scotland",
    intro: "If someone owes you money, start by checking the amount, who owes it and the evidence. For most straightforward claims of £5,000 or less, Scotland uses Simple Procedure in the sheriff court.",
    priority: "Already received court papers? Find the last date for response on Form 3D. Writing to the other side alone won’t protect you from a court order.",
    steps: [
      ["Before you raise a claim", "Try to resolve it in writing first. Identify the correct person or legal company, specify the sum and how you worked it out, and allow reasonable time to respond. Consider court fees, exemptions, expenses and whether the other side could pay."],
      ["Making the claim", "Check which sheriff court has jurisdiction, usually where the respondent lives or trades. Use Civil Online and Form 3A. Follow the timetable for service and response. If nobody responds you normally need to apply for a decision using Form 7A within two weeks of the response deadline."],
      ["Responding to a claim", "If disputing any part, follow Form 4A and ensure the court and claimant receive the required copies in time. If admitting liability but needing time, check whether Form 5A is available. Check the court has received any settlement notification."],
      ["Who can speak for you?", "A lay representative may be able to help under the court rules. Check the procedure with the sheriff clerk. We can help you put events in order and consider requests for support individually."],
    ],
    evidence: ["Agreement, invoice and proof of payment", "Events in date order and the amount disputed", "Court timetable, claim number and correspondence"],
    routes: [
      { label: "Letter before action", action: "Give a reasonable reply date and keep proof of delivery. Check any legal time limits separately.", opening: "I am writing to give you an opportunity to resolve this dispute before I consider a court claim.", detail: "On [date] we agreed [terms]. You have [what happened]. I calculate the outstanding sum as [breakdown]. I have already tried [steps].", request: "Please pay [amount] or explain what you dispute by [date]. I am willing to consider a practical proposal to resolve this." },
      { label: "Prepare my claim", action: "Use these notes to prepare the official claim. Do not submit them instead of Form 3A.", opening: "I am seeking [amount or order] from [respondent].", detail: "The agreement was [terms]. The relevant dates and events are [chronology]. The evidence for each point is [documents].", request: "I calculated the amount as follows [calculation]. I tried to resolve the dispute on [dates] with this result [reply]." },
      { label: "Prepare my response", action: "Use these notes to fill in the court response. Contact the sheriff clerk urgently if you’re running out of time.", opening: "My position on the claim is [dispute all or part and specify which part].", detail: "The claimant says [point]. I disagree because [facts]. The documents that support this are [list].", request: "I ask the court to [outcome and reasons]. My calculation of any amount due is [breakdown]." },
    ],
    sources: [["Raise a Simple Procedure claim", "https://www.scotcourts.gov.uk/taking-action/simple-procedure/how-to-make-a-claim-with-simple-procedure/"], ["Respond to a claim", "https://www.scotcourts.gov.uk/taking-action/simple-procedure/responding-to-a-claim/"], ["Lay representation", "https://www.scotcourts.gov.uk/taking-action/simple-procedure/representation-and-advice/"]],
    related: ["consumer-complaints-scotland", "private-parking-fines-scotland"],
  },
  "private-parking-fines-scotland": {
    checked: "2026-12-31", updated: "2026-12-31",
    title: "Private parking fines Scotland | Appeal a parking ticket",
    description: "Check a private Parking Charge Notice or council Penalty Charge Notice in Scotland. Gather evidence, prepare your appeal and check what happens after rejection.",
    heading: "Appeal a parking ticket in Scotland",
    intro: "Look for the full name at the top. A Parking Charge Notice from a company and a Penalty Charge Notice from a council can both say PCN. They follow different rules.",
    priority: "Check the deadline and discount terms on the notice before you act. If you have sheriff court papers, respond to the court by its deadline.",
    steps: [
      ["Private car park", "A company such as Parkingeye or Euro Car Parks is claiming a charge under the parking terms. Check the signs at the entrance and where the car was parked, the payment record, any registration error and the time shown. A shop or landowner may be able to cancel it."],
      ["If the operator rejects your appeal", "Use the independent appeal route and deadline in the rejection, which may be POPLA or the IAS. Keep the rejection and appeal code. A debt collection letter is different from a claim from the sheriff court."],
      ["Council penalty", "Use the council’s appeal route. If a Notice to Owner arrives, make formal representations by the date shown even if you already challenged the ticket informally. A Notice of Rejection normally gives 28 days from receipt to appeal to the Scottish tribunal."],
    ],
    evidence: ["Notice type, issuer, date and location", "Signs, ticket or payment app receipt", "Any rejection, appeal code and deadlines"],
    routes: [
      { label: "Private parking charge", action: "Use the form the firm gives you. Stick to facts you can check.", opening: "I dispute Parking Charge Notice [reference] issued for [location and date].", detail: "The stated reason is [reason]. I dispute it because [facts]. The enclosed [receipt, photographs or other record] shows [detail].", request: "Please cancel the charge or provide your evidence, the terms you rely on and details of any independent appeal." },
      { label: "Council penalty", action: "Use the instructions on the council notice for the current stage.", opening: "I challenge Penalty Charge Notice [reference] issued at [place and time].", detail: "The ground for my challenge is [reason]. The evidence is [facts and records].", request: "Please cancel the notice or explain the decision and confirm the next formal step and its deadline." },
      { label: "Ask the landowner", action: "Contact the shop or site manager as well as observing the operator’s deadline.", opening: "Please ask your parking contractor to cancel notice [reference].", detail: "The visit was on [date]. The circumstances were [facts]. I have [evidence of visit or payment].", request: "Please confirm in writing if you have arranged cancellation with the operator." },
    ],
    sources: [["Private parking in Scotland", "https://www.citizensadvice.org.uk/scotland/law-and-courts/parking-tickets/parking-tickets-on-private-land-s/"], ["Council penalties", "https://www.mygov.scot/parking-bus-lane-fine/penalty-charge-notice"], ["Transport Appeals", "https://www.generalregulatorychamber.scot/home/transportappeals/before-you-appeal"]],
    related: ["simple-procedure-scotland", "consumer-complaints-scotland"],
  },
};

export const nhsRoutes: Scenario[] = [
  { label: "Complain to the NHS", action: "Send to the practice or health board. Normally complain within six months of the event or finding out, and within 12 months of the event. Explain any delay and ask if they can accept it.", opening: "Please record my complaint about the care I received from [service].", detail: "On [date] I expected [care]. What happened was [facts]. This affected me by [impact]. I raised it with [team and date].", request: "Please explain what happened, answer [questions] and confirm what you will do to put this right." },
  { label: "Ask for investigation", action: "Ask the board to investigate the unresolved issues. Include your original reference.", opening: "Please investigate the outstanding points in my NHS complaint at stage 2.", detail: "The response dated [date] said [answer]. The following points remain unanswered [details].", request: "Please explain your findings, what action will be taken and when I will receive the final response." },
  { label: "Take it to the SPSO", action: "Use the SPSO complaint checker after the final reply. If delay puts the deadline at risk, contact the SPSO now.", opening: "Please consider my complaint about [NHS service].", detail: "I became aware on [date] and received the final reply on [date]. It did not address [issues]. The effect on me was [impact].", request: "Please investigate [points] and consider [remedy].", date: ["Date you first knew about the problem", { months: 12 }, "Normally contact the SPSO by"] },
];
