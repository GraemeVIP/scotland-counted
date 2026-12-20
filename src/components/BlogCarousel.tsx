"use client";

import Image from "next/image";
import Link from "@/components/IntentLink";
import { useCallback, useEffect, useRef, useState } from "react";
import { getPostCategory, type Post } from "@/lib/data/posts";
import { postPath } from "@/lib/routeMap";

function fmtDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * A manually controlled editorial rail. It does not autoplay: the reader owns
 * the pace.
 *
 * The scroll position is the only source of truth. An earlier version kept a
 * React "active card" index, moved it on a button press, and also let an
 * IntersectionObserver write to it, so one press advanced the readout by two,
 * and three quick presses moved two cards instead of three, because each press
 * read an index the observer was still mutating mid-animation. Here the buttons
 * only ever scroll, and everything on screen is derived from where the track
 * actually is. With one writer, nothing can disagree.
 *
 * The readout is a range rather than a single number: two or three cards are
 * visible at once on a wide screen, so "1 / 17" was never true.
 */
export default function BlogCarousel({ posts }: { posts: Post[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [range, setRange] = useState({ first: 1, last: 1 });
  const [progress, setProgress] = useState(0);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(posts.length > 1);

  /** Everything shown is read off the track, never written back to it. */
  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const max = track.scrollWidth - track.clientWidth;
    setCanPrevious(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < max - 8);
    setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 1);

    const left = track.scrollLeft;
    const right = left + track.clientWidth;
    const seen: number[] = [];
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const start = card.offsetLeft;
      const shown = Math.min(start + card.offsetWidth, right) - Math.max(start, left);
      // Counted once more than half of it is in view, so the readout matches
      // what a person would say they can see.
      if (shown > card.offsetWidth * 0.5) seen.push(index + 1);
    });
    if (seen.length) setRange({ first: seen[0], last: seen[seen.length - 1] });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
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
  }, [posts.length, sync]);

  /**
   * One card per press, relative to wherever the track is right now.
   *
   * scrollBy rather than scrollTo: a relative move reads the live position, so
   * presses during an in-flight animation add up instead of overwriting one
   * another. Scroll snapping then settles it onto a card edge.
   */
  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    const first = cardRefs.current[0];
    if (!track || !first) return;

    const second = cardRefs.current[1];
    const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;

    track.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  };

  return (
    <section
      className="pb-2"
      aria-labelledby="more-to-explore"
    >
      <div className="max-w-[1448px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[680px]">
            <p className="kicker mb-2 text-[var(--brand)]">Read, check, understand</p>
            <h2
              id="more-to-explore"
              className="h2 text-[clamp(32px,3.8vw,50px)]"
            >
              Something useful to read
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.5] text-[var(--ink-2)]">
              Plain English explainers, practical guides and sourced investigations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 sm:rounded-full sm:border sm:border-[var(--rule)] sm:bg-[var(--surface)] sm:p-1.5 sm:pl-4 sm:shadow-[var(--shadow-1)]">
            <Link
              href="/blog"
              className="ui inline-flex min-h-11 items-center rounded-full border border-[var(--rule-strong)] bg-[var(--surface)] px-4 text-[15px] font-[620] text-[var(--brand)] no-underline transition-colors hover:border-[var(--brand)] hover:text-[var(--brand-deep)] sm:min-h-0 sm:border-0 sm:bg-transparent sm:px-0"
            >
              Browse all {posts.length} <span aria-hidden="true" className="ml-1.5">→</span>
            </Link>

            {/*
              Arrows are for pointers. On a phone the rail is swiped, and two
              44px targets beside "See all" only crowded the header with a third
              way to do the one thing swiping already does.
            */}
            <div
              className="hidden items-center gap-2 border-l border-[var(--rule)] pl-3 sm:flex"
              aria-label="Article carousel controls"
            >
              <span className="ui mr-1 text-[15px] font-[580] text-[var(--ink-3)] tnum">
                {range.first === range.last
                  ? `${range.first} of ${posts.length}`
                  : `${range.first}–${range.last} of ${posts.length}`}
              </span>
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
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--ink)] text-[22px] leading-none text-white transition-colors hover:bg-[var(--brand)] hover:border-[var(--brand)] disabled:cursor-not-allowed disabled:opacity-35"
                onClick={() => move(1)}
                disabled={!canNext}
                aria-label="Scroll to more articles"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-7 max-w-[1448px] px-4 sm:px-6">
          <div
            ref={trackRef}
            onKeyDown={onKeyDown}
            className="blog-carousel-track relative flex min-w-0 max-w-full snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Scotland Counted explainers and investigations"
          >
            {posts.map((post, index) => {
              return (
                <article
                  key={post.slug}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  className="group min-w-0 shrink-0 basis-full snap-start overflow-hidden rounded-[22px] border border-[var(--rule)] bg-[var(--surface)] transition-colors hover:border-[var(--action-text)] md:basis-[calc((100%-20px)/2)] xl:basis-[calc((100%-40px)/3)]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${posts.length}: ${post.title}`}
                >
                  <Link href={postPath(post.slug)} className="flex h-full flex-col no-underline">
                    <div className="relative aspect-[1.9/1] overflow-hidden bg-[var(--deep)]">
                      {post.image ? (
                        <Image
                          src={post.image.cardSrc ?? post.image.src}
                          alt={post.image.alt}
                          fill
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes="(min-width: 1280px) 456px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          style={{ objectPosition: post.image.objectPosition ?? "center" }}
                        />
                      ) : (
                        <div className="absolute inset-0 saltire-hero" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="ui text-[15px] font-semibold text-[var(--action-text)]">
                        {getPostCategory(post.category)?.name ?? "Explained"}
                      </p>
                      <h3 className={`mt-2 mb-3 font-[620] leading-[1.16] tracking-[-0.03em] group-hover:text-[var(--action-text)] ${post.title.length > 90 ? "text-[22px]" : "text-[clamp(22px,2vw,27px)]"}`}>
                        {post.title}
                      </h3>
                      <p className="blog-carousel-excerpt text-[15.5px] leading-[1.5] text-[var(--ink-2)]">
                        {post.standfirst}
                      </p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        <p className="ui text-[15px] font-[540] text-[var(--ink-3)]">
                          {fmtDate(post.updated ?? post.date)} · {post.readingMinutes} min read
                        </p>
                        <span className="ui text-[15px] font-[620] text-[var(--brand)] transition-colors group-hover:text-[var(--action-hover)]">
                          Read it <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>

      </div>

        <p className="ui mt-3 flex items-center gap-2 px-5 text-[15px] font-[540] text-[var(--ink-3)] sm:hidden">
          Swipe to browse <span aria-hidden="true" className="text-[var(--brand)]">→</span>
        </p>

        {/*
          Fraction of the rail travelled, not "card N of 17". With several cards
          on screen the old sum reported a reader who could already see a fifth
          of the rail as 6% through it.
        */}
        <div className="mx-auto max-w-[1448px] px-4 sm:px-6">
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--rule)]" aria-hidden="true">
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-[width] duration-200 ease-[var(--ease)] motion-reduce:transition-none"
              style={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
        </div>
    </section>
  );
}
