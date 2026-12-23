import Link from "@/components/IntentLink";
import { Aside, H2, H3, Lead, LI, P, Prose, UL } from "@/components/Prose";

/** Fraud crimes recorded by Police Scotland, Recorded Crime in Scotland 2025/26. */
const crimes = [
  { year: "2016/17", count: 7811 },
  { year: "2025/26", count: 15364 },
];

function ScottishFraud() {
  return (
    <figure className="ui my-8 rounded-2xl bg-[#082c3c] p-5 text-white sm:p-8">
      <figcaption>
        <strong className="block text-[24px] leading-tight">Fraud in Scotland has almost doubled in nine years</strong>
        <span className="mt-2 block text-[16px] leading-snug text-[#d2e6ed]">Fraud crimes recorded by Police Scotland</span>
      </figcaption>
      {crimes.map(({ year, count }, i) => (
        <div key={year} className="mt-5">
          <div className="flex justify-between text-[17px] tnum"><span>{year}</span><strong>{count.toLocaleString("en-GB")}</strong></div>
          <div className="mt-1.5 h-4 rounded-r-sm" aria-hidden="true" style={{ width: `${(100 * count) / crimes[1].count}%`, backgroundColor: i ? "#ffbc80" : "#7de0ca" }} />
        </div>
      ))}
      <p className="mt-6 text-[19px] leading-snug"><strong className="text-[#ffbc80]">17.3% were cleared up</strong> in 2025/26. That’s the lowest rate of any crime type in the figures.</p>
      <p className="mt-4 border-t border-[#507480] pt-4 text-[15px] leading-relaxed text-[#d2e6ed]">
        Scottish Government, <a className="!text-white underline underline-offset-4" href="https://www.gov.scot/publications/recorded-crime-scotland-2025-26/">Recorded Crime in Scotland 2025/26</a>. This is all recorded fraud, including scams where nobody sent a bank transfer. Plenty of people never report it at all.
      </p>
    </figure>
  );
}

