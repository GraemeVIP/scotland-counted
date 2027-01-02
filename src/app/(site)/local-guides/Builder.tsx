"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LocalAction, LocalActions } from "@/components/LocalAction";
import BinFinder from "@/components/bins/BinFinder";
import { binPath } from "@/lib/routeMap";
import { CouncilFinder } from "@/components/bins/CouncilFinder";
import type { CollectionDay } from "@/lib/councilDates";
import { type Schedule } from "@/lib/binSchedule";
import { trackEvent } from "@/lib/analytics";
import { countGuide, type GuideKind, type GuideFormat } from "@/lib/toolCount";
import WinterDigest from "@/components/winter/WinterDigest";

const seen = "sc-guide-newsletter";
const guides = [
  ["home", "Household planner"], ["charity", "Community advice"], ["housing", "Tenant guide"],
  ["work", "Staff leave"], ["family", "School dates"],
] as const;

function PdfLinks({ slug, onDownload }: { slug:string; onDownload?: (kind: GuideKind) => void }) {
  const folder=slug==="north-ayrshire" ? "" : slug+"/";
  return <div className="grid gap-3">
    {guides.map(([key, title]) => (
      <div key={key}>
        <a href={`/local-guides/${folder}${key}.pdf`} download onClick={() => onDownload?.(key)}>{title} (PDF)</a>
        {!folder && key !== "charity" && <> · <a href={`/local-guides/${key}-arran.pdf`} download onClick={() => onDownload?.(key)}>Arran (PDF)</a></>}
      </div>
    ))}
  </div>;
}

export default function Builder({ slug, areaRequest }: { slug:string; areaRequest: { arran: boolean; postcode?: string; sequence: number } }) {
  const setDays = useRef<((days:CollectionDay[])=>void) | null>(null);
  const setArea = useRef<((arran: boolean) => void) | null>(null);
  const setCollection = useRef<((round: Schedule | null) => void) | null>(null);
  const [override, setOverride] = useState({ sequence: -1, changes: 0 });
  const manual = override.sequence === areaRequest.sequence;
  const currentSequence = useRef(areaRequest.sequence);
  const [homeOpened, setHomeOpened] = useState(false);
  const [atHome, setAtHome] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [invite, setInvite] = useState(false);
  const dismissed = useRef(false);

  const downloaded = useCallback((format: GuideFormat, kind: GuideKind, logo: boolean) => {
    countGuide(kind, slug, format, logo);
    const details = { format, guide_type: kind, council: slug, custom_logo: logo ? "yes" : "no" };
    if (format === "print" || format === "share") {
      trackEvent(format === "print" ? "local_guide_print" : "local_guide_share", details);
      return;
    }
    trackEvent("local_guide_download", details);
    if (dismissed.current) return;
    try { if (sessionStorage.getItem(seen)) return; } catch { /* No storage required. */ }
    setInvite(true);
  }, [slug]);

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
        (format: GuideFormat, kind: GuideKind, logo: boolean) => { if (!abort.signal.aborted) downloaded(format, kind, logo); },
        (home: boolean) => { setAtHome(home); if (home) setHomeOpened(true); }, () => setOverride(prev => ({ sequence: currentSequence.current, changes: prev.changes + 1 })), slug
      );
      setDays.current = builder.setDays;
      setCollection.current = builder.setCollection;
      unmount = builder.destroy;
      setArea.current = builder.selectArea;
      setStatus("ready");
    }).catch(() => {
      if (!abort.signal.aborted) setStatus("error");
    });
    return () => { abort.abort(); setDays.current = null; setArea.current = null; setCollection.current = null; unmount?.(); };
  }, [downloaded,slug]);

  useEffect(() => {
    if (status === "ready") {
      setCollection.current?.(null);
      setDays.current?.([]);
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
    const panel = document.getElementById("the-count-modal");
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
        <PdfLinks slug={slug} onDownload={kind => downloaded("pdf", kind, false)} />
      </div>}
      <noscript><PdfLinks slug={slug} /></noscript>
      {homeOpened && <div hidden={!atHome} className="min-w-0">
          {slug==="north-ayrshire" ? <BinFinder compact key={areaRequest.sequence + "-" + override.changes}
            postcode={manual ? undefined : areaRequest.postcode}
            allowHandoff={!manual && areaRequest.sequence === 0}
            onResult={round => setCollection.current?.(round)} /> :
          <CouncilFinder slug={slug} key={areaRequest.sequence} postcode={areaRequest.postcode}
            restore={areaRequest.sequence===0} onDates={days=>setDays.current?.(days)} />}
      </div>}
      <div ref={host} data-clarity-mask="true" hidden={status !== "ready"} />
      <LocalActions>
        <LocalAction icon="bins" href={binPath(slug)}>Local bin guide</LocalAction>
        <LocalAction icon="brief" href={"/briefs/"+slug}>Print local figures for a funding bid</LocalAction>
      </LocalActions>
      {invite && <WinterDigest title="" path="/local-guides" afterDownload onDismiss={() => { remember(); setInvite(false); }} onRegistered={remember} />}
    </>
  );
}
