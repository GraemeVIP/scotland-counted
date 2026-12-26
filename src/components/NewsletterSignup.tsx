"use client";

import { createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { POST_PATHS } from "@/lib/routeMap";
import WinterDigest, { CountSession } from "./winter/WinterDigest";

const ResultSlot = createContext<React.RefCallback<HTMLDivElement> | null>(null);

// A successful lookup moves the one invitation here. Clearing the result
// restores the ordinary end of page placement, including its navigation link.
export function CountAfterResult() {
  const ref = useContext(ResultSlot);
  return <div ref={ref} className="col-span-full min-w-0" />;
}

export default function NewsletterSignup({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [registered, setRegistered] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const inline = path === "/local-guides" || (path === "/benefits-calculator" && !slot) || path === "/" || /^\/blog\/[^/]+$/.test(path) || Object.values(POST_PATHS).includes(path);
  const invitation = <WinterDigest key={path} title="" path={path} result={!!slot} />;
  return (
    <CountSession.Provider value={{ registered, markRegistered: () => setRegistered(true) }}>
      <ResultSlot.Provider value={setSlot}>{children}</ResultSlot.Provider>
      {!inline && (slot ? createPortal(invitation, slot) : (
        <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-7">{invitation}</div>
      ))}
    </CountSession.Provider>
  );
}
