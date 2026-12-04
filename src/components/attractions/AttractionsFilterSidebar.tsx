// src/components/attractions/AttractionsFilterSidebar.tsx
import { Filter, RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { destinations } from "@/lib/data";
import {
    attractionCategoryLabel,
    attractionTagLabel,
    type AttractionCategory,
    type AttractionTag,
} from "@/lib/attractions";
import { cn } from "@/lib/utils";

export interface AttractionFilters {
    destinationSlug: string;   // "All"
    category: AttractionCategory | "All";
    tags: AttractionTag[];
    maxPrice: number;
    minRating: number;
    sort: "popular" | "rating" | "price-asc" | "duration-asc";
    query: string;
}

export function AttractionsFilterSidebar({
    filters, setFilters, counts,
}: {
    filters: AttractionFilters;
    setFilters: (next: Partial<AttractionFilters>) => void;
    counts: { total: number; byCategory: Record<string, number> };
}) {
    const cats: (AttractionCategory | "All")[] = [
        "All", "museum", "church", "monument", "nature",
        "market", "experience", "park", "restaurant", "gallery",
    ];
    const tagOptions: AttractionTag[] = [
        "must-see", "unesco", "photography", "family-friendly",
        "guided", "hidden-gem", "sunset", "free-entry", "half-day", "nature",
    ];

    const reset = () => setFilters({
        destinationSlug: "All", category: "All", tags: [], maxPrice: 60, minRating: 0,
    });

    const toggleTag = (t: AttractionTag) => {
        const has = filters.tags.includes(t);
        setFilters({ tags: has ? filters.tags.filter((x) => x !== t) : [...filters.tags, t] });
    };

    return (
        <aside className="space-y-7 rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-display text-lg">
                    <Filter className="size-4 text-primary" /> Filters
                </p>
                <button
                    onClick={reset}
                    className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
                >
                    <RotateCcw className="size-3" /> Reset
                </button>
            </div>

            {/* Destination */}
            <div>
                <p className="eyebrow mb-2">Destination</p>
                <select
                    value={filters.destinationSlug}
                    onChange={(e) => setFilters({ destinationSlug: e.target.value })}
                    className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
                >
                    <option value="All">All destinations</option>
                    {destinations.map((d) => (
                        <option key={d.slug} value={d.slug}>
                            {d.name} ({d.type === "city" ? "City" : "Region"})
                        </option>
                    ))}
                </select>
            </div>

            {/* Category with counts */}
            <div>
                <p className="eyebrow mb-2">Category</p>
                <ul className="space-y-1">
                    {cats.map((c) => {
                        const count = c === "All" ? counts.total : counts.byCategory[c] ?? 0;
                        return (
                            <li key={c}>
                                <button
                                    onClick={() => setFilters({ category: c })}
                                    className={cn(
                                        "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-secondary/60",
                                        filters.category === c && "bg-secondary text-foreground",
                                    )}
                                >
                                    <span>{c === "All" ? "All categories" : attractionCategoryLabel[c]}</span>
                                    <span className="text-xs text-muted-foreground">{count}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Tags */}
            <div>
                <p className="eyebrow mb-2">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                    {tagOptions.map((t) => {
                        const on = filters.tags.includes(t);
                        return (
                            <button
                                key={t}
                                onClick={() => toggleTag(t)}
                                className={cn(
                                    "rounded-full border px-2.5 py-1 text-xs font-semibold transition",
                                    on
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "bg-background hover:border-primary",
                                )}
                            >
                                {attractionTagLabel[t]}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Price */}
            <div>
                <p className="eyebrow mb-2">Max price · ${filters.maxPrice}</p>
                <Slider
                    min={0} max={60} step={5}
                    value={[filters.maxPrice]}
                    onValueChange={(v) => setFilters({ maxPrice: v[0]! })}
                />
            </div>

            {/* Rating */}
            <div>
                <p className="eyebrow mb-2">Minimum rating · {filters.minRating.toFixed(1)}</p>
                <Slider
                    min={0} max={5} step={0.1}
                    value={[filters.minRating]}
                    onValueChange={(v) => setFilters({ minRating: v[0]! })}
                />
            </div>
        </aside>
    );
}