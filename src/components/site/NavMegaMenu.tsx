// src/components/site/NavMegaMenu.tsx
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { destinations } from "@/lib/data";
import { attractions, attractionCategoryLabel } from "@/lib/attractions";
import { hotels, hotelCategoryLabel } from "@/lib/hotels";

type MegaMenuKind = "destinations" | "attractions" | "tours" | "hotels";

export function NavMegaMenu({ kind }: { kind: MegaMenuKind }) {
    if (kind === "destinations") return <DestinationsMega />;
    if (kind === "attractions") return <AttractionsMega />;
    if (kind === "hotels") return <HotelsMega />;
    return <ToursMega />;
}

/* ─── Destinations mega ─── */
function DestinationsMega() {
    const cities = destinations.filter((d) => d.type === "city");
    const regions = destinations.filter((d) => d.type === "region");
    return (
        <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
            <Column heading="Cities">
                {cities.map((d) => (
                    <MegaLink
                        key={d.slug}
                        to="/destinations/$slug"
                        params={{ slug: d.slug }}
                        title={d.name}
                        subtitle={d.region}
                        image={d.image}
                    />
                ))}
            </Column>
            <Column heading="Regions">
                {regions.map((d) => (
                    <MegaLink
                        key={d.slug}
                        to="/destinations/$slug"
                        params={{ slug: d.slug }}
                        title={d.name}
                        subtitle={d.category}
                        image={d.image}
                    />
                ))}
            </Column>
            <div className="rounded-2xl bg-secondary/60 p-5">
                <p className="eyebrow">Explore Ethiopia</p>
                <p className="mt-2 font-display text-lg">From 125m below sea level to 4,550m above</p>
                <p className="mt-2 text-sm text-muted-foreground">
                    14 destinations across 8 regions. Every UNESCO site in the country.
                </p>
                <Link
                    to="/destinations"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                    All destinations <ArrowRight className="size-4" />
                </Link>
                <Link
                    to="/map"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                    Open map explorer <ArrowRight className="size-4" />
                </Link>
            </div>
        </div>
    );
}

/* ─── Attractions mega ─── */
function AttractionsMega() {
    const categoryCounts = attractions.reduce<Record<string, number>>((acc, a) => {
        acc[a.category] = (acc[a.category] ?? 0) + 1;
        return acc;
    }, {});
    const topCategories = Object.entries(categoryCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 6);
    const mustSee = attractions.filter((a) => a.tags.includes("must-see")).slice(0, 4);

    return (
        <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
            <Column heading="By category">
                {topCategories.map(([cat, count]) => (
                    <Link
                        key={cat}
                        to="/attractions"
                        className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
                    >
                        <span>
                            {attractionCategoryLabel[cat as keyof typeof attractionCategoryLabel]}
                        </span>
                        <span className="text-xs text-muted-foreground">{count}</span>
                    </Link>
                ))}
            </Column>
            <Column heading="Must-see">
                {mustSee.map((a) => (
                    <MegaLink
                        key={a.slug}
                        to="/attractions/$slug"
                        params={{ slug: a.slug }}
                        title={a.name}
                        subtitle={`${a.rating}★ · ${a.priceUSD === 0 ? "Free" : `$${a.priceUSD}`}`}
                        image={a.image.startsWith("local:") ? undefined : a.image}
                    />
                ))}
            </Column>
            <div className="rounded-2xl bg-secondary/60 p-5">
                <p className="eyebrow">58 experiences</p>
                <p className="mt-2 font-display text-lg">Book any attraction on its own</p>
                <p className="mt-2 text-sm text-muted-foreground">
                    Museums, churches, monuments, markets, and experiences — all individually bookable.
                </p>
                <Link
                    to="/attractions"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                    Browse all 58 <ArrowRight className="size-4" />
                </Link>
            </div>
        </div>
    );
}

