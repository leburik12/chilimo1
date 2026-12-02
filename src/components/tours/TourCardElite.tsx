// src/components/tours/TourCardElite.tsx
import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Heart, MapPin, Star, Users, Flame, Zap, ShieldCheck, Eye, Sparkles, BadgePercent } from "lucide-react";
import type { Tour } from "@/lib/data";
import { findDestination, formatPrice } from "@/lib/data";
import { computeDeal, type DealInfo } from "@/lib/tour-filters";
import { cn } from "@/lib/utils";

const TONE: Record<DealInfo["badges"][number]["tone"], string> = {
    gold: "bg-gold-gradient text-gold-foreground",
    primary: "bg-primary text-primary-foreground",
    emerald: "bg-emerald text-white",
    neutral: "bg-ink text-ink-foreground",
};

export function TourCardElite({
    t, index, onQuickView,
}: { t: Tour; index: number; onQuickView?: (slug: string) => void }) {
    const deal = useMemo(() => computeDeal(t, index), [t, index]);
    const [saved, setSaved] = useState(false);
    const start = findDestination(t.stops[0]!);
    const end = findDestination(t.stops[t.stops.length - 1]!);

    return (
        <article className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift">
            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden">
                <Link to="/tours/$slug" params={{ slug: t.slug }} aria-label={t.name}>
                    <img src={t.image} alt={t.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </Link>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />

                {/* Top-left badges */}
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {deal.badges.map((b) => (
                        <span key={b.label} className={cn("rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest shadow-soft", TONE[b.tone])}>
                            {b.label}
                        </span>
                    ))}
                </div>

                {/* Top-right save */}
                <button
                    aria-label={saved ? "Remove from favourites" : "Save to favourites"}
                    onClick={(e) => { e.preventDefault(); setSaved((v) => !v); }}
                    className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-card/95 backdrop-blur transition hover:scale-105"
                >
                    <Heart className={cn("size-4", saved ? "fill-primary text-primary" : "text-foreground")} />
                </button>

                {/* Bottom strip on image */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-[0.7rem] font-bold text-ink-foreground">
                    <span className="flex items-center gap-1 rounded-full bg-ink/60 px-2 py-1 backdrop-blur"><Clock className="size-3" /> {t.days} days</span>
                    <span className="flex items-center gap-1 rounded-full bg-ink/60 px-2 py-1 backdrop-blur"><Users className="size-3" /> Max {t.groupMax}</span>
                    {deal.savePercent && (
                        <span className="flex items-center gap-1 rounded-full bg-primary px-2 py-1"><BadgePercent className="size-3" /> Save {deal.savePercent}%</span>
                    )}
                </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest text-primary">
                    <span>{t.type}</span>
                    {deal.instantConfirm && (
                        <span className="flex items-center gap-1 text-emerald"><Zap className="size-3" /> Instant</span>
                    )}
                    {deal.topRated && (
                        <span className="flex items-center gap-1 text-gold"><Flame className="size-3" /> Likely to sell out</span>
                    )}
                </div>

                <Link to="/tours/$slug" params={{ slug: t.slug }} className="mt-1 block">
                    <h3 className="line-clamp-2 font-display text-lg leading-snug hover:underline">{t.name}</h3>
                </Link>

                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{t.summary}</p>

                {start && end && (
                    <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                        <MapPin className="size-3.5 text-primary" />
                        {start.name}
                        <span aria-hidden className="mx-1 text-muted-foreground/60">→</span>
                        {end.name}
                    </p>
                )}

                <div className="mt-3 flex items-center gap-3 text-xs font-semibold text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Star className="size-3.5 fill-gold text-gold" />
                        {t.rating} <span className="text-muted-foreground/70">({t.reviews})</span>
                    </span>
                    <span className="flex items-center gap-1"><ShieldCheck className="size-3.5 text-success" /> Free cancellation</span>
                </div>

                {/* Footer: price + CTA */}
                <div className="mt-auto flex items-end justify-between gap-2 border-t pt-4 mt-5">
                    <div>
                        {deal.wasPrice && (
                            <p className="text-[0.7rem] font-semibold text-muted-foreground line-through">{formatPrice(deal.wasPrice)}</p>
                        )}
                        <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
                        <p className="font-display text-2xl leading-none">{formatPrice(t.priceUSD)}</p>
                        <p className="text-[0.65rem] text-muted-foreground">per person</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                        <button
                            onClick={() => onQuickView?.(t.slug)}
                            className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.7rem] font-bold hover:border-primary"
                        >
                            <Eye className="size-3" /> Quick view
                        </button>
                        <Link
                            to="/tours/$slug" params={{ slug: t.slug }}
                            className="flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-bold text-primary-foreground hover:opacity-90"
                        >
                            View trip <Sparkles className="size-3" />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}