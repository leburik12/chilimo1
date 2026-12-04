// src/routes/attractions.$slug.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
    ArrowLeft, Calendar, Check, Clock, MapPin, Share2, Star, Ticket, Users,
} from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { AttractionCard, FavButton, TourCard } from "@/components/site/Cards";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { destinations, findDestination, formatPrice, tours } from "@/lib/data";
import {
    attractionCategoryLabel,
    attractionTagLabel,
    findAttraction,
    getAttractionsByDestination,
} from "@/lib/attractions";

export const Route = createFileRoute("/attractions/$slug")({
    loader: ({ params }) => {
        const a = findAttraction(params.slug);
        if (!a) throw notFound();
        return a;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [
                { title: `${loaderData.name} — ${attractionCategoryLabel[loaderData.category]} | Chilimo` },
                { name: "description", content: loaderData.description.slice(0, 160) },
                { property: "og:title", content: loaderData.name },
                { property: "og:description", content: loaderData.description.slice(0, 160) },
                { property: "og:type", content: "article" },
                { name: "twitter:card", content: "summary_large_image" },
            ]
            : [{ title: "Attraction not found" }, { name: "robots", content: "noindex" }],
    }),
    component: AttractionDetail,
});

function AttractionDetail() {
    const a = Route.useLoaderData();
    const navigate = useNavigate();
    const [gallery, setGallery] = useState<string | null>(null);
    const dest = findDestination(a.destinationSlug)!;
    const nearby = getAttractionsByDestination(a.destinationSlug).filter((x) => x.slug !== a.slug).slice(0, 3);
    const relatedTours = tours.filter((t) => t.stops.includes(a.destinationSlug)).slice(0, 3);
    const imgSrc = a.image.startsWith("local:")
        ? `local:${a.image.slice(6)}`
        : a.image;

    return (
        <MarketingShell overlay>
            <section className="relative h-[70vh] overflow-hidden">
                {imgSrc.startsWith("local:") ? (
                    // fall back to destination image
                    <img src={dest.image} alt={a.name} className="absolute inset-0 size-full object-cover" />
                ) : (
                    <img src={imgSrc} alt={a.name} className="absolute inset-0 size-full object-cover" />
                )}
                <div className="absolute inset-0 bg-hero-overlay" />
                <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
                    <nav className="text-xs font-semibold text-ink-foreground/70">
                        <Link to="/">Home</Link> / <Link to="/attractions">Attractions</Link> / {dest.name} / {a.name}
                    </nav>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-gold-gradient px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground">
                            {attractionCategoryLabel[a.category]}
                        </span>
                        {a.tags.includes("unesco") && (
                            <span className="rounded-full bg-primary px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-primary-foreground">UNESCO</span>
                        )}
                        {a.tags.includes("must-see") && (
                            <span className="rounded-full bg-card/95 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground">Must-see</span>
                        )}
                    </div>
                    <p className="mt-4 font-display text-2xl text-gold">{a.amharic}</p>
                    <h1 className="mt-1 text-5xl font-medium text-ink-foreground md:text-6xl">{a.name}</h1>
                    <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold text-ink-foreground/85">
                        <span className="flex items-center gap-1"><Star className="size-4 fill-gold text-gold" />{a.rating} ({a.reviewCount})</span>
                        <span className="flex items-center gap-1"><Clock className="size-4" />{a.durationMinutes >= 60 ? `${Math.round(a.durationMinutes / 60)}h` : `${a.durationMinutes}m`}</span>
                        <span className="flex items-center gap-1"><MapPin className="size-4" />{dest.name}</span>
                        <span className="flex items-center gap-1"><Ticket className="size-4" />{a.priceUSD === 0 ? "Free entry" : formatPrice(a.priceUSD)}</span>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <FavButton />
                        <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigator.clipboard?.writeText(location.href)}>
                            <Share2 /> Share
                        </Button>
                        <Button variant="glass" size="sm" className="rounded-full" onClick={() => setGallery(imgSrc)}>View gallery</Button>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8">
                <div className="min-w-0">
                    <p className="text-xl leading-relaxed">{a.description}</p>

                    <h2 className="mt-12 text-3xl">Highlights</h2>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                        {a.highlights.map((h) => (
                            <li key={h} className="flex gap-3 rounded-2xl bg-secondary/60 p-4 text-sm font-medium">
                                <Check className="size-5 shrink-0 text-primary" /> {h}
                            </li>
                        ))}
                    </ul>

                    <h2 className="mt-12 text-3xl">What's included</h2>
                    <ul className="mt-4 space-y-2 text-sm">
                        {a.included.map((x) => (
                            <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-success" />{x}</li>
                        ))}
                    </ul>

                    {a.openHours && (
                        <>
                            <h2 className="mt-12 text-3xl">Opening hours</h2>
                            <p className="mt-3 flex items-center gap-2 text-muted-foreground"><Calendar className="size-4 text-primary" />{a.openHours}</p>
                        </>
                    )}

                    {a.meetingPoint && (
                        <>
                            <h2 className="mt-8 text-2xl">Meeting point</h2>
                            <p className="mt-2 flex items-center gap-2 text-muted-foreground"><MapPin className="size-4 text-primary" />{a.meetingPoint}</p>
                        </>
                    )}

                    <h2 className="mt-12 text-3xl">Location</h2>
                    <div className="mt-5">
                        <EthiopiaMap items={[dest]} active={dest.slug} className="aspect-[16/9]" />
                    </div>

                    {nearby.length > 0 && (
                        <section className="mt-14">
                            <h2 className="text-3xl">Nearby attractions</h2>
                            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {nearby.map((n) => <AttractionCard key={n.slug} a={n} />)}
                            </div>
                        </section>
                    )}

                    {relatedTours.length > 0 && (
                        <section className="mt-14">
                            <h2 className="text-3xl">Tours including this</h2>
                            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {relatedTours.map((t) => <TourCard key={t.slug} t={t} />)}
                            </div>
                        </section>
                    )}
                </div>

                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <div className="rounded-3xl border bg-card p-6 shadow-lift">
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="font-display text-4xl">
                            {a.priceUSD === 0 ? "Free" : formatPrice(a.priceUSD)}
                            {a.priceUSD > 0 && <span className="text-sm font-sans text-muted-foreground"> / person</span>}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {a.durationMinutes >= 60 ? `${Math.round(a.durationMinutes / 60)} hour${a.durationMinutes >= 120 ? "s" : ""}` : `${a.durationMinutes} minutes`} · {dest.name}
                        </p>
                        <div className="mt-6 space-y-2 border-t pt-4 text-sm">
                            <div className="flex justify-between"><span>Travelers</span><span className="flex items-center gap-1"><Users className="size-3.5" />2 adults</span></div>
                            <div className="flex justify-between border-t pt-2 font-display text-xl"><span>Total</span><span>{a.priceUSD === 0 ? "Free" : formatPrice(a.priceUSD * 2)}</span></div>
                        </div>
                        <Button variant="gold" size="xl" className="mt-6 w-full">
                            <Ticket /> Book this experience
                        </Button>
                        <p className="mt-3 text-center text-xs text-muted-foreground">
                            Free cancellation up to 24 hours
                        </p>
                    </div>
                    <Button asChild variant="outline" className="mt-4 w-full rounded-full">
                        <Link to="/attractions">Browse all attractions</Link>
                    </Button>
                    <Button asChild variant="ghost" className="mt-2 w-full rounded-full" onClick={() => navigate({ to: "/destinations/$slug", params: { slug: dest.slug } })}>
                        <span><ArrowLeft className="size-4" /> Back to {dest.name}</span>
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