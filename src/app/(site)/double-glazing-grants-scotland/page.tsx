import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("windows", "Double glazing grants Scotland | Window loans",
  "Upgrading single glazing? Check Home Energy Scotland’s loan of up to £8,000. See which windows qualify and what you’ll repay, including the fee.");

export default function Page() {
  return <Guide topic="windows">
    <h2>Can I get a grant for new windows in Scotland?</h2>
    <p>There is no free grant for new windows under the main <a href={sources.grant}>Home Energy Scotland</a> scheme. The £8,000 sum you see online is a <strong>0% loan you pay back</strong>. It is not free cash.</p>
    <p>You must own the home and live in it as your main home. The team also checks your pay and bills to make sure you can afford the monthly repayments.</p>

    <h2>Which windows count for the loan?</h2>
    <p>The glass you have right now decides if you can get the loan.</p>
    <GuideTable
      kicker="Window rules"
      title="What window work counts under Home Energy Scotland"
      columns={["Glass you have now", "Help open", "Main rule"]}
      rows={[
        ["Single glazed windows", "0% loan up to £8,000", "For double, triple or secondary glass"],
        ["Old or misted double glass", "Not funded", "Swapping double for double does not count"],
        ["Mix of single and double", "Single panes only", "Ask firm to price single rooms on their own"],
        ["Cold home on benefits", "Check Warmer Homes", "Surveyor picks what your home needs"],
      ]}
      caption="The loan only helps you upgrade single glass to modern double, triple or secondary glazing."
    />

    <h2>What you pay back (with the 1.5% fee)</h2>
    <p>The loan has zero interest. Home Energy Scotland adds a one off fee of 1.5%, capped at £150. That fee is part of your monthly bill.</p>
    <GuideTable
      kicker="Worked examples"
      title="Home Energy Scotland window loan sums"
      columns={["Loan sum", "1.5% fee", "Total repaid", "Monthly payment and term"]}
      align={["left", "right", "right", "right"]}
      rows={[
        ["£4,000", "£60", "£4,060", "£67.67 over 5 years"],
        ["£6,000", "£90", "£6,090", "£50.75 over 10 years"],
        ["£8,000 (max)", "£120", "£8,120", "£67.67 over 10 years"],
      ]}
      caption="We divide the total by 60 months for £4,000 and by 120 months for £6,000 and £8,000. Payments are rounded to the nearest penny. Check your written offer."
    />
    <p>Say your quote is £9,500 and you get the full £8,000 loan. You still need £1,500 of your own cash. Read the <a href={sources.terms}>loan rules</a> and wait for your offer in writing before any firm starts.</p>

    <h2>Tenements, older areas and secondary glazing</h2>
    <p>Many older flats in Edinburgh, Glasgow, Dundee and Aberdeen sit in conservation areas or listed blocks. Councils often say no to uPVC frames in these streets.</p>
    <p>If council rules block new frames, ask about <G t="secondary-glazing">secondary glazing</G>. A fitter adds a slim extra pane inside your old wooden frame. It cuts draughts and noise, keeps the outside look, and counts for the Home Energy Scotland loan on single glass.</p>

    <h2>Guide window costs and quote checks</h2>
    <p>Prices vary a lot by frame and floor level. A small flat with four uPVC windows can cost £3,000 to £4,500. A three bed house with eight to ten windows often costs £6,000 to £10,000. Timber sash frames cost more.</p>
    <ul>
      <li>Ask three local firms to price the exact same sizes and styles.</li>
      <li>Check each quote covers frames, glass, fitting, high access, waste and wall repairs.</li>
      <li>Ask about trickle vents so damp air can leave the room.</li>
      <li>Check how long the cover lasts for both frames and glass seals.</li>
    </ul>

    <h2>What if an ad says the windows are free?</h2>
    <p>Be wary of social media ads promising “free Scottish window grants”. Ask for the real scheme name in writing first. Check any offer direct with <a href={sources.contact}>Home Energy Scotland</a> before you pay a deposit or sign.</p>
    <p>If your home is cold and you get a qualifying benefit, ask <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> for a check. You can also see if <Link href={funding.insulation.href}>loft or wall grants</Link> save more heat for less money.</p>
  </Guide>;
}
