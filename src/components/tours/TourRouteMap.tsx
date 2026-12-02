// src/components/tours/TourRouteMap.tsx
import { useEffect, useMemo, useRef, useState } from "react";

// import { Map, Marker, NavigationControl, LngLatBounds, GeoJSONSource, LngLatBoundsLike } from "maplibre-gl";
// import "maplibre-gl/dist/maplibre-gl.css";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

if (typeof window !== "undefined") maplibregl.setWorkerUrl(workerUrl);

import { Layers, MapPin } from "lucide-react";
import { COORDS, routeLineString, type TourStop } from "@/lib/coordinates";
import { cn } from "@/lib/utils";

const STYLE_URL = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";

const TYPE_COLOR: Record<TourStop["stopType"], string> = {
    start: "#8a5a2b",
    attraction: "#b23a2e",
    viewpoint: "#2e6b4f",
    meal: "#a06a00",
    lodging: "#3d4a6b",
    transfer: "#6b6b6b",
    activity: "#7a3e8a",
    photo_stop: "#b5852b",
    end: "#8a5a2b",
};

export function TourRouteMap({
    stops,
    activeDay,
    onDayChange,
    activeStop,
    onStopSelect,
    className,
}: {
    stops: TourStop[];
    activeDay: number | null;
    onDayChange: (d: number | null) => void;
    activeStop: string | null;
    onStopSelect: (slug: string) => void;
    className?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const markersRef = useRef<maplibregl.Marker[]>([]);
    const [failed, setFailed] = useState(false);
    const [showList, setShowList] = useState(false);

    const visible = useMemo(
        () => (activeDay == null ? stops : stops.filter((s) => s.day === activeDay)),
        [stops, activeDay],
    );
    const days = useMemo(
        () => Array.from(new Set(stops.map((s) => s.day))).sort((a, b) => a - b),
        [stops],
    );

    // ─── 1. Instantiate the map once ───────────────────────────────────────
    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

        let map: maplibregl.Map;
        try {
            map = new maplibregl.Map({
                container: containerRef.current,
                style: STYLE_URL,
                center: [38.7, 9.6],
                zoom: 5.2,
                attributionControl: { compact: true },
            });
        } catch (err) {
            console.error("[TourRouteMap] Map init failed:", err);
            setFailed(true);
            return;
        }

        map.addControl(
            new maplibregl.NavigationControl({ showCompass: false }),
            "top-right",
        );

        // Only treat style-parse / source errors as fatal — not network blips mid-load.
        map.on("error", (e) => {
            if ((e as any)?.error?.status && (e as any).error.status >= 500) {
                console.warn("[TourRouteMap] transient tile error", e);
                return;
            }
            if (!map.isStyleLoaded()) {
                console.error("[TourRouteMap] style load failed:", e);
                setFailed(true);
            }
        });

        mapRef.current = map;

        return () => {
            markersRef.current.forEach((m) => m.remove());
            markersRef.current = [];
            map.remove();
            mapRef.current = null;
        };
    }, []);

    // ─── 2. Draw route (once, whole tour — not day-filtered) ───────────────
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const drawRoute = () => {
            if (!mapRef.current) return;

            const anchorSlugs = Array.from(new Set(stops.map((s) => s.tourAnchor ?? "")));
            const filtered = anchorSlugs.filter((s) => s && COORDS[s]);
            const line = routeLineString(filtered);

            const data = {
                type: "Feature",
                geometry: { type: "LineString", coordinates: line },
                properties: {},
            } as const;

            const existing = map.getSource("route") as
                | maplibregl.GeoJSONSource
                | undefined;

            if (existing) {
                existing.setData(data as any);
                return;
            }

            map.addSource("route", { type: "geojson", data: data as any });
            map.addLayer({
                id: "route-line-casing",
                type: "line",
                source: "route",
                paint: {
                    "line-color": "#ffffff",
                    "line-width": 6,
                    "line-opacity": 0.9,
                },
                layout: { "line-cap": "round", "line-join": "round" },
            });
            map.addLayer({
                id: "route-line",
                type: "line",
                source: "route",
                paint: {
                    "line-color": "#8a5a2b",
                    "line-width": 3,
                    "line-opacity": 0.9,
                },
                layout: { "line-cap": "round", "line-join": "round" },
            });
        };

        if (map.isStyleLoaded()) drawRoute();
        else {
            const onLoad = () => drawRoute();
            map.once("load", onLoad);
            return () => {
                map.off("load", onLoad);
            };
        }
    }, [stops]);

    // ─── 3. Markers (day-filtered) + fit bounds on day change ──────────────
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const apply = () => {
            if (!mapRef.current) return;

            // Clear only via MapLibre API (never DOM)
            markersRef.current.forEach((m) => m.remove());
            markersRef.current = [];

            visible.forEach((s, i) => {
                const el = document.createElement("button");
                el.type = "button";
                el.setAttribute("aria-label", s.name);
                el.className = "chl-stop-marker";
                el.style.cssText = `
          width:28px;height:28px;border-radius:50%;border:2px solid #fff;
          background:${TYPE_COLOR[s.stopType]};color:#fff;
          font:700 11px/1 system-ui;display:grid;place-items:center;
          cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);
          transition:transform .18s ease, box-shadow .18s ease;
        `;
                el.textContent = String(i + 1);
                if (activeStop === s.slug) {
                    el.style.transform = "scale(1.3)";
                    el.style.boxShadow = "0 0 0 4px rgba(178,58,46,.35)";
                }
                el.addEventListener("click", () => onStopSelect(s.slug));

                const marker = new maplibregl.Marker({ element: el })
                    .setLngLat([s.lng, s.lat])
                    .addTo(map);
                markersRef.current.push(marker);
            });

            // Fit bounds — only when day filter changes, not on activeStop
            const fitKey = activeDay == null ? "all" : `d${activeDay}`;
            if ((map as any)._chlFitKey !== fitKey && visible.length) {
                const b = new maplibregl.LngLatBounds();
                visible.forEach((s) => b.extend([s.lng, s.lat]));
                map.fitBounds(b as maplibregl.LngLatBoundsLike, {
                    padding: 70,
                    maxZoom: 10,
                    duration: 700,
                });
                (map as any)._chlFitKey = fitKey;
            }
        };

        if (map.isStyleLoaded()) apply();
        else {
            const onLoad = () => apply();
            map.once("load", onLoad);
            return () => {
                map.off("load", onLoad);
            };
        }
    }, [visible, activeDay, activeStop, onStopSelect]);

    // ─── 4. Fallback (CW-SYS-06) ───────────────────────────────────────────
    if (failed) {
        return (
            <div
                className={cn(
                    "overflow-hidden rounded-3xl border bg-card",
                    className,
                )}
            >
                <div className="flex items-center gap-2 border-b bg-secondary/50 px-4 py-3 text-sm font-semibold">
                    <MapPin className="size-4 text-primary" />
                    Map unavailable — showing itinerary as list
                </div>
                <ol className="max-h-[520px] divide-y overflow-auto">
                    {visible.map((s, i) => (
                        <li key={s.slug}>
                            <button
                                onClick={() => onStopSelect(s.slug)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40"
                            >
                                <span
                                    className="grid size-6 place-items-center rounded-full text-xs font-bold text-white"
                                    style={{ background: TYPE_COLOR[s.stopType] }}
                                >
                                    {i + 1}
                                </span>
                                <span className="flex-1">
                                    <span className="block text-sm font-semibold">{s.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                        Day {s.day} · {s.stopType}
                                    </span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        );
    }

    // ─── 5. Render ─────────────────────────────────────────────────────────
    return (
        <div
            className={cn(
                "overflow-hidden rounded-3xl border bg-card shadow-soft",
                className,
            )}
        >
            <div className="flex flex-wrap items-center gap-2 border-b bg-card/95 px-4 py-3">
                <button
                    onClick={() => onDayChange(null)}
                    className={cn(
                        "rounded-full border px-3 py-1 text-xs font-bold",
                        activeDay == null
                            ? "border-primary bg-primary text-primary-foreground"
                            : "bg-background hover:border-primary",
                    )}
                >
                    All days
                </button>
                {days.map((d) => (
                    <button
                        key={d}
                        onClick={() => onDayChange(d)}
                        className={cn(
                            "rounded-full border px-3 py-1 text-xs font-bold",
                            activeDay === d
                                ? "border-primary bg-primary text-primary-foreground"
                                : "bg-background hover:border-primary",
                        )}
                    >
                        Day {d}
                    </button>
                ))}
                <button
                    onClick={() => setShowList((v) => !v)}
                    className="ml-auto flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold hover:border-primary"
                >
                    <Layers className="size-3.5" /> {showList ? "Map" : "List"}
                </button>
            </div>

            {showList ? (
                <ol className="max-h-[520px] divide-y overflow-auto">
                    {visible.map((s, i) => (
                        <li key={s.slug}>
                            <button
                                onClick={() => onStopSelect(s.slug)}
                                className={cn(
                                    "flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40",
                                    activeStop === s.slug && "bg-secondary/60",
                                )}
                            >
                                <span
                                    className="grid size-7 place-items-center rounded-full text-xs font-bold text-white"
                                    style={{ background: TYPE_COLOR[s.stopType] }}
                                >
                                    {i + 1}
                                </span>
                                <span className="flex-1">
                                    <span className="block text-sm font-semibold">{s.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                        Day {s.day} · {s.stopType}
                                        {s.arrivalTime ? ` · ${s.arrivalTime}` : ""}
                                        {s.dwellMinutes ? ` · ${s.dwellMinutes} min` : ""}
                                    </span>
                                </span>
                                {s.entranceIncluded && (
                                    <span className="rounded-full bg-success/10 px-2 py-0.5 text-[0.6rem] font-bold text-success">
                                        Incl.
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                </ol>
            ) : (
                <div ref={containerRef} className="h-[520px] w-full" />
            )}
        </div>
    );
}