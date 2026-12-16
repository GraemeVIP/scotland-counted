import Link from "@/components/IntentLink";
import { Page, ContentFrame, PageHeader, SectionHead } from "@/components/Blocks";
import Breadcrumbs from "@/components/Breadcrumbs";
import SharePage from "@/components/SharePage";
import Affordability from "@/components/trackers/Affordability";
import { employmentRate } from "@/lib/data/employment2026";
import { councils } from "@/lib/data/councils";
import { metricById } from "@/lib/data/compareAreas";
import { meta } from "@/lib/seo";

const path = "/where-can-i-afford-to-live-in-scotland";
const title = "Where can I afford to live in Scotland?";
const description = "Compare rent or mortgage payments, council tax and water with your take home pay in all 32 Scottish council areas. See what you could have left each month.";
export const metadata = meta({title,description,path,type:"website"});
const crime=metricById("crime_total")!;
const unemployed=metricById("unemployment")!;
const facts=Object.fromEntries(councils.map(({slug})=>[slug,{
  crime:crime.values[slug] ?? null, employment:employmentRate[slug], unemployment:unemployed.values[slug] ?? null,
}]));

export default function HousingBudget() {
  return <>
    <Breadcrumbs crumbs={[{name:"Home",path:"/"},{name:"Your area",path:"/areas"},{name:"Housing budget",path}]}/>
    <Page>
      <PageHeader eyebrow="Housing · 2026 comparison" title={title} lede={description}>
        <SharePage title={title} text={description} path={path} label="Share this calculator" className="mt-4"/>
      </PageHeader>
      <ContentFrame>
        <Affordability facts={facts}/>
        <SectionHead eyebrow="How we worked it out" title="What the comparison includes" />
        <div className="my-6 max-w-[70ch] space-y-4 text-[17px] leading-relaxed text-[var(--ink-2)]">
          <p>We take Scottish income tax and employee National Insurance off each salary separately using the <Link href="/take-home-pay-calculator-scotland">2026/27 rates</Link>. We assume a standard tax code. Add pension and student loan deductions to other costs if they apply. We divide the annual figures by 12.</p>
          <p>For rent we use <a href="https://www.gov.scot/publications/private-sector-rent-statistics-scotland-2010-to-2026/">Scottish Government averages</a> for the year to September 2026. The 18 rental areas cover 32 councils, so neighbours can share the same rent. Local boundaries can differ. <Link href="/blog/scotland-rent-gap-investigation">Check how rents compare with housing support</Link>.</p>
          <p>For buying we use the <a href="https://www.gov.uk/government/statistics/uk-house-price-index-for-october-2026/uk-house-price-index-scotland-october-2026">October 2026 UK House Price Index</a>, released on 16 December. These figures can change, especially where few homes sold. Your deposit comes off the average price. We use a repayment mortgage with the same rate for the full term. A deposit that covers the price leaves no mortgage.</p>
          <p>Only the monthly cost is tested. A lender checks what you can borrow. Allow separately for repairs, insurance, fees and <Link href="/lbtt-calculator-scotland">tax when buying</Link>. <a href="https://www.moneyhelper.org.uk/en/homes/buying-a-home/mortgage-repayment-calculator">MoneyHelper explains mortgage repayments</a>.</p>
          <p>We use the same band in each area and the <Link href="/council-tax-bands-scotland">2026/27 full council tax and unmetered water charges</Link>. Choose one qualifying adult for the 25% discount on both. We have not included further reductions. <Link href="/council-tax-increase-scotland">See the plans for next April</Link>.</p>
          <p>We show <a href={crime.source.url}>recorded crimes in {crime.period}</a>, <a href="https://www.nomisweb.co.uk/datasets/apsnew">the share of people aged 16 to 64 in work</a> and <a href={unemployed.source.url}>estimated unemployment for {unemployed.period}</a>. The employment survey and unemployment estimates count different groups. The two percentages won’t add up to 100. Orkney’s employment estimate was too uncertain to publish. These figures do not affect the cost ranking.</p>
        </div>
      </ContentFrame>
    </Page>
  </>;
}
