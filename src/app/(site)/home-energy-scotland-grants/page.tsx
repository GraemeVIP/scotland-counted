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
    <p>If you own the home you live in and do not qualify for Warmer Homes, look at the <a href={sources.grant}>Home Energy Scotland Grant and Loan</a>. It helps pay for work on an existing home in Scotland. It must be your main home. The least you can apply for is £500. That is a minimum request, not a promised payment. Funds can run out, so check before you sign a contract.</p>
    <p>You can also ask Home Energy Scotland about council run area schemes. Some Scottish councils run local wall or loft insulation work for whole streets. These funds change by area, so ask what is open for your postcode.</p>

    <h2>What grants and loans are open right now?</h2>
    <p>You can take a grant on its own without borrowing anything. A grant does not have to be paid back if you stick to the rules. The loan has no interest. You must pass checks on your credit and what you can afford. The fee is spread across your payments.</p>
    <GuideTable
      kicker="Home Energy Scotland Grant and Loan"
      title="What each home upgrade can get"
      columns={["Home upgrade", "Grant limit", "Most you can get in total, including any loan"]}
      rows={[
        [<Link key="pump" href={funding.pump.href}>Heat pump</Link>, "£7,500 or £9,000 with uplift", "£15,000 or £16,500 with uplift"],
        [<Link key="loft" href={funding.insulation.href}>Loft, floor or cavity wall</Link>, "75% up to £1,500 each", "£2,000 each"],
        [<Link key="roof" href={funding.insulation.href}>Flat roof or room in roof</Link>, "75% up to £3,000 each", "£4,000 each"],
        [<Link key="solid" href={funding.insulation.href}>Solid wall insulation</Link>, "75% up to £7,500", "£10,000"],
        [<Link key="win" href={funding.windows.href}>Upgrading single glazing</Link>, "No grant", "Up to £8,000"],
        [<Link key="sol" href={funding.solar.href}>Solar water heating</Link>, "No grant", "Up to £5,000"],
        [<Link key="pv" href={funding.solar.href}>Standard solar panels</Link>, "No grant", "Not funded"],
        [<Link key="boil" href={funding.boiler.href}>Gas or oil boiler</Link>, "Not funded", "Not funded"],
      ]}
      caption="The last column includes the grant. Only the part you borrow has to be paid back. Job limits apply even if the bill is higher."
    />
    <p>Homes in remote rural and island areas can get extra help. Some other rural homes can qualify if they are off the gas grid. This is the <G t="rural-uplift">rural uplift</G>. That adds £1,500 to the £7,500 cap for heat pumps and £1,500 to the £7,500 cap for insulation. Call Home Energy Scotland to check if your address counts.</p>
    <p>You never get more than the actual cost of a job. If loft insulation costs £800, a 75% grant pays £600. That leaves £200 to find. Tell the team if another scheme will pay for the same job. You can’t get two grants for the same insulation work.</p>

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
    <p>Read the <a href={sources.terms}>full grant and loan rules</a> before you sign. If you plan to move, ask the loan team what you would owe on the date of sale.</p>

    <h2>Step by step: how to apply without losing your grant</h2>
    <p>Check when you can start work. If work starts before you get a written funding offer, the scheme will not pay.</p>
    <ol className="list-decimal space-y-2.5 pl-6">
      <li><strong>Call Home Energy Scotland first.</strong> Ring 0808 808 2282 or <a href={sources.contact}>ask them to call you</a>. Tell them what you want to fix so they can check your address and send a link to apply.</li>
      <li><strong>Check your energy report.</strong> Find your <G t="epc">Energy Performance Certificate</G>. You need one for insulation grants. You can apply for a heat pump without one, though the team will check if your loft or walls need work too.</li>
      <li><strong>Get at least three quotes.</strong> Ask firms that hold the right badge for the job (MCS for heat pumps, TrustMark for major insulation). Make sure each quote is dated and prices each job on its own.</li>
      <li><strong>Wait for your written offer.</strong> Home Energy Scotland aims to check a complete form within ten working days. Missing papers slow this down.</li>
      <li><strong>Book the work and claim.</strong> You have up to nine months to finish the work and claim. Check the date on your offer. Get a new energy certificate after the work and send it with your claim.</li>
    </ol>
    <p>Ask your installer when they expect payment. Some firms ask for a deposit or full payment before the grant lands in your bank, so plan your cash flow first.</p>

    <h2>What is not covered by the main scheme</h2>
    <ul>
      <li><strong>Work already done or started.</strong> You can’t get this funding for work started before a written offer. If you’ve only booked a date, ask the team before the firm starts.</li>
      <li><strong>Second homes and holiday lets.</strong> You must live in the property as your main home.</li>
      <li><strong>Private landlords and tenants.</strong> Ask the team about other routes for rented homes. Private tenants should check <Link href={funding.warmer.href}>Warmer Homes Scotland</Link>.</li>
      <li><strong>Spray foam and misted double glazing.</strong> The scheme will not fund spray foam in a roof or replace existing double glazing.</li>
      <li><strong>New builds.</strong> Homes you build yourself are left out of this scheme.</li>
    </ul>

    <h2>What if I need help with energy bills today?</h2>
    <p>Grants pay for work on your house, not your monthly fuel bill. If you need help paying for gas or power right now, check the <Link href="/warm-home-discount-scotland">Warm Home Discount</Link>, <Link href="/winter-heating-payment">Winter Heating Payment</Link>, <Link href="/100-energy-payment-scotland">£100 energy payment</Link> or <Link href="/crisis-grant-scotland#numbers">your council’s Crisis Grant team</Link>. You can also <Link href="/electricity-cost-calculator-scotland">check what each appliance costs to run</Link>.</p>
  </Guide>;
}
