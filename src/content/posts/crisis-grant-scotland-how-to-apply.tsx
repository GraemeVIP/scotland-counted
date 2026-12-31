import GuideAdvice from "@/components/GuideAdvice";
import CrisisGrantDirectory from "@/components/CrisisGrantDirectory";
import Link from "@/components/IntentLink";
import { Prose, P, H2, H3, UL, LI, Aside } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import { crisisGrantCouncils, crisisGrantScotland } from "@/lib/data/crisisGrants";
import { pounds } from "@/lib/data/quickAnswers";

const count = (value: number) => value.toLocaleString("en-GB");

const byAverageAward = [...crisisGrantCouncils].sort((a, b) => a.averageAward - b.averageAward);
const lowestAverage = byAverageAward[0];
const highestAverage = byAverageAward[byAverageAward.length - 1];

export default function Post() {
  const s = crisisGrantScotland;

  return (
    <Prose>
      <H2 id="what-it-is">What is a Crisis Grant?</H2>
      <P>
        It’s emergency money from your council’s Scottish Welfare Fund. <strong>You don’t pay it back.</strong>
        {" "}If you’ve no food for tonight or your meter’s about to run out, <a href="#numbers">find your council and call now</a>.
        You can apply without filling in our calculator.
      </P>

      <H2 id="who">Who can apply?</H2>
      <P>
        You must be 16 or over. You can work and you don’t need to be on benefits.
        The council checks if you’re on a low income. Tell staff if you can’t get at your money and why.
        Staff look at what help you can get and what harm you might face without a grant.
      </P>
      <P>
        Apply where you live or are about to live. If you’re homeless, tell the council where
        you are now. If you’re stranded and need help to get home, ask the council where you’re stuck.
        See the <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/5/">rules on where to apply</a>.
      </P>

      <GuideAdvice guide="community-care-grant-scotland" question="Need help before you apply for a Crisis Grant?">
        We can help you work out what to put on the form. If you need help today, contact your council now. Don’t wait for our reply.
      </GuideAdvice>

      <H2 id="covers">What can it pay for?</H2>
      <UL>
        <LI>Food when an emergency has left you with nothing to eat.</LI>
        <LI>Heating or electricity during an immediate crisis.</LI>
        <LI>Essential travel or other urgent living costs.</LI>
        <LI>Needs arising after a fire, flood, theft or sudden loss of income.</LI>
      </UL>
      <P>
        The grant won’t usually clear old debt. If you also need food or heat today, explain those costs separately.
      </P>
      <P>
        Councils pay in the way that fits the emergency, often a bank transfer, a voucher or a top
        up straight onto a prepayment meter. If you have no bank account, say so when you apply.
      </P>

      <H2 id="how-much">How much could I get?</H2>
      <P>
        The average grant was <strong>{pounds(s.averageAward)}</strong> in 2025/26. There’s no set amount.
        The council looks at what you need and how much you have to get by on.
        {" "}<a href="#grant-money">Work out how much you’re short</a>.
      </P>
      <details className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-5">
        <summary className="cursor-pointer text-[17px] font-semibold text-[var(--action-text)]">See the award figures for Scotland</summary>
        <div className="mt-4 space-y-4">
          <GuideTable
            kicker="Scottish Welfare Fund, 2025/26"
            title="Crisis grants across Scotland"
            columns={["Measure", "Figure"]}
            align={["left", "right"]}
            rows={[
              ["Applications", count(s.applications)],
              ["Awards", count(s.awards)],
              ["Share of decisions that led to an award", `${s.acceptanceRate}%`],
              ["Total awarded in crisis grants", pounds(s.spend)],
              ["Average award", pounds(s.averageAward)],
              ["Decided by the end of the next working day (January to March 2026)", `${s.processedByNextWorkingDay}%`],
            ]}
            caption={
              <>
                Scottish Government, Scottish Welfare Fund statistics to 31 March 2026. Counts are
                published rounded to the nearest five. Every council&apos;s figures are in the{" "}
                <Link href="/blog/crisis-grant-acceptance-rates-scotland-councils#every-council">table of all 32 councils</Link>.
              </>
            }
          />
          <P>
            The table covers a full year. In the <a href="https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-30-june-2026/pages/decisions-and-awards/">next three months, April to June 2026</a>,
            councils made 42,605 awards from 67,295 decisions. That’s 63 in every 100.
          </P>
          <P>
            The average award ranges from {pounds(lowestAverage.averageAward)} in {lowestAverage.council}{" "}
            to {pounds(highestAverage.averageAward)} in {highestAverage.council}. Island councils make
            far fewer awards than the cities, so their averages are less typical.
          </P>

        </div>
      </details>

      <H2 id="numbers">Crisis Grant phone numbers for all 32 councils</H2>
      <P>
        There’s no single number for Scotland. Find your council below and tap the number to call.
        Some lines only give advice, so ask if staff can take your claim over the phone.
      </P>
      <CrisisGrantDirectory />
      <P>
        Unsure which council covers your home? <a href="#approval-check">Find it by postcode</a>.
        You can also use the calculator to get your answers ready for the call.
      </P>

      <H2 id="apply">How do I apply?</H2>
      <P>
        Choose your council’s <a href="#numbers">grant page</a> and select Crisis Grant.
        If you can’t get through by phone, try the online form. Only use email if the council accepts claims that way.
      </P>
      <Aside title="If the online form won’t open">
        <p>Phone the council and ask for the Scottish Welfare Fund team. Ask if they can take your claim on the call. If they can’t, ask how else you can apply today. Check they’ve logged your claim before you hang up.</p>
      </Aside>
      <H3 id="before">Before you call or fill in the form</H3>
      <UL>
        <LI>Your name, address, date of birth and National Insurance number if you have one.</LI>
        <LI>Who lives with you and any children or health needs.</LI>
        <LI>Current income, benefits, bank balance and essential outgoings.</LI>
        <LI>A short account of the emergency and what you need today.</LI>
      </UL>
      <P>
        If you’re out of credit, ask your local library or council office if you can use a phone or computer for free.
        Citizens Advice or a welfare rights adviser can help you fill in the form. Don’t put off asking for urgent help.
      </P>

      <H3 id="grant-example">What should I write on the form?</H3>
      <Aside title="“I need £20 for the meter”">
        <p>
          That tells the council what you want. It still doesn’t tell them how long the credit
          will last or why you can’t top it up. Here’s an example of the same request with those gaps filled in.
        </p>
        <p>
          “My shift was cancelled on Friday so my pay was down this week. I’ve no credit left on
          the meter and £2 in the bank. I get paid on Thursday. I normally use £22 of power
          between now and then. I’m £20 short. Without power I can’t cook or heat the flat tonight.”
        </p>
      </Aside>
      <P>
        Your own answer might be two lines. Give the dates and sums you know. Say if a figure
        is a guess. If you don’t know when your next payment will come, tell them that.
        The <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/8/">rules on emergencies</a> say
        staff should look at what you need now, even if you could have avoided the problem.
      </P>
      <H3>Before you press send</H3>
      <UL>
        <LI>Check your phone number. If it’s unsafe to call, give staff another way to reach you.</LI>
        <LI>List what you need for each person. Include money and help you can get in time. Explain any gap between your bank balance and what you can use.</LI>
        <LI>If staff need proof, a message about late pay or a recent statement may help. Use the route the council gives you. If you can’t get it, say why and ask what else they can take. Don’t hold off asking for urgent help.</LI>
        <LI>Send the form. Keep a copy and the claim number. If you get no reply, phone to check it went through.</LI>
      </UL>
      <H2 id="past-claims">Have you applied before?</H2>
      <P>
        In 2025/26, <a href="https://www.gov.scot/publications/scottish-welfare-fund-statistics-update-to-31-march-2026/pages/decisions-and-awards/">27% of refusals</a> were
        down to past claims. That was the most common reason. It doesn’t tell us how many people made a mistake on a form.
      </P>
      <UL>
        <LI><strong>Same costs for the same dates?</strong> If you applied in the last 28 days, got a decision and nothing has changed, the council can set the same claim aside. If you think it was wrong, <a href="#refused">ask for a review</a>.</LI>
        <LI><strong>New dates or a change?</strong> Say which days the first grant covered and what you need now. If a benefit delay has gone on longer than expected, ask if staff can open the first claim again.</LI>
        <LI><strong>Already had three grants?</strong> The usual limit is three awards per person in any 12 months across Scotland. Refusals don’t count as awards. Staff must consider exceptions. Explain what makes your case unusual, if anything.</LI>
      </UL>
      <P>
        See the <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/7/">28 day rule</a> and the{" "}
        <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/8/">rules on past awards</a>.
      </P>
      <H2 id="application">When will I hear back?</H2>
      <P>
        Once the council has everything it needs, it should decide a crisis grant by the end of the
        next working day. A working day runs to 4.45pm, so an application that arrives later, or at
        a weekend, counts from the next working day. Nationally, {s.processedByNextWorkingDay}% of
        decisions met the deadline in January to March 2026.
      </P>
      <P>
        If the council asks for more information, reply quickly, because the decision clock starts
        once it has what it needs. To check on an application, phone the council&apos;s Scottish
        Welfare Fund team with your name, address and the date you applied. Each council handles
        its own applications, so it is the only place that can tell you where yours has got to.
      </P>

      <H2 id="refused">What if the council says no?</H2>
      <P>
        Ask for the reasons in writing. You normally have <strong>20 working days</strong> from
        when you’re told the decision to <a href="https://www.gov.scot/publications/scottish-welfare-fund-statutory-guidance-2/pages/10/">ask the council for a review</a>.
        Email or send a signed letter using the details in the decision. If you can’t do that, ask for another way. If you’re late, explain why.
      </P>
      <P>
        Give your claim number and the date. Say which part you think is wrong, what staff missed
        and what you need now. Include any proof you have. A different officer should look at it
        within two working days. You can <Link href="/benefit-or-crisis-grant-rejected-scotland">write your review request here</Link>.
        It’s worth doing. Councils changed <Link href="/blog/crisis-grant-refused-review-scotland">more than 1 in 3 decisions</Link> when people asked last year.
      </P>
      <P>
        Still unhappy? Ask the <a href="https://swf.spso.org.uk/information-leaflet">Scottish Public Services Ombudsman</a> to
        check it within <strong>one month</strong> of getting the review decision. Call <a href="tel:08000147299">0800 014 7299</a> for free.
      </P>
      <P>
        A grant cannot solve an ongoing rent gap. For that, check{" "}
        <Link href="/blog/discretionary-housing-payment-scotland">Discretionary Housing Payments</Link>.
        If council tax is part of the problem, check{" "}
        <Link href="/council-tax-reduction-scotland">Council Tax Reduction</Link> and{" "}
        <Link href="/council-tax-bands-scotland">what your council tax band costs</Link>, and see the{" "}
        <Link href="/benefits">benefits guides</Link> for regular help you may be missing.
      </P>

      <H2 id="crisis-loan">What replaced crisis loans?</H2>
      <P>
        Crisis loans from the DWP Social Fund ended in Scotland on 1 April 2013. The Scottish
        Welfare Fund replaced them, along with community care grants, and it gives grants rather
        than loans. If you are searching for a crisis loan in Scotland, the crisis grant is what you
        are looking for.
      </P>
      <P>
        If you take a Universal Credit advance, you pay it back from later payments.
      </P>

      <H2 id="community-care-grant">What’s a Community Care Grant?</H2>
      <P>
        A community care grant is the other half of the Scottish Welfare Fund. It helps people stay
        in their community rather than go into care, set up home after care, hospital, prison or
        homelessness, or keep a family together under exceptional pressure. It often pays for
        essentials such as beds, furniture and kitchen items.
      </P>
      <P>
        Councils usually use one form for both grants. For a Community Care Grant, the council has up to 15 working days once it has the details it needs.
      </P>
    </Prose>
  );
}
