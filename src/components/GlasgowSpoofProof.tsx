"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Slide = {
  src: string;
  tab: string;
  shortTab: string;
  heading: string;
  summary: string;
  alt: string;
};

const SLIDES: Slide[] = [
  {
    src: "/images/editorial/glasgow-dmarc-spoof-email-1.webp",
    tab: "1. Top and sender",
    shortTab: "1. Top",
    heading: "Part 1 of 3: Sender card and £708.98 demand",
    summary:
      "Shows the forged john.smith@glasgow.gov.uk sender card, the Glasgow City Council crest, the Final Reminder header and the fake £708.98 account summary.",
    alt: "Part 1 of 3 of the fake Glasgow City Council email in a live inbox, showing the john.smith@glasgow.gov.uk contact card, council crest, Final Reminder header and £708.98 Council Tax summary.",
  },
  {
    src: "/images/editorial/glasgow-dmarc-spoof-email-2.webp",
    tab: "2. Payment and threats",
    shortTab: "2. Payment",
    heading: "Part 2 of 3: Payment details and 24 hour threats",
    summary:
      "Shows the three payment options with made up bank details, followed by the warning threatening Glasgow Sheriff Court, a 10% surcharge and credit file damage within 24 hours.",
    alt: "Part 2 of 3 of the fake Glasgow City Council email, showing payment options with invented bank details and the red 24 hour warning box threatening a Summary Warrant at Glasgow Sheriff Court.",
  },
  {
    src: "/images/editorial/glasgow-dmarc-spoof-email-3.webp",
    tab: "3. Signature and footer",
    shortTab: "3. Footer",
    heading: "Part 3 of 3: Officer signature and legal footer",
    summary:
      "Shows the rest of the warning box, the made up John Smith Collections Officer signature with the council crest, and a realistic legal footer at the bottom.",
    alt: "Part 3 of 3 of the fake Glasgow City Council email, showing the invented John Smith Collections Officer signature with council crest and the official looking confidentiality and payment footer.",
  },
];

