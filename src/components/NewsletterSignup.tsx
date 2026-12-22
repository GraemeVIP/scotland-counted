"use client";

import { usePathname } from "next/navigation";
import { POST_PATHS } from "@/lib/routeMap";
import WinterDigest from "./winter/WinterDigest";

export default function NewsletterSignup() {
  const path = usePathname();
  // Home and articles have a more prominent placement in the page itself.
  if (path === "/" || /^\/blog\/[^/]+$/.test(path) || Object.values(POST_PATHS).includes(path)) return null;
  return <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-7">
    <WinterDigest key={path} title="" path={path} />
  </div>;
}
