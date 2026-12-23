"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import maplibregl from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import { band, QUINTILE_COLOURS, zoneFeatures } from "@/lib/simd";
import { loadShapes } from "@/lib/simdData";

/** The street background: OpenFreeMap, free and with no account or key. */
const STYLE = (dark: boolean) => `https://tiles.openfreemap.org/styles/${dark ? "dark" : "positron"}`;

export default function SimdMap({
  zone,
  councilCode,
  at,
  onOpen,
}: {
  zone: number;
  councilCode: string;
  at: [number, number] | null;
  onOpen: (zone: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const open = useRef(onOpen);
  useEffect(() => {
    open.current = onOpen;
  });

  useEffect(() => {
    if (!box.current) return;
    let live = true;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    let m: maplibregl.Map;
    try {
      m = new maplibregl.Map({
        container: box.current,
        style: STYLE(dark),
        center: [-4.2, 56.6],
        zoom: 6,
        maxZoom: 17,
        // One finger scrolls the page, two move the map, so nobody gets stuck.
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: { compact: true },
      });
    } catch {
      // No WebGL on this device. The scores and the list of nearby areas still work.
      queueMicrotask(() => live && setState("failed"));
      return () => {
        live = false;
      };
    }
    map.current = m;
    m.touchZoomRotate.disableRotation();
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    m.addControl(new maplibregl.FullscreenControl(), "top-right");
    const giveUp = setTimeout(() => live && setState((s) => (s === "loading" ? "failed" : s)), 12_000);

    void Promise.all([loadShapes(councilCode), new Promise<void>((done) => m.once("load", () => done()))])
      .then(([shapes]) => {
        if (!live) return;
        const features = zoneFeatures(shapes);
        m.addSource("zones", { type: "geojson", data: { type: "FeatureCollection", features }, attribution: "SIMD areas © Crown copyright" });
        // Colour goes under the roads and names, so people can still find their street.
        const roads = m.getStyle().layers.find((l) => "source-layer" in l && l["source-layer"] === "transportation")?.id;
        m.addLayer({
          id: "zones",
          type: "fill",
          source: "zones",
          paint: {
            "fill-color": ["match", ["get", "quintile"], 1, QUINTILE_COLOURS[0], 2, QUINTILE_COLOURS[1], 3, QUINTILE_COLOURS[2], 4, QUINTILE_COLOURS[3], QUINTILE_COLOURS[4]],
            "fill-opacity": dark ? 0.55 : 0.45,
          },
        }, roads);
        m.addLayer({ id: "edges", type: "line", source: "zones", paint: { "line-color": dark ? "#050b1c" : "#ffffff", "line-width": 1.5 } }, roads);
        m.addLayer({
          id: "chosen",
          type: "line",
          source: "zones",
          filter: ["==", ["get", "zone"], zone],
          layout: { "line-join": "round" },
          paint: { "line-color": dark ? "#ffffff" : "#0a1022", "line-width": 3.5 },
        });

        if (dark) {
          // The dark style's grey names vanish against the coloured areas.
          for (const layer of m.getStyle().layers) {
            if (layer.type !== "symbol") continue;
            m.setPaintProperty(layer.id, "text-color", "#ffffff");
            m.setPaintProperty(layer.id, "text-halo-color", "#050b1c");
            m.setPaintProperty(layer.id, "text-halo-width", 1.6);
          }
        }

        const home = features.find((f) => f.properties.zone === zone);
        if (home) {
          const bounds = new maplibregl.LngLatBounds();
          for (const point of home.geometry.coordinates.flat(2)) bounds.extend(point);
          m.fitBounds(bounds, { padding: 56, maxZoom: 15.5, animate: false });
        }

        m.on("mouseenter", "zones", () => (m.getCanvas().style.cursor = "pointer"));
        m.on("mouseleave", "zones", () => (m.getCanvas().style.cursor = ""));
        m.on("click", "zones", (event) => {
          const { zone: picked, rank } = event.features![0].properties as { zone: number; rank: number };
          const card = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = `Decile ${band(rank, 10)} of 10`;
          const line = document.createElement("span");
          line.textContent = `Rank ${rank.toLocaleString("en-GB")}`;
          card.append(title, line);
          if (picked !== zone) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = "See this area";
            button.onclick = () => open.current(picked);
            card.append(button);
          }
          card.className = "simd-pop";
          new maplibregl.Popup({ closeButton: true, maxWidth: "240px" }).setLngLat(event.lngLat).setDOMContent(card).addTo(m);
        });
        clearTimeout(giveUp);
        setState("ready");
        // The credits open on load, then fold into the (i) button to clear the map.
        setTimeout(() => live && box.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"), 5000);
      })
      .catch(() => live && setState("failed"));

    return () => {
      live = false;
      clearTimeout(giveUp);
      map.current = null;
      m.remove();
    };
  }, [zone, councilCode]);

  useEffect(() => {
    if (!at || !map.current) return;
    const pin = new maplibregl.Marker({ color: "#0a1022" }).setLngLat(at).addTo(map.current);
    return () => void pin.remove();
  }, [at, zone, councilCode]);

  if (state === "failed") {
    return (
      <p className="grid h-full min-h-[200px] place-items-center p-6 text-center text-[16px] text-[var(--ink-2)]">
        The map did not load. Your scores are not affected.
      </p>
    );
  }
  return (
    <div className="relative h-full min-h-[340px]">
      <div ref={box} role="region" aria-label="Map of this SIMD area and the ones around it" className="!absolute inset-0" />
      {state === "loading" && (
        <p className="absolute inset-0 grid place-items-center bg-[var(--surface-2)] text-[16px] text-[var(--muted)]">Loading the map…</p>
      )}
    </div>
  );
}
