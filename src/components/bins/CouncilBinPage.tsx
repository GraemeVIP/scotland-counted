import Link from "@/components/IntentLink";
import { meta } from "@/lib/seo";
import { binCouncil } from "@/lib/data/binCouncils";
import { alerts, councilCalendar, type BinResult } from "@/lib/binSchedule";
import { BinPicker } from "./BinPicker";
import { CouncilFinder } from "./CouncilFinder";
import BinFinder from "./BinFinder";
import styles from "./bins.module.css";

const helpLinks: Record<string, [string,string][]> = {
  "aberdeenshire": [["Check collection delays","https://www.aberdeenshire.gov.uk/waste/disruptions-to-bin-collections/"]],
  "angus": [["Missed bin collections","https://www.angus.gov.uk/bins_litter_and_recycling/missed_bin_collections"]],
  "argyll-and-bute": [["Report a missed bin","https://argyllandbute.custhelp.com/app/LAP_Forms/LAP_Missed_Bin"]],
  "city-of-edinburgh": [["Report a missed bin","https://www.edinburgh.gov.uk/missedbin"]],
  "dundee-city": [["Report a missed bin","https://www.dundeecity.gov.uk/service-area/neighbourhood-services/environment/reporting-missed-bin-information"]],
  "east-dunbartonshire": [["What goes in each bin","https://www.eastdunbarton.gov.uk/services/a-z-of-services/bins-waste-and-recycling/what-goes-in-my-bins/"]],
  "falkirk": [["Missed bins","https://www.falkirk.gov.uk/household-waste-and-recycling/missed-bins"]],
  "fife": [["Report a missed bin","https://www.fife.gov.uk/bins-and-recycling/household-bins/missed-bins"]],
  "highland": [["Report a missed bin","https://www.highland.gov.uk/household-bin-collections/report-missed-bin-collection"]],
  "midlothian": [["Report a missed bin","https://www.midlothian.gov.uk/xfp/form/239"]],
  "moray": [["What goes where","https://www.moray.gov.uk/environment-and-waste/recycling-and-waste/domestic-collection/what-goes-where/"]],
  "perth-and-kinross": [["Report a missed bin","https://my.pkc.gov.uk/service/Missed_bin_collection_report"]],
  "south-ayrshire": [["Report a missed bin","https://south-ayrshire.gov.uk/report-missed-bin"]],
  "south-lanarkshire": [["Check collection delays","https://www.southlanarkshire.gov.uk/service-disruption/council-wide-service-updates"]],
  "west-lothian": [["Report a missed bin","https://my.westlothian.gov.uk/article/43511/Report-a-Missed-Bin-Collection"]],
};

export function binMetadata(slug: string, result?: BinResult, street = false) {
  const council = binCouncil(slug);
  const road = result?.kind === "schedule" ? result.schedule.street : result && "street" in result ? result.street : null;
  const title = road ? "Bin days for " + [road.name, road.place].filter(Boolean).join(", ") : council.title;
  const description = title + ". " + council.tip;
  const metadata = meta({ title, description, path: council.path });
  if (!street) return metadata;
  return { ...metadata, robots: { index: false, follow: true },
    openGraph: { ...metadata.openGraph, url: council.path + (road ? "?street=" + road.id : "") } };
}

export function CouncilBinPage({ slug, initial }: { slug: string; initial?: BinResult }) {
  const council = binCouncil(slug);
  const north = council.provider === "ayrshire";
  return <div className={styles.page} aria-labelledby="bin-title">
    <div className={styles.toolbar}>
      <div className={styles.mark} aria-hidden="true">
        {["#16725d","#2860bf","#263d59"].map(colour => <svg key={colour} viewBox="0 0 42 54" fill={colour}>
          <path d="M5 14h32l-3 33H8zM2 7h38v5H2zM13 2h16v4H13z"/>
          <path stroke="white" strokeOpacity=".4" strokeWidth="2.5" d="m13 19 1 22m7-22v22m8-22-1 22"/>
          <circle cx="11" cy="49" r="3.5"/><circle cx="31" cy="49" r="3.5"/>
        </svg>)}
      </div>
      <BinPicker slug={slug}/>
    </div>
    <h1 id="bin-title" className={initial?.kind==="schedule" ? styles.shortTitle : undefined}>{council.title}</h1>
    {!initial && <p className={styles.intro}>{council.tip}</p>}
    {north ? <BinFinder initial={initial}/> : <CouncilFinder key={slug} slug={slug}/>}
    <section className={styles.help}>
      {north && <>
        <h2>When is my brown bin collected?</h2>
        <p>On the mainland and Cumbrae, brown bins normally go out every two weeks. Collections pause from 25 December 2026 to 10 January 2027. Arran has blue and grey bins instead.</p>
        <h2>Missed a collection?</h2>
        <p>Check <a href={alerts}>North Ayrshire Council’s service alerts</a> for delays. You can <a href={councilCalendar}>report a missed bin</a> or <a href="https://www.north-ayrshire.gov.uk/bins-litter-and-recycling/what-goes-in-each-bin">check what goes in each bin</a>.</p>
        <details><summary>Where the dates come from</summary>
          <p>We match homes in the council’s address list to its <a href={councilCalendar}>bin calendars</a>. Where there’s no calendar file, we use the dates and collection cycle the council publishes, including announced festive changes. Put your bin out by 7am.</p>
          <p>Some streets have more than one round. A shared link opens the street, so neighbours can check the right date for their home.</p>
        </details>
        <Link href="/local-guides">Browse all free local guides →</Link>
      </>}
      <div className={styles.localLinks}>
        {helpLinks[slug]?.map(([text,href]) => <a key={href} href={href} rel="noreferrer">{text} ↗</a>)}
        <Link href={"/areas/" + slug}>More about {council.name} →</Link>
        {council.provider !== "council" && <a href={council.url}>Council bin calendar ↗</a>}
        {slug === "south-lanarkshire" && <a href="https://www.southlanarkshire.gov.uk/downloads/download/791/bin-collection-calendars">Printable calendars ↗</a>}
        {slug === "west-lothian" && <a href="https://www.westlothian.gov.uk/article/81196/Bin-Collection-Information-and-Updates">Service updates ↗</a>}
        {slug === "inverclyde" && <a href="https://www.inverclyde.gov.uk/environment/recycling-and-waste-services/when-are-my-bins-collected">Week 1 and 2 calendars ↗</a>}
        {slug === "clackmannanshire" && <a href="https://www.clacks.gov.uk/environment/missedbincollection/">Report a missed bin ↗</a>}
        {slug === "west-dunbartonshire" && <a href="https://www.west-dunbarton.gov.uk/recycling-and-waste/missed-bin">Report a missed bin ↗</a>}
      </div>
    </section>
  </div>;
}
