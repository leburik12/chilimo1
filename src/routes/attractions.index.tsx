// src/routes/attractions.index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Compass } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { AttractionCard } from "@/components/site/Cards";
import {
    AttractionsFilterSidebar,
    type AttractionFilters,
} from "@/components/attractions/AttractionsFilterSidebar";
import { AttractionsFilterBar } from "@/components/attractions/AttractionsFilterBar";
import { images } from "@/lib/data";
import { attractions } from "@/lib/attractions";

export const Route = createFileRoute("/attractions/")({
    validateSearch: (search: Record<string, unknown>): { destinationSlug?: string } => ({
        destinationSlug:
            typeof search.destinationSlug === "string"
                ? search.destinationSlug
                : undefined,
    }),
    head: () => ({
        meta: [
            { title: "Things to do in Ethiopia — Attractions & experiences | Chilimo" },
            {
                name: "description",
                content:
                    "Museums, churches, monuments, markets and experiences across every region of Ethiopia. Browse, filter and book.",
            },
            { property: "og:title", content: "Ethiopia attractions & experiences — Chilimo" },
            { property: "og:description", content: "58 curated things to do across 13 destinations." },
            { property: "og:type", content: "website" },
            { name: "twitter:card", content: "summary_large_image" },
        ],
    }),
    component: AttractionsCatalog,
});

const PAGE_SIZE = 12;

