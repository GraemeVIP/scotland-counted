"use client";

import { useRouter } from "next/navigation";
import { binCouncils } from "@/lib/data/binCouncils";
import { binPath } from "@/lib/routeMap";
import styles from "./bins.module.css";

export function BinPicker({ slug }: { slug?: string }) {
  const router = useRouter();
  return <label className={styles.picker}>
    <span>{slug ? "Council area" : "Bin collection days"}</span>
    <select value={slug ?? ""} onChange={event => {
      const path = binPath(event.target.value);
      if (path) router.push(path);
    }}>
      {!slug && <option value="">Choose your council</option>}
      {binCouncils.map(c => <option key={c.slug} value={c.slug}>
        {c.slug === "na-h-eileanan-siar" ? "Na h-Eileanan Siar (Western Isles)" : c.name}
      </option>)}
    </select>
  </label>;
}