export default function GlasgowSpoofProof() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slide = SLIDES[index];

  const prev = () => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  function startVideo() {
    const el = videoRef.current;
    setVideoStarted(true);
    if (el) {
      el.play().catch(() => {
        // Native controls remain visible if the browser blocks programmatic play.
      });
    }
  }

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
      if (e.key === "ArrowRight") setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  }

  return (
    <div className="not-prose my-8 space-y-8">
      {/* 1. LIVE SCREEN RECORDING */}
      <figure className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)]" style={{ boxShadow: "var(--shadow-2)" }}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--bad-text)]"
              aria-hidden="true"
            />
            <span className="text-[15px] font-bold text-[var(--ink)]">
              Live screen recording (22 seconds)
            </span>
          </div>
          <span className="text-[14px] font-medium text-[var(--muted)]">
            Real inbox video, not AI
          </span>
        </div>

        <div className="relative bg-[#0b1220]">
          <video
            ref={videoRef}
            src="/video/glasgow-dmarc-spoof-proof.mp4?v=2"
            poster="/images/editorial/glasgow-dmarc-spoof-poster.jpg?v=2"
            controls={videoStarted}
            playsInline
            preload="metadata"
            onPlay={() => setVideoStarted(true)}
            onError={() => setVideoError(true)}
            aria-label="22 second screen recording of the fake Glasgow City Council email in a live inbox"
            className="block aspect-[2400/1558] w-full bg-[#0b1220]"
          />

          {!videoStarted && !videoError && (
            <button
              type="button"
              onClick={startVideo}
              aria-label="Play 22 second screen recording of the fake Glasgow City Council email"
              className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-[#071b3b]/45 transition hover:bg-[#071b3b]/35 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--action)] text-[var(--action-ink)] shadow-lg transition group-hover:scale-105 sm:h-20 sm:w-20">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-8 w-8 sm:h-9 sm:w-9"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="rounded-full bg-[#071b3b]/90 px-4 py-1.5 text-[15px] font-semibold text-white shadow">
                Play 22 second screen recording
              </span>
            </button>
          )}

          {videoError && (
            <div className="p-5 text-[15px] text-white">
              Your browser could not play the video inline.{" "}
              <a
                href="/video/glasgow-dmarc-spoof-proof.mp4"
                className="font-semibold underline underline-offset-4"
              >
                Open the 22 second video file directly
              </a>
              .
            </div>
          )}
        </div>

        <figcaption className="border-t border-[var(--rule)] px-4 py-3.5 text-[15px] leading-[1.55] text-[var(--ink-2)] sm:px-5">
          Live screen recording of the fake email in our inbox, filmed so readers can see it is real and not an AI made image. Every detail is made up, no council system was touched, and the email went only to our own inbox.
        </figcaption>
      </figure>

      {/* 2. COMPACT 3-PART EMAIL SCREENSHOT GALLERY */}
      <figure className="overflow-hidden rounded-[var(--r-m)] border border-[var(--rule-strong)] bg-[var(--surface)]">
        <div className="border-b border-[var(--rule)] bg-[var(--surface-2)] px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[16px] font-bold text-[var(--ink)]">
              Read the full fake email in 3 parts (top to bottom)
            </p>
            <p className="text-[14.5px] font-semibold text-[var(--muted)]">
              Part {index + 1} of {SLIDES.length}
            </p>
          </div>
          <p className="mt-1 text-[14.5px] text-[var(--ink-2)]">
            The email was too long for one screen, so we captured it in three ordered shots. Tap a tab or swipe left and right.
          </p>

          <div
            role="tablist"
            aria-label="Email screenshot parts in top to bottom order"
            className="mt-3 grid grid-cols-3 gap-2"
          >
            {SLIDES.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndex(i)}
                  className={
                    active
                      ? "cursor-pointer rounded-[var(--r-s)] border border-[var(--action)] bg-[var(--action)] px-2 py-2.5 text-center text-[14.5px] font-semibold text-[var(--action-ink)] transition sm:px-3 sm:text-[15px]"
                      : "cursor-pointer rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-2 py-2.5 text-center text-[14.5px] font-medium text-[var(--ink)] transition hover:bg-[var(--surface-2)] sm:px-3 sm:text-[15px]"
                  }
                >
                  <span className="sm:hidden">{item.shortTab}</span>
                  <span className="hidden sm:inline">{item.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="relative bg-[#1a1a1a]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <Image
            key={slide.src}
            src={slide.src}
            width={1800}
            height={1169}
            sizes="(min-width: 800px) 760px, 100vw"
            className="block h-auto w-full"
            alt={slide.alt}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] bg-[var(--surface-2)] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              className="cursor-pointer rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2 text-[15px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-2)]"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={next}
              className="cursor-pointer rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2 text-[15px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-2)]"
            >
              Next
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {SLIDES.map((s, i) => (
                <span
                  key={s.src}
                  className={
                    i === index
                      ? "h-2.5 w-6 rounded-full bg-[var(--action)] transition-all"
                      : "h-2.5 w-2.5 rounded-full bg-[var(--rule-strong)] transition-all"
                  }
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="cursor-pointer rounded-[var(--r-s)] border border-[var(--rule-strong)] bg-[var(--surface)] px-3.5 py-2 text-[15px] font-semibold text-[var(--action-text)] hover:bg-[var(--surface-2)]"
            >
              View full size
            </button>
          </div>
        </div>

        <figcaption className="border-t border-[var(--rule)] px-4 py-3.5 text-[15px] leading-[1.55] text-[var(--ink-2)] sm:px-5">
          <strong className="text-[var(--ink)]">{slide.heading}.</strong> {slide.summary} Every detail in this email is made up, and it was sent only to our own inbox.
        </figcaption>
      </figure>

      {/* FULL-SIZE ZOOM MODAL */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={slide.heading}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 p-3 sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-[15px] font-semibold">
              {slide.heading}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="cursor-pointer rounded-[var(--r-s)] border border-white/30 bg-white/10 px-4 py-2 text-[15px] font-semibold text-white hover:bg-white/20"
            >
              Close
            </button>
          </div>

          <div
            className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={slide.src}
              width={1800}
              height={1169}
              sizes="100vw"
              className="max-h-[78vh] w-auto rounded-[var(--r-s)] object-contain"
              alt={slide.alt}
            />
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prev}
              className="cursor-pointer rounded-[var(--r-s)] border border-white/30 bg-white/10 px-4 py-2 text-[15px] font-semibold text-white hover:bg-white/20"
            >
              Previous part
            </button>
            <span className="text-[15px] text-white/80">
              {index + 1} of {SLIDES.length}
            </span>
            <button
              type="button"
              onClick={next}
              className="cursor-pointer rounded-[var(--r-s)] border border-white/30 bg-white/10 px-4 py-2 text-[15px] font-semibold text-white hover:bg-white/20"
            >
              Next part
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
