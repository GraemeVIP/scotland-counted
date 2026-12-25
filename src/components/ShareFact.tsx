"use client";

import { useState } from "react";
import { trackShare } from "@/lib/analytics";
import { site } from "@/lib/site";

/**
 * One button that passes on one fact. Phones open their own share sheet.
 * Everything else copies the words and the link, ready to paste.
 */
export default function ShareFact({ label, text, path, copyOnly = false, onDark = false }: {
  label: string;
  text: string;
  path: string;
  copyOnly?: boolean;
  onDark?: boolean;
}) {
  const [note, setNote] = useState("");
  const url = `${site.url}${path}`;

  async function share() {
    if (!copyOnly && typeof navigator.share === "function") {
      try {
        await navigator.share({ text, url });
        trackShare("native_share", { contentType: "finding", itemId: path });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      trackShare("copy_link", { contentType: "finding", itemId: path });
      setNote("Copied. Now paste it anywhere.");
    } catch {
      setNote(`Copy this: ${text} ${url}`);
    }
  }

  return (
    <div className="ui no-print mt-5 flex flex-wrap items-center gap-3">
      <button type="button" onClick={share} className={`min-h-11 rounded-full border px-5 py-2 text-[16px] font-bold transition-colors ${onDark ? "border-white bg-white text-[#071b3b] hover:bg-[#d4e4f9]" : "border-[var(--action)] bg-[var(--action)] text-[var(--action-ink)]"}`}>{label}</button>
      <span role="status" className="text-[16px]">{note}</span>
    </div>
  );
}
