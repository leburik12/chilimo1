// src/components/attractions/AttractionsFilterBar.tsx
import { Search, X } from "lucide-react";
import type { AttractionFilters } from "./AttractionsFilterSidebar";
import { attractionTagLabel } from "@/lib/attractions";

export function AttractionsFilterBar({
    filters, setFilters, count,
}: {
    filters: AttractionFilters;
    setFilters: (next: Partial<AttractionFilters>) => void;
    count: number;
}) {
    const active: Array<{ label: string; onClear: () => void }> = [];
    if (filters.destinationSlug !== "All") {
        active.push({ label: filters.destinationSlug, onClear: () => setFilters({ destinationSlug: "All" }) });
    }
    if (filters.category !== "All") {
        active.push({ label: filters.category, onClear: () => setFilters({ category: "All" }) });
    }
    filters.tags.forEach((t) => {
        active.push({ label: attractionTagLabel[t], onClear: () => setFilters({ tags: filters.tags.filter((x) => x !== t) }) });
    });

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={filters.query}
                        onChange={(e) => setFilters({ query: e.target.value })}
                        placeholder="Search attractions, sites, experiences…"
                        className="w-full rounded-full border bg-card px-9 py-2 text-sm focus:border-primary focus:outline-none"
                    />
                    {filters.query && (
                        <button
                            onClick={() => setFilters({ query: "" })}
                            aria-label="Clear"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>
                <p className="text-sm text-muted-foreground">{count} attractions</p>
                <select
                    value={filters.sort}
                    onChange={(e) => setFilters({ sort: e.target.value as AttractionFilters["sort"] })}
                    className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"
                >
                    <option value="popular">Most popular</option>
                    <option value="rating">Highest rated</option>
                    <option value="price-asc">Price: low → high</option>
                    <option value="duration-asc">Shortest first</option>
                </select>
            </div>
            {active.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                    {active.map((a) => (
                        <button
                            key={a.label}
                            onClick={a.onClear}
                            className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary hover:bg-primary/15"
                        >
                            {a.label} <X className="size-3" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}