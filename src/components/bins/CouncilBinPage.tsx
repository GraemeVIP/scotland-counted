import Link from "@/components/IntentLink";
import { LocalAction, LocalActions } from "@/components/LocalAction";
import { JsonLd, faqJsonLd, meta } from "@/lib/seo";
import { binCouncil } from "@/lib/data/binCouncils";
import { binFaqs } from "@/lib/data/hubFaqs";
import { alerts, councilCalendar, type BinResult } from "@/lib/binSchedule";
import Faq from "@/components/Faq";
import { localRecycling } from "@/lib/data/localRecycling";
import { BinArtwork } from "./BinArtwork";
import { BinSorting } from "./BinSorting";
import { BinPicker } from "./BinPicker";
import { CouncilFinder } from "./CouncilFinder";
import BinFinder from "./BinFinder";
import { CountAfterResult } from "@/components/NewsletterSignup";
import styles from "./bins.module.css";

const helpLinks: Record<string, [string,string][]> = {
  "aberdeenshire": [["Check collection delays","https://www.aberdeenshire.gov.uk/waste/disruptions-to-bin-collections/"]],
  "south-lanarkshire": [["Check collection delays","https://www.southlanarkshire.gov.uk/service-disruption/council-wide-service-updates"]],
};

export function binMetadata(slug: string, result?: BinResult, street = false) {
  const council = binCouncil(slug);
  const road = result?.kind === "schedule" ? result.schedule.street : result && "street" in result ? result.street : null;
  const title = road ? "Bin days for " + [road.name, road.place].filter(Boolean).join(", ") : council.title;
  const description = title + ". " + (council.provider === "council"
    ? "Check local bin colours, find out what to recycle and save a free one-page guide for your home."
    : council.tip);
  const metadata = meta({ title, description, path: council.path });
  if (!street) return metadata;
  return { ...metadata, robots: { index: false, follow: true },
    openGraph: { ...metadata.openGraph, url: council.path + (road ? "?street=" + road.id : "") } };
}

export function CouncilBinPage({ slug, initial }: { slug: string; initial?: BinResult }) {
  const council = binCouncil(slug);
  const official = council.provider === "council";
  const north = council.provider === "ayrshire";
  const faqs = binFaqs(slug);
  return <div className={styles.page} aria-labelledby="bin-title">
    <JsonLd data={faqJsonLd(faqs)} />
    <div className={styles.hero}>
      <div className={styles.heading}>
        <div className={styles.toolbar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <BinPicker slug={slug}/>
        </div>
        <div className={styles.titleRow}>
          <h1 id="bin-title">{council.title}</h1>
          <BinArtwork bins={localRecycling[slug]!.bins}/>
        </div>
        {!initial && !official && <p className={styles.intro}>{council.tip}</p>}
        {official && <p className={styles.intro}>{process.env.NODE_ENV==="development" ? "Enter your postcode for a one-off date check, or look up what goes in each bin below." : "Open the council calendar for your street dates, or look up what goes in each bin below."}</p>}
      </div>
      {north ? <BinFinder initial={initial}/> : <CouncilFinder key={"finder-"+slug} slug={slug}/>}
    </div>
    <BinSorting slug={slug} key={"sorting-"+slug}/>
    <CountAfterResult />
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
        <Link className="cta-link" href="/local-guides">Browse all free local guides →</Link>
      </>}
      <LocalActions>
        <LocalAction icon="area" href={"/areas/" + slug}>More about {council.name}</LocalAction>
        <LocalAction icon="dates" href={"/local-guides?council="+slug+"&for=family"}>School dates</LocalAction>
      </LocalActions>
      {helpLinks[slug]?.some(([text])=>text.includes("delays")) && <details><summary>Service updates</summary>
        {helpLinks[slug].filter(([text])=>text.includes("delays")).map(([text,href])=><a className="cta-link" key={href} href={href}>{text} ↗</a>)}
      </details>}
    </section>
    <Faq
      items={faqs}
      title={`${council.name} bin questions`}
      kicker="Common questions"
      className="mt-6 border-t border-[var(--rule)] pt-6"
    />
  </div>;
}
