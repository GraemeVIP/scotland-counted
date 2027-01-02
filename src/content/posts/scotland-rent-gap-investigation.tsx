import Link from "@/components/IntentLink";
import { Prose, Lead, P, H2, Aside } from "@/components/Prose";
import { RentChart, RentGap } from "@/components/trackers/RentGap";

export default function RentInvestigation() {
  return <Prose>
    <Lead>Say you need a two bedroom home in Fife and find one at £650 a month. That puts you a quarter of the way up the local rent list, yet even on the full Universal Credit two bedroom rate you are still £60 a month short.</Lead>
    <P>Over a year that adds up to £720 out of your own pocket. And that is for a place at the cheaper end of the market.</P>
    <H2 id="cheaper">What happens if you look for a cheaper home?</H2>
    <P>We lined up the Scottish Government’s private rent figures against the monthly rent limits used for Universal Credit. We checked all 18 rental areas, from a room in a shared home up to a four bedroom house.</P>
    <P>That gave us 90 comparisons across Scotland, and in every single one the average rent sat above the benefit limit. A handful of pricey flats can pull an average up, of course, so we ran a fairer test.</P>
    <P>Line up local rents from lowest to highest and stop a quarter of the way along, and you hit what is known as the lower quartile. Even at that cheaper end, rent beat the benefit limit in <strong>75 of the 90 comparisons</strong>.</P>
    <P>For two bedroom homes specifically, only three areas came in at or below the cap. Forth Valley matched the limit dead on at £650, Perth and Kinross sat £10 under it, and Argyll and Bute was about £4 below.</P>
    <H2 id="all-areas">Compare your area and home size</H2>
    <RentChart />
    <H2 id="fife">Fife’s two bedroom rent rose by £131 a month</H2>
    <P>In the year to September 2025, the average two bedroom rent in Fife was £754.16. A year later it hit £885.65, while the monthly limit stayed frozen at £590, leaving a £295.65 monthly gap at the average rent.</P>
    <P>In Lothian, which covers Edinburgh, the average dipped by about £19 a month, yet it still left Scotland’s largest two bedroom shortfall. Average rent stood at £1,337.76 against a £970 limit, and even a cheaper flat at £1,150 left £180 a month to find.</P>
    <P>Greater Glasgow shows the same squeeze, with an average two bedroom gap of £268.77. Step up to a three bedroom place there and the shortfall reaches £512 a month to the nearest pound.</P>
    <Aside title="Why the figures need care"><p>The Scottish Government changed how it gathers rent records this year, with around 65% of the 2026 figures coming from actual lettings compared with 15% to 25% in past years. A different mix of homes in the sample can move the average even when your own rent stays put.</p></Aside>
    <H2 id="your-rent">Check the gap on your own rent</H2>
    <P>What you receive depends on where you live and the bedroom rate you qualify for. That means two neighbours paying the exact same rent can get different sums. <Link href="/blog/local-housing-allowance-rent-shortfall-scotland#bedrooms">Check who can count a bedroom</Link>.</P>
    <RentGap />
    <H2 id="method">How we checked the figures</H2>
    <P>We pulled the mean and lower quartile rents from the <a href="https://www.gov.scot/publications/private-sector-rent-statistics-scotland-2010-to-2026/documents/">Scottish Government’s open rent data</a> for the year to September 2026. We then matched each area and home size to the <a href="https://www.gov.uk/csv-preview/697a205fc23c8fa26650dec1/scotland-rates-2026-to-2027.csv">monthly Universal Credit rate</a> for April 2026 to March 2027, subtracting the rate before rounding.</P>
    <P>Those benefit limits are still pegged to rent levels from January 2024. The lower quartile is our way of testing cheaper rents, and it differs from the 30% mark originally used to set the rates.</P>
    <P>We counted each area and home size once. That shows clearly where the shortfalls sit, though it cannot tell us how many families face one or how many flats are on the market today. The chart flags any sample below 40 records.</P>
    <P><a href="/data/scotland-rent-gaps-2026.csv" download>Download our calculations</a> or <Link href="/where-can-i-afford-to-live-in-scotland">compare what you’d have left across 32 councils</Link>.</P>
  </Prose>;
}
