// src/routes/hotels.index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Hotel as HotelIcon, Search, X, SlidersHorizontal } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { HotelCard } from "@/components/site/Cards";
import { HotelsFilterSidebar } from "@/components/hotels/HotelsFilterSidebar";
import { Button } from "@/components/ui/button";
import {
    Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import { images } from "@/lib/data";
import { hotels } from "@/lib/hotels";
import {
    activeChips, countFacets, defaultHotelFilters, filterHotels,
    type HotelFilters,
} from "@/lib/hotel-filters";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/hotels/")({
    head: () => ({
        meta: [
            { title: "Hotels in Ethiopia — Luxury lodges, boutique stays, eco-camps | Chilimo" },
            { name: "description", content: "24 curated hotels across Ethiopia. Filter by destination, property type, stars, guest rating, amenities, and price." },
            { property: "og:title", content: "Ethiopian hotels & lodges — Chilimo" },
            { property: "og:description", content: "The best stays in Ethiopia, handpicked." },
            { property: "og:type", content: "website" },
            { name: "twitter:card", content: "summary_large_image" },
        ],
    }),
    component: HotelsCatalog,
});

const PAGE_SIZE = 9;

function HotelsCatalog() {
    const [filters, setFiltersState] = useState<HotelFilters>(defaultHotelFilters());
    const [page, setPage] = useState(1);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const setFilters = (next: Partial<HotelFilters>) => {
        setFiltersState((f) => ({ ...f, ...next }));
        setPage(1);
    };

    const counts = useMemo(() => countFacets(hotels), []);
    const filtered = useMemo(() => filterHotels(filters), [filters]);
    const chips = activeChips(filters);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const SORTS: Array<{ key: HotelFilters["sort"]; label: string }> = [
        { key: "recommended", label: "Recommended" },
        { key: "rating", label: "Guest rating" },
        { key: "price-asc", label: "Price: low → high" },
        { key: "price-desc", label: "Price: high → low" },
        { key: "stars", label: "Star rating" },
    ];

    return (
        <MarketingShell>
            <PageHero
                eyebrow="Stays"
                title="Where to sleep in Ethiopia"
                intro="24 curated hotels and lodges — filter by anything that matters."
                image={images.gondar}
            />

            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
                {/* Desktop sidebar */}
                <div className="hidden lg:block">
                    <HotelsFilterSidebar filters={filters} setFilters={setFilters} counts={counts} />
                </div>

                {/* Main */}
                <div>
                    {/* Sort tabs + search + mobile filter button */}
                    <div className="flex flex-wrap items-center gap-3 border-b pb-4">
                        <div className="relative min-w-[220px] flex-1">
                            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <input
                                value={filters.query}
                                onChange={(e) => setFilters({ query: e.target.value })}
                                placeholder="Search hotels, lodges, destinations…"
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

                        {/* Mobile filter trigger */}
                        <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="rounded-full lg:hidden">
                                    <SlidersHorizontal className="size-4" /> Filters
                                    {chips.length > 0 && (
                                        <span className="rounded-full bg-primary px-1.5 text-[0.65rem] text-primary-foreground">
                                            {chips.length}
                                        </span>
                                    )}
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="bottom" className="max-h-[90vh] overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>Filters</SheetTitle>
                                </SheetHeader>
                                <div className="mt-3">
                                    <HotelsFilterSidebar filters={filters} setFilters={setFilters} counts={counts} />
                                </div>
                                <div className="sticky bottom-0 mt-4 border-t bg-card py-3">
                                    <Button
                                        variant="gold"
                                        className="w-full rounded-full"
                                        onClick={() => setMobileFiltersOpen(false)}
                                    >
                                        Show {filtered.length} stays
                                    </Button>
                                </div>
                            </SheetContent>
                        </Sheet>

                        <p className="hidden text-sm text-muted-foreground md:block">
                            {filtered.length} {filtered.length === 1 ? "stay" : "stays"}
                        </p>
                    </div>

                    {/* Sort tabs */}
                    <div className="mt-4 flex flex-wrap items-center gap-1 border-b pb-2">
                        {SORTS.map((s) => {
                            const on = filters.sort === s.key;
                            return (
                                <button
                                    key={s.key}
                                    onClick={() => setFilters({ sort: s.key })}
                                    className={cn(
                                        "rounded-full px-3 py-1.5 text-xs font-bold transition",
                                        on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary",
                                    )}
                                >
                                    {s.label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active chips */}
                    {chips.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            {chips.map((c) => (
                                <button
                                    key={c.key}
                                    onClick={() => setFilters(c.onClear())}
                                    className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary hover:bg-primary/15"
                                >
                                    {c.label} <X className="size-3" />
                                </button>
                            ))}
                            <button
                                onClick={() => setFiltersState(defaultHotelFilters())}
                                className="text-xs font-bold text-muted-foreground hover:text-foreground"
                            >
                                Clear all
                            </button>
                        </div>
                    )}

                    {/* Result count line (mobile) */}
                    <p className="mt-4 text-sm text-muted-foreground md:hidden">
                        {filtered.length} {filtered.length === 1 ? "stay" : "stays"}
                    </p>

                    {/* Grid */}
                    {pageItems.length === 0 ? (
                        <div className="mt-8 rounded-3xl border border-dashed p-16 text-center text-muted-foreground">
                            <HotelIcon className="mx-auto size-10 text-muted-foreground/40" />
                            <p className="mt-3 font-display text-xl text-foreground">No stays match your filters</p>
                            <p className="mt-1 text-sm">Try clearing a filter or widening your price range.</p>
                            <Button
                                variant="gold"
                                className="mt-4 rounded-full"
                                onClick={() => setFiltersState(defaultHotelFilters())}
                            >
                                Clear all filters
                            </Button>
                        </div>
                    ) : (
                        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {pageItems.map((h) => <HotelCard key={h.slug} h={h} />)}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <nav className="mt-10 flex items-center justify-center gap-1" aria-label="Pagination">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="rounded-full border bg-card px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-primary"
                            >
                                Prev
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                                <button
                                    key={n}
                                    onClick={() => setPage(n)}
                                    aria-current={n === page ? "page" : undefined}
                                    className={cn(
                                        "grid size-9 place-items-center rounded-full border text-sm font-bold",
                                        n === page ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
                                    )}
                                >
                                    {n}
                                </button>
                            ))}
                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="rounded-full border bg-card px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-primary"
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </div>
            </div>
        </MarketingShell>
    );
}










// // src/routes/hotels.index.tsx
// import { createFileRoute } from "@tanstack/react-router";
// import { useMemo, useState } from "react";
// import { Hotel as HotelIcon, Search, X } from "lucide-react";
// import { MarketingShell, PageHero } from "@/components/site/Shell";
// import { HotelCard } from "@/components/site/Cards";
// import { Button } from "@/components/ui/button";
// import { Slider } from "@/components/ui/slider";
// import { destinations, images } from "@/lib/data";
// import { hotels, hotelCategoryLabel, type HotelCategory } from "@/lib/hotels";
// import { cn } from "@/lib/utils";

// export const Route = createFileRoute("/hotels/")({
//     head: () => ({
//         meta: [
//             { title: "Hotels in Ethiopia — Luxury lodges, boutique stays, eco-camps | Chilimo" },
//             { name: "description", content: "24 curated hotels across Ethiopia — Sheraton Addis, Limalimo Lodge, Kuriftu Resort, Maribela, and more. Filter by destination, category, price." },
//             { property: "og:title", content: "Ethiopian hotels & lodges — Chilimo" },
//             { property: "og:description", content: "The best stays in Ethiopia, handpicked." },
//             { property: "og:type", content: "website" },
//             { name: "twitter:card", content: "summary_large_image" },
//         ],
//     }),
//     component: HotelsCatalog,
// });

// const PAGE_SIZE = 9;

// const CATEGORIES: (HotelCategory | "All")[] = ["All", "luxury", "boutique", "eco-lodge", "city-hotel", "resort", "guesthouse"];

// function HotelsCatalog() {
//     const [category, setCategory] = useState<HotelCategory | "All">("All");
//     const [dest, setDest] = useState("All");
//     const [maxPrice, setMaxPrice] = useState(500);
//     const [minStars, setMinStars] = useState(3);
//     const [sort, setSort] = useState<"recommended" | "price-asc" | "price-desc" | "rating">("recommended");
//     const [q, setQ] = useState("");
//     const [page, setPage] = useState(1);

//     const filtered = useMemo(() => {
//         const query = q.toLowerCase();
//         return hotels
//             .filter((h) =>
//                 (category === "All" || h.category === category) &&
//                 (dest === "All" || h.destinationSlug === dest) &&
//                 h.priceFromUSD <= maxPrice &&
//                 h.starRating >= minStars &&
//                 (!query || `${h.name} ${h.tagline} ${h.destinationSlug}`.toLowerCase().includes(query)),
//             )
//             .sort((a, b) => {
//                 if (sort === "price-asc") return a.priceFromUSD - b.priceFromUSD;
//                 if (sort === "price-desc") return b.priceFromUSD - a.priceFromUSD;
//                 if (sort === "rating") return b.rating - a.rating;
//                 return b.reviewCount - a.reviewCount;
//             });
//     }, [category, dest, maxPrice, minStars, sort, q]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
//     const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
//     const resetPage = () => setPage(1);

//     return (
//         <MarketingShell>
//             <PageHero
//                 eyebrow="Stays"
//                 title="Where to sleep in Ethiopia"
//                 intro="24 curated hotels and lodges — from the Sheraton in Addis to a stone cottage on the Simien escarpment."
//                 image={images.gondar}
//             />

//             <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
//                 {/* Sidebar filters */}
//                 <aside className="space-y-7 rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
//                     <div className="flex items-center justify-between">
//                         <p className="flex items-center gap-2 font-display text-lg">
//                             <HotelIcon className="size-4 text-primary" /> Filters
//                         </p>
//                         <button
//                             onClick={() => {
//                                 setCategory("All"); setDest("All"); setMaxPrice(500); setMinStars(3); setQ("");
//                                 resetPage();
//                             }}
//                             className="text-xs font-bold text-muted-foreground hover:text-foreground"
//                         >
//                             Reset
//                         </button>
//                     </div>

//                     {/* Destination */}
//                     <div>
//                         <p className="eyebrow mb-2">Destination</p>
//                         <select
//                             value={dest}
//                             onChange={(e) => { setDest(e.target.value); resetPage(); }}
//                             className="w-full rounded-xl border bg-background px-3 py-2 text-sm"
//                         >
//                             <option value="All">All destinations</option>
//                             {destinations.map((d) => (
//                                 <option key={d.slug} value={d.slug}>{d.name}</option>
//                             ))}
//                         </select>
//                     </div>

//                     {/* Category */}
//                     <div>
//                         <p className="eyebrow mb-2">Category</p>
//                         <ul className="space-y-1">
//                             {CATEGORIES.map((c) => {
//                                 const count = c === "All" ? hotels.length : hotels.filter((h) => h.category === c).length;
//                                 return (
//                                     <li key={c}>
//                                         <button
//                                             onClick={() => { setCategory(c); resetPage(); }}
//                                             className={cn(
//                                                 "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-secondary/60",
//                                                 category === c && "bg-secondary text-foreground",
//                                             )}
//                                         >
//                                             <span>{c === "All" ? "All" : hotelCategoryLabel[c]}</span>
//                                             <span className="text-xs text-muted-foreground">{count}</span>
//                                         </button>
//                                     </li>
//                                 );
//                             })}
//                         </ul>
//                     </div>

//                     {/* Price */}
//                     <div>
//                         <p className="eyebrow mb-2">Max price · ${maxPrice} / night</p>
//                         <Slider
//                             min={50} max={500} step={25}
//                             value={[maxPrice]}
//                             onValueChange={(v) => { setMaxPrice(v[0]!); resetPage(); }}
//                         />
//                     </div>

//                     {/* Stars */}
//                     <div>
//                         <p className="eyebrow mb-2">Minimum stars · {minStars}★</p>
//                         <Slider
//                             min={3} max={5} step={1}
//                             value={[minStars]}
//                             onValueChange={(v) => { setMinStars(v[0]!); resetPage(); }}
//                         />
//                     </div>
//                 </aside>

//                 {/* Main */}
//                 <div>
//                     {/* Top bar */}
//                     <div className="flex flex-wrap items-center gap-3">
//                         <div className="relative min-w-[220px] flex-1">
//                             <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
//                             <input
//                                 value={q}
//                                 onChange={(e) => { setQ(e.target.value); resetPage(); }}
//                                 placeholder="Search hotels, lodges, destinations…"
//                                 className="w-full rounded-full border bg-card px-9 py-2 text-sm focus:border-primary focus:outline-none"
//                             />
//                             {q && (
//                                 <button
//                                     onClick={() => { setQ(""); resetPage(); }}
//                                     aria-label="Clear"
//                                     className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
//                                 >
//                                     <X className="size-3.5" />
//                                 </button>
//                             )}
//                         </div>
//                         <p className="text-sm text-muted-foreground">{filtered.length} stays</p>
//                         <select
//                             value={sort}
//                             onChange={(e) => setSort(e.target.value as typeof sort)}
//                             className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"
//                         >
//                             <option value="recommended">Recommended</option>
//                             <option value="rating">Highest rated</option>
//                             <option value="price-asc">Price: low → high</option>
//                             <option value="price-desc">Price: high → low</option>
//                         </select>
//                     </div>

//                     {/* Grid */}
//                     {pageItems.length === 0 ? (
//                         <div className="mt-8 rounded-3xl border border-dashed p-16 text-center text-muted-foreground">
//                             <HotelIcon className="mx-auto size-10 text-muted-foreground/40" />
//                             <p className="mt-3 font-display text-xl text-foreground">No stays match your filters</p>
//                             <p className="mt-1 text-sm">Try widening your price range or clearing the search.</p>
//                         </div>
//                     ) : (
//                         <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
//                             {pageItems.map((h) => <HotelCard key={h.slug} h={h} />)}
//                         </div>
//                     )}

//                     {/* Pagination */}
//                     {totalPages > 1 && (
//                         <nav className="mt-10 flex items-center justify-center gap-1" aria-label="Pagination">
//                             <button
//                                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                                 disabled={page === 1}
//                                 className="rounded-full border bg-card px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-primary"
//                             >
//                                 Prev
//                             </button>
//                             {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
//                                 <button
//                                     key={n}
//                                     onClick={() => setPage(n)}
//                                     aria-current={n === page ? "page" : undefined}
//                                     className={cn(
//                                         "grid size-9 place-items-center rounded-full border text-sm font-bold",
//                                         n === page ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
//                                     )}
//                                 >
//                                     {n}
//                                 </button>
//                             ))}
//                             <button
//                                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//                                 disabled={page === totalPages}
//                                 className="rounded-full border bg-card px-3 py-1.5 text-xs font-bold disabled:opacity-40 hover:border-primary"
//                             >
//                                 Next
//                             </button>
//                         </nav>
//                     )}
//                 </div>
//             </div>
//         </MarketingShell>
//     );
// }