function AttractionsCatalog() {
    const { destinationSlug } = Route.useSearch();
    const [filters, setFiltersState] = useState<AttractionFilters>({
        destinationSlug: destinationSlug ?? "All",
        category: "All",
        tags: [],
        maxPrice: 60,
        minRating: 0,
        sort: "popular",
        query: "",
    });
    const [page, setPage] = useState(1);

    const setFilters = (next: Partial<AttractionFilters>) => {
        setFiltersState((f) => ({ ...f, ...next }));
        setPage(1);
    };

    const counts = useMemo(() => {
        const byCategory: Record<string, number> = {};
        attractions.forEach((a) => {
            byCategory[a.category] = (byCategory[a.category] ?? 0) + 1;
        });
        return { total: attractions.length, byCategory };
    }, []);

    const filtered = useMemo(() => {
        const q = filters.query.toLowerCase();
        return attractions
            .filter(
                (a) =>
                    (filters.destinationSlug === "All" ||
                        a.destinationSlug === filters.destinationSlug) &&
                    (filters.category === "All" || a.category === filters.category) &&
                    filters.tags.every((t) => a.tags.includes(t)) &&
                    a.priceUSD <= filters.maxPrice &&
                    a.rating >= filters.minRating &&
                    (!q ||
                        `${a.name} ${a.description} ${a.highlights.join(" ")}`
                            .toLowerCase()
                            .includes(q)),
            )
            .sort((x, y) => {
                switch (filters.sort) {
                    case "rating":
                        return y.rating - x.rating;
                    case "price-asc":
                        return x.priceUSD - y.priceUSD;
                    case "duration-asc":
                        return x.durationMinutes - y.durationMinutes;
                    case "popular":
                    default:
                        return y.reviewCount - x.reviewCount;
                }
            });
    }, [filters]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <MarketingShell>
            <PageHero
                eyebrow="Things to do"
                title="Every attraction, every experience"
                intro="From Lucy's fossil cast to Erta Ale's lava lake — 58 things to do across 13 regions and cities."
                image={images.lalibela}
            />
            <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
                <AttractionsFilterSidebar
                    filters={filters}
                    setFilters={setFilters}
                    counts={counts}
                />
                <div>
                    <AttractionsFilterBar
                        filters={filters}
                        setFilters={setFilters}
                        count={filtered.length}
                    />
                    {pageItems.length === 0 ? (
                        <div className="mt-8 rounded-3xl border border-dashed p-16 text-center text-muted-foreground">
                            <Compass className="mx-auto size-10 text-muted-foreground/40" />
                            <p className="mt-3 font-display text-xl text-foreground">
                                No attractions match
                            </p>
                            <p className="mt-1 text-sm">
                                Try widening your filters or clearing the search.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {pageItems.map((a) => (
                                <AttractionCard key={a.slug} a={a} />
                            ))}
                        </div>
                    )}
                    {totalPages > 1 && (
                        <nav
                            className="mt-10 flex items-center justify-center gap-1"
                            aria-label="Pagination"
                        >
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
                                    className={`grid size-9 place-items-center rounded-full border text-sm font-bold ${n === page
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "bg-card hover:border-primary"
                                        }`}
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
                    <p className="mt-6 text-center text-xs text-muted-foreground">
                        Looking for a multi-day journey?{" "}
                        <Link to="/tours" className="font-bold text-primary">
                            Browse tours →
                        </Link>
                    </p>
                </div>
            </div>
        </MarketingShell>
    );
}









// // src/routes/attractions.index.tsx
// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMemo, useState } from "react";
// import { Compass } from "lucide-react";
// import { MarketingShell, PageHero } from "@/components/site/Shell";
// import { AttractionCard } from "@/components/site/Cards";
// import { AttractionsFilterSidebar, type AttractionFilters } from "@/components/attractions/AttractionsFilterSidebar";
// import { AttractionsFilterBar } from "@/components/attractions/AttractionsFilterBar";
// import { images } from "@/lib/data";
// import { attractions, type AttractionCategory } from "@/lib/attractions";

// export const Route = createFileRoute("/attractions/")({
//     head: () => ({
//         meta: [
//             { title: "Things to do in Ethiopia — Attractions & experiences | Chilimo" },
//             { name: "description", content: "Museums, churches, monuments, markets and experiences across every region of Ethiopia. Browse, filter and book." },
//             { property: "og:title", content: "Ethiopia attractions & experiences — Chilimo" },
//             { property: "og:description", content: "58 curated things to do across 13 destinations." },
//             { property: "og:type", content: "website" },
//             { name: "twitter:card", content: "summary_large_image" },
//         ],
//     }),
//     component: AttractionsCatalog,
// });

// const PAGE_SIZE = 12;

// function AttractionsCatalog() {
//     const [filters, setFiltersState] = useState<AttractionFilters>({
//         destinationSlug: "All",
//         category: "All",
//         tags: [],
//         maxPrice: 60,
//         minRating: 0,
//         sort: "popular",
//         query: "",
//     });
//     const [page, setPage] = useState(1);

//     const setFilters = (next: Partial<AttractionFilters>) => {
//         setFiltersState((f) => ({ ...f, ...next }));
//         setPage(1);
//     };

//     const counts = useMemo(() => {
//         const byCategory: Record<string, number> = {};
//         attractions.forEach((a) => {
//             byCategory[a.category] = (byCategory[a.category] ?? 0) + 1;
//         });
//         return { total: attractions.length, byCategory };
//     }, []);

//     const filtered = useMemo(() => {
//         const q = filters.query.toLowerCase();
//         return attractions
//             .filter((a) =>
//                 (filters.destinationSlug === "All" || a.destinationSlug === filters.destinationSlug) &&
//                 (filters.category === "All" || a.category === filters.category) &&
//                 filters.tags.every((t) => a.tags.includes(t)) &&
//                 a.priceUSD <= filters.maxPrice &&
//                 a.rating >= filters.minRating &&
//                 (!q || `${a.name} ${a.description} ${a.highlights.join(" ")}`.toLowerCase().includes(q)),
//             )
//             .sort((x, y) => {
//                 switch (filters.sort) {
//                     case "rating": return y.rating - x.rating;
//                     case "price-asc": return x.priceUSD - y.priceUSD;
//                     case "duration-asc": return x.durationMinutes - y.durationMinutes;
//                     case "popular":
//                     default: return y.reviewCount - x.reviewCount;
//                 }
//             });
//     }, [filters]);

//     const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
//     const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

//     return (
//         <MarketingShell>
//             <PageHero
//                 eyebrow="Things to do"
//                 title="Every attraction, every experience"
//                 intro="From Lucy's fossil cast to Erta Ale's lava lake — 58 things to do across 13 regions and cities."
//                 image={images.lalibela}
//             />
//             <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
//                 <AttractionsFilterSidebar filters={filters} setFilters={setFilters} counts={counts} />
//                 <div>
//                     <AttractionsFilterBar filters={filters} setFilters={setFilters} count={filtered.length} />
//                     {pageItems.length === 0 ? (
//                         <div className="mt-8 rounded-3xl border border-dashed p-16 text-center text-muted-foreground">
//                             <Compass className="mx-auto size-10 text-muted-foreground/40" />
//                             <p className="mt-3 font-display text-xl text-foreground">No attractions match</p>
//                             <p className="mt-1 text-sm">Try widening your filters or clearing the search.</p>
//                         </div>
//                     ) : (
//                         <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
//                             {pageItems.map((a) => (
//                                 <AttractionCard key={a.slug} a={a} />
//                             ))}
//                         </div>
//                     )}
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
//                                     className={`grid size-9 place-items-center rounded-full border text-sm font-bold ${n === page ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`}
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
//                     <p className="mt-6 text-center text-xs text-muted-foreground">
//                         Looking for a multi-day journey? <Link to="/tours" className="font-bold text-primary">Browse tours →</Link>
//                     </p>
//                 </div>
//             </div>
//         </MarketingShell>
//     );
// }

// // Keep type import used to satisfy TS strict
// export type { AttractionCategory };