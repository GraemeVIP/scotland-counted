import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, UL, LI, Aside, PostCTA } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import {
  BANK_HOLIDAY_PAYMENT_DATES,
  PENSION_AGE_WINTER_HEATING as PA,
  SOCIAL_SECURITY_SCOTLAND as SSS,
  WINTER_HEATING_PAYMENT as WHP,
} from "@/lib/data/benefits";

const christmas = BANK_HOLIDAY_PAYMENT_DATES.filter(({ due }) => /December 2026|January 2027/.test(due));

export default function Post() {
  return (
    <Prose>
      <Lead>
        Social Security Scotland pays most benefits every four weeks, on a date set by when your
        award started. When that date lands on a bank holiday, you&apos;re paid early. Over
        Christmas 2026, payments due on 24, 25 or 28 December come on Wednesday 23 December.
        Payments due on 1 or 4 January come on Thursday 31 December.
      </Lead>

      <H2 id="christmas">Christmas 2026 payment dates</H2>
      <GuideTable
        kicker="Christmas and New Year"
        title="Payments moved for the holidays"
        columns={["Due on", "Paid on"]}
        rows={christmas.map(({ due, paid }) => [due, paid])}
        caption="Covers Adult Disability Payment, Carer Support Payment, Child Disability Payment, Pension Age Disability Payment, Scottish Child Payment and Scottish Adult DLA."
      />
      <P>
        This is your usual payment, paid early. If you&apos;re paid every four weeks and your
        regular 28 December payment arrives on 23 December, your next usual date would be
        25 January 2027. Check your own payment schedule.
      </P>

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

      <PostCTA
        title="Short of money before payday?"
        body="If the gap after Christmas leaves you without food or heating, your council can give a crisis grant you don't pay back."
        href="/crisis-grant-phone-number"
        cta="Find your council's number"
      />
    </Prose>
  );
}
