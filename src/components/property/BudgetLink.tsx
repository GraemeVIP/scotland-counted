"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "@/components/IntentLink";
import { guides } from "@/lib/lbtt/guides";
import type { BuyerType } from "@/lib/lbtt/engine";

type Start = {
  price?: number;
  buyer?: BuyerType;
  deposit?: number;
  area?: string;
  band?: string;
  legal?: number;
  outlays?: number;
  budget?: { value: string; interest: string; years: string; extras: string; moving: string; mortgage: string; bills: string };
};

// Only carry figures across a same-tab navigation. Keep them out of URLs and browser storage.
let pending: Start | undefined;

export function BudgetLink({ start, className, children, compare = false }: { start: Start; compare?: boolean; className?: string; children: ReactNode }) {
  return <Link href={compare ? guides.fees.href : guides.costs.href} className={className} onNavigate={() => { pending = start; }}>{children}</Link>;
}

export function useBudgetStart() {
  const [start] = useState(() => pending ?? {});
  useEffect(() => { pending = undefined; }, []);
  return start;
}
