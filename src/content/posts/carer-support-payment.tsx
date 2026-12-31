import GuideAdvice from "@/components/GuideAdvice";
import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, H3, UL, LI, Aside, PostCTA } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import { CARER_SUPPORT_PAYMENT as CSP, SOCIAL_SECURITY_SCOTLAND as SSS } from "@/lib/data/benefits";
import { pounds } from "@/lib/data/quickAnswers";

export default function Post() {
  const total = CSP.weekly + CSP.supplement;
  return (
    <Prose>
      <Lead>
        Carer Support Payment is what replaced Carer&apos;s Allowance in Scotland. If you look after
        someone for 35 hours a week or more, unpaid, it pays up to {pounds(CSP.weekly, true)} a week.
        You also get the Scottish Carer Supplement on top, automatically.
      </Lead>
      <Aside title="Proposed rates for 2027/28">
        <p>From 11 April 2027 the main rate would rise to £89.50 a week, the Scottish Carer Supplement to £12.10 and the extra payment for each additional qualifying person to £10.75. The weekly earnings limit would rise to £212. The <a href="https://www.gov.scot/publications/draft-social-security-up-rating-miscellaneous-amendments-scotland-regulations-2027-policy-note/pages/12/">draft regulations</a> still need parliamentary approval.</p>
      </Aside>

      <H2 id="rates">Carer support payment rates for 2026/27</H2>
      <GuideTable
        kicker="2026/27"
        title="The carer package in Scotland"
        columns={["Payment", "A week", "A year", "Affects other benefits?"]}
        align={["left", "right", "right", "left"]}
        rows={[
          ["Carer Support Payment", pounds(CSP.weekly, true), pounds(CSP.weekly * 52, true), "Yes, see below"],
          ["Scottish Carer Supplement", pounds(CSP.supplement, true), pounds(CSP.supplement * 52, true), "No"],
          ["Carer Additional Person Payment, each extra person", pounds(CSP.additionalPerson, true), pounds(CSP.additionalPerson * 52, true), "No"],
        ]}
        caption="Annual figures are weekly rates multiplied by 52. The payments you qualify for are paid together, usually every four weeks."
      />
      <P>
        Caring for one person, that&apos;s {pounds(total, true)} a week with the supplement, or about{" "}
        {pounds(total * 52)} a year. The Scottish Carer Supplement is paid with your regular
        Carer Support Payment.
      </P>

      <H2 id="december-supplement">Who still gets the £304.65 December lump sum?</H2>
      <P>
        The old Carer&apos;s Allowance Supplement still has a £304.65 payment in December 2026.
        You qualify if you were getting Carer Support Payment or Carer&apos;s Allowance on
        12 October 2026 and do not get the new Scottish Carer Supplement.
      </P>
      <P>
        If you qualify, Social Security Scotland will send you a letter with your payment date
        and amount. See the <a href="https://www.mygov.scot/carers-allowance-supplement">official
        Carer&apos;s Allowance Supplement guidance</a>.
      </P>

      <H2 id="eligibility">Carer support payment eligibility</H2>
      <P>To get it you need to:</P>
      <UL>
        <LI>be 16 or over</LI>
        <LI>usually live in Scotland</LI>
        <LI>give unpaid care for {CSP.hours} hours or more a week</LI>
        <LI>take home no more than {pounds(CSP.earningsLimit)} a week if you work</LI>
      </UL>
      <P>
        The person you look after also has to get a qualifying disability benefit at the right rate.
        The daily living part of <Link href="/adult-disability-payment">Adult Disability Payment</Link>{" "}
        is one of them. Social Security Scotland keeps the full list.
      </P>
      <H3>What counts as caring</H3>
      <P>
        It has to be unpaid, as family or a friend. Paid care work and volunteering through a charity
        don&apos;t count. Plenty of people never think of themselves as carers. If you&apos;re keeping
        someone safe, getting them through a mental health crisis, or helping them wash, dress and
        eat, that&apos;s caring.
      </P>
      <H3>The earnings limit</H3>
      <P>
        Your take home pay can&apos;t be more than {pounds(CSP.earningsLimit)} a week. That&apos;s
        about £884 a month or £10,608 a year, after tax, National Insurance and some allowed
        expenses. If your pay goes up and down they can average it out, so one big week doesn&apos;t
        knock you off.
      </P>
      <H3>Caring for more than one person</H3>
      <P>
        If you also look after someone else for {CSP.additionalPersonHours} hours a week or more, you
        can get the Carer Additional Person Payment of {pounds(CSP.additionalPerson, true)} a week for
        each extra person. The hours can overlap with the time you spend on the first person.
      </P>

      <Aside title="How it fits with other benefits">
        <p>
          The supplement and the additional person payment don&apos;t touch anything else. Carer
          Support Payment itself does. The DWP counts it as income for Universal Credit and other
          income related benefits, and if you get State Pension it can reduce or stop it. A benefits
          check before you apply is worth ten minutes.
        </p>
      </Aside>

      <GuideAdvice guide="missing-benefits-scotland" question="Not sure if your hours or earnings count?">
        We can help you check how work and caring fit together when you apply for Carer Support Payment.
      </GuideAdvice>

      <H2 id="apply">How to apply for carer support payment</H2>
      <UL>
        <LI>Online through mygov.scot. One form covers all three payments.</LI>
        <LI>
          By phone on <a href={SSS.phoneHref}>{SSS.phone}</a>, {SSS.hours}.
        </LI>
        <LI>On a paper form, which they&apos;ll post out to you.</LI>
      </UL>
      <P>
        Two people can&apos;t both get Carer Support Payment for caring for the same person. If a
        couple care for their child together, only one gets it. The other might still get the
        additional person payment.
      </P>

      <H2 id="paid">When you&apos;re paid</H2>
      <P>
        Usually every four weeks, at the end of the four weeks. Some people can be paid weekly.
        <Link href="/social-security-scotland-payment-dates#payment-check">Check your Carer Support Payment dates over Christmas</Link>. Choose how often you get paid to see your next two dates.
        If you&apos;re aged 16 to 19 and care for fewer hours, the{" "}
        <Link href="/young-carers-allowance-scotland">Young Carer Grant</Link> might suit you better.
      </P>

      <PostCTA
        title="Check if you can apply"
        body="mygov.scot has a short checker that asks your age, where you live, your caring hours and what you earn. It isn't an application, so there's nothing to lose."
        href="https://www.mygov.scot/carer-support-payment"
        cta="Carer Support Payment on mygov.scot"
      />
    </Prose>
  );
}
