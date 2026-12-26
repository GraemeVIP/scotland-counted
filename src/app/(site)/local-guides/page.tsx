import { JsonLd, faqJsonLd, meta } from "@/lib/seo";
import Faq from "@/components/Faq";
import { LOCAL_GUIDES_FAQS } from "@/lib/data/hubFaqs";
import GuideLocation from "./GuideLocation";
import { councils } from "@/lib/data/councils";

export const metadata = meta({
  title: "Free Scottish local guides, bin days and 2027 dates",
  description: "Make a free one-page fridge sheet, 2027 school holiday calendar, staff leave planner or charity advice guide for any of Scotland’s 32 councils. Add your logo and QR code.",
  path: "/local-guides",
});

export default async function LocalGuidesPage({searchParams}:{searchParams:Promise<{council?:string}>}) {
  const requested=(await searchParams).council;
  const initial=councils.find(c=>c.slug===requested)?.slug ?? "north-ayrshire";
  return (
    <div className="mx-auto max-w-[1192px] px-3 pb-14 pt-3 sm:px-6 sm:pt-4">
      <JsonLd data={faqJsonLd(LOCAL_GUIDES_FAQS)} />
      <GuideLocation key={initial} initial={initial} councils={councils.map(({ name, slug }) => ({ name, slug }))} />
      <Faq
        items={LOCAL_GUIDES_FAQS}
        title="Questions about the free local guides"
        kicker="Common questions"
        className="mt-6 border-t border-[var(--rule)] pt-6"
      />
    </div>
  );
}
