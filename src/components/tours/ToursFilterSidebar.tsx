// src/components/tours/ToursFilterSidebar.tsx
import { Filter, RotateCcw, Zap, ShieldCheck } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { destinations, tours } from "@/lib/data";
import { countsByType, type TourFilters } from "@/lib/tour-filters";
import { cn } from "@/lib/utils";

export function ToursFilterSidebar({
    filters, setFilters,
}: { filters: TourFilters; setFilters: (next: Partial<TourFilters>) => void }) {
    const typeCounts = countsByType(tours);
    const reset = () => setFilters({
        type: "All", dest: "All", difficulty: "All",
        maxPrice: 8000, maxDays: 14, dealsOnly: false, freeCancelOnly: false,
    });
    return (
        <aside className="space-y-7 rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-display text-lg"><Filter className="size-4 text-primary" /> Filters</p>
                <button onClick={reset} className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground">
                    <RotateCcw className="size-3" /> Reset
                </button>
            </div>

            {/* Type with counts */}
            <div>
                <p className="eyebrow mb-3">Tour type</p>
                <ul className="space-y-1">
                    <li>
                        <button
                            onClick={() => setFilters({ type: "All" })}
                            className={cn("flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-secondary/60",
                                filters.type === "All" && "bg-secondary text-foreground")}
                        >
                            <span>All types</span>
                            <span className="text-xs text-muted-foreground">{tours.length}</span>
                        </button>
                    </li>
                    {typeCounts.map(({ type, count }) => (
                        <li key={type}>
                            <button
                                onClick={() => setFilters({ type })}
                                className={cn("flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-secondary/60",
                                    filters.type === type && "bg-secondary text-foreground")}
                            >
                                <span>{type}</span>
                                <span className="text-xs text-muted-foreground">{count}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Price */}
            <div>
                <p className="eyebrow mb-2">Max price · ${filters.maxPrice.toLocaleString()}</p>
                <Slider min={1500} max={8000} step={250} value={[filters.maxPrice]} onValueChange={(v) => setFilters({ maxPrice: v[0]! })} />
            </div>

            {/* Days */}
            <div>
                <p className="eyebrow mb-2">Max duration · {filters.maxDays} days</p>
                <Slider min={3} max={14} step={1} value={[filters.maxDays]} onValueChange={(v) => setFilters({ maxDays: v[0]! })} />
            </div>

            {/* Destination */}
            <div>
                <p className="eyebrow mb-2">Destination</p>
                <select
                    value={filters.dest}
                    onChange={(e) => setFilters({ dest: e.target.value })}
                    className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
                >
                    <option value="All">Anywhere</option>
                    {destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
                </select>
            </div>

            {/* Difficulty */}
            <div>
                <p className="eyebrow mb-2">Difficulty</p>
                <select
                    value={filters.difficulty}
                    onChange={(e) => setFilters({ difficulty: e.target.value })}
                    className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
                >
                    {["All", "Easy", "Moderate", "Challenging"].map((x) => <option key={x}>{x}</option>)}
                </select>
            </div>

            {/* Toggles */}
            <div className="space-y-2 border-t pt-4">
                <Toggle
                    on={filters.dealsOnly}
                    onClick={() => setFilters({ dealsOnly: !filters.dealsOnly })}
                    icon={Zap}
                    label="Deals only"
                    hint="Best value + top rated"
                />
                <Toggle
                    on={filters.freeCancelOnly}
                    onClick={() => setFilters({ freeCancelOnly: !filters.freeCancelOnly })}
                    icon={ShieldCheck}
                    label="Free cancellation"
                    hint="Full refund 60 days out"
                />
            </div>
        </aside>
    );
}

function Toggle({ on, onClick, icon: Icon, label, hint }: { on: boolean; onClick: () => void; icon: typeof Zap; label: string; hint: string }) {
    return (
        <button onClick={onClick} className="flex w-full items-start justify-between gap-3 rounded-xl border bg-background/60 p-3 text-left hover:border-primary">
            <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold"><Icon className="size-4 text-primary" />{label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
            </div>
            <span className={cn("mt-1 relative h-5 w-9 shrink-0 rounded-full transition", on ? "bg-primary" : "bg-muted")}>
                <span className={cn("absolute top-0.5 size-4 rounded-full bg-card transition-all", on ? "left-4" : "left-0.5")} />
            </span>
        </button>
    );
}