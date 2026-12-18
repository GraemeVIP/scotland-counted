import Image from "next/image";
import { meta } from "@/lib/seo";
import { COUNCIL_SEARCH_NAMES, councilTaxPath } from "@/lib/routeMap";
import Placement from "./Placement";
import SampleAds from "./SampleAds";
import s from "./advertise.module.css";

const photo = "/images/brand/advertise-high-street.webp";

export const metadata = meta({
  title: "Advertising and sponsorship",
  description: "Advertise on any page or sponsor Scotland Counted. See prices for 6 or 12 months, preview your advert and ask for a tailored quote.",
  path: "/advertise",
  image: photo,
  imageAlt: "A Scottish high street with a florist and independent shops",
  imageWidth: 1536,
  imageHeight: 1024,
  imageType: "image/webp",
});

const areas = Object.entries(COUNCIL_SEARCH_NAMES).map(([slug, name]) => ({
  slug, name, href: councilTaxPath(slug),
}));

// Microsoft Clarity export, 18 December 2026 at 14:23. Exclude 44 localhost
// recordings. Count only rows with a recorded page count, not the file header.
const months = [
  { dates: "November", visits: 6168, views: 7019 },
  { dates: "1 to 18 December", visits: 7407, views: 11699 },
];
const totalVisits = months.reduce((n, m) => n + m.visits, 0);
const totalViews = months.reduce((n, m) => n + m.views, 0);
const increase = Math.round(100 * (months[1].views / months[0].views - 1));
// Match the period and source used for placement projections.
const recentViews = 901 + 1415 + 1303;
const projection = recentViews * 10;
const format = (value: number) => value.toLocaleString("en-GB");

export default async function AdvertisePage({ searchParams }: {
  searchParams: Promise<{ area?: string; topic?: string; example?: string }>;
}) {
  const { area, topic, example } = await searchParams;
  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div className={s.photo}>
          <Image src={photo} alt="" fill preload sizes="(max-width: 760px) 100vw, 60vw" />
        </div>
        <div className={s.copy}>
          <p className={s.eyebrow}>Advertise or sponsor us</p>
          <h1>Reach customers<br />in <em>your part</em><br />of Scotland.</h1>
          <p className={s.intro}>Fit solar panels? Put your business beside our electricity calculator. Run a plumbing firm? Reach households in the areas you cover. You’ll be the only advertiser on each page you book.</p>
          <a className={s.cta} href="#examples">See adverts and prices <span aria-hidden="true">↓</span></a>
          <a className={s.calcLink} href="#sponsor">Sponsor us</a>
          <p className={s.lock}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/></svg>
            No clicks in a month? We’ll refund that month in full.
          </p>
        </div>
      </section>

      <section className={s.audience} aria-labelledby="readership">
        <p className={s.eyebrow}>Across Scotland Counted · 1 November to 18 December 2026</p>
        <h2 id="readership">December page views are already {increase}% ahead of November.</h2>
        <div className={s.traffic}>
          <div><strong>{format(totalVisits)}</strong>Total visits</div>
          <div><strong>{format(totalViews)}</strong>Total page views</div>
          <div><strong>{format(projection)}</strong>Potential page views in 30 days</div>
        </div>
        <p className={s.sources}>If we keep up the pace we saw from 15 to 17 December, we could pass 36,000 page views in a month.</p>
        <div className={s.comparison}>
          <div>
            <h3>One job could pay for six months of advertising.</h3>
            <p>Someone’s just worked out what their appliances cost to run. Under the answer they see your offer to check how much they could save with solar panels, based on their own roof and electricity bill.</p>
            <p>If you make £1,500 profit on one installation, you’ve covered the full £900 for six months on our electricity pages and you’re £600 ahead.</p>
          </div>
          <aside className={s.proof}>
            <p className={s.eyebrow}>Before you book</p>
            <h3>How many people read the pages you’d be paying for?</h3>
            <p>Tell us where you work and what you do. We’ll suggest the pages that make sense for your business and show you how many visits they get, how long people stay and how often they read on.</p>
            <a href="#enquire">Ask for figures for your area <span aria-hidden="true">↓</span></a>
          </aside>
        </div>
      </section>

      <SampleAds />

      <Placement key={JSON.stringify([area, topic])} areas={areas} initialArea={area} initialTopic={topic} example={example} />
    </div>
  );
}
