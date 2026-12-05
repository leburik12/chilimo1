// src/components/hotels/HotelsFilterSidebar.tsx
import { useState } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import { destinations } from "@/lib/data";
import {
    amenityLabel, hotelCategoryLabel,
    type HotelAmenity, type HotelCategory,
} from "@/lib/hotels";
import { defaultHotelFilters, type HotelFilters, type FacetCounts } from "@/lib/hotel-filters";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

const ALL_CATEGORIES: HotelCategory[] = ["luxury", "boutique", "eco-lodge", "city-hotel", "resort", "guesthouse"];
const ALL_STARS = [5, 4, 3];
const ALL_AMENITIES: HotelAmenity[] = [
    "wifi", "pool", "spa", "restaurant", "bar", "gym",
    "airport-transfer", "breakfast", "family-rooms",
    "view", "fireplace", "garden",
];

export function HotelsFilterSidebar({
    filters, setFilters, counts,
}: {
    filters: HotelFilters;
    setFilters: (next: Partial<HotelFilters>) => void;
    counts: FacetCounts;
}) {
    const reset = () => setFilters(defaultHotelFilters());

    return (
        <aside className="space-y-3 rounded-3xl border bg-card p-5 shadow-soft lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center justify-between border-b pb-3">
                <p className="flex items-center gap-2 font-display text-lg">
                    <SlidersHorizontal className="size-4 text-primary" /> Filters
                </p>
                <button
                    onClick={reset}
                    className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
                >
                    <RotateCcw className="size-3" /> Reset
                </button>
            </div>

            <Section title="Destination" defaultOpen>
                <select
                    value={filters.destinationSlug}
                    onChange={(e) => setFilters({ destinationSlug: e.target.value })}
                    className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
                >
                    <option value="All">Anywhere in Ethiopia</option>
                    {destinations.map((d) => (
                        <option key={d.slug} value={d.slug}>{d.name}</option>
                    ))}
                </select>
            </Section>

            <Section title="Property type" defaultOpen>
                <div className="space-y-1">
                    {ALL_CATEGORIES.map((c) => {
                        const n = counts.categories[c] ?? 0;
                        const on = filters.categories.includes(c);
                        return (
                            <CheckRow
                                key={c}
                                label={hotelCategoryLabel[c]}
                                count={n}
                                checked={on}
                                onChange={() => {
                                    setFilters({
                                        categories: on
                                            ? filters.categories.filter((x) => x !== c)
                                            : [...filters.categories, c],
                                    });
                                }}
                            />
                        );
                    })}
                </div>
            </Section>

            <Section title="Star rating" defaultOpen>
                <div className="space-y-1">
                    {ALL_STARS.map((s) => {
                        const n = counts.stars[s] ?? 0;
                        const on = filters.stars.includes(s);
                        return (
                            <CheckRow
                                key={s}
                                label={"★".repeat(s)}
                                count={n}
                                checked={on}
                                onChange={() => {
                                    setFilters({
                                        stars: on
                                            ? filters.stars.filter((x) => x !== s)
                                            : [...filters.stars, s],
                                    });
                                }}
                            />
                        );
                    })}
                </div>
            </Section>

            <Section title="Guest rating" defaultOpen>
                <div className="space-y-1">
                    {(["9+", "8+", "7+"] as const).map((band) => {
                        const n = counts.guestRating[band] ?? 0;
                        const on = filters.guestRating === band;
                        return (
                            <RadioRow
                                key={band}
                                label={`${band === "9+" ? "Exceptional" : band === "8+" ? "Very good" : "Good"} · ${band}`}
                                count={n}
                                checked={on}
                                onChange={() => setFilters({ guestRating: on ? "any" : band })}
                            />
                        );
                    })}
                </div>
            </Section>

            <Section title="Price per night">
                <PriceRange
                    min={filters.minPrice}
                    max={filters.maxPrice}
                    histogram={counts.priceHistogram}
                    onChange={(min, max) => setFilters({ minPrice: min, maxPrice: max })}
                />
            </Section>

            <Section title="Amenities">
                <div className="flex flex-wrap gap-1.5">
                    {ALL_AMENITIES.map((a) => {
                        const on = filters.amenities.includes(a);
                        const n = counts.amenities[a] ?? 0;
                        if (n === 0) return null;
                        return (
                            <button
                                key={a}
                                onClick={() => {
                                    setFilters({
                                        amenities: on
                                            ? filters.amenities.filter((x) => x !== a)
                                            : [...filters.amenities, a],
                                    });
                                }}
                                className={cn(
                                    "rounded-full border px-2.5 py-1 text-xs font-semibold transition",
                                    on
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "bg-background hover:border-primary",
                                )}
                            >
                                {amenityLabel[a]} <span className="opacity-60">{n}</span>
                            </button>
                        );
                    })}
                </div>
            </Section>

            <Section title="Extras">
                <div className="space-y-1">
                    <CheckRow
                        label="Free cancellation"
                        count={counts.freeCancellation}
                        checked={filters.freeCancellation}
                        onChange={() => setFilters({ freeCancellation: !filters.freeCancellation })}
                    />
                    <CheckRow
                        label="Breakfast included"
                        count={counts.breakfastIncluded}
                        checked={filters.breakfastIncluded}
                        onChange={() => setFilters({ breakfastIncluded: !filters.breakfastIncluded })}
                    />
                    <CheckRow
                        label="Deals only"
                        count={counts.deals}
                        checked={filters.dealsOnly}
                        onChange={() => setFilters({ dealsOnly: !filters.dealsOnly })}
                    />
                </div>
            </Section>
        </aside>
    );
}

