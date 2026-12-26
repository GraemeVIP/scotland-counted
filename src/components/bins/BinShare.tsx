"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { trackShare } from "@/lib/analytics";
import styles from "./bins.module.css";

export function BinShare({ path, title, street = false, heading }: { path: string; title: string; street?: boolean; heading?: string }) {
  const [notice, setNotice] = useState("");
  const [manual, setManual] = useState(false);
  // Use the canonical path. Never copy private form state into a shared URL.
  const url = site.url + path;
  const encoded = encodeURIComponent(url);
  const track = (method: Parameters<typeof trackShare>[0]) => trackShare(method, {
    contentType: heading ? "page" : "bin_collection", pagePath: path.split("?")[0],
  });
  async function copy(messenger = false) {
    try {
      await navigator.clipboard.writeText(url);
      setManual(false);
      setNotice(messenger ? "Link copied. Paste it into your Messenger chat." : "Link copied.");
    } catch {
      setManual(true);
      setNotice("Select the link below to copy it.");
    }
  }
  async function more() {
    if (navigator.share) {
      try { await navigator.share({ title, text: title, url }); track("native_share"); return; }
      catch (error) { if ((error as Error).name === "AbortError") return; }
    }
    await copy();
  }
  return <section className={styles.sharing} aria-label={heading ?? "Share with neighbours"}>
    <strong>{heading ?? (street ? "Share this street" : "Share with neighbours")}</strong>
    <div>
      <a href={"https://wa.me/?text=" + encodeURIComponent(title + " " + url)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp")}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#087444" strokeWidth="2" aria-hidden="true"><path d="M4 17a10 10 0 1 1 3 3l-5 2z"/><path d="M8 7c-2 2 1 8 7 10l2-2-3-2-1 1-3-3 1-1z" fill="#087444" strokeWidth="1.3"/></svg>
        <span>WhatsApp</span>
      </a>
      <a href="https://www.facebook.com/messages/" target="_blank" rel="noopener noreferrer" onClick={e => {
        track("messenger");
        if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
          e.preventDefault();
          void copy(true);
          window.location.href = "fb-messenger://share/?link=" + encoded;
        } else void copy(true);
      }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#6536d7" d="M12 1a11 10.4 0 0 0-7.6 18l.3 4 4-2A11 10.4 0 1 0 12 1Z"/><path fill="#fff" d="m4.5 15 6-7 4 3L20 8l-6 7-4-3Z"/></svg>
        <span>Messenger</span>
      </a>
      <a href={"https://www.facebook.com/sharer/sharer.php?u=" + encoded} target="_blank" rel="noopener noreferrer" onClick={() => track("facebook")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#145cdc"/><path fill="#fff" d="M10 23v-9H7v-4h3V8q0-5 5-5h3v4h-2q-2 0-2 2v1h4l-1 4h-3v9Z"/></svg>
        <span>Facebook</span>
      </a>
      <button type="button" onClick={() => { track("copy_link"); void copy(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/></svg>
        <span>Copy link</span>
      </button>
      <button type="button" onClick={more} aria-label="More sharing options">More</button>
    </div>
    <p role="status">{notice || (heading ? "" : street ? "Only the street is shared. Your home and postcode stay private." : "Only the council page is shared. Your address stays private.")}</p>
    {manual && <input aria-label="Link to copy" readOnly value={url} onFocus={e => e.target.select()} />}
  </section>;
}
