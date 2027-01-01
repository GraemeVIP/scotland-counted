"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { ExplainText } from "@/components/Glossary";
import { usePathname } from "next/navigation";
import { adviceTopic, inlineAdvicePaths, skipAdvicePromotion } from "@/lib/adviceTopics";
import { POST_PATHS } from "@/lib/routeMap";
import { site } from "@/lib/site";
import { trackEvent, trackShare } from "@/lib/analytics";
import { facebookPath } from "./socialIcons";

export function AdviceTimelineLink() {
  return (
    <a
      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(site.url + "/advice")}`}
      target="_blank"
      rel="noopener noreferrer nofollow"
      onClick={() => trackShare("facebook", { itemId: "/advice" })}
      className="ui inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold underline underline-offset-4"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={facebookPath} />
      </svg>
      Share on your Facebook timeline
    </a>
  );
}

export default function AdvicePromotion({ inline = false }: { inline?: boolean }) {
  const path = usePathname();
  const insidePage = path === "/" || /^\/blog\/[^/]+$/.test(path) || Object.values(POST_PATHS).includes(path);
  if (skipAdvicePromotion(path) || inlineAdvicePaths.has(path) || (!inline && insidePage)) return null;
  const topic = adviceTopic(path);
  const home = path === "/";

  return (
    <aside data-advice-panel="" id={home ? "free-advice" : undefined} aria-label="Free advice from Scotland Counted" className={home ? "min-w-0" : inline ? "mt-8" : "no-print mx-auto mt-14 max-w-[1232px] px-5 sm:px-8 lg:px-14"}>
      <div className={`grid overflow-hidden rounded-[var(--r-m)] bg-[#082459] text-white ${home ? "h-full md:grid-cols-[2fr_3fr]" : "sm:grid-cols-[minmax(160px,24%)_1fr]"}`}>
        <div className={home ? "relative aspect-[1.5] md:aspect-auto" : "relative min-h-36"}>
          <Image
            src="/images/brand/advice-letter-photo.webp"
            alt=""
            fill
            sizes={home ? "(min-width: 1200px) 448px, (min-width: 768px) 40vw, 100vw" : "(min-width: 640px) 270px, 100vw"}
            className={home ? "object-cover object-[50%_7%] md:object-[60%_12%]" : "object-cover object-[50%_66%]"}
          />
        </div>
        <div className={home ? "self-center p-6 sm:p-8 2xl:p-10" : "p-6 sm:p-8"}>
          {home ? (
            <h2 className="h2 text-[clamp(30px,3vw,44px)]">
              Free, confidential advice <span className="serif-accent text-[#ffdb87]">for anyone in Scotland</span>
            </h2>
          ) : (
            <h2 className="h2 text-[clamp(26px,2.6vw,34px)]">{topic?.question ?? "Free, confidential advice for anyone in Scotland"}</h2>
          )}
          <p className={home ? "mt-4 max-w-[54ch] text-[17px] leading-relaxed" : "mt-3 max-w-[66ch] text-[17px] leading-relaxed"}>
            <ExplainText>{topic?.help ?? "Worried about money, your home, work or family? Tell us what’s going on."}</ExplainText>{" "}
            We’ll reply in confidence within 48 hours, often much sooner. <strong>Keep in touch as often as you need. It’s always free.</strong>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="btn bg-[#ffda80] text-[#061d46] hover:bg-[#ffe6ac]" href="/advice" onClick={() => trackEvent("advice_prompt_click", { page_path: path })}>{topic?.action ?? "Ask for free advice"} →</Link>
            <AdviceTimelineLink />
          </div>
        </div>
      </div>
    </aside>
  );
}
