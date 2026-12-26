"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BinFinder from "@/components/bins/BinFinder";
import { binPage, type Schedule } from "@/lib/binSchedule";
import { trackEvent } from "@/lib/analytics";
import WinterDigest from "@/components/winter/WinterDigest";

const seen = "sc-guide-newsletter";
const guides = [
  ["home", "Household planner"], ["charity", "Community advice"], ["housing", "Tenant guide"],
  ["work", "Staff leave"], ["family", "School dates"],
];

function PdfLinks({ onDownload }: { onDownload?: () => void }) {
  return <div className="grid gap-3">
    {guides.map(([key, title]) => (
      <div key={key}>
        <a href={`/local-guides/${key}.pdf`} download onClick={onDownload}>{title} (PDF)</a>
        {key !== "charity" && <> · <a href={`/local-guides/${key}-arran.pdf`} download onClick={onDownload}>Arran (PDF)</a></>}
      </div>
    ))}
  </div>;
}

export default function Builder({ areaRequest }: { areaRequest: { arran: boolean; postcode?: string; sequence: number } }) {
  const setArea = useRef<((arran: boolean) => void) | null>(null);
  const setCollection = useRef<((round: Schedule | null) => void) | null>(null);
  const [override, setOverride] = useState({ sequence: -1, changes: 0 });
  const manual = override.sequence === areaRequest.sequence;
  const currentSequence = useRef(areaRequest.sequence);
  const [homeOpened, setHomeOpened] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [invite, setInvite] = useState(false);
  const dismissed = useRef(false);

  const downloaded = useCallback((format: string) => {
    trackEvent("local_guide_download", { format });
    if (dismissed.current) return;
    try { if (sessionStorage.getItem(seen)) return; } catch { /* No storage required. */ }
    setInvite(true);
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const root = element.shadowRoot ?? element.attachShadow({ mode: "open" });
    const abort = new AbortController();
    let unmount: (() => void) | undefined;
    Promise.all([
      import("./builder-runtime"),
      fetch("/local-guides/builder.css", { signal: abort.signal }).then(response => {
        if (!response.ok) throw new Error("Styles unavailable");
        return response.text();
      }),
    ]).then(([module, styles]) => {
      if (abort.signal.aborted) return;
      const builder = module.mountBuilder(root, styles,
        (format: string) => { if (!abort.signal.aborted) downloaded(format); },
        () => setHomeOpened(true), () => setOverride(prev => ({ sequence: currentSequence.current, changes: prev.changes + 1 }))
      );
      setCollection.current = builder.setCollection;
      unmount = builder.destroy;
      setArea.current = builder.selectArea;
      setStatus("ready");
    }).catch(() => {
      if (!abort.signal.aborted) setStatus("error");
    });
    return () => { abort.abort(); setArea.current = null; setCollection.current = null; unmount?.(); };
  }, [downloaded]);

  useEffect(() => {
    if (status === "ready") {
      setCollection.current?.(null);
      setArea.current?.(areaRequest.arran);
      currentSequence.current = areaRequest.sequence;
    }
  }, [areaRequest, status]);

  function remember() {
    dismissed.current = true;
    try { sessionStorage.setItem(seen, "1"); } catch { /* The in-memory choice is enough. */ }
  }

  useEffect(() => {
    if (!invite) return;
    const panel = document.getElementById("the-count");
    if (!panel) return;
    const previous = host.current?.shadowRoot?.activeElement ?? document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.querySelector("button")?.focus({ preventScroll: true });
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        remember();
        setInvite(false);
      }
      if (event.key !== "Tab" || !panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(
        "button:not(:disabled), input:not(:disabled), a[href], summary, iframe"
      )).filter(el => el.getClientRects().length);
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [invite]);

  return (
    <>
      {status === "loading" && <p role="status">Loading your guides…</p>}
      {status === "error" && <div role="alert">
        <p className="mb-4">We couldn’t load the editor. You can still download the guides.</p>
        <PdfLinks onDownload={() => downloaded("pdf")} />
      </div>}
      <noscript><PdfLinks /></noscript>
      <div ref={host} data-clarity-mask="true" hidden={status !== "ready"}>
        {homeOpened && <div slot="bins" className="min-w-0">
          <BinFinder compact key={areaRequest.sequence + "-" + override.changes}
            postcode={manual ? undefined : areaRequest.postcode}
            allowHandoff={!manual && areaRequest.sequence === 0}
            onResult={round => setCollection.current?.(round)} />
        </div>}
      </div>
      <div className="mx-auto mt-5 mb-4 flex max-w-[820px] flex-wrap gap-x-6 gap-y-3 text-[16px] text-[var(--ink-2)]">
        <a className="font-semibold underline underline-offset-4" href={binPage}>Check bin days by street and share with neighbours →</a>
        <a className="font-semibold underline underline-offset-4" href="/briefs/north-ayrshire">Print local figures for a funding bid →</a>
      </div>
      {invite && <WinterDigest title="" path="/local-guides" afterDownload onDismiss={() => { remember(); setInvite(false); }} onRegistered={remember} />}
    </>
  );
}
