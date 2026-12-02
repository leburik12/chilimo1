// src/components/tours/ReviewsSection.tsx
import { useMemo, useState } from "react";
import { Star, BadgeCheck, ThumbsUp, MessageSquareQuote, SlidersHorizontal, Image as ImageIcon } from "lucide-react";
import { reviewsForTour, ratingSummary, type TourReview } from "@/lib/reviews";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Stars({ value, size = 14 }: { value: number; size?: number }) {
    return (
        <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
            {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} style={{ width: size, height: size }}
                    className={cn(i <= Math.round(value) ? "fill-gold text-gold" : "text-muted-foreground/40")} />
            ))}
        </span>
    );
}

function Criterion({ label, value }: { label: string; value: number }) {
    return (
        <div className="flex items-center gap-3">
            <span className="w-28 text-xs font-semibold text-muted-foreground">{label}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-gold" style={{ width: `${(value / 5) * 100}%` }} />
            </div>
            <span className="w-9 text-right text-xs font-bold">{value.toFixed(1)}</span>
        </div>
    );
}

export function ReviewsSection({ tourSlug }: { tourSlug: string }) {
    const all = reviewsForTour(tourSlug);
    const summary = ratingSummary(all);
    const [filterStars, setFilterStars] = useState<number | null>(null);
    const [onlyPhotos, setOnlyPhotos] = useState(false);
    const [sort, setSort] = useState<"recent" | "helpful" | "highest">("recent");
    const [openId, setOpenId] = useState<string | null>(null);

    const list = useMemo(() => {
        let l = [...all];
        if (filterStars) l = l.filter((r) => Math.round(r.ratingOverall) === filterStars);
        if (onlyPhotos) l = l.filter((r) => r.photos?.length);
        if (sort === "recent") l.sort((a, b) => b.date.localeCompare(a.date));
        if (sort === "helpful") l.sort((a, b) => b.helpful - a.helpful);
        if (sort === "highest") l.sort((a, b) => b.ratingOverall - a.ratingOverall);
        return l;
    }, [all, filterStars, onlyPhotos, sort]);

    return (
        <section id="reviews" aria-labelledby="reviews-heading">
            <div className="flex items-end justify-between">
                <div>
                    <p className="eyebrow">Verified reviews</p>
                    <h2 id="reviews-heading" className="mt-2 text-3xl">What travellers say</h2>
                </div>
                <Button variant="outline" className="hidden rounded-full md:inline-flex">
                    <MessageSquareQuote className="size-4" /> Write a review
                </Button>
            </div>

            <div className="mt-6 grid gap-6 rounded-3xl border bg-card p-6 shadow-soft md:grid-cols-[220px_1fr]">
                <div className="flex flex-col items-center justify-center border-b pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                    <p className="font-display text-6xl">{summary.overall.toFixed(2)}</p>
                    <Stars value={summary.overall} size={18} />
                    <p className="mt-2 text-xs font-semibold text-muted-foreground">{summary.count} verified reviews</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        {summary.histogram.map((h) => (
                            <button key={h.star} onClick={() => setFilterStars(filterStars === h.star ? null : h.star)}
                                className={cn("flex w-full items-center gap-3 rounded-lg px-1 py-0.5 hover:bg-secondary/60", filterStars === h.star && "bg-secondary/60")}>
                                <span className="w-8 text-xs font-bold">{h.star}★</span>
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                                    <div className="h-full rounded-full bg-primary" style={{ width: `${h.pct}%` }} />
                                </div>
                                <span className="w-8 text-right text-xs text-muted-foreground">{h.count}</span>
                            </button>
                        ))}
                    </div>
                    <div className="space-y-2.5">
                        <Criterion label="Guide" value={summary.guide} />
                        <Criterion label="Value" value={summary.value} />
                        <Criterion label="Accommodation" value={summary.accommodation} />
                        <Criterion label="Organization" value={summary.organization} />
                    </div>
                </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1 text-xs font-bold text-muted-foreground"><SlidersHorizontal className="size-3.5" /> Filter</span>
                <button onClick={() => setOnlyPhotos(!onlyPhotos)} className={cn("flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold", onlyPhotos && "border-primary bg-primary text-primary-foreground")}>
                    <ImageIcon className="size-3.5" /> With photos
                </button>
                {filterStars && <button onClick={() => setFilterStars(null)} className="rounded-full border border-primary bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">{filterStars}★ · clear</button>}
                <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="ml-auto rounded-full border bg-card px-3 py-1 text-xs font-bold">
                    <option value="recent">Most recent</option>
                    <option value="helpful">Most helpful</option>
                    <option value="highest">Highest rated</option>
                </select>
            </div>

            <ul className="mt-4 space-y-4">
                {list.map((r) => <ReviewCard key={r.id} r={r} expanded={openId === r.id} onToggle={() => setOpenId(openId === r.id ? null : r.id)} />)}
                {list.length === 0 && (
                    <li className="rounded-3xl border border-dashed p-12 text-center text-sm text-muted-foreground">No reviews match this filter yet.</li>
                )}
            </ul>
        </section>
    );
}

function ReviewCard({ r, expanded, onToggle }: { r: TourReview; expanded: boolean; onToggle: () => void }) {
    return (
        <li className="rounded-3xl border bg-card p-6 shadow-soft">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-full bg-secondary text-lg">{r.customerName.slice(0, 1)}</span>
                    <div>
                        <p className="flex items-center gap-1.5 text-sm font-bold">{r.customerName} <span aria-hidden>{r.countryFlag}</span></p>
                        <p className="text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {r.travelerType}</p>
                    </div>
                </div>
                <div className="text-right">
                    <Stars value={r.ratingOverall} />
                    {r.verified && <p className="mt-1 inline-flex items-center gap-1 text-[0.65rem] font-bold text-success"><BadgeCheck className="size-3" /> Verified trip</p>}
                </div>
            </div>

            <h3 className="mt-4 font-display text-lg">{r.title}</h3>
            <p className={cn("mt-2 text-sm text-muted-foreground", !expanded && "line-clamp-3")}>{r.body}</p>
            {r.body.length > 180 && (
                <button onClick={onToggle} className="mt-1 text-xs font-bold text-primary">{expanded ? "Show less" : "Read more"}</button>
            )}

            {r.photos && r.photos.length > 0 && (
                <div className="mt-4 flex gap-2">{r.photos.map((p, i) => <img key={i} src={p} alt="" className="size-20 rounded-xl object-cover" />)}</div>
            )}

            <div className="mt-4 grid gap-2 rounded-2xl bg-secondary/50 p-3 text-[0.7rem] sm:grid-cols-4">
                {([["Guide", r.ratingGuide], ["Value", r.ratingValue], ["Stay", r.ratingAccommodation], ["Org.", r.ratingOrganization]] as const).map(([l, v]) => (
                    <div key={l} className="flex items-center justify-between"><span className="text-muted-foreground">{l}</span><Stars value={v} size={10} /></div>
                ))}
            </div>

            {r.adminReply && (
                <div className="mt-4 rounded-2xl border-l-2 border-primary bg-secondary/40 p-4">
                    <p className="text-xs font-bold text-primary">{r.adminReply.author} · {r.adminReply.date}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{r.adminReply.body}</p>
                </div>
            )}

            <button className="mt-4 flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground">
                <ThumbsUp className="size-3.5" /> Helpful ({r.helpful})
            </button>
        </li>
    );
}