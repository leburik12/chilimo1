// src/lib/tour-filters.ts
import type { Tour } from "@/lib/data";

export type SortKey =
    | "popular"
    | "rating"
    | "price-asc"
    | "price-desc"
    | "days-asc"
    | "days-desc";

export interface TourFilters {
    query: string;
    type: string;              // "All" | a Tour.type
    dest: string;              // "All" | a Destination.slug
    difficulty: string;        // "All" | "Easy" | "Moderate" | "Challenging"
    maxPrice: number;
    maxDays: number;
    dealsOnly: boolean;
    freeCancelOnly: boolean;
    sort: SortKey;
}

export interface DealInfo {
    featured: boolean;
    value: boolean;
    topRated: boolean;
    freeCancel: boolean;
    instantConfirm: boolean;
    savePercent?: number;    // 15 when "deal"
    wasPrice?: number;       // priceUSD / (1 - savePercent/100)
    badges: Array<{
        label: string;
        tone: "gold" | "primary" | "emerald" | "neutral";
    }>;
}

export function computeDeal(t: Tour, index: number): DealInfo {
    const featured = index < 3;
    const value = t.priceUSD < 4000 && t.days >= 5;
    const topRated = t.reviews >= 100 && t.rating >= 4.9;
    const isDeal = value || topRated;
    const savePercent = isDeal ? 15 : undefined;
    const wasPrice = savePercent ? Math.round(t.priceUSD / (1 - savePercent / 100)) : undefined;
    const freeCancel = true;                     // every tour: full refund 60d out
    const instantConfirm = t.difficulty === "Easy";

    const badges: DealInfo["badges"] = [];
    if (featured) badges.push({ label: "Featured", tone: "gold" });
    if (value) badges.push({ label: "Best value", tone: "primary" });
    if (topRated) badges.push({ label: "Top rated", tone: "emerald" });

    return { featured, value, topRated, freeCancel, instantConfirm, savePercent, wasPrice, badges: badges.slice(0, 2) };
}

export function defaultFilters(): TourFilters {
    return {
        query: "",
        type: "All",
        dest: "All",
        difficulty: "All",
        maxPrice: 8000,
        maxDays: 14,
        dealsOnly: false,
        freeCancelOnly: false,
        sort: "popular",
    };
}

export function filterTours(tours: Tour[], f: TourFilters): Tour[] {
    const q = f.query.trim().toLowerCase();
    return tours
        .map((t, i) => ({ t, i, deal: computeDeal(t, i) }))
        .filter(({ t, deal }) => {
            if (f.type !== "All" && t.type !== f.type) return false;
            if (f.dest !== "All" && !t.stops.includes(f.dest)) return false;
            if (f.difficulty !== "All" && t.difficulty !== f.difficulty) return false;
            if (t.priceUSD > f.maxPrice) return false;
            if (t.days > f.maxDays) return false;
            if (f.dealsOnly && !(deal.value || deal.topRated)) return false;
            if (f.freeCancelOnly && !deal.freeCancel) return false;
            if (q) {
                const hay = `${t.name} ${t.summary} ${t.type} ${t.stops.join(" ")}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        })
        .sort((a, b) => {
            switch (f.sort) {
                case "rating": return b.t.rating - a.t.rating;
                case "price-asc": return a.t.priceUSD - b.t.priceUSD;
                case "price-desc": return b.t.priceUSD - a.t.priceUSD;
                case "days-asc": return a.t.days - b.t.days;
                case "days-desc": return b.t.days - a.t.days;
                case "popular":
                default: return b.t.reviews - a.t.reviews;
            }
        })
        .map(({ t }) => t);
}

export function countsByType(tours: Tour[]): Array<{ type: string; count: number }> {
    const map = new Map<string, number>();
    tours.forEach((t) => map.set(t.type, (map.get(t.type) ?? 0) + 1));
    return Array.from(map, ([type, count]) => ({ type, count })).sort((a, b) => b.count - a.count);
}