"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { useCallback, useEffect, useRef, useState } from "react";

/** Only what a card shows. The page builds these, so the browser never downloads the whole articles file. */
export type RailCard = {
  href: string;
  title: string;
  standfirst: string;
  meta: string;
  image?: { src: string; alt: string; objectPosition?: string };
};

export type RailTopic = {
  id: string;
  name: string;
  color: string;
  /** Every article on the topic, not just the cards shown here. */
  total: number;
  cards: RailCard[];
};

/**
 * Articles by subject, one topic at a time. It does not autoplay: the reader
 * owns the pace.
 *
 * It used to be one long rail of every article in date order, which put a
 * homelessness story beside a bank refund guide beside an MP's expenses.
 *
 * The scroll position is the only source of truth for the arrows. The buttons
 * only ever scroll, and what they show is read off the track, so nothing can
 * disagree. Every topic's cards are in the page from the start (hidden, not
 * missing), so search engines still see the links and a tab switch is instant.
 */
export default function BlogCarousel({ topics, articleCount }: { topics: RailTopic[]; articleCount: number }) {
  const [active, setActive] = useState(0);
  const tracks = useRef<Array<HTMLDivElement | null>>([]);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const strip = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const topic = topics[active];

  const sync = useCallback(() => {
    const track = tracks.current[active];
    if (!track) return;
    setCanPrevious(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8);
  }, [active]);

  useEffect(() => {
    const track = tracks.current[active];
    if (!track) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame = requestAnimationFrame(sync);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [active, sync]);

  const behavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const pick = (index: number, focus = false) => {
    setActive(index);
    const tab = tabs.current[index];
    if (focus) tab?.focus({ preventScroll: true });
    // Slide the tab strip sideways only, so choosing a topic never moves the page.
    if (tab && strip.current) {
      strip.current.scrollTo({ left: tab.offsetLeft - (strip.current.clientWidth - tab.offsetWidth) / 2, behavior: behavior() });
    }
  };

  const onTabKey = (event: React.KeyboardEvent) => {
    const last = topics.length - 1;
    const to = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    pick(to, true);
  };

  /** One card per press, relative to wherever the track is right now, so quick presses add up. */
  const move = (direction: -1 | 1) => {
    const track = tracks.current[active];
    const [first, second] = track ? (Array.from(track.children) as HTMLElement[]) : [];
    if (!track || !first) return;
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    track.scrollBy({ left: direction * step, behavior: behavior() });
  };

  return (
    <section className="pb-2" aria-labelledby="more-to-explore">
      <div className="mx-auto max-w-[1448px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
          <div className="max-w-[680px]">
            <p className="kicker mb-2 text-[var(--brand)]">Read, check, understand</p>
            <h2 id="more-to-explore" className="h2 text-[clamp(32px,3.8vw,50px)]">
              Something useful to read
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.5] text-[var(--ink-2)]">
              Pick a topic and read what we found.
            </p>
          </div>
          <Link
            href="/blog"
            className="ui inline-flex min-h-11 items-center rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[15px] font-[620] text-[var(--brand)] no-underline transition-colors hover:border-[var(--brand)] hover:text-[var(--brand-deep)]"
          >
            Browse all {articleCount} <span aria-hidden="true" className="ml-1.5">→</span>
          </Link>
        </div>

        <div
          ref={strip}
          role="tablist"
          aria-label="Article topics"
          onKeyDown={onTabKey}
          className="relative -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        >
          {topics.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`topic-tab-${item.id}`}
                aria-controls={`topic-panel-${item.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => pick(index)}
                className={`ui inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-[15px] font-[580] transition-colors ${
                  selected
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--rule-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: selected ? "currentColor" : item.color }}
                />
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-[1448px] px-4 sm:px-6">
        {topics.map((item, index) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`topic-panel-${item.id}`}
            aria-labelledby={`topic-tab-${item.id}`}
            hidden={index !== active}
          >
            <div
              ref={(node) => {
                tracks.current[index] = node;
              }}
              className="blog-carousel-track relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 sm:gap-5"
            >
              {item.cards.map((card, cardIndex) => (
                <article
                  key={card.href}
                  className="group min-w-0 shrink-0 basis-[88%] snap-start overflow-hidden rounded-[22px] border border-[var(--rule)] bg-[var(--surface)] transition-colors hover:border-[var(--action-text)] md:basis-[calc((100%-20px)/2)] xl:basis-[calc((100%-40px)/3)]"
                >
                  <Link href={card.href} className="flex h-full flex-col no-underline">
                    <div className="relative aspect-[1.9/1] overflow-hidden bg-[var(--deep)]">
                      {card.image && (
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          fill
                          loading={index === 0 && cardIndex === 0 ? "eager" : "lazy"}
                          sizes="(min-width: 1280px) 456px, (min-width: 768px) 50vw, 88vw"
                          className="object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          style={{ objectPosition: card.image.objectPosition ?? "center" }}
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3
                        className={`mb-3 font-[620] leading-[1.16] tracking-[-0.03em] group-hover:text-[var(--action-text)] ${card.title.length > 90 ? "text-[22px]" : "text-[clamp(22px,2vw,27px)]"}`}
                      >
                        {card.title}
                      </h3>
                      <p className="blog-carousel-excerpt text-[15.5px] leading-[1.5] text-[var(--ink-2)]">{card.standfirst}</p>
                      <p className="ui mt-auto pt-5 text-[15px] font-[540] text-[var(--ink-3)]">{card.meta}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-4 flex min-h-11 items-center justify-between gap-4">
          <Link href={`/blog#${topic.id}`} className="ui inline-flex min-h-11 items-center text-[16px] font-[620]">
            See all {topic.total} in {topic.name} <span aria-hidden="true" className="ml-1.5">→</span>
          </Link>
          {/* Arrows are for pointers. A phone rail is swiped, and the next card peeks in to show it. */}
          {(canPrevious || canNext) && (
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--paper-2)] text-[22px] leading-none text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand-wash)] disabled:cursor-not-allowed disabled:opacity-35"
                onClick={() => move(-1)}
                disabled={!canPrevious}
                aria-label="Scroll to previous articles"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--paper-2)] text-[22px] leading-none text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand-wash)] disabled:cursor-not-allowed disabled:opacity-35"
                onClick={() => move(1)}
                disabled={!canNext}
                aria-label="Scroll to more articles"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
