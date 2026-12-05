// src/lib/hotel-filters.ts
import { hotels, type Hotel, type HotelCategory, type HotelAmenity } from "@/lib/hotels";

export interface HotelFilters {
    query: string;
    destinationSlug: string;
    categories: HotelCategory[];
    stars: number[];
    guestRating: "any" | "9+" | "8+" | "7+";
    amenities: HotelAmenity[];
    minPrice: number;
    maxPrice: number;
    freeCancellation: boolean;
    breakfastIncluded: boolean;
    dealsOnly: boolean;
    sort: "recommended" | "price-asc" | "price-desc" | "rating" | "stars";
}

export function defaultHotelFilters(): HotelFilters {
    return {
        query: "",
        destinationSlug: "All",
        categories: [],
        stars: [],
        guestRating: "any",
        amenities: [],
        minPrice: 50,
        maxPrice: 500,
        freeCancellation: false,
        breakfastIncluded: false,
        dealsOnly: false,
        sort: "recommended",
    };
}

export interface FacetCounts {
    categories: Record<HotelCategory, number>;
    stars: Record<number, number>;
    guestRating: { "9+": number; "8+": number; "7+": number };
    amenities: Record<HotelAmenity, number>;
    freeCancellation: number;
    breakfastIncluded: number;
    deals: number;
    priceHistogram: number[];
}

export function countFacets(list: Hotel[]): FacetCounts {
    const categories = {} as Record<HotelCategory, number>;
    const stars: Record<number, number> = { 3: 0, 4: 0, 5: 0 };
    const amenities = {} as Record<HotelAmenity, number>;
    const guestRating = { "9+": 0, "8+": 0, "7+": 0 };
    const priceHistogram = Array(10).fill(0);
    const buckets = 10;
    const min = 50, max = 500;
    const step = (max - min) / buckets;

    let freeCancel = 0, breakfast = 0, deals = 0;

    for (const h of list) {
        categories[h.category] = (categories[h.category] ?? 0) + 1;
        stars[h.starRating] = (stars[h.starRating] ?? 0) + 1;
        for (const a of h.amenities) amenities[a] = (amenities[a] ?? 0) + 1;
        if (h.rating >= 4.5) guestRating["9+"]++;
        if (h.rating >= 4.0) guestRating["8+"]++;
        if (h.rating >= 3.5) guestRating["7+"]++;
        const idx = Math.min(buckets - 1, Math.max(0, Math.floor((h.priceFromUSD - min) / step)));
        priceHistogram[idx]++;
        if (h.freeCancellation) freeCancel++;          // ← now a real boolean
        if (h.amenities.includes("breakfast")) breakfast++;
        if (h.tags.includes("honeymoon")) deals++;
    }

    return {
        categories,
        stars,
        guestRating,
        amenities,
        freeCancellation: freeCancel,
        breakfastIncluded: breakfast,
        deals,
        priceHistogram,
    };
}

export function filterHotels(f: HotelFilters): Hotel[] {
    const q = f.query.trim().toLowerCase();
    return hotels
        .filter((h) => {
            if (f.destinationSlug !== "All" && h.destinationSlug !== f.destinationSlug) return false;
            if (f.categories.length > 0 && !f.categories.includes(h.category)) return false;
            if (f.stars.length > 0 && !f.stars.includes(h.starRating)) return false;
            if (f.guestRating === "9+" && h.rating < 4.5) return false;
            if (f.guestRating === "8+" && h.rating < 4.0) return false;
            if (f.guestRating === "7+" && h.rating < 3.5) return false;
            if (f.amenities.length > 0 && !f.amenities.every((a) => h.amenities.includes(a))) return false;
            if (h.priceFromUSD < f.minPrice || h.priceFromUSD > f.maxPrice) return false;
            if (f.freeCancellation && !h.freeCancellation) return false;   // ← new real filter
            if (f.breakfastIncluded && !h.amenities.includes("breakfast")) return false;
            if (f.dealsOnly && !h.tags.includes("honeymoon")) return false;
            if (q) {
                const hay = `${h.name} ${h.tagline} ${h.description}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        })
        .sort((a, b) => {
            switch (f.sort) {
                case "price-asc": return a.priceFromUSD - b.priceFromUSD;
                case "price-desc": return b.priceFromUSD - a.priceFromUSD;
                case "rating": return b.rating - a.rating;
                case "stars": return b.starRating - a.starRating;
                case "recommended":
                default: return b.reviewCount - a.reviewCount;
            }
        });
}

export function activeChips(f: HotelFilters): Array<{ key: string; label: string; onClear: () => Partial<HotelFilters> }> {
    const chips: Array<{ key: string; label: string; onClear: () => Partial<HotelFilters> }> = [];
    if (f.destinationSlug !== "All") chips.push({ key: "dest", label: f.destinationSlug, onClear: () => ({ destinationSlug: "All" }) });
    f.categories.forEach((c) => chips.push({ key: `cat-${c}`, label: c, onClear: () => ({ categories: f.categories.filter((x) => x !== c) }) }));
    f.stars.forEach((s) => chips.push({ key: `star-${s}`, label: `${s}★`, onClear: () => ({ stars: f.stars.filter((x) => x !== s) }) }));
    if (f.guestRating !== "any") chips.push({ key: "gr", label: `Guest ${f.guestRating}`, onClear: () => ({ guestRating: "any" }) });
    f.amenities.forEach((a) => chips.push({ key: `am-${a}`, label: a, onClear: () => ({ amenities: f.amenities.filter((x) => x !== a) }) }));
    if (f.freeCancellation) chips.push({ key: "fc", label: "Free cancellation", onClear: () => ({ freeCancellation: false }) });
    if (f.breakfastIncluded) chips.push({ key: "bf", label: "Breakfast", onClear: () => ({ breakfastIncluded: false }) });
    if (f.dealsOnly) chips.push({ key: "dl", label: "Deals", onClear: () => ({ dealsOnly: false }) });
    if (f.minPrice > 50 || f.maxPrice < 500) chips.push({ key: "price", label: `$${f.minPrice}–$${f.maxPrice}`, onClear: () => ({ minPrice: 50, maxPrice: 500 }) });
    return chips;
}