export default function ScammedBankRefundScotland() {
  return (
    <Prose>
      <Lead>“Did you make the payment yourself?”</Lead>
      <P>That’s a perfectly reasonable question for the bank to ask. The worry is how many people would say yes and take it that’s them £800 down.</P>
      <P>If somebody pretending to be from your bank talked you into moving £800 to a “safe account”, the fact you sent it yourself is the very reason the bank transfer scam rules exist.</P>
      <P>Those bank rules are the same in Stornoway as they are in Southampton. Most of what’s around them is different here. The police number, the law on fraud, the court you’d use and how long you’ve got to use it. A lot of the advice online is written for England and never mentions it.</P>
      <Aside title="What’s different in Scotland">
        <UL>
          <LI><strong>Who you report it to.</strong> Police Scotland on 101. Report Fraud, which used to be Action Fraud, covers England, Wales and Northern Ireland.</LI>
          <LI><strong>The law.</strong> Fraud is a crime under Scots common law. The <a href="https://www.legislation.gov.uk/ukpga/2006/35/section/15">Fraud Act 2006</a> offences you’ll see quoted everywhere don’t extend to Scotland.</LI>
          <LI><strong>The court.</strong> Claims of £5,000 or less go to the sheriff court under <a href="#court">simple procedure</a>. There’s no county court here.</LI>
          <LI><strong>The clock.</strong> Most claims for money run out after five years. In England it’s usually six.</LI>
        </UL>
      </Aside>

      <H2 id="now">What to say on the first call</H2>
      <P>Hang up on whoever contacted you. Use the number on your card or statement, or contact the bank through its usual app. If you let them take control of your phone or laptop, use a different one. If the card is at risk, freeze it while you get through.</P>
      <Aside title="If you’ve just sent the money">
        <P>“I’ve been scammed. I sent £800 at about half past two today. Please secure my account and contact the receiving bank now to try to stop the money moving any further. I want to make a claim for the money back. Can you give me a reference for it?”</P>
      </Aside>
      <P>Give them every payment, including any small one you made to test the account. Tell them if you shared a code, installed an app or were told what to say if the bank phoned. If you can’t remember what a message said, say so. Ask the bank to check its copy.</P>
      <P>If that was your rent money and the standing order is due tomorrow, tell them that while you’re on the phone. Ask what they can do today about essential bills, any payments due to go out and charges you might run up. If you’ve nothing left for food or heating, <a href="#skint">your council may be able to help today</a>.</P>
      <P>Write down the time you called, who you spoke to, the reference and when they’ll be back in touch. Save the original messages, adverts, receipts and bank alerts. Don’t put off the call while you gather them.</P>
      <P>You can <a href="/data/bank-complaint.html">keep a record of your calls and payments here</a>. Save it on your own device before closing the page.</P>

      <H2 id="police">Phone 101 and ask for a crime reference number</H2>
      <P>Report it to <a href="https://www.mygov.scot/online-safety/report-online-crime-to-police">Police Scotland on 101</a>. If a crime is happening now or someone is in danger, call 999. You can also go to a police station with a public counter. <a href="https://www.scotland.police.uk/contact-us/police-station-opening-times/">Check it’s open</a> before you travel.</P>
      <P>We wouldn’t sit waiting on the police to get your money back though. Only 17.3% of frauds in Scotland were <a href="https://www.gov.scot/publications/recorded-crime-scotland-2025-26/pages/official-statistics-on-clear-up-rates/">cleared up in 2025/26</a>. Cleared up means the police have enough proof for a case to be looked at. It doesn’t tell you how many people got a refund.</P>
      <ScottishFraud />
      <P><a href="https://www.scotland.police.uk/what-s-happening/news/2024/march/proportionate-response-to-crime-evaluation/">Police Scotland says</a> it looks at each report and can file it if there’s no useful lead to follow. You might hear nothing more. Make the call anyway.</P>
      <Aside title="Before you hang up">
        <P>“Can I take the crime reference number for my bank? If that’s an incident number, how do I get the crime reference number when it’s available? Where can I send the messages and payment details?”</P>
      </Aside>
      <P>Keep the crime reference number (CRN) with the date you reported it and pass it to your bank. If you weren’t given one, <a href="https://www.scotland.police.uk/contact-us/how-to-report-a-crime/">ask Police Scotland for the number or an update</a>. It gives you something to quote if you find more evidence or need to follow up. Keep it separate from the bank’s own claim number.</P>
      <H3>What happens if they find who did it</H3>
      <P>The police don’t decide who goes to court in Scotland. They send a report to the <a href="https://www.copfs.gov.uk/publications/prosecution-code/html">procurator fiscal</a>, who does. The fiscal normally needs evidence from <strong>at least two separate sources</strong> that a crime happened and that this person did it. Lawyers call that corroboration. Your word on its own usually isn’t enough, no matter how convincing you are.</P>
      <P>So keep everything. The texts, the call log, the advert, the account number you paid and the name on it. Each one could be that second source.</P>
      <P>If someone is convicted, the court can make a <a href="https://www.legislation.gov.uk/ukpga/1995/46/section/249">compensation order</a> telling them to pay you. That’s up to the court, and it’s a long road. Your bank claim is much quicker.</P>
      <P><strong>Don’t wait for a CRN to open your bank claim.</strong> If the bank asks you to report a transfer scam, do so or agree to it reporting on your behalf. The <a href="https://www.psr.org.uk/media/as3a0xan/sr1-consumer-standard-of-caution-guidance-dec-2023.pdf#page=6">refund rules</a> allow both. You don’t need to wait for the police to catch anyone.</P>

      <H2 id="which">How did the money leave your account?</H2>
      <P>Banking law is set at Westminster, so these refund rules apply to your account here just as they do anywhere else in the UK. What the bank has to do depends on how you paid. You can have more than one claim from the same phone call.</P>
      <UL>
        <LI><a href="#transfer">I sent a bank transfer because somebody lied to me.</a></LI>
        <LI><a href="#unauthorised">Someone took money without my permission.</a></LI>
        <LI><a href="#direct-debit">There’s a Direct Debit I never agreed to.</a></LI>
        <LI><a href="#card">I paid by card and the seller let me down or disappeared.</a></LI>
        <LI><a href="#complaint">My bank has already said no.</a></LI>
      </UL>

      <H2 id="transfer">I sent the money myself</H2>
      <P>Say you get an email from the firm fitting your kitchen. The invoice looks right, the balance is what you expected and you pay it. Only when the fitter chases you for the money do you find out somebody had changed the bank details.</P>
      <P>Banks call this an authorised push payment scam, or APP scam. <strong>If the transfer qualifies, your bank must reimburse you</strong> under the <a href="https://www.psr.org.uk/information-for-consumers/app-fraud-reimbursement-protections/">rules that took effect on 7 October 2024</a>, within the limits below.</P>
      <P>For a personal account, the main protection covers payments made from that date through Faster Payments or CHAPS from one UK account to another account you don’t control. Ask your bank which system it used. The limit is <strong>£85,000 per claim</strong>, even if the same scam involved several transfers.</P>
      <P>The bank can deduct up to £100 per claim. On an £800 loss, you’d get £700 if it applied the full £100, or £800 if it waived it. With a £60 loss that excess could wipe out the refund. Report it regardless and ask the bank to waive it.</P>
      <P>If you were ill, grieving or having a hard time when it happened, tell them how that left you open to the scam. Say you’d just lost the person who dealt with the bills and the caller claimed an unpaid bill was about to cut off your electricity. The bank’s word for this is <strong>vulnerable</strong>. If it made a real difference to how well you could protect yourself, the bank can’t keep the £100 or turn you down for being careless.</P>

      <H3>“We tried to get it back but the account was empty”</H3>
      <P>Ask a second question. “Have you decided my reimbursement claim yet, or are you telling me what the other bank managed to recover?”</P>
      <P>The receiving bank may have nothing left to freeze. You can still be due a refund. Under the <a href="https://www.psr.org.uk/media/rhelv4op/ps25-5-app-scams-reimbursement-consolidated-policy-statement-may-2025.pdf#page=11">regulator’s rules</a>, your bank must tell the other bank and look at your claim. It must give you its answer in writing.</P>
      <UL>
        <LI><strong>Tell the bank straight away.</strong> The usual cut off is 13 months from the last payment in the scam. Tell them as soon as you suspect something’s wrong.</LI>
        <LI><strong>Five business days</strong> is the normal time to get your refund once you’ve made the claim.</LI>
        <LI><strong>35 business days</strong> is the longest it can take to decide. The bank can pause the five days to make certain checks. Ask what it’s waiting for, if it needs anything from you and when you’ll hear back.</LI>
      </UL>
      <P>These rules don’t cover money sent straight overseas, cash, card payments or crypto. They don’t cover money you move to another account you control either. If you moved money between two of your own accounts before sending it to the crook, report the whole chain to both banks. Ask the bank that sent the final transfer to assess that payment.</P>
      <P>For an internal transfer within one bank, ask how it handles those claims. For older payments, ask what protections applied at the time. Even outside the scheme, you can complain if you think your bank missed signs of fraud or was slow to act.</P>

      <H3>“You ignored a warning”</H3>
      <P>Ask them to show you the exact warning and when you saw it. There’s a fair difference between a message you see every time you add a new payee and somebody at the bank telling you the invoice you’re about to pay looks like a scam.</P>
      <P>If your claim is honest and fits the rules, the bank can’t refuse just because you could have been more careful. It has to show <strong>gross negligence</strong>. That means you were very careless, far more than most people would be. It’s a high bar. A general warning on its own won’t do. The <a href="https://www.psr.org.uk/media/as3a0xan/sr1-consumer-standard-of-caution-guidance-dec-2023.pdf#page=3">regulator’s guidance</a> says the warning needs to deal with you, the particular payment and the scam risk.</P>
      <P>You’ve got your part to do too. Take a clear warning seriously. Report the scam quickly. Answer the bank’s fair questions. If it asks, report it to the police or let the bank do it for you. And tell the truth, because it can turn down a claim that isn’t honest.</P>

      <H2 id="unauthorised">Someone took money without my permission</H2>
      <P>You paid £2.99 for what you thought was a parcel delivery. The following morning you spot a second payment of £640 to a shop you’ve never heard of.</P>
      <P>Be very precise here. “I entered my card details for £2.99. I didn’t agree to the £640. Please record that second payment as unauthorised and tell me what your records show I approved.”</P>
      <P>Under <a href="https://www.legislation.gov.uk/uksi/2017/752/pdfs/uksi_20170752_en.pdf#page=55">regulations 74 to 77 of the Payment Services Regulations 2017</a>, tell your bank straight away. The usual deadline is 13 months from the date the money came out.</P>
      <P>For an unauthorised payment the bank must normally refund you as soon as possible, <strong>by the end of the next business day</strong> after it learns of it. It should put your account back as it was, including any interest or charges the payment cost you. The <a href="https://www.fca.org.uk/consumers/fraudulent-payments">Financial Conduct Authority</a> says filling in a form shouldn’t hold that up.</P>
      <P>The bank can take longer if it has good reason to think you’re the one committing fraud and reports that in writing. If it says you did agree to the payment, ask what proof it has.</P>

      <P>If someone used your lost or stolen debit card before you reported it, you may have to cover up to £35. That doesn’t apply if you couldn’t have known the card was missing before the payment, or the bank was at fault. If you were in on it or were grossly negligent, you could have to pay more.</P>
      <P>You’ve got more protection if it came off a credit card or out of an overdraft. The FCA says the bank can refuse if you or someone acting for you authorised it, or if the person who used the card had it with your consent. Ask which of those it thinks happened.</P>

      <H3>“You gave them your card details so it’s your fault”</H3>
      <P>A record that someone used your card, PIN or password doesn’t by itself settle whether you agreed to that payment. If the bank says you lied, or were so careless with your details that it’s your loss, ask to see its proof.</P>
      <P>In <a href="https://www.financial-ombudsman.org.uk/decision/DRN-5745847.pdf">a 2025 ruling against Royal Bank of Scotland</a>, a customer said 55 payments worth about £20,000 weren’t hers. She’d told RBS she gave her card details to someone who phoned about a refund on her fridge freezer insurance.</P>
      <P>The Ombudsman listened to the calls, looked at her spending and checked the account terms. RBS had to refund the online and phone payments that hadn’t already been refunded, plus interest. One £19.99 payment was different. It was made in a shop with her own card and PIN, and she didn’t get that back.</P>
      <P>That’s why we’d list each payment separately. The proof for one can be very different from the next.</P>

      <H2 id="direct-debit">A Direct Debit I never agreed to</H2>
      <P>Ask the bank who set it up and when. If you never authorised the collection, say so and ask it to cancel the Direct Debit. Under the <a href="https://www.directdebit.co.uk/direct-debit-guarantee/">Direct Debit Guarantee</a>, if a payment was taken by mistake, your bank or building society must give you a full refund straight away.</P>
      <P>Check your statement for the words “Direct Debit”. A monthly charge taken from a debit card can look much the same. Ask the bank to check which it is before you make the claim.</P>

      <H2 id="card">I paid by card and nothing arrived</H2>
      <P>If you ordered a sofa and the seller disappeared, say you agreed to buy the sofa. Show the bank the order, the delivery date and what happened when you tried to contact the seller. Don’t go back to a site you know is fake to get more evidence.</P>
      <H3>“It was a debit card so I’ve no protection”</H3>
      <P>Ask your card provider about <strong>chargeback</strong>. This is a way for it to challenge the payment through the card scheme. It can work on debit and credit cards, even on a £30 order. A refund isn’t guaranteed.</P>
      <P>You often have around <strong>120 days</strong>. For a missing item, that can run from the day it should have arrived. Ask for the exact deadline now. If the bank won’t raise a chargeback, ask which <a href="https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/goods-services-bought-credit">card scheme rule</a> it relied on and whether any evidence is missing.</P>
      <H3>“I only put a tenner on the credit card”</H3>
      <P>Say you paid a furniture shop a £10 deposit on your credit card and the other £790 by debit card. The shop closes without delivering the sofa. Ask the credit card company to consider the whole £800.</P>
      <P>Under <a href="https://www.legislation.gov.uk/ukpga/1974/39/section/75">Section 75 of the Consumer Credit Act 1974</a>, the lender can be jointly liable if the supplier broke the agreement or misled you. The cash price of the item or service must be <strong>over £100 and no more than £30,000</strong>. It’s the £800 price of the sofa that counts. Paying just the deposit on credit can be enough.</P>
      <P>There has to be a qualifying link between you, the lender and the supplier. Paying through someone in the middle, like PayPal, can muddy that. Ask the lender to explain which link it thinks is missing. A failed chargeback doesn’t settle a Section 75 claim.</P>

      <H2 id="dispute">What if the bank calls it a civil dispute?</H2>
      <P>Imagine you pay a joiner a deposit and then fall out over the quality of the work. Compare that with someone who copied the joiner’s photos, took deposits from six households and never turned up at any of them.</P>
      <P>In the second case, send the bank the original advert, evidence from the real joiner that somebody was using their name, and any messages about where to send the money. Those details help show what the seller intended when you paid. A missed deadline alone tells you very little.</P>
      <P>Tell <a href="https://www.consumeradvice.scot/">Advice Direct Scotland</a> about the fake joiner as well. It passes reports to Trading Standards in Scotland, who can go after rogue traders.</P>
      <P>In <a href="https://www.financial-ombudsman.org.uk/decision/DRN-5860379.pdf">one case the Ombudsman decided against the buyer</a>, a woman paid £5,100 for a car. It started losing power about ten minutes into the drive home. She’d paid £5,000 by bank transfer and £100 in cash.</P>
      <P>She’d received the car she went to buy and the Ombudsman found no reason to think the seller lacked the right to sell it. A row about the state of the car isn’t covered by the bank transfer refund rules. Her rights against the seller were a separate matter. In Scotland that’s where <a href="#court">the sheriff court</a> comes in.</P>

      <H2 id="complaint">How to challenge a refusal</H2>
      <P>Ask the bank to log a formal complaint. A fraud claim and a complaint about how the bank handled it have separate deadlines. If you’re told it’s already been through the complaints team, ask for a copy of the final response and check the date on it.</P>
      <Aside title="A complaint you can adapt">
        <P>“Please treat this as a formal complaint about claim [reference]. I reported the £[amount] payment on [date]. You refused it because [reason]. I disagree because [what happened]. I’ve attached [evidence].”</P>
        <P>“Please review the original call and the payment records. Tell me which rule you applied, what evidence you relied on and what you did to recover the money when I first called. I’m asking you to refund £[amount] and put right [charges or other loss]. Please send your final response in writing.”</P>
      </Aside>
      <div className="ui rounded-2xl bg-[#082c3c] p-6 text-white">
        <h3 className="text-[24px] font-semibold leading-tight">Write your complaint here</h3>
        <p className="my-4 text-[17px] leading-relaxed">Add the payments and what the bank told you. The tool adds up what you paid, takes off any refunds and writes a letter you can change. Copy it into your banking app, download an editable copy or print it. Your private call notes stay out of the letter.</p>
        <a href="/data/bank-complaint.html" className="inline-block rounded-lg bg-white px-5 py-3 text-[17px] font-semibold !text-[#082c3c]">Create my bank complaint</a>
      </div>
      <P>The <a href="https://handbook.fca.org.uk/handbook/disp1/disp1s6">complaint deadlines</a> depend on what you’re challenging.</P>
      <UL>
        <LI><strong>Complaints about a payment</strong> should get a final answer within 15 business days. If something out of the bank’s hands holds it up, it must tell you why within those 15 days. It then has until 35 business days after you complained.</LI>
        <LI><strong>Most other complaints</strong>, such as one about Section 75, have an eight week deadline. If you haven’t had a final answer by then you can take it further.</LI>
      </UL>
      <P>Once the bank gives you its final no, you can go straight to the <a href="https://www.financial-ombudsman.org.uk/contact-us">Financial Ombudsman Service</a>. You can also go if the relevant deadline passes without a final answer. It’s free. Phone <a href="tel:08000234567">0800 023 4567</a> or use its online form.</P>
      <P><strong>You normally have <a href="https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/expect/time-limits">six months from the date the bank sends its final response</a>.</strong> Don’t let that run out while somebody at the branch has another look.</P>
      <P>Send your timeline, the bank’s decision and your best evidence. If they miss something, point to the exact message or call and say why it matters. If you still disagree, you can <a href="https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/expect">ask an ombudsman to make a final decision</a>.</P>

      <P>If you accept the Ombudsman’s final decision, your bank is bound by it. If the bank still doesn’t pay, ask the Ombudsman about registering the award. Once that’s done it <a href="https://www.legislation.gov.uk/ukpga/2000/8/schedule/17">can be enforced in Scotland</a> as if the sheriff court had ordered it.</P>

      <H2 id="court">Taking it to court in Scotland</H2>
      <P>Try the Ombudsman first if your fight is with the bank. It’s free and you don’t have to stand up in front of anyone. Accepting its decision may stop you going to court over the same complaint, so think about that before you say yes to a low offer.</P>
      <P>Court makes more sense against a seller who took your money and let you down, as long as you know who they are and where they are. You can win against a man with a fake name and a pay as you go phone. Good luck getting a penny out of him.</P>
      <UL>
        <LI><strong>£5,000 or less.</strong> Use <a href="https://www.citizensadvice.org.uk/scotland/law-and-courts/legal-system-s/taking-legal-action-s/going-to-court-using-simple-procedure-s/what-is-simple-procedure/">simple procedure</a> at the sheriff court. You don’t need a solicitor and you can <a href="https://www.scotcourts.gov.uk/taking-action/simple-procedure/guide-to-simple-procedure">start the claim online</a>.</LI>
        <LI><strong>Over £5,000.</strong> That’s usually called an ordinary cause. The rules are harder to follow, so speak to a solicitor before you start.</LI>
        <LI><strong>What it costs to lodge.</strong> For simple procedure it’s <a href="https://www.scotcourts.gov.uk/taking-action/court-fees/sheriff-court-fees">£23 for a claim of £300 or less and £127 for anything from there up to £5,000</a>. Starting an ordinary cause costs £176. There can be more fees as the case goes on. You may pay nothing if you get Universal Credit or certain other benefits. <a href="https://www.scotcourts.gov.uk/taking-action/court-fees/guide-to-court-fees">Check the exemptions</a> before you hand over any money.</LI>
      </UL>
      <P><strong>You normally have five years.</strong> Under the <a href="https://www.legislation.gov.uk/ukpga/1973/52/section/6">Prescription and Limitation (Scotland) Act 1973</a>, the right to claim most debts and losses is wiped out completely after that. Time you lost because the other side deceived you may not count. Don’t rely on it. And don’t rely on a guide that tells you six years, because that’s the law in England.</P>
      <P>A Citizens Advice Bureau can help you with the forms. Take your timeline and your evidence with you.</P>

      <H2 id="scotland">Help in Scotland</H2>
      <P>You’re far from the only one. <a href="https://www.financial-ombudsman.org.uk/who-we-are/data-insight/news/consumers-scotland-lodge-1300-fraud-scam-complaints">People living in Scotland took around 1,300 fraud and scam complaints</a> to the Ombudsman between April and December 2024, up from about 950 in the same months of 2023. Just under half involved someone being talked into sending the money themselves.</P>
      <UL>
        <LI><strong>Advice Direct Scotland.</strong> Free help on scams and problem sellers. Phone <a href="tel:08081646000">0808 164 6000</a>.</LI>
        <LI><strong><a href="https://cyberfraudhub.org/">The Cyber and Fraud Hub</a>.</strong> A Scottish charity that works with banks and police. It offers someone to talk to, help with reporting and help trying to get your money back.</LI>
        <LI><strong><a href="https://victimsupport.scot/info-hub/fraud/">Victim Support Scotland</a>.</strong> Someone to talk to, whether or not you’ve reported it. Phone <a href="tel:08001601985">0800 160 1985</a>.</LI>
      </UL>

      <H3 id="skint">If the scam has left you with nothing</H3>
      <P>Your council runs the <strong>Scottish Welfare Fund</strong>. A Crisis Grant from it can cover food, heating and other essentials when an emergency leaves you short, and you don’t pay it back. It’s worth applying if a scammer has taken your money. <Link href="/blog/crisis-grant-scotland-how-to-apply">Here’s how to apply for a Crisis Grant</Link>.</P>

      <H3>If it happened to your mum or dad</H3>
      <P>Say your dad has dementia and the same caller has had three payments out of him this month. Phone the bank and the police as above. Then phone his council’s social work team.</P>
      <P>Under Scotland’s <a href="https://www.careinfoscotland.scot/topics/your-rights/adult-support-and-protection/">adult support and protection law</a>, a council has to make enquiries if it believes someone is at risk of harm and it might need to step in. That covers your dad if he can’t protect himself and his illness leaves him more open to harm than other people. Losing money counts as harm.</P>
      <P>Maybe he can’t manage his own money any more and somebody else is helping themselves to it. It could even be the person with power of attorney. Tell the <a href="https://www.publicguardian-scotland.gov.uk/investigations">Office of the Public Guardian</a>. It can investigate and take steps to protect what’s left.</P>
      <P>And if you’re putting off the first call because you’re embarrassed, all you need to say to get started is <strong>“I think I’ve been scammed. Can you help me?”</strong></P>
    </Prose>
  );
}
