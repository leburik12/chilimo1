// src/routes/hotels.$slug.tsx
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
    BedDouble, Check, ChevronRight, Clock, MapPin, Star, ShieldCheck, Users,
} from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { DestinationCard, FavButton, HotelCard, TourCard } from "@/components/site/Cards";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { destinations, findDestination, formatPrice, tours } from "@/lib/data";
import {
    amenityLabel, findHotel, getHotelsByDestination, hotelCategoryLabel,
} from "@/lib/hotels";

export const Route = createFileRoute("/hotels/$slug")({
    loader: ({ params }) => {
        const h = findHotel(params.slug);
        if (!h) throw notFound();
        return h;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [
                { title: `${loaderData.name} — ${loaderData.starRating}★ stay in Ethiopia | Chilimo` },
                { name: "description", content: loaderData.tagline },
                { property: "og:title", content: loaderData.name },
                { property: "og:description", content: loaderData.tagline },
                { property: "og:type", content: "place" },
                { name: "twitter:card", content: "summary_large_image" },
            ]
            : [{ title: "Hotel not found" }, { name: "robots", content: "noindex" }],
    }),
    component: HotelDetail,
});

function HotelDetail() {
    const h = Route.useLoaderData();
    const [gallery, setGallery] = useState<string | null>(null);
    const [nights, setNights] = useState(3);

    const dest = findDestination(h.destinationSlug)!;
    const nearbyHotels = getHotelsByDestination(h.destinationSlug).filter((x) => x.slug !== h.slug).slice(0, 3);
    const nearbyTours = tours.filter((t) => t.stops.includes(h.destinationSlug)).slice(0, 3);

    const cheapest = h.rooms.reduce((min, r) => r.priceUSD < min.priceUSD ? r : min, h.rooms[0]!);
    const total = cheapest.priceUSD * nights;

    return (
        <MarketingShell overlay>
            <section className="relative h-[70vh] overflow-hidden">
                <img src={h.image} alt={h.name} className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-hero-overlay" />
                <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
                    <nav className="text-xs font-semibold text-ink-foreground/70">
                        <Link to="/">Home</Link> / <Link to="/hotels">Hotels</Link> / {dest.name} / {h.name}
                    </nav>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-gold-gradient px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground">
                            {hotelCategoryLabel[h.category]}
                        </span>
                        <span className="rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-ink-foreground">
                            {"★".repeat(h.starRating)}
                        </span>
                    </div>
                    <p className="mt-4 font-display text-2xl text-gold">{h.amharic}</p>
                    <h1 className="mt-1 text-5xl font-medium text-ink-foreground md:text-6xl">{h.name}</h1>
                    <p className="mt-2 max-w-2xl text-lg text-ink-foreground/85">{h.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-ink-foreground/85">
                        <span className="flex items-center gap-1"><Star className="size-4 fill-gold text-gold" />{h.rating} ({h.reviewCount})</span>
                        <span className="flex items-center gap-1"><MapPin className="size-4" />{dest.name}</span>
                        <span className="flex items-center gap-1"><Clock className="size-4" />Check-in {h.checkIn} · Check-out {h.checkOut}</span>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <FavButton />
                        <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigator.clipboard?.writeText(location.href)}>Share</Button>
                        <Button variant="glass" size="sm" className="rounded-full" onClick={() => setGallery(h.image)}>View gallery</Button>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8">
                <div className="min-w-0">
                    <p className="text-xl leading-relaxed">{h.description}</p>

                    <h2 className="mt-12 text-3xl">Highlights</h2>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {h.highlights.map((x) => (
                            <li key={x} className="flex gap-3 rounded-2xl bg-secondary/60 p-4 text-sm font-medium">
                                <Check className="size-5 shrink-0 text-primary" /> {x}
                            </li>
                        ))}
                    </ul>

                    <h2 className="mt-12 text-3xl">Amenities</h2>
                    <ul className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-3">
                        {h.amenities.map((a) => (
                            <li key={a} className="flex items-center gap-2 rounded-xl border bg-card p-3 text-sm font-medium">
                                <Check className="size-4 text-success" />
                                {amenityLabel[a]}
                            </li>
                        ))}
                    </ul>

                    <h2 className="mt-12 text-3xl">Rooms</h2>
                    <div className="mt-5 space-y-4">
                        {h.rooms.map((r) => (
                            <div key={r.slug} className="rounded-2xl border bg-card p-5">
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-display text-xl">{r.name}</h3>
                                        <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
                                        <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-muted-foreground">
                                            <span className="flex items-center gap-1"><Users className="size-3.5" />Sleeps {r.capacity}</span>
                                            <span className="flex items-center gap-1"><BedDouble className="size-3.5" />{r.bedType}</span>
                                            <span>{r.sizeSqm} m²</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-display text-2xl">{formatPrice(r.priceUSD)}</p>
                                        <p className="text-xs text-muted-foreground">per night</p>
                                        <Button variant="gold" size="sm" className="mt-2 rounded-full">
                                            Reserve
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h2 className="mt-12 text-3xl">Location</h2>
                    <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                        <MapPin className="size-4 text-primary" />{dest.name} · {dest.region}
                    </p>
                    <div className="mt-5">
                        <EthiopiaMap items={[dest]} active={dest.slug} className="aspect-[16/9]" />
                    </div>

                    {nearbyTours.length > 0 && (
                        <section className="mt-14">
                            <h2 className="text-3xl">Tours including this destination</h2>
                            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {nearbyTours.map((t) => <TourCard key={t.slug} t={t} />)}
                            </div>
                        </section>
                    )}

                    {nearbyHotels.length > 0 && (
                        <section className="mt-14">
                            <h2 className="text-3xl">Other stays in {dest.name}</h2>
                            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {nearbyHotels.map((nh) => <HotelCard key={nh.slug} h={nh} />)}
                            </div>
                        </section>
                    )}
                </div>

                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <div className="rounded-3xl border bg-card p-6 shadow-lift">
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="font-display text-4xl">
                            {formatPrice(h.priceFromUSD)}
                            <span className="text-sm font-sans text-muted-foreground"> / night</span>
                        </p>

                        <div className="mt-6 space-y-3">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Check-in</label>
                                <input type="date" className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Check-out</label>
                                <input type="date" className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-sm" />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Nights</label>
                                <select
                                    value={nights}
                                    onChange={(e) => setNights(Number(e.target.value))}
                                    className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-sm"
                                >
                                    {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                                        <option key={n} value={n}>{n} night{n > 1 ? "s" : ""}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 space-y-2 border-t pt-4 text-sm">
                            <div className="flex justify-between">
                                <span>{cheapest.name} × {nights}</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Taxes & fees</span>
                                <span>Included</span>
                            </div>
                            <div className="flex justify-between border-t pt-2 font-display text-xl">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                        </div>

                        <Button variant="gold" size="xl" className="mt-5 w-full">
                            Check availability
                        </Button>
                        <p className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground">
                            <ShieldCheck className="size-3.5" /> Free cancellation up to 7 days out
                        </p>
                    </div>

                    <Button asChild variant="outline" className="mt-4 w-full rounded-full">
                        <Link to="/hotels">Browse all stays</Link>
                    </Button>
                </aside>
            </div>

            <Dialog open={!!gallery} onOpenChange={(o) => !o && setGallery(null)}>
                <DialogContent className="max-w-5xl border-0 bg-ink p-2">
                    <DialogTitle className="sr-only">Gallery</DialogTitle>
                    {gallery && <img src={gallery} alt="" className="w-full rounded-lg" />}
                </DialogContent>
            </Dialog>
        </MarketingShell>
    );
}