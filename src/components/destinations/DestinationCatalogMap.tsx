// src/components/destinations/DestinationCatalogMap.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import { Layers, MapPin } from "lucide-react";
import type { Destination } from "@/lib/data";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") maplibregl.setWorkerUrl(workerUrl);

const STYLE_URL = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";

export function DestinationCatalogMap({
    items, activeSlug, onSelect, className,
}: {
    items: Destination[];
    activeSlug?: string | null;
    onSelect?: (slug: string) => void;
    className?: string;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const markersRef = useRef<maplibregl.Marker[]>([]);
    const [failed, setFailed] = useState(false);
    const [showList, setShowList] = useState(false);

    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;
        let map: maplibregl.Map;
        try {
            map = new maplibregl.Map({
                container: containerRef.current,
                style: STYLE_URL,
                center: [38.7, 9.6],
                zoom: 5.4,
                attributionControl: { compact: true },
            });
        } catch (err) {
            console.error("[DestinationCatalogMap] init failed", err);
            setFailed(true);
            return;
        }
        map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
        map.on("error", (e) => {
            if (!map.isStyleLoaded()) {
                console.error("[DestinationCatalogMap] style load failed", e);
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

    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const apply = () => {
            if (!mapRef.current) return;
            markersRef.current.forEach((m) => m.remove());
            markersRef.current = [];

            items.forEach((d, i) => {
                const el = document.createElement("button");
                el.type = "button";
                el.setAttribute("aria-label", d.name);
                el.style.cssText = `
          width:30px;height:30px;border-radius:50%;border:2px solid #fff;
          background:${activeSlug === d.slug ? "#b5852b" : "#8a5a2b"};
          color:#fff;font:700 11px/1 system-ui;display:grid;place-items:center;
          cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35);
          transition:transform .18s ease;
          ${activeSlug === d.slug ? "transform:scale(1.3);" : ""}
        `;
                el.textContent = String(i + 1);
                el.addEventListener("click", () => onSelect?.(d.slug));
                const marker = new maplibregl.Marker({ element: el })
                    .setLngLat([d.lng, d.lat])
                    .addTo(map);
                markersRef.current.push(marker);
            });

            if (items.length) {
                const b = new maplibregl.LngLatBounds();
                items.forEach((d) => b.extend([d.lng, d.lat]));
                map.fitBounds(b, { padding: 70, maxZoom: 8, duration: 700 });
            }
        };

        if (map.isStyleLoaded()) apply();
        else {
            const onLoad = () => apply();
            map.once("load", onLoad);
            return () => { map.off("load", onLoad); };
        }
    }, [items, activeSlug, onSelect]);

    if (failed) {
        return (
            <div className={cn("overflow-hidden rounded-3xl border bg-card", className)}>
                <div className="flex items-center gap-2 border-b bg-secondary/50 px-4 py-3 text-sm font-semibold">
                    <MapPin className="size-4 text-primary" /> Map unavailable — showing destinations as list
                </div>
                <ol className="max-h-[420px] divide-y overflow-auto">
                    {items.map((d, i) => (
                        <li key={d.slug}>
                            <button onClick={() => onSelect?.(d.slug)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40">
                                <span className="grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
                                <span className="flex-1"><span className="block text-sm font-semibold">{d.name}</span><span className="text-xs text-muted-foreground">{d.region}</span></span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        );
    }

    return (
        <div className={cn("overflow-hidden rounded-3xl border bg-card shadow-soft", className)}>
            <div className="flex items-center justify-between border-b bg-card/95 px-4 py-3">
                <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Every destination</p>
                    <p className="text-sm font-semibold">On the map · {items.length} places</p>
                </div>
                <button onClick={() => setShowList((v) => !v)} className="flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold hover:border-primary">
                    <Layers className="size-3.5" /> {showList ? "Map" : "List"}
                </button>
            </div>
            {showList ? (
                <ol className="max-h-[520px] divide-y overflow-auto">
                    {items.map((d, i) => (
                        <li key={d.slug}>
                            <button onClick={() => onSelect?.(d.slug)} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40", activeSlug === d.slug && "bg-secondary/60")}>
                                <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
                                <span className="flex-1"><span className="block text-sm font-semibold">{d.name}</span><span className="text-xs text-muted-foreground">{d.region} · {d.category}</span></span>
                            </button>
                        </li>
                    ))}
                </ol>
            ) : (
                <div ref={containerRef} className="h-[480px] w-full" />
            )}
        </div>
    );
}