/* ─── Section ─── */
function Section({
    title, defaultOpen = false, children,
}: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="border-b pb-2 last:border-b-0 last:pb-0">
            <button
                onClick={() => setOpen((v) => !v)}
                className="flex w-full items-center justify-between py-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground"
                aria-expanded={open}
            >
                {title}
                <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
            </button>
            {open && <div className="pt-1">{children}</div>}
        </div>
    );
}

/* ─── CheckRow ─── */
function CheckRow({
    label, count, checked, onChange,
}: { label: string; count: number; checked: boolean; onChange: () => void }) {
    return (
        <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-secondary/50">
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                className="size-3.5 rounded accent-primary"
            />
            <span className="flex-1 text-sm font-medium">{label}</span>
            <span className="text-xs text-muted-foreground">{count}</span>
        </label>
    );
}

/* ─── RadioRow ─── */
function RadioRow({
    label, count, checked, onChange,
}: { label: string; count: number; checked: boolean; onChange: () => void }) {
    return (
        <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-secondary/50">
            <input
                type="radio"
                checked={checked}
                onChange={onChange}
                className="size-3.5 accent-primary"
            />
            <span className="flex-1 text-sm font-medium">{label}</span>
            <span className="text-xs text-muted-foreground">{count}</span>
        </label>
    );
}

/* ─── Price range with histogram ─── */
function PriceRange({
    min, max, histogram, onChange,
}: { min: number; max: number; histogram: number[]; onChange: (min: number, max: number) => void }) {
    const peak = Math.max(1, ...histogram);
    const step = (500 - 50) / histogram.length;
    return (
        <div>
            <div className="flex items-end gap-0.5 px-1">
                {histogram.map((v, i) => (
                    <div
                        key={i}
                        className="flex-1 rounded-t bg-primary/20"
                        style={{ height: `${Math.max(4, (v / peak) * 40)}px` }}
                    />
                ))}
            </div>
            <div className="mt-3">
                <Slider
                    min={50}
                    max={500}
                    step={25}
                    value={[min, max]}
                    onValueChange={(v) => onChange(v[0]!, v[1]!)}
                />
            </div>
            <div className="mt-2 flex justify-between text-xs font-semibold text-muted-foreground">
                <span>${min}</span>
                <span>${max}{max === 500 ? "+" : ""}</span>
            </div>
        </div>
    );
}