/* ─── Tours mega ─── */
function ToursMega() {
    const types = ["Cultural & Heritage", "Festival", "Adventure", "Trekking", "Cultural"] as const;
    const difficulties = ["Easy", "Moderate", "Challenging"] as const;

    return (
        <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
            <Column heading="By type">
                {types.map((t) => (
                    <Link
                        key={t}
                        to="/tours"
                        className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
                    >
                        {t}
                    </Link>
                ))}
            </Column>
            <Column heading="By difficulty">
                {difficulties.map((d) => (
                    <Link
                        key={d}
                        to="/tours"
                        className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
                    >
                        {d}
                    </Link>
                ))}
            </Column>
            <div className="rounded-2xl bg-gradient-to-br from-gold/20 to-secondary/60 p-5">
                <p className="eyebrow">Deals of the week</p>
                <p className="mt-2 font-display text-lg">Save up to 15%</p>
                <p className="mt-2 text-sm text-muted-foreground">
                    Best value and top-rated journeys. Limited departures.
                </p>
                <Link
                    to="/tours"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                    See deals <ArrowRight className="size-4" />
                </Link>
            </div>
        </div>
    );
}

/* ─── Hotels mega (the fixed version — no require) ─── */
function HotelsMega() {
    const counts = hotels.reduce<Record<string, number>>((acc, h) => {
        acc[h.category] = (acc[h.category] ?? 0) + 1;
        return acc;
    }, {});
    const topCategories = Object.entries(counts).sort(([, a], [, b]) => b - a);
    const featured = hotels.filter((h) => h.starRating === 5).slice(0, 4);

    return (
        <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
            <Column heading="By category">
                {topCategories.map(([cat, count]) => (
                    <Link
                        key={cat}
                        to="/hotels"
                        className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
                    >
                        <span>{hotelCategoryLabel[cat as keyof typeof hotelCategoryLabel]}</span>
                        <span className="text-xs text-muted-foreground">{count}</span>
                    </Link>
                ))}
            </Column>
            <Column heading="5-star picks">
                {featured.map((h) => (
                    <MegaLink
                        key={h.slug}
                        to="/hotels/$slug"
                        params={{ slug: h.slug }}
                        title={h.name}
                        subtitle={`★ ${h.rating} · from $${h.priceFromUSD}/night`}
                        image={h.image}
                    />
                ))}
            </Column>
            <div className="rounded-2xl bg-secondary/60 p-5">
                <p className="eyebrow">24 curated stays</p>
                <p className="mt-2 font-display text-lg">Sleep well, everywhere</p>
                <p className="mt-2 text-sm text-muted-foreground">
                    From luxury city hotels to escarpment eco-lodges and traditional tukuls.
                </p>
                <Link
                    to="/hotels"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                    Browse all stays <ArrowRight className="size-4" />
                </Link>
            </div>
        </div>
    );
}

/* ─── Helpers ─── */
function Column({ heading, children }: { heading: string; children: React.ReactNode }) {
    return (
        <div>
            <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                {heading}
            </p>
            <div className="space-y-0.5">{children}</div>
        </div>
    );
}

function MegaLink({
    to,
    params,
    title,
    subtitle,
    image,
}: {
    to: string;
    params?: Record<string, string>;
    title: string;
    subtitle?: string;
    image?: string;
}) {
    return (
        <Link
            // @ts-expect-error TanStack router string narrowing
            to={to}
            params={params}
            className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-secondary/60"
        >
            {image && (
                <img
                    src={image}
                    alt=""
                    className="size-9 shrink-0 rounded-md object-cover"
                />
            )}
            <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{title}</span>
                {subtitle && (
                    <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>
                )}
            </span>
        </Link>
    );
}





// // src/components/site/NavMegaMenu.tsx
// import { Link } from "@tanstack/react-router";
// import { ArrowRight } from "lucide-react";
// import { destinations } from "@/lib/data";
// import { attractions, attractionCategoryLabel } from "@/lib/attractions";
// import { cn } from "@/lib/utils";
// import { hotels, hotelCategoryLabel } from "@/lib/hotels";

