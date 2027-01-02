"use client";

import { FollowLinks } from "@/components/SocialFollow";
import Link from "@/components/IntentLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { ScrollProgress } from "@/components/Motion";
import { ABOUT, EVIDENCE, INVESTIGATIONS, type Hub, HUBS, PRIMARY, hubBarColor, hubForPath, type HubId } from "@/lib/data/navigation";
import { HubPanel, MobileMenu } from "@/components/SiteMenu";
import { BrandLogo } from "@/components/BrandLogo";
import styles from "./Header.module.css";
import { openCookieSettings } from "@/lib/consent";

export const NAV = PRIMARY;

function Wordmark({ height = 30, priority = false }: { height?: number; priority?: boolean }) {
  return <BrandLogo tone="on-dark" height={height} priority={priority} />;
}

function SearchButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("open-command"))}
      aria-label="Find your area, or search the site"
      className={styles.icon}
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.8-3.8" />
      </svg>
      {/*
        No ⌘K badge. It is Mac-only notation, and on Windows, Linux, Android and
        iOS it is either wrong or meaningless, a keyboard hint that most
        visitors cannot act on. The shortcut still works, and still accepts
        Ctrl+K as well as ⌘K for anyone who tries it.
      */}
    </button>
  );
}

function chooseTheme(choice: "light" | "dark" | "tonight" | "skip") {
  window.dispatchEvent(new CustomEvent("sc-theme", { detail: choice }));
}

function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={() => chooseTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      className={styles.icon}
    >
      <svg className="logo-dark-theme" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </svg>
      <svg className="logo-light-theme" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    </button>
  );
}

function NightOffer() {
  return (
    <aside aria-label="Dark mode" className="night-offer ui no-print bg-[#0c2145] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-3 py-2 text-[15px] leading-snug sm:px-5 lg:py-0">
        <div className="flex items-center justify-center gap-3 max-md:w-full">
          <svg width="25" height="25" viewBox="0 0 24 24" className="hidden shrink-0 text-[#bbdbff] min-[350px]:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" aria-hidden="true">
            <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
            <path d="M17 2v6m-3-3h6m1 4v2m-1-1h2" />
          </svg>
          <p>
            <strong className="font-semibold">Would you like dark mode until 5am?</strong>{" "}
            <span className="text-[#d3e5ff] max-lg:block">It might be easier on your eyes.</span>
          </p>
        </div>
        <div className="flex min-h-12 items-center gap-2">
          <button type="button" onClick={() => chooseTheme("tonight")} className="min-h-11 rounded-full px-1 font-semibold">
            <span className="block rounded-full bg-[#c4e3ff] px-4 py-2 text-[#09254a] hover:bg-white">Yes, switch it on</span>
          </button>
          <button type="button" onClick={() => chooseTheme("skip")} className="min-h-11 rounded-lg px-3 font-semibold hover:bg-white/10">
            No thanks
          </button>
        </div>
        <div className="hidden text-[#d3e5ff] xl:block [[data-bar-closed]_&]:hidden">
          <FollowLinks placement="banner" />
        </div>
      </div>
    </aside>
  );
}

