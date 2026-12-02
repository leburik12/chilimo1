// src/components/tours/QuickViewDialog.tsx
import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Star, Users, ShieldCheck, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { findDestination, findTour, formatPrice } from "@/lib/data";
import { computeDeal } from "@/lib/tour-filters";
import { tours } from "@/lib/data";

export function QuickViewDialog({ slug, onClose }: { slug: string | null; onClose: () => void }) {
    const t = slug ? findTour(slug) : null;
    if (!t) return <Dialog open={false} onOpenChange={() => { }}><DialogContent><DialogTitle /></DialogContent></Dialog>;
    const index = tours.findIndex((x) => x.slug === t.slug);
    const deal = computeDeal(t, index);
    const start = findDestination(t.stops[0]!);

    return (
        <Dialog open={!!slug} onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-w-3xl overflow-hidden border-0 p-0">
                <DialogTitle className="sr-only">{t.name}</DialogTitle>
                <div className="relative h-56">
                    <img src={t.image} alt={t.name} className="size-full object-cover" />
                    <div className="absolute inset-0 bg-hero-overlay" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
                        <p className="eyebrow !text-gold">{t.type} · {t.days} days</p>
                        <h2 className="mt-1 font-display text-3xl">{t.name}</h2>
                        <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold">
                            <span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{t.rating} ({t.reviews})</span>
                            <span className="flex items-center gap-1"><Users className="size-3.5" />Max {t.groupMax}</span>
                            <span className="flex items-center gap-1"><Clock className="size-3.5" />{t.difficulty}</span>
                            {start && <span className="flex items-center gap-1"><MapPin className="size-3.5" />Starts {start.name}</span>}
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 p-6 md:grid-cols-[1fr_220px]">
                    <div>
                        <p className="text-sm text-muted-foreground">{t.summary}</p>

                        <p className="eyebrow mt-5">Itinerary preview</p>
                        <ol className="mt-2 space-y-2">
                            {t.itinerary.slice(0, 3).map((d) => (
                                <li key={d.day} className="flex gap-3 rounded-xl border bg-card p-3">
                                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display text-xs text-primary-foreground">{d.day}</span>
                                    <div>
                                        <p className="text-sm font-semibold">{d.title}</p>
                                        <p className="text-xs text-muted-foreground">{d.location} · {d.stay}</p>
                                    </div>
                                </li>
                            ))}
                            {t.itinerary.length > 3 && (
                                <li className="text-center text-xs font-bold text-muted-foreground">+ {t.itinerary.length - 3} more days</li>
                            )}
                        </ol>
                    </div>

                    <div className="rounded-2xl border bg-card p-4 h-fit">
                        {deal.wasPrice && <p className="text-xs line-through text-muted-foreground">{formatPrice(deal.wasPrice)}</p>}
                        <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
                        <p className="font-display text-3xl">{formatPrice(t.priceUSD)}</p>
                        <p className="text-[0.7rem] text-muted-foreground">per person</p>
                        <p className="mt-3 flex items-center gap-1 text-xs font-bold text-success"><ShieldCheck className="size-3.5" /> Free cancellation</p>
                        <Button asChild variant="gold" className="mt-4 w-full rounded-full">
                            <Link to="/tours/$slug" params={{ slug: t.slug }}>See full tour <ChevronRight className="size-4" /></Link>
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}