// type MegaMenuKind = "destinations" | "attractions" | "tours" | "hotels";

// export function NavMegaMenu({ kind }: { kind: MegaMenuKind }) {
//     if (kind === "destinations") return <DestinationsMega />;
//     if (kind === "attractions") return <AttractionsMega />;
//     if (kind === "hotels") return <HotelsMega />;
//     return <ToursMega />;
// }

// /* ─── Destinations mega ─── */
// function DestinationsMega() {
//     const cities = destinations.filter((d) => d.type === "city");
//     const regions = destinations.filter((d) => d.type === "region");
//     return (
//         <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
//             <Column heading="Cities">
//                 {cities.map((d) => (
//                     <MegaLink key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} title={d.name} subtitle={d.region} image={d.image} />
//                 ))}
//             </Column>
//             <Column heading="Regions">
//                 {regions.map((d) => (
//                     <MegaLink key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} title={d.name} subtitle={d.category} image={d.image} />
//                 ))}
//             </Column>
//             <div className="rounded-2xl bg-secondary/60 p-5">
//                 <p className="eyebrow">Explore Ethiopia</p>
//                 <p className="mt-2 font-display text-lg">From 125m below sea level to 4,550m above</p>
//                 <p className="mt-2 text-sm text-muted-foreground">14 destinations across 8 regions. Every UNESCO site in the country.</p>
//                 <Link to="/destinations" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
//                     All destinations <ArrowRight className="size-4" />
//                 </Link>
//                 <Link to="/map" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
//                     Open map explorer <ArrowRight className="size-4" />
//                 </Link>
//             </div>
//         </div>
//     );
// }

// /* ─── Attractions mega ─── */
// function AttractionsMega() {
//     const categoryCounts = attractions.reduce<Record<string, number>>((acc, a) => {
//         acc[a.category] = (acc[a.category] ?? 0) + 1;
//         return acc;
//     }, {});
//     const topCategories = Object.entries(categoryCounts).sort(([, a], [, b]) => b - a).slice(0, 6);
//     const mustSee = attractions.filter((a) => a.tags.includes("must-see")).slice(0, 4);
//     return (
//         <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
//             <Column heading="By category">
//                 {topCategories.map(([cat, count]) => (
//                     <Link
//                         key={cat}
//                         to="/attractions"
//                         className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//                     >
//                         <span>{attractionCategoryLabel[cat as keyof typeof attractionCategoryLabel]}</span>
//                         <span className="text-xs text-muted-foreground">{count}</span>
//                     </Link>
//                 ))}
//             </Column>
//             <Column heading="Must-see">
//                 {mustSee.map((a) => (
//                     <MegaLink key={a.slug} to="/attractions/$slug" params={{ slug: a.slug }} title={a.name} subtitle={`${a.rating}★ · ${a.priceUSD === 0 ? "Free" : `$${a.priceUSD}`}`} image={a.image.startsWith("local:") ? undefined : a.image} />
//                 ))}
//             </Column>
//             <div className="rounded-2xl bg-secondary/60 p-5">
//                 <p className="eyebrow">58 experiences</p>
//                 <p className="mt-2 font-display text-lg">Book any attraction on its own</p>
//                 <p className="mt-2 text-sm text-muted-foreground">Museums, churches, monuments, markets, and experiences — all individually bookable.</p>
//                 <Link to="/attractions" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
//                     Browse all 58 <ArrowRight className="size-4" />
//                 </Link>
//             </div>
//         </div>
//     );
// }