export function Header({ investigations }: { investigations: Hub }) {
  const hubs = [...HUBS, investigations];
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<{ path: string; hub: HubId } | null>(null);
  const open = menuPath === pathname;
  /** A panel is only open for the path it was opened on, so navigating closes it. */
  const openHub = panel && panel.path === pathname ? panel.hub : null;
  const browse = openHub !== null;
  const closePanel = () => setPanel(null);
  const currentHub = hubForPath(pathname);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /*
   * Dismiss the desktop panel the way every other menu on the web does:
   * click away from it, or press Escape. Requiring a second click on the
   * button that opened it is a dead end, nothing on screen says that is the
   * only way out, so the panel reads as stuck.
   *
   * The panel renders inside <header>, so containment on that one node covers
   * the trigger too: clicking the button lands inside, this handler stays out
   * of the way, and the button's own toggle closes it without the two fighting.
   *
   * pointerdown rather than click, so it closes on the press instead of the
   * release, and a drag that starts inside the panel and ends outside does not
   * count as clicking away.
   */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mq.matches) setMenuPath(null);
      else setPanel(null);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!browse) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        headerRef.current?.querySelector<HTMLButtonElement>('button[aria-controls="hub-panel"][aria-expanded="true"]')?.focus();
        setPanel(null);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [browse]);

  return (
    <>
    <NightOffer />
    <header
      ref={headerRef}
      className="sticky top-0 z-50 no-print px-3 pt-3 sm:px-4 min-[1440px]:px-5"
    >
      <div className={styles.bar} data-scrolled={scrolled}>
        <Link href="/" className="shrink-0" onClick={() => setMenuPath(null)} aria-label="Scotland Counted home">
          <BrandLogo tone="adaptive" height={30} priority />
        </Link>

        <nav aria-label="Main" className={styles.navigation}>
          {hubs.map(hub => {
            const expanded = openHub === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                className={styles.hub}
                data-active={currentHub === hub.id}
                aria-label={`${hub.label} menu`}
                aria-expanded={expanded}
                aria-controls="hub-panel"
                onClick={() => setPanel(expanded ? null : { path: pathname, hub: hub.id })}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  setPanel({ path: pathname, hub: hub.id });
                  requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>("#hub-panel a")?.focus());
                }}
              >
                {hub.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 8 7 7 7-7" />
                </svg>
              </button>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <SearchButton />
          <ThemeToggle />
          <Link href="/the-count" className={styles.count}>
            Free email
          </Link>
          <Link href="/blog" className={styles.guides}>
            All guides <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className={`${styles.icon} ${styles.menu}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>
      <ScrollProgress />

      {/*
        The section panel floats over the page rather than pushing it down, and
        a dimmed backdrop behind it closes it when clicked. Both sit inside the
        header so the click away handler counts the panel as inside.
      */}
      {!openHub && <div id="hub-panel" hidden />}
      {openHub && (
        <>
          <div aria-hidden="true" onClick={closePanel} className="hidden xl:block fixed inset-0 -z-10 bg-[rgba(4,17,47,0.42)]" />
          <div className="absolute inset-x-0 top-full px-3 sm:px-5">
            <HubPanel hub={hubs.find(hub => hub.id === openHub)!} onNavigate={closePanel} />
          </div>
        </>
      )}
    </header>

    {/*
      The mobile sheet is a sibling of the header, not a child, and that is
      load-bearing rather than tidiness. (It now covers the header entirely
      and carries its own close button, see the note in SiteMenu.tsx.)

      Once scrolled, the header gains backdrop-blur-md. An element with a
      backdrop-filter becomes the containing block for its position: fixed
      descendants, so the sheet, inset from the top by the header's own height
, stopped resolving against the viewport and started resolving against a
      73px-tall header. top: 72px against 73px of height leaves a sheet one
      pixel tall. It opened, the button switched to a cross, and nothing
      appeared, which read as the menu refusing to open at all.

      At the very top of the page there is no blur, so it worked there and only
      there. That is also why scrolling back up "fixed" it: the blur went away
      and the sheet snapped back to full height.

      Rendered outside the header, fixed resolves against the viewport again
      whatever the header is doing.
    */}
    {open && (
      <MobileMenu hubs={hubs} pathname={pathname} onNavigate={() => setMenuPath(null)} onClose={() => setMenuPath(null)} />
    )}
    </>
  );
}

export function Footer() {
  const home = usePathname() === "/";
  const footerByHub: Record<string, { href: string; label: string }[]> = {
    money: [
      { href: "/average-salary-scotland", label: "Average salary" },
      { href: "/take-home-pay-calculator-scotland", label: "Take home pay calculator" },
      { href: "/tax-bands-scotland", label: "Scottish income tax bands" },
      { href: "/minimum-wage-scotland", label: "Minimum wage Scotland" },
    ],
    homes: [
      { href: "/house-purchase-costs-scotland", label: "House buying costs" },
      { href: "/lbtt-calculator-scotland", label: "LBTT calculator" },
      { href: "/home-report-cost-scotland", label: "Home Report costs" },
      { href: "/home-energy-scotland-grants", label: "Home energy grants" },
      { href: "/warmer-homes-scotland", label: "Warmer Homes Scotland" },
      { href: "/electricity-cost-calculator-scotland", label: "Electricity costs" },
    ],
    benefits: [
      { href: "/100-energy-payment-scotland", label: "£100 energy payment" },
      { href: "/winter-fuel-payment-scotland", label: "Winter fuel payment" },
      { href: "/social-security-scotland-payment-dates", label: "Payment dates" },
      { href: "/crisis-grant-scotland#numbers", label: "Crisis grant phone numbers" },
    ],
    tax: [
      { href: "/glasgow-council-tax-bands", label: "Glasgow council tax bands" },
      { href: "/edinburgh-council-tax-bands", label: "Edinburgh council tax bands" },
      { href: "/check-council-tax-band", label: "Check your band" },
      { href: "/council-tax-reduction-scotland", label: "Council tax reduction" },
    ],
    area: [
      { href: "/compare-areas", label: "Compare two areas" },
      { href: "/simd-postcode-checker", label: "SIMD postcode checker" },
      { href: "/best-place-to-live-in-scotland", label: "Best places to live" },
      { href: "/safest-place-to-live-in-scotland", label: "Safest places to live" },
      { href: "/cheapest-place-to-live-in-scotland", label: "Cheapest places to live" },
    ],
    reps: [
      { href: "/who-is-my-msp", label: "Who is my MSP" },
      { href: "/representatives/msps", label: "All 129 MSPs" },
      { href: "/mp-expenses-scotland", label: "MP expenses" },
      { href: "/councils", label: "All 32 council records" },
    ],
    schools: [
      { href: "/national-5-modern-studies", label: "National 5 Modern Studies" },
      { href: "/higher-modern-studies", label: "Higher Modern Studies" },
      { href: "/modern-studies-teaching-resources", label: "For teachers" },
    ],
  };
  const columns = [
    ...HUBS.map((hub) => ({
      title: hub.label,
      color: hubBarColor(hub.id),
      href: hub.href,
      items: footerByHub[hub.id] ?? hub.groups.flatMap((group) => group.items).slice(0, 5),
    })),
    { title: "Evidence", color: undefined, href: "/methods", items: [INVESTIGATIONS, ...EVIDENCE.filter((item) => item.href !== "/methods")] },
  ];

  return (
    <footer className="saltire-hero mt-24 no-print rounded-t-[var(--r-l)]" style={{ background: "radial-gradient(60% 90% at 100% 0%, rgba(31,111,255,0.28), transparent 60%), var(--deep)" }}>
      <div className="beams opacity-40" aria-hidden="true">
        <div className="beam a" />
        <div className="beam b" />
      </div>
      <div className={`mx-auto pt-14 pb-10 ${home ? "max-w-[1448px] px-4 sm:px-6" : "max-w-[1232px] px-5 sm:px-8 lg:px-14"}`}>
        <div className="grid gap-10">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Link href="/" className="text-white" aria-label="Scotland Counted home">
              <Wordmark height={34} />
            </Link>
              <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.6] text-[var(--deep-muted)]">
                Scotland Counted is run on a non profit basis for the people of Scotland.
                Every guide, lesson and tool is free to use, with no paywalls or adverts.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/the-count"
                  className="ui inline-flex min-h-11 items-center gap-2 rounded-full bg-[#ffda80] px-5 py-2.5 text-[15.5px] font-[700] text-[#061d46] no-underline transition-colors hover:bg-[#ffe6ac]"
                >
                  Join The Count free <span aria-hidden="true">→</span>
                </Link>
                <FollowLinks placement="footer" />
              </div>
              <p className="ui text-[14.5px] text-[var(--deep-muted)]">
                One short weekly email on Scotland&rsquo;s pay, bills, benefits and councils.
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="grid gap-x-6 gap-y-9 border-t border-white/10 pt-9 grid-cols-2 md:grid-cols-4 min-[1440px]:grid-cols-8">
            {columns.map((column) => (
              <div key={column.title}>
                <Link href={column.href} className="ui inline-flex items-center gap-2 text-[15px] font-[620] text-white no-underline">
                  {column.color && <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: column.color }} />}
                  {column.title}
                </Link>
                <ul className="mt-3.5 grid gap-2">
                  {column.items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link href={item.href} className="ui block text-[15px] leading-[1.35] text-white/80 transition-colors hover:text-white">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[15px] text-[var(--deep-muted)]">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {ABOUT.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="ui transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/browse" className="ui text-white underline underline-offset-4 decoration-white/40">
                Every page
              </Link>
            </li>
            {(site.analytics.ga4 || site.analytics.clarity) && (
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="ui cursor-pointer transition-colors hover:text-white"
                >
                  Cookie settings
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
