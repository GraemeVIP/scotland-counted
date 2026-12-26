"use client";

import { useRouter } from "next/navigation";
import { binCouncils } from "@/lib/data/binCouncils";
import { binPath } from "@/lib/routeMap";
import { CouncilChoice } from "../CouncilChoice";
import styles from "./bins.module.css";

export function BinPicker({ slug }: { slug?: string }) {
  const router = useRouter();
  return <label className={styles.picker}>
    <span className={styles.pickerLabel}>{slug ? "Council area" : "Bin collection days"}</span>
    <CouncilChoice councils={binCouncils} value={slug} label={slug ? "Council area" : "Bin collection days"}
      onChoose={value => router.push(binPath(value))} />
  </label>;
}
