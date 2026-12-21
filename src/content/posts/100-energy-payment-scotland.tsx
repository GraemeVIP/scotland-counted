import GuideAdvice from "@/components/GuideAdvice";
import CreditTracker from "@/components/winter/CreditTracker";
import Link from "@/components/IntentLink";
import { Prose, P, H2, H3, UL, LI, Aside, PostCTA } from "@/components/Prose";
import { GuideTable } from "@/components/GuideTable";
import NextStepStrip from "@/components/NextStepStrip";
import { SCOTTISH_ASSESSORS, bandValueLabel } from "@/lib/data/councilTaxHelp";
import { councilTaxBandPath, postPath } from "@/lib/routeMap";

const BANDS_A_TO_D = ["A", "B", "C", "D"] as const;
const BANDS_E_TO_H = ["E", "F", "G", "H"] as const;
const COUNCIL_TAX_CHECKER = "/council-tax-bands-scotland#find-charges";

export default function Post() {
  return (
    <Prose>
      <CreditTracker />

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
        <LI><strong>Bands A to D.</strong> The plan covers your main home. Check your council’s rules if the property is empty or exempt.</LI>
        <LI><strong>Bands E to H.</strong> The extension covers households that get Council Tax Reduction.</LI>
      </UL>
      <P>
        <Link href={postPath("council-tax-reduction-scotland")}>Council Tax Reduction</Link> is
        help with your council tax bill if you&apos;re on a low income. The 25% discount for living
        alone is a separate scheme. If you&apos;re in band E, F, G or H, check your bill or ask
        your council if you get Council Tax Reduction.
      </P>

      <H3>What if I moved home or pay no council tax?</H3>
      <P>
        The <a href="https://www.gov.scot/publications/local-government-finance-circular-11-2026-gbp100-energy-payment-guidance-for-local-authorities/">Scottish Government guidance</a>{" "}
        uses your circumstances on 30 November 2026. If you moved since then, check with
        the council for your old address. There is one £100 award per home.
      </P>
      <P>
        Any amount of Council Tax Reduction counts, including Second Adult Rebate.
        A disability reduction that brings your home into band D can also qualify.
        If a later decision shows you qualified on 30 November, ask the council to check again.
      </P>
      <P>
        Some exempt homes qualify too. These include homes where everyone is under 18,
        everyone is a care leaver or everyone has a severe mental impairment.
        There are also rules for homes left empty to give or receive care and for student
        exemptions in bands A to D.
      </P>

      <H2 id="scotland">Is Scotland getting the £100?</H2>
      <P>
        Yes. The UK Budget on 28 October 2026 announced a one off £100 payment for homes in
        bands A to D in England. Scotland received funding to run its own scheme. The Scottish
        Government said it would work with councils to get the payment to households here.
      </P>
      <P>
        The Scottish Government announced the extension on 30 November 2026. Its announcement
        sets out how the credit will be delivered, but does not mean it has already been applied.
        Scottish Government figures
        show that around 23,000 households in bands E to H received Council Tax Reduction in
        March 2026. That gives an idea of how many more households the extension could reach.
      </P>

      <H2 id="bands">Which council tax bands are covered?</H2>
      <P>
        <Link href="/check-council-tax-band">Check your council tax band</Link> and choose it below to see what you pay in each council area. Scottish council tax bands are based on what a home
        was worth on 1 April 1991.
      </P>
      <GuideTable
        kicker="Scotland"
        title="Which bands are in the £100 plan"
        columns={["Band", "Value in April 1991", "Who is covered"]}
        rows={[
          ...BANDS_A_TO_D.map((b) => [<Link key={b} className="underline" href={councilTaxBandPath(b)}>Band {b}</Link>, bandValueLabel(b), "Your main home on 30 November"]),
          ...BANDS_E_TO_H.map((b) => [<Link key={b} className="underline" href={councilTaxBandPath(b)}>Band {b}</Link>, bandValueLabel(b), "If you get Council Tax Reduction"]),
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

      <GuideAdvice question="Not sure if the £100 payment covers your home?">
        Ask us how your council tax band affects you, or about other help with energy bills.
      </GuideAdvice>

      <H2 id="when">When will it be paid, and do I need to apply?</H2>
      <P>There’s no single payment date across Scotland. Check the date on your revised bill before changing what you pay.</P>
      <H3>Why your December payment may stay the same</H3>
      <P>
        <a href="https://www.north-ayrshire.gov.uk/news/update-on-100-support-with-energy-costs">North Ayrshire</a>{" "}
        has added the £100 to eligible accounts. The Direct Debit due on 28 December stays
        the same. Pay over 10 months and you save £100 in January. Pay over 12 months
        and the saving is spread across January, February and March.
      </P>
      <P>
        In <a href="https://www.east-ayrshire.gov.uk/community/cost-of-living/energy/energy-payment.aspx">East Ayrshire</a>{" "}
        and <a href="https://www.argyll-bute.gov.uk/council-tax-and-benefits/money-advice/scottish-government-ps100-energy-payment">Argyll and Bute</a>,
        the saving comes off the last monthly Direct Debit. That’s January if you pay over
        10 months and March if you pay over 12. In{" "}
        <a href="https://south-ayrshire.gov.uk/energy-payment">South Ayrshire</a>, check your revised bill for the new amounts.
      </P>
      <H3>What if I owe less than £100?</H3>
      <P>
        <a href="https://www.westlothian.gov.uk/council-tax-credit">West Lothian</a>{" "}
        will start writing to people who owe less than £100 on 5 January. For balances of
        £100 or more, the council’s start date was 17 December.
      </P>
      <P>
        <a href="https://www.dumfriesandgalloway.gov.uk/news/2026/ps100-household-energy-payment-0">Dumfries and Galloway</a>{" "}
        will add the credit on 22 December. If you owe £60, that clears your bill and leaves
        £40 for next year. You can ask for a refund instead.
      </P>
      <H3>When should I expect a letter?</H3>
      <P>
        <a href="https://www.clacks.gov.uk/housing/scottishenergypaymentfaq/">Clackmannanshire</a>{" "}
        will send its first letters in early January. Some homes need extra checks which
        may take until the end of January.
      </P>
      <P>
        <a href="https://www.renfrewshire.gov.uk/news/2026/eligible-renfrewshire-households-receive-ps100-household-energy-payment">Renfrewshire Council</a>{" "}
        has not given a date. You do not need to apply. If you qualify, look out for a letter explaining what to do next.
      </P>
      <H3>When will Dundee take £100 off my Direct Debit?</H3>
      <P>
        <a href="https://www.dundeecity.gov.uk/news/article?article_ref=5184">Dundee City Council</a>{" "}
        says more than 60,000 households will benefit. If you qualify and pay by Direct Debit,
        check the last payment date on your bill. That’s when the council will take £100 less.
      </P>
      <P>
        If you’ve paid in full, any credit left will reduce next year’s bill. Some homes that
        are exempt also qualify. Dundee says it will explain in the new year how those households
        can ask for a refund.
      </P>
      <H3>Fife plans to add the credit in December</H3>
      <P>
        <a href="https://www.fife.gov.uk/housing/council-tax/100-energy-payment-council-tax-credit">Fife Council</a>{" "}
        aims to add the £100 in the middle of December. You don&apos;t need to apply. Fife checks
        who qualified on 30 November 2026. Its rules include Second Adult Rebate and some homes
        that are exempt from council tax.
      </P>
      <UL>
        <LI><strong>Direct Debit.</strong> Fife will take £100 less in January. Leave your Direct Debit in place.</LI>
        <LI><strong>Other ways to pay.</strong> Fife says to take £100 off your next instalment. If you owe less than that, the rest comes off the following one. Check your letter for the amounts.</LI>
        <LI><strong>Already paid in full?</strong> Fife will take £100 off your bill for 2027/28.</LI>
      </UL>
      <P>These instructions only apply in Fife. Check the notice from your own council before changing a payment.</P>
      <H3>England has announced a start date</H3>
      <P>
        The UK Government has asked councils in England to start paying from 4 January 2027.
        That date does not apply to Scotland.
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

      <P>
        Does your home lose heat fast?{" "}
        <Link href="/home-energy-scotland-grants#check">Check for grants to keep it warm</Link>.
        If your boiler has stopped,{" "}
        <Link href="/boiler-replacement-grants-scotland">see who can help with a repair or a new boiler</Link>.
      </P>
      <H2 id="other-help">Other help with energy bills this winter</H2>
      <P>You can also check what other help is available in Scotland.</P>
      <div id="heating-oil-and-lpg">
        <Aside title="Heat your home with oil or LPG?">
          <P>
            A separate Scottish scheme can pay £300 directly to your fuel supplier if you qualify.
            It&apos;s for an unpaid or upcoming fuel order, not a refund for one you&apos;ve already paid.
            Advice Direct Scotland expects the third round to start on 23 December 2026.
            Applications close on 14 February 2027. Check at{" "}
            <a href="https://homeheatingadvice.scot/">Home Heating Advice</a> or call{" "}
            <a href="tel:08000487413">0800 048 7413</a>.
          </P>
        </Aside>
      </div>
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
          Can’t afford to heat your home today?{" "}
          <Link href={postPath("crisis-grant-scotland-how-to-apply")}>Check how to apply for a Crisis Grant</Link>{" "}
          or see all{" "}
          <Link href="/crisis-grant-scotland#numbers">32 council crisis grant phone numbers</Link>.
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
