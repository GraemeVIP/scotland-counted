import GuideAdvice from "@/components/GuideAdvice";
import Link from "@/components/IntentLink";
import { Prose, P, H2, UL, LI, Aside } from "@/components/Prose";
import { SCOTTISH_ASSESSORS, bandValueLabel } from "@/lib/data/councilTaxHelp";
import { councilTaxBandPath, postPath } from "@/lib/routeMap";
import { creditSource } from "@/lib/data/energyCredit";

const groups = [
  { bands: ["A", "B", "C", "D"], rule: "Main home with a council tax bill" },
  { bands: ["E", "F", "G", "H"], rule: "Main home with Council Tax Reduction" },
] as const;

export default function Post() {
  return (
    <Prose>
      <H2 id="who">Who gets the £100 energy payment?</H2>
      <P>Use the bill for your main home on <strong>30 November 2026</strong>. If the bill was in joint names, you share one payment.</P>
      <UL>
        <LI><strong>Bands A to D.</strong> You qualify if you or someone in your home had to pay council tax.</LI>
        <LI><strong>Bands E to H.</strong> You qualify if you got <Link href={postPath("council-tax-reduction-scotland")}>Council Tax Reduction</Link>. Even a small cut counts.</LI>
      </UL>
      <P>
        The <Link href={postPath("single-person-discount-council-tax-scotland")}>25% discount for living alone</Link> is separate.
        Check for the words “Council Tax Reduction” or “Second Adult Rebate”. The rebate can cut the bill if another adult in the home has a low income.
      </P>

      <H2 id="exemptions">What if I pay no council tax?</H2>
      <P>
        You can still get £100. If Council Tax Reduction paid the whole bill, you qualify in any band.
        The council can use the credit to pay this year’s water and sewerage charges.
      </P>
      <P>If your home was exempt, the reason matters. Check the letter or ask your council.</P>
      <UL>
        <LI><strong>Any band.</strong> Everyone in the home was under 18, or everyone was a care leaver.</LI>
        <LI><strong>Any band.</strong> Everyone met the council’s rules for severe mental impairment. This covers some people with serious memory or thinking problems.</LI>
        <LI><strong>Any band.</strong> The home was empty and exempt because the person who lived there moved out to give or receive care.</LI>
        <LI><strong>Bands A to D.</strong> A student exemption can qualify. There’s one payment per eligible home.</LI>
      </UL>
      <P>
        <strong>Sharing a student flat?</strong> Glasgow, Stirling and West Dunbartonshire exclude houses in multiple occupation (HMOs) and purpose-built student housing.
        A shared flat may be an HMO. Ask the council how it classed yours on 30 November.
      </P>
      <P>
        <strong>Moved since 30 November?</strong> Ask the council for your old home to check the final bill. Give them your new address.
        If a claim or appeal changes your bill for that date, ask them to check again.
      </P>

      <H2 id="when">When will I see the saving?</H2>
      <P>
        The date the council adds the £100 can be weeks before you see a change at the bank.
        Keep your Direct Debit in place. If you pay the bill yourself, check the new balance first.
      </P>
      <P>
        <strong>Already paid?</strong> Some councils put the credit towards next year’s bill. Others offer a refund.{" "}
        <a href="#council-check">Check what your council does</a> if you owe less than £100 or nothing at all.
      </P>
      <Aside title="Before you give anyone your bank details">
        <P>A council may need bank details for a refund. If a text or email asks for them, leave the link alone. Call the number on your bill.</P>
      </Aside>

      <H2 id="bands">Which band was my home in?</H2>
      <P>Use the band your council charged. If a disability cut your band from E to D, use D. If you got a cut in band A, use A.</P>
      <table className="w-full table-fixed border-collapse text-left text-base">
        <caption className="pb-3 text-left text-[16px] text-[var(--ink-2)]">Scottish bands use the value of your home on 1 April 1991. The separate <a href="#exemptions">rules for exempt homes</a> still apply.</caption>
        <thead><tr>
          <th scope="col" className="w-[32%] py-3">Band</th>
          <th scope="col" className="py-3">Value in April 1991</th>
        </tr></thead>
        {groups.map(({bands, rule}) => (
          <tbody key={rule}>
            <tr><th colSpan={2} scope="rowgroup" className="bg-[var(--surface-2)] px-3 py-3 text-[16px] font-semibold">{rule}</th></tr>
            {bands.map(b => <tr key={b} className="border-b border-[var(--rule)]">
              <th scope="row" className="py-2.5 pl-3 font-medium"><Link className="underline" href={councilTaxBandPath(b)}>Band {b}</Link></th>
              <td className="py-2.5 text-[var(--ink-2)]">{bandValueLabel(b)}</td>
            </tr>)}
          </tbody>
        ))}
      </table>

      <H2 id="check-your-property">How to check your address</H2>
      <P>
        <Link href="/check-council-tax-band">Check your band</Link> on your bill. Then find your postcode on the <a href={SCOTTISH_ASSESSORS.url}>Scottish Assessors website</a>.
        Pick the right flat or house number. If the band differs from your bill, ask the council why.
        You can also <Link href="/council-tax-bands-scotland#find-charges">check the cost of each band in your area</Link>.
      </P>
      <GuideAdvice guide="council-tax-disputes-scotland" question="Still unsure if your home qualifies?">
        Tell us your council and what your bill says. Leave out your name, full address and account number.
      </GuideAdvice>

      <H2 id="fair">Why use council tax bands?</H2>
      <P>Councils already have the bills. But the value of your home tells them little about your income.</P>
      <div id="scotland">
        <P>
          Scotland includes people on low incomes in the higher bands too.
          In March 2026, <a href="https://www.gov.scot/publications/council-tax-reduction-scotland-2025-2026/pages/2/">458,950 people</a> got Council Tax Reduction.
          Of those, <a href="https://www.gov.scot/publications/council-tax-reduction-scotland-2025-2026/pages/7/">5.1% were in bands E to H</a>.
          That’s about 23,000. The <a href={creditSource}>£100 rules</a> use the November bill, so the final count may differ.
        </P>
      </div>

      <H2 id="other-help">What else can help with fuel bills?</H2>
      <div id="heating-oil-and-lpg">
        <Aside title="Do you use heating oil or LPG?">
          <P>
            A <a href="https://www.homeenergyscotland.org/help-households-using-heating-oil">separate £300 scheme</a> is open for a third round.
            The money goes to your fuel supplier. Check the three month gap between payments if you’ve had help before.
          </P>
          <P>
            Apply by <strong>14 February 2027</strong> through <a href="https://homeheatingadvice.scot/">Home Heating Advice</a> or call <a href="tel:08000487413">0800 048 7413</a>.
          </P>
        </Aside>
      </div>
      <P><Link href="/home-energy-scotland-grants#check">Check for grants to keep your home warm</Link> or <Link href="/boiler-replacement-grants-scotland">get help with a broken boiler</Link>.</P>
      <UL>
        <LI><Link href="/warm-home-discount-scotland">Warm Home Discount</Link> can take £150 off your power bill. Some people need to ask their supplier.</LI>
        <LI>Check the <Link href={postPath("winter-heating-payment")}>Winter Heating Payment</Link> or the <Link href={postPath("winter-fuel-payment-scotland")}>Pension Age Winter Heating Payment</Link>.</LI>
        <LI>Can’t heat your home today? <Link href="/crisis-grant-scotland#numbers">Find your council’s Crisis Grant number</Link>.</LI>
      </UL>
    </Prose>
  );
}
