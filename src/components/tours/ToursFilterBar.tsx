// src/components/tours/ToursFilterBar.tsx
import { LayoutGrid, List, Search, X } from "lucide-react";
import type { SortKey, TourFilters } from "@/lib/tour-filters";
import { cn } from "@/lib/utils";

const SORTS: Array<{ key: SortKey; label: string }> = [
    { key: "popular", label: "Most popular" },
    { key: "rating", label: "Highest rated" },
    { key: "price-asc", label: "Price: low → high" },
    { key: "price-desc", label: "Price: high → low" },
    { key: "days-asc", label: "Duration: short → long" },
    { key: "days-desc", label: "Duration: long → short" },
];

export function ToursFilterBar({
    filters, setFilters, count, view, setView,
}: {
    filters: TourFilters;
    setFilters: (next: Partial<TourFilters>) => void;
    count: number;
    view: "grid" | "list";
    setView: (v: "grid" | "list") => void;
}) {
    const active: Array<{ label: string; onClear: () => void }> = [];
    if (filters.type !== "All") active.push({ label: filters.type, onClear: () => setFilters({ type: "All" }) });
    if (filters.dest !== "All") active.push({ label: filters.dest, onClear: () => setFilters({ dest: "All" }) });
    if (filters.difficulty !== "All") active.push({ label: filters.difficulty, onClear: () => setFilters({ difficulty: "All" }) });
    if (filters.dealsOnly) active.push({ label: "Deals only", onClear: () => setFilters({ dealsOnly: false }) });
    if (filters.freeCancelOnly) active.push({ label: "Free cancellation", onClear: () => setFilters({ freeCancelOnly: false }) });

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[220px]">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={filters.query}
                        onChange={(e) => setFilters({ query: e.target.value })}
                        placeholder="Search tours, destinations, keywords…"
                        className="w-full rounded-full border bg-card px-9 py-2 text-sm focus:border-primary focus:outline-none"
                    />
                    {filters.query && (
                        <button onClick={() => setFilters({ query: "" })} aria-label="Clear search"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground">
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>
                <p className="text-sm text-muted-foreground">{count} journey{count === 1 ? "" : "s"}</p>
                <select
                    value={filters.sort}
                    onChange={(e) => setFilters({ sort: e.target.value as SortKey })}
                    className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"
                >
                    {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </select>
                <div className="flex gap-1 rounded-full border bg-card p-1">
                    <button aria-label="Grid" onClick={() => setView("grid")} className={cn("rounded-full p-1.5", view === "grid" && "bg-muted")}><LayoutGrid className="size-4" /></button>
                    <button aria-label="List" onClick={() => setView("list")} className={cn("rounded-full p-1.5", view === "list" && "bg-muted")}><List className="size-4" /></button>
                </div>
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
                    <button onClick={() => setFilters({
                        type: "All", dest: "All", difficulty: "All", dealsOnly: false, freeCancelOnly: false,
                    })} className="text-xs font-bold text-muted-foreground hover:text-foreground">Clear all</button>
                </div>
            )}
        </div>
    );
}