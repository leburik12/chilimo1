// src/lib/coordinates.ts
// Real geographic anchors for every destination in the seed data.
// Used by TourRouteMap + any future MapLibre view. All values WGS84 (SRID 4326).

export const COORDS: Record<string, [number, number]> = {
    // [lng, lat] — MapLibre uses [lng, lat]
    "addis-ababa": [38.7578, 9.0192],
    "lalibela": [39.0457, 12.0317],
    "simien-mountains": [38.0700, 13.1833],
    "danakil-depression": [40.3000, 14.2417],
    "gondar": [37.4667, 12.6000],
    "axum": [38.7167, 14.1211],
    "omo-valley": [36.2000, 5.4000],
    "blue-nile-falls": [37.3900, 11.6000],
};

// Extra intra-tour waypoints so polylines follow a plausible road arc
// between two anchors instead of a straight line. Deterministic.
export function arcBetween(a: [number, number], b: [number, number], bend = 0.18): [number, number][] {
    const [x1, y1] = a; const [x2, y2] = b;
    const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2;
    const dx = x2 - x1; const dy = y2 - y1;
    // perpendicular bend
    const cx = mx - dy * bend; const cy = my + dx * bend;
    const pts: [number, number][] = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
        const t = i / N;
        const u = 1 - t;
        // quadratic Bézier
        const x = u * u * x1 + 2 * u * t * cx + t * t * x2;
        const y = u * u * y1 + 2 * u * t * cy + t * t * y2;
        pts.push([x, y]);
    }
    return pts;
}

export function routeLineString(stopSlugs: string[]): [number, number][] {
    const anchors = stopSlugs.map((s) => COORDS[s]).filter(Boolean) as [number, number][];
    if (anchors.length < 2) return anchors;
    const out: [number, number][] = [];
    for (let i = 0; i < anchors.length - 1; i++) {
        const seg = arcBetween(anchors[i]!, anchors[i + 1]!, i % 2 === 0 ? 0.16 : -0.16);
        if (i > 0) seg.shift();
        out.push(...seg);
    }
    return out;
}

// Per-day micro-stops around each anchor so each day shows 1–3 pins (arrival, sight, lodging)
export interface TourStop {
    slug: string; name: string; day: number; order: number;
    lng: number; lat: number;
    stopType: "start" | "attraction" | "viewpoint" | "meal" | "lodging" | "transfer" | "activity" | "photo_stop" | "end";
    arrivalTime?: string; dwellMinutes?: number; entranceIncluded?: boolean;
    description: string;
    tourAnchor?: string;
}

export function buildTourStops(
    tourSlug: string,
    stopSlugs: string[],
    daysCount: number,
): TourStop[] {
    const out: TourStop[] = [];
    const dayOf = (i: number) =>
        Math.min(
            daysCount,
            Math.max(1, Math.round(((i + 1) / stopSlugs.length) * daysCount)),
        );

    stopSlugs.forEach((slug, i) => {
        const anchor = COORDS[slug];
        if (!anchor) return;
        const isFirst = i === 0;
        const isLast = i === stopSlugs.length - 1;
        const day = dayOf(i);

        out.push({
            slug: `${tourSlug}-${slug}-arrive`,
            name: isFirst ? "Arrival" : `Arrive ${slug.replace(/-/g, " ")}`,
            day,
            order: out.length,
            lng: anchor[0] - 0.03,
            lat: anchor[1] + 0.02,
            stopType: isFirst ? "start" : "transfer",
            arrivalTime: "09:30",
            dwellMinutes: 30,
            description: isFirst
                ? "VIP meet & private transfer."
                : `Transfer to ${slug.replace(/-/g, " ")}.`,
            tourAnchor: slug, // ← NEW
        });

        out.push({
            slug: `${tourSlug}-${slug}-sight`,
            name: `${slug.replace(/-/g, " ")} · highlight`,
            day,
            order: out.length,
            lng: anchor[0] + 0.02,
            lat: anchor[1] - 0.01,
            stopType: "attraction",
            arrivalTime: "11:00",
            dwellMinutes: 180,
            entranceIncluded: true,
            description: "Signature site visit with your historian guide.",
            tourAnchor: slug, // ← NEW
        });

        if (!isLast) {
            out.push({
                slug: `${tourSlug}-${slug}-stay`,
                name: `Overnight · ${slug.replace(/-/g, " ")}`,
                day,
                order: out.length,
                lng: anchor[0] + 0.04,
                lat: anchor[1] + 0.03,
                stopType: "lodging",
                arrivalTime: "18:30",
                description: "Check-in at your lodge.",
                tourAnchor: slug, // ← NEW
            });
        }
    });

    return out;
}