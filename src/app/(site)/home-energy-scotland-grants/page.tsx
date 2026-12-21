import { G } from "@/components/Glossary";
import { GuideTable } from "@/components/GuideTable";
import Link from "@/components/IntentLink";
import Guide, { guideMeta } from "@/components/funding/Guide";
import FundingCheck from "@/components/funding/FundingCheck";
import { funding, sources } from "@/lib/funding/guides";

export const metadata = guideMeta("funding", "Home Energy Scotland grants | Check your options",
  "Check what Scottish home energy grants and loans may fit your home. Compare heat pump, insulation, and Warmer Homes rules before booking any work.");

export default function Page() {
  return <Guide topic="funding" tool={<FundingCheck />}>
    <h2>Which scheme should I try first?</h2>
    <p>Start with your household and heating bills. If you struggle to keep warm or get certain benefits, ask for a <Link href={funding.warmer.href}>Warmer Homes Scotland</Link> check first. It helps home owners and private tenants, and in most cases it pays the full cost of the work <G t="warmworks">Warmworks</G> approves.</p>
    <p>If you own the home you live in and do not qualify for Warmer Homes, look at the <a href={sources.grant}>Home Energy Scotland Grant and Loan</a>. This scheme helps pay for heat pumps, insulation and some loans. It is for existing homes you live in, not second homes or new homes you build yourself.</p>
    <p>You can also ask Home Energy Scotland about council run area schemes. Some Scottish councils run local wall or loft insulation work for whole streets. These funds change by area, so ask what is open for your postcode.</p>

    <h2>What grants and loans are open right now?</h2>
    <p>You can take a grant on its own without borrowing anything. A grant does not have to be paid back if you stick to the rules. A loan has zero interest, but you must repay it each month plus a small fee.</p>
    <GuideTable
      kicker="Home Energy Scotland Grant and Loan"
      title="What each home upgrade can get"
      columns={["Home upgrade", "Grant limit", "Loan option"]}
      rows={[
        [<Link key="pump" href={funding.pump.href}>Heat pump</Link>, "Up to £7,500 (£9,000 rural)", "Up to £7,500"],
        [<Link key="loft" href={funding.insulation.href}>Loft, floor or cavity wall</Link>, "75% up to £1,500 each", "Loan for rest"],
        [<Link key="roof" href={funding.insulation.href}>Flat roof or room in roof</Link>, "75% up to £3,000 each", "Loan for rest"],
        [<Link key="solid" href={funding.insulation.href}>Solid wall insulation</Link>, "75% up to £7,500", "Loan for rest"],
        [<Link key="win" href={funding.windows.href}>Single to double glazing</Link>, "No grant", "Up to £8,000"],
        [<Link key="sol" href={funding.solar.href}>Solar water heating</Link>, "No grant", "Up to £5,000"],
        [<Link key="pv" href={funding.solar.href}>Standard solar panels</Link>, "Closed June 2024", "Not funded"],
        [<Link key="boil" href={funding.boiler.href}>Gas or oil boiler</Link>, "Not funded", "Not funded"],
      ]}
      caption="The total insulation grant cap is £7,500 for most homes, or £9,000 with the rural uplift. Every job also has its own limit."
    />
    <p>Some remote and rural homes without mains gas get a higher cap called the <G t="rural-uplift">rural uplift</G>. That adds £1,500 to the £7,500 cap for heat pumps and £1,500 to the £7,500 cap for insulation. Call Home Energy Scotland to check if your address counts.</p>
    <p>You never get more than the actual cost of a job. If loft insulation costs £800, a 75% grant pays £600. That leaves £200 for you to pay or borrow.</p>

    <h2>How the 0% loan and fee work</h2>
    <p>There is no fee if you only take a grant. If you add a loan, the scheme checks what you can afford to pay back each month. It also adds a one off fee of 1.5% of the loan, capped at £150.</p>
    <GuideTable
      kicker="Worked examples"
      title="What an interest free loan costs to repay"
      columns={["Amount borrowed", "1.5% fee", "Total to repay"]}
      align={["left", "right", "right"]}
      rows={[
        ["£2,000", "£30", "£2,030"],
        ["£4,500", "£67.50", "£4,567.50"],
        ["£5,000", "£75", "£5,075"],
        ["£8,000", "£120", "£8,120"],
        ["£10,000+", "£150 (cap)", "Loan + £150"],
      ]}
      caption="The fee is spread across your monthly repayments. Check your loan term and exact monthly sum in your written offer."
    />
    <p>Read the <a href={sources.terms}>full grant and loan rules</a> before you sign. If you sell your home before the loan is cleared, you usually have to pay off the rest from the sale.</p>

    <h2>Step by step: how to apply without losing your grant</h2>
    <p>The biggest mistake home owners make is booking an installer too soon. If work starts before you get a written funding offer, the scheme will not pay.</p>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Call Home Energy Scotland first.</strong> Ring 0808 808 2282 or <a href={sources.contact}>ask them to call you</a>. Tell them what you want to fix so they can check your address and send an apply link.</li>
      <li><strong>Check your energy report.</strong> Find your <G t="epc">Energy Performance Certificate</G>. You need one for insulation grants. You can apply for a heat pump without one, though the team will check if your loft or walls need work too.</li>
      <li><strong>Get at least three quotes.</strong> Ask firms that hold the right badge for the job (MCS for heat pumps, TrustMark for major insulation). Make sure each quote is dated and prices each job on its own.</li>
      <li><strong>Wait for your written offer.</strong> Home Energy Scotland aims to check a complete form within ten working days. Missing papers slow this down.</li>
      <li><strong>Book the work and claim.</strong> Once the job is done, get any updated energy certificate the offer asks for and send your claim in.</li>
    </ol>
    <p>Ask your installer when they expect payment. Some firms ask for a deposit or full payment before the grant lands in your bank, so plan your cash flow first.</p>

    <h2>What is not covered by the main scheme</h2>
    <ul>
      <li><strong>Work already done or started.</strong> You cannot claim back money on a job you already booked.</li>
      <li><strong>Second homes and holiday lets.</strong> You must live in the property as your main home.</li>
      <li><strong>Private landlords and tenants.</strong> Landlords have a separate loan route. Private tenants should check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link>.</li>
      <li><strong>Spray foam and misted double glazing.</strong> The scheme will not fund spray foam in a roof or replace existing double glazing.</li>
      <li><strong>New builds.</strong> Homes you build yourself are left out of this scheme.</li>
    </ul>

    <h2>What if I need help with energy bills today?</h2>
    <p>Grants pay for work on your house, not your monthly fuel bill. If you need help paying for gas or power right now, check the <Link href="/warm-home-discount-scotland">Warm Home Discount</Link>, <Link href="/winter-heating-payment">Winter Heating Payment</Link>, <Link href="/100-energy-payment-scotland">£100 energy payment</Link> or <Link href="/crisis-grant-scotland#numbers">your council’s Crisis Grant team</Link>. You can also <Link href="/electricity-cost-calculator-scotland">check what each appliance costs to run</Link>.</p>
  </Guide>;
}
