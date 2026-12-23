import NewsletterSignup from "@/components/NewsletterSignup";
import { Header, Footer } from "@/components/Chrome";
import CommandPalette from "@/components/Command";
import AdvicePromotion from "@/components/AdvicePromotion";
import AnnouncementBar from "@/components/AnnouncementBar";
import CookieBanner from "@/components/CookieBanner";
import NudgeTracker from "@/components/NudgeTracker";
import { BAR_HIDE_SCRIPT } from "@/lib/announcement";
import { JsonLd, orgJsonLd } from "@/lib/seo";
import { investigationsMenu } from "@/lib/data/navigation";
import { postsInCategory } from "@/lib/data/posts";
import { postPath } from "@/lib/routeMap";
import { site } from "@/lib/site";

// Build both menus from the same publication order as the Investigations page.
const investigations = investigationsMenu(postsInCategory("politics-explained").map((post) => ({
  href: postPath(post.slug),
  label: post.title,
  tag: new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
})));

/** Site chrome for every ordinary page. Embed routes skip this. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const analyticsEnabled = Boolean(site.analytics.ga4 || site.analytics.clarity);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Hides the top strip before it paints if this browser closed it. */}
      <script dangerouslySetInnerHTML={{ __html: BAR_HIDE_SCRIPT }} />
      <AnnouncementBar />
      <NudgeTracker />
      <Header investigations={investigations} />
      <NewsletterSignup>
        <main id="main" className="flex-1">
          {children}
        </main>
      </NewsletterSignup>
      <AdvicePromotion />
      <Footer />
      {analyticsEnabled && <CookieBanner />}
      <CommandPalette />
      <JsonLd data={orgJsonLd()} />
    </>
  );
}