// /* ─── Tours mega ─── */
// function ToursMega() {
//     const types = ["Cultural & Heritage", "Festival", "Adventure", "Trekking", "Cultural"] as const;
//     const difficulties = ["Easy", "Moderate", "Challenging"] as const;
//     return (
//         <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
//             <Column heading="By type">
//                 {types.map((t) => (
//                     <Link
//                         key={t}
//                         to="/tours"
//                         className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//                     >
//                         {t}
//                     </Link>
//                 ))}
//             </Column>
//             <Column heading="By difficulty">
//                 {difficulties.map((d) => (
//                     <Link
//                         key={d}
//                         to="/tours"
//                         className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//                     >
//                         {d}
//                     </Link>
//                 ))}
//             </Column>
//             <div className="rounded-2xl bg-gradient-to-br from-gold/20 to-secondary/60 p-5">
//                 <p className="eyebrow">Deals of the week</p>
//                 <p className="mt-2 font-display text-lg">Save up to 15%</p>
//                 <p className="mt-2 text-sm text-muted-foreground">Best value and top-rated journeys. Limited departures.</p>
//                 <Link to="/tours" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
//                     See deals <ArrowRight className="size-4" />
//                 </Link>
//             </div>
//         </div>
//     );
// }

// /* ─── Hotels mega ─── */
// function HotelsMega() {
//     const { hotels, hotelCategoryLabel } = require("@/lib/hotels") as typeof import("@/lib/hotels");
//     const counts = hotels.reduce<Record<string, number>>((acc, h) => {
//         acc[h.category] = (acc[h.category] ?? 0) + 1;
//         return acc;
//     }, {});
//     const topCategories = Object.entries(counts).sort(([, a], [, b]) => b - a);
//     const featured = hotels.filter((h) => h.starRating === 5).slice(0, 4);
//     return (
//         <div className="grid grid-cols-[1fr_1fr_260px] gap-8 p-8">
//             <Column heading="By category">
//                 {topCategories.map(([cat, count]) => (
//                     <Link
//                         key={cat}
//                         to="/hotels"
//                         className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//                     >
//                         <span>{hotelCategoryLabel[cat as keyof typeof hotelCategoryLabel]}</span>
//                         <span className="text-xs text-muted-foreground">{count}</span>
//                     </Link>
//                 ))}
//             </Column>
//             <Column heading="5-star picks">
//                 {featured.map((h) => (
//                     <MegaLink key={h.slug} to="/hotels/$slug" params={{ slug: h.slug }} title={h.name} subtitle={`★ ${h.rating} · from $${h.priceFromUSD}/night`} image={h.image} />
//                 ))}
//             </Column>
//             <div className="rounded-2xl bg-secondary/60 p-5">
//                 <p className="eyebrow">24 curated stays</p>
//                 <p className="mt-2 font-display text-lg">Sleep well, everywhere</p>
//                 <p className="mt-2 text-sm text-muted-foreground">From luxury city hotels to escarpment eco-lodges and traditional tukuls.</p>
//                 <Link to="/hotels" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
//                     Browse all stays <ArrowRight className="size-4" />
//                 </Link>
//             </div>
//         </div>
//     );
// }

// /* ─── Helpers ─── */
// function Column({ heading, children }: { heading: string; children: React.ReactNode }) {
//     return (
//         <div>
//             <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{heading}</p>
//             <div className="space-y-0.5">{children}</div>
//         </div>
//     );
// }

// function MegaLink({
//     to, params, title, subtitle, image,
// }: {
//     to: string;
//     params?: Record<string, string>;
//     title: string;
//     subtitle?: string;
//     image?: string;
// }) {
//     return (
//         <Link
//             // @ts-expect-error TanStack router string narrowing
//             to={to}
//             params={params}
//             className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-secondary/60"
//         >
//             {image && (
//                 <img src={image} alt="" className="size-9 shrink-0 rounded-md object-cover" />
//             )}
//             <span className="min-w-0 flex-1">
//                 <span className="block truncate text-sm font-semibold">{title}</span>
//                 {subtitle && <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>}
//             </span>
//         </Link>
//     );
// }