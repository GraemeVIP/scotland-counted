import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, H3, UL, LI, Aside, PostCTA } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import NextStepStrip from "@/components/NextStepStrip";
import { SCOTTISH_ASSESSORS, bandValueLabel } from "@/lib/data/councilTaxHelp";
import { postPath } from "@/lib/routeMap";

const BANDS_A_TO_D = ["A", "B", "C", "D"] as const;
const BANDS_E_TO_H = ["E", "F", "G", "H"] as const;
const COUNCIL_TAX_CHECKER = "/council-tax-bands-scotland#find-charges";

export default function Post() {
  return (
    <Prose>
      <Lead>
        On 30 November 2026, First Minister John Swinney said Scotland will extend the £100 energy
        payment to households in bands E to H that get Council Tax Reduction. Households in bands
        A to D are still in line for the payment. As of 30 November, the Scottish Government
        hasn&apos;t announced a payment date or said whether you need to apply.
      </Lead>

      <NextStepStrip
        className="my-6"
        items={[
          {
            href: "/warm-home-discount-scotland",
            label: "Warm Home Discount (£150)",
            blurb: "Check if you get £150 off your winter power bill.",
          },
          {
            href: postPath("winter-heating-payment"),
            label: "Winter Heating Payment",
            blurb: "See who gets extra cold weather help in Scotland.",
          },
          {
            href: postPath("kilmarnock-mp-23437-electricity-bill"),
            label: "MP's £23,437 power bill",
            blurb: "The Scottish MP who claimed £23,437 in one day.",
          },
        ]}
      />

      <H2 id="who">Who gets the £100 energy payment?</H2>
      <UL>
        <LI><strong>Bands A to D.</strong> The announced plan covers all households in these bands.</LI>
        <LI><strong>Bands E to H.</strong> The extension covers households that get Council Tax Reduction.</LI>
      </UL>
      <P>
        <Link href={postPath("council-tax-reduction-scotland")}>Council Tax Reduction</Link> is
        help with your council tax bill if you&apos;re on a low income. The 25% discount for living
        alone is a separate scheme. If you&apos;re in band E, F, G or H, check your bill or ask
        your council if you get Council Tax Reduction.
      </P>

      <H2 id="scotland">Is Scotland getting the £100?</H2>
      <P>
        Yes. The UK Budget on 28 October 2026 announced a one off £100 payment for homes in
        bands A to D in England. Scotland received funding to run its own scheme. The Scottish
        Government said it would work with councils to get the payment to households here.
      </P>
      <P>
        Swinney announced the extension ahead of the draft Scottish Budget on 3 December. The
        proposal still needs approval from the Scottish Parliament. Scottish Government figures
        show that around 23,000 households in bands E to H received Council Tax Reduction in
        March 2026. That gives an idea of how many more households the extension could reach.
      </P>

      <H2 id="bands">Which council tax bands are covered?</H2>
      <P>
        Check the band your home is in now. Scottish council tax bands are based on what a home
        was worth on 1 April 1991.
      </P>
      <GuideTable
        kicker="Scotland"
        title="Which bands are in the £100 plan"
        columns={["Band", "Value in April 1991", "Who is covered"]}
        rows={[
          ...BANDS_A_TO_D.map((b) => [`Band ${b}`, bandValueLabel(b), "All households"]),
          ...BANDS_E_TO_H.map((b) => [`Band ${b}`, bandValueLabel(b), "If you get Council Tax Reduction"]),
        ]}
        caption="Scottish band values from the Scottish Assessors. The table shows the Scottish plan announced on 30 November 2026."
      />

      <H2 id="check-your-property">How to check your exact property</H2>
      <UL>
        <LI><strong>Check your latest council tax bill.</strong> Look for the band next to your property address.</LI>
        <LI>
          <strong>Look up the same address on the official list.</strong> Open the{" "}
          <a href={SCOTTISH_ASSESSORS.url}>Scottish Assessors website</a> and use the Council Tax Band
          search. Enter your postcode, then choose your exact address, including the flat number
          if you have one. The band is shown beside that address.
        </LI>
        <LI>
          <strong>Compare the two.</strong> If the band on your bill and the official list differ,
          ask your council to check. If your address is missing from the list, contact your local Assessor.
        </LI>
      </UL>
      <P>
        Once you know your band, use the{" "}
        <Link href={COUNCIL_TAX_CHECKER}>Scotland Counted council tax checker</Link> to find your
        council by postcode and see what it charges for your band.
      </P>

      <H2 id="when">When will it be paid, and do I need to apply?</H2>
      <P>
        Scotland has yet to announce when the £100 will be paid, whether it will be automatic,
        or what date councils will use to check who gets Council Tax Reduction. If you&apos;ve
        applied for Council Tax Reduction and are waiting for a decision, the announcement
        doesn&apos;t say how your claim will be treated.
      </P>
      <P>
        More detail on how the Scottish payment will reach households is expected in the
        Scottish Budget on 3 December. See the UK Government&apos;s{" "}
        <a href="https://www.gov.uk/government/news/100-household-energy-payment-factsheet">
          Household Energy Payment factsheet
        </a>.
      </P>
      <H3>England has announced a start date</H3>
      <P>
        The UK Government has asked councils in England to start paying from 4 January 2027.
        Scotland will set its own timetable.
      </P>

      <Aside title="Watch out for scams">
        <p>
          If you get a text or email asking for bank details to claim the £100, check with your
          council using the number on your council tax bill before following any link.
        </p>
      </Aside>

      <H2 id="fair">Why does the payment use council tax bands?</H2>
      <P>
        Councils already know which band each home is in. But your band is based on the value of
        your home in 1991. That leaves some households on low incomes in higher bands. The
        Scottish plan uses Council Tax Reduction to reach more of those households.
      </P>

      <H2 id="other-help">Other help with energy bills this winter</H2>
      <P>You can also check what other help is available in Scotland.</P>
      <UL>
        <LI>
          <Link href="/warm-home-discount-scotland">Warm Home Discount Scotland (£150)</Link>, taken
          off your winter electricity bill. It is automatic for the expanded Core Group (including
          Pension Credit and certain disability or child under 5 elements), while other low income
          households in Scotland&apos;s Broader Group must apply directly to their energy supplier.
        </LI>
        <LI>
          <Link href={postPath("winter-heating-payment")}>Winter Heating Payment</Link>, paid
          automatically if you get certain low income benefits.
        </LI>
        <LI>
          <Link href={postPath("winter-fuel-payment-scotland")}>
            Pension Age Winter Heating Payment
          </Link>
          , Scotland&apos;s version of the winter fuel payment.
        </LI>
        <LI>
          <Link href={postPath("council-tax-reduction-scotland")}>Council Tax Reduction</Link>,
          which cuts the bill itself if you&apos;re on a low income, plus the{" "}
          <Link href={postPath("single-person-discount-council-tax-scotland")}>
            25% single person discount
          </Link>{" "}
          if you live alone.
        </LI>
        <LI>
          <Link href={postPath("crisis-grant-scotland-how-to-apply")}>A crisis grant</Link> from
          your council if you can&apos;t afford to heat your home right now, or see all{" "}
          <Link href={postPath("crisis-grant-phone-number")}>32 council crisis grant phone numbers</Link>.
        </LI>
      </UL>
      <P>
        For what energy bills are doing, see the{" "}
        <Link href={postPath("energy-price-cap-scotland-2026-explained")}>
          energy price cap in Scotland
        </Link>{" "}
        and the{" "}
        <Link href="/scottish-budget-2027-28">Scottish Budget on 3 December 2026</Link>, check
        upcoming{" "}
        <Link href={postPath("social-security-scotland-payment-dates")}>
          Social Security Scotland payment dates
        </Link>{" "}
        and <Link href="/scotland-bank-holidays">Scotland bank holidays</Link>, or compare local bills
        in <Link href="/glasgow-council-tax-bands">Glasgow</Link>,{" "}
        <Link href="/edinburgh-council-tax-bands">Edinburgh</Link>,{" "}
        <Link href="/fife-council-tax-bands">Fife</Link> and{" "}
        <Link href="/council-tax-bands-scotland">all 32 Scottish councils</Link>.
      </P>

      <PostCTA
        title="Check what your council charges"
        body="Enter your postcode to find your council, then pick the band shown on your bill or the official list."
        href={COUNCIL_TAX_CHECKER}
        cta="Open the council tax checker"
      />
    </Prose>
  );
}
