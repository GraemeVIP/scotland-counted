"use client";

import { useId, useState } from "react";
import { facebookPath, xPath } from "./socialIcons";
import { usePathname } from "next/navigation";
import { trackShare, type ShareMethod } from "@/lib/analytics";
import { site } from "@/lib/site";

export default function SharePage({
  title,
  text,
  path,
  label = "Share",
  hideFacebook = false,
  articleImage,
  className = "",
}: {
  title: string;
  text: string;
  /** Optional explicit path (including query string on /compare-areas) to share. */
  path?: string;
  /** Short lead-in label shown beside the share buttons. */
  label?: string;
  hideFacebook?: boolean;
  /** Article share card, also offered as a download for apps without web sharing. */
  articleImage?: string;
  className?: string;
}) {
  const pathname = usePathname() || "/";
  const [copied, setCopied] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const optionsId = useId();

  const resolvedPath = path ?? (pathname === "/" ? "" : pathname);
  const shareUrl = resolvedPath.startsWith("http")
    ? resolvedPath
    : `${site.url}${resolvedPath}`;
  const shareText = text || title;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const xHref = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;

  const sharePath = resolvedPath.startsWith("http") ? pathname : resolvedPath || "/";

  function track(method: ShareMethod) {
    trackShare(method, { contentType: "page", itemId: sharePath, pagePath: pathname });
  }

  async function shareWithApp() {
    try {
      await navigator.share({ title, text: shareText, url: shareUrl });
      track("native_share");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setManualCopy(true);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      track("copy_link");
      setManualCopy(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setManualCopy(true);
    }
  }

  const optionClass =
    "ui inline-flex min-h-11 items-center justify-center rounded-[var(--r-pill)] border border-[var(--rule-strong)] bg-[var(--surface)] px-2.5 text-[15px] font-semibold text-[var(--action-text)] no-underline hover:bg-[var(--action-tint)]";

  const iconClass =
    "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--action-text)]";

  return (
    <div
      className={`ui no-print flex flex-wrap items-center gap-y-2 ${articleImage ? "gap-x-2" : "gap-x-3"} ${className}`}
      role="group"
      aria-label={label}
    >
      <span className="text-[15px] font-semibold text-[var(--ink-2)]">{label}</span>
      <div className={`flex max-w-full flex-wrap items-center ${articleImage ? "gap-1.5" : "gap-2"}`}>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={() => track("whatsapp")}
          className={`${iconClass} bg-[#087f49] hover:bg-[#056238]`}
          aria-label={`Share on WhatsApp: ${title}`}
          title="Share on WhatsApp"
        >
          <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M12.05 1a10.96 10.96 0 0 0-9.5 16.42L1 23.15l5.85-1.53A10.96 10.96 0 1 0 12.05 1Zm0 1.98a8.98 8.98 0 1 1-4.61 16.69l-.35-.21-3.28.86.88-3.2-.23-.37a8.98 8.98 0 0 1 7.59-13.77Z" />
            <path d="M8.1 6.65c-.29 0-.61.11-.88.41-.38.42-1.09 1.13-1.09 2.46 0 1.34.97 2.79 1.12 2.99.15.2 1.98 3.19 4.97 4.35 2.45.96 3.01.78 3.57.72.62-.07 1.93-.8 2.2-1.57.27-.77.27-1.44.19-1.58-.08-.14-.29-.21-.61-.37l-2.24-1.06c-.3-.12-.51-.16-.72.16l-1.02 1.24c-.19.21-.38.23-.69.08a8.06 8.06 0 0 1-3.94-3.47c-.15-.27 0-.42.13-.56.47-.51.74-.87.89-1.2.1-.22.04-.42-.04-.58l-.85-2.04c-.17-.4-.36-.39-.63-.39Z" />
          </svg>
        </a>
        {!hideFacebook && (
          <a
            href={facebookHref}
            target="_blank"
            rel="noopener noreferrer nofollow"
            onClick={() => track("facebook")}
            className={`${iconClass} bg-[#0860cf] hover:bg-[#064ba5]`}
            aria-label={`Share on Facebook: ${title}`}
            title="Share on Facebook"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={facebookPath} />
            </svg>
          </a>
        )}
        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={() => track("x")}
          className={`${iconClass} border border-white/30 bg-black hover:bg-[#292929]`}
          aria-label={`Share on X: ${title}`}
          title="Share on X"
        >
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={xPath} />
          </svg>
        </a>
        <button
          type="button"
          onClick={copyLink}
          className={`${iconClass} bg-[#32435f] hover:bg-[#1d2c46]`}
          title={copied ? "Link copied" : "Copy link"}
          aria-label="Copy link"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {copied ? <path d="m5 12 4 4L19 6" /> : (
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            )}
          </svg>
        </button>
        {articleImage && (
          <button
            type="button"
            className={`${optionClass} gap-1`}
            aria-label="More sharing options"
            aria-expanded={expanded}
            aria-controls={optionsId}
            onClick={() => setExpanded(!expanded)}
          >
            More
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={expanded ? "rotate-180" : ""}>
              <path d="m3 6 5 5 5-5" />
            </svg>
          </button>
        )}
        <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
      </div>
      {articleImage && (
        <div id={optionsId} hidden={!expanded} className="basis-full">
          <div className="flex flex-wrap gap-2">
            {expanded && typeof navigator.share === "function" && (
              <button type="button" className={optionClass} onClick={shareWithApp}>Share with another app</button>
            )}
            <a className={optionClass} target="_blank" rel="noopener noreferrer nofollow"
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              onClick={() => track("linkedin")}>LinkedIn</a>
            <a className={optionClass} target="_blank" rel="noopener noreferrer nofollow"
              href={`https://bsky.app/intent/compose?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
              onClick={() => track("bluesky")}>Bluesky</a>
            <a className={optionClass} target="_blank" rel="noopener noreferrer nofollow"
              href={`https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`}
              onClick={() => track("reddit")}>Reddit</a>
            <a className={optionClass} href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(shareUrl)}`}
              onClick={() => track("email")}>Email</a>
            <a className={optionClass} href={articleImage} download={`scotland-counted-${sharePath.split("/").pop()}.png`}
              onClick={() => track("download_image")}>Download share image</a>
          </div>
        </div>
      )}
      {manualCopy && (
        <label className="grid min-w-0 basis-full gap-1 text-[15px] text-[var(--ink)]">
          Select and copy this link
          <input type="text" readOnly value={shareUrl} onFocus={event => event.currentTarget.select()}
            className="min-h-11 w-full min-w-0 rounded-lg border border-[var(--rule-strong)] bg-[var(--surface)] px-3 text-base" />
        </label>
      )}
    </div>
  );
}
