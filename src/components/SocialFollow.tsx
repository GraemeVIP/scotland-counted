import Link from "@/components/IntentLink";
import { site } from "@/lib/site";
import { facebookPath, tiktokPath } from "./socialIcons";

const channels = [
  {
    name: "Facebook",
    size: 24,
    href: site.social.facebook,
    colour: "bg-[#0860cf] hover:bg-[#064ba5]",
    icon: "M24 12a12 12 0 1 0-13.875 11.854V15.47H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.469h-2.796v8.385A12 12 0 0 0 24 12Z",
  },
  {
    name: "TikTok",
    size: 22,
    href: site.social.tiktok,
    colour: "bg-black hover:bg-[#252525]",
    icon: tiktokPath,
  },
];

type Placement = "banner" | "hero" | "menu" | "byline" | "home" | "article" | "council" | "updates" | "footer";

export function FollowLinks({ placement }: { placement: Placement }) {
  const banner = placement === "banner";
  const byline = placement === "byline";
  const iconOnly = banner || byline;
  const compact = iconOnly || placement === "hero" || placement === "menu";
  const sizing = byline ? "size-11 shrink-0" : compact ? "shrink-0 px-3" : "grow px-5 py-3 sm:grow-0";
  return (
    <div
      role="group"
      aria-label="Follow Scotland Counted for updates"
      className={`ui no-print flex items-center text-[15px] font-[620] leading-tight ${banner ? "gap-0" : compact ? "gap-2" : "flex-wrap gap-3"}`}
    >
      {iconOnly ? (
        <span className={byline ? "mr-auto" : "mr-1"}>Follow for updates</span>
      ) : compact && (
        <span className="mr-1">Follow<span className="max-[429px]:hidden"> for updates</span></span>
      )}
      {channels.map(({ name, href, colour, icon, size }) => (
        <a
          key={name}
          title={`Follow Scotland Counted on ${name}`}
          data-nudge={`follow_${name.toLowerCase()}_${placement}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow Scotland Counted on ${name} (opens in a new tab)`}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-white no-underline transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-[#09254a] ${banner ? "size-11 rounded-lg hover:bg-white/10" : `rounded-full border border-white/35 ${colour} ${sizing}`}`}
        >
          <svg aria-hidden="true" width={byline ? size : 19} height={byline ? size : 19} viewBox="0 0 24 24" fill="currentColor">
            <path d={byline && name === "Facebook" ? facebookPath : icon} />
          </svg>
          {iconOnly ? null : compact ? <span className="hidden min-[350px]:inline">{name}</span> : `Follow on ${name}`}
        </a>
      ))}
    </div>
  );
}

export function FollowPanel({
  placement,
  children,
}: {
  placement: "home" | "article" | "council";
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label="Follow Scotland Counted"
      className="no-print mt-10 flex flex-col gap-5 rounded-[var(--r-m)] border border-[var(--rule)] bg-[var(--brand-wash)] p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
    >
      <div className="max-w-[60ch]">
        <h2 className="h3">Follow Scotland Counted</h2>
        <p className="mt-2 text-[17px] leading-[1.55] text-[var(--ink-2)]">{children}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
        <Link
          href="/the-count"
          className="ui inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#082459] px-5 py-3 text-[15px] font-[650] text-white no-underline transition-colors hover:bg-[#0c3174]"
        >
          Get The Count free <span aria-hidden="true">→</span>
        </Link>
        <FollowLinks placement={placement} />
      </div>
    </section>
  );
}
