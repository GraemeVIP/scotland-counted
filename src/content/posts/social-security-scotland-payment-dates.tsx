import GuideAdvice from "@/components/GuideAdvice";
import { paymentDate, paymentGap, winterDates } from "@/lib/paymentGap";
import PaymentGap from "@/components/winter/PaymentGap";
import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, UL, LI, Aside, PostCTA } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import {
  BANK_HOLIDAY_PAYMENT_DATES,
  PENSION_AGE_WINTER_HEATING as PA,
  SOCIAL_SECURITY_SCOTLAND as SSS,
  WINTER_HEATING_PAYMENT as WHP,
} from "@/lib/data/benefits";

const christmas = winterDates.flatMap(due => {
  const { paid, next, gap } = paymentGap(due, 4);
  const shortDate = (time: number) => paymentDate(time).split(" ").slice(1, 3).join(" ");
  return paid === due ? [] : [[shortDate(due), shortDate(paid), shortDate(next), gap + " days"]];
});

export default function Post() {
  return (
    <Prose>
      <Lead>
        Social Security Scotland pays most benefits every four weeks, on a date set by when your
        award started. When that date lands on a bank holiday, you&apos;re paid early. Over
        Christmas 2026, payments due on 24, 25 or 28 December come on Wednesday 23 December.
        Payments due on 1 or 4 January come on Thursday 31 December.
      </Lead>

      <PaymentGap />

      <P>
        If the gap between payments leaves you short of food or heat,{" "}
        <Link href="/crisis-grant-scotland#approval-check">use the Crisis Grant calculator to work out what you need</Link>.
      </P>

      <H2 id="christmas">Christmas 2026 payment dates</H2>
      <GuideTable
        kicker="Christmas and New Year"
        title="When is my next payment after Christmas or New Year?"
        columns={["Usual date", "Paid early", "Next date", "Gap"]}
        rows={christmas}
        caption="Next dates assume you get paid every four weeks. For weekly payments, use the calculator. Covers Adult Disability Payment, Carer Support Payment, Child Disability Payment, Pension Age Disability Payment, Scottish Child Payment and Scottish Adult DLA."
      />
      <P>
        This is your usual payment, paid early. If you&apos;re paid every four weeks and your
        regular 28 December payment arrives on 23 December, your next usual date would be
        25 January 2027. If you usually get paid on 4 January, the money comes on 31 December and your next date would be 1 February. Check your own payment schedule.
      </P>

      <GuideAdvice guide="missing-benefits-scotland" question="Still waiting for a payment?">
        We can help you check when it was due and how to chase it up.
      </GuideAdvice>

      <H2 id="all">Every bank holiday change to 2028</H2>
      <P>
        For the full list of official Scottish statutory dates and substitute days, see{" "}
        <Link href="/scotland-bank-holidays">Scotland bank holidays 2026, 2027 and 2028</Link>.
      </P>
      <GuideTable
        title="All published bank holiday dates"
        columns={["Due on", "Paid on"]}
        rows={BANK_HOLIDAY_PAYMENT_DATES.map(({ due, paid }) => [due, paid])}
      />

      <H2 id="normal">How your normal payment date works</H2>
      <UL>
        <LI>
          <Link href="/adult-disability-payment">Adult Disability Payment</Link>: every four weeks,
          in arrears. Weekly in advance if you&apos;re terminally ill.
        </LI>
        <LI>
          <Link href="/carer-support-payment">Carer Support Payment</Link>: usually every four weeks
          (some people are paid weekly), with the Scottish Carer Supplement included if you get it.
          See <Link href="/carer-support-payment#december-supplement">who still gets the separate
          £304.65 December lump sum</Link>.
        </LI>
        <LI>
          <Link href="/scottish-child-payment">Scottish Child Payment</Link>: every four weeks.
        </LI>
        <LI>
          Best Start Foods: every four weeks onto your card. Bank holidays don&apos;t move it.
        </LI>
        <LI>
          <Link href="/winter-fuel-payment-scotland">Pension Age Winter Heating Payment</Link>: once,
          from {PA.paidFrom}.
        </LI>
        <LI>
          <Link href="/winter-heating-payment">Winter Heating Payment</Link>: once, from{" "}
          {WHP.paidFrom}.
        </LI>
      </UL>
      <P>
        Your own date is on your award letter. If you&apos;ve lost it, ring {SSS.phone} and they can
        tell you.
      </P>

      <Aside title="UK government benefits are separate">
        <p>
          Universal Credit, State Pension and other DWP benefits follow the DWP&apos;s own bank holiday
          dates, not these. Check those on GOV.UK.
        </p>
      </Aside>

      <P>
        If your council tax is due before your next payment, check{" "}
        <Link href="/council-tax-bands-scotland">what your council charges</Link> and whether you could get{" "}
        <Link href="/council-tax-reduction-scotland">Council Tax Reduction</Link>. You can also{" "}
        <Link href="/areas">look up your council area</Link>.
      </P>
      <PostCTA
        title="Short of money before payday?"
        body="If the gap after Christmas leaves you without food or heating, your council can give a crisis grant you don't pay back."
        href="/crisis-grant-scotland#numbers"
        cta="Find your council's number"
      />
    </Prose>
  );
}
