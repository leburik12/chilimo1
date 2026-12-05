// src/routes/account.listings.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import {
    BedDouble, TrendingUp, Calendar, DollarSign, Plus, Star, Clock, AlertCircle, Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage, EmptyState } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import {
    myListings, aggregateKpis, listingStatusTone,
} from "@/lib/partner-listings";
import { formatPrice } from "@/lib/data";

export const Route = createFileRoute("/account/listings/")({
    component: MyListings,
});

function MyListings() {
    const totals = aggregateKpis(myListings);

    return (
        <AccountPage
            eyebrow="Partner"
            title="My listings"
            intro="Manage your properties — availability, rates, reservations, reviews and payouts."
            action={
                <Button asChild variant="gold" className="rounded-full">
                    <Link to="/list-your-property"><Plus className="size-4" /> Add a property</Link>
                </Button>
            }
        >
            {myListings.length === 0 ? (
                <EmptyState
                    icon={BedDouble}
                    title="You don't have any listings yet"
                    body="List a hotel, lodge, or guesthouse on Chilimo and reach travelers from around the world. Setup takes about 20 minutes."
                    cta={
                        <Button asChild variant="gold" className="rounded-full">
                            <Link to="/list-your-property">Start listing</Link>
                        </Button>
                    }
                />
            ) : (
                <>
                    {/* Aggregate KPIs */}
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { icon: Calendar, label: "Bookings · 30d", value: String(totals.bookings30d) },
                            { icon: DollarSign, label: "Revenue · 30d", value: formatPrice(totals.revenue30d) },
                            { icon: TrendingUp, label: "Avg occupancy", value: `${Math.round(totals.occupancyAvg * 100)}%` },
                            { icon: Clock, label: "Pending payout", value: formatPrice(totals.pendingPayout) },
                        ].map(({ icon: Icon, label, value }) => (
                            <AccountCard key={label}>
                                <Icon className="size-5 text-primary" />
                                <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                                    {label}
                                </p>
                                <p className="mt-0.5 font-display text-2xl">{value}</p>
                            </AccountCard>
                        ))}
                    </div>

                    {/* Listings */}
                    <div className="grid gap-5 md:grid-cols-2">
                        {myListings.map((l) => (
                            <AccountCard key={l.slug} className="overflow-hidden p-0">
                                <div className="relative aspect-[16/9] overflow-hidden">
                                    <img
                                        src={l.hotel.image}
                                        alt={l.hotel.name}
                                        className="size-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                                    <div className="absolute left-3 top-3 flex gap-1.5">
                                        <StatusChip status={l.status} tone={listingStatusTone[l.status]} />
                                        <span className="rounded-full bg-ink/70 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-widest text-ink-foreground backdrop-blur">
                                            {"★".repeat(l.hotel.starRating)}
                                        </span>
                                    </div>
                                    <div className="absolute inset-x-0 bottom-0 p-4 text-ink-foreground">
                                        <p className="font-display text-xl">{l.hotel.name}</p>
                                        <p className="text-xs text-ink-foreground/80">{l.hotel.tagline}</p>
                                    </div>
                                </div>

                                <div className="p-5">
                                    {/* KPIs */}
                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        <div>
                                            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                                                Occupancy
                                            </p>
                                            <p className="font-display text-lg">{Math.round(l.kpi.occupancy * 100)}%</p>
                                        </div>
                                        <div>
                                            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                                                Bookings
                                            </p>
                                            <p className="font-display text-lg">{l.kpi.bookings30d}</p>
                                        </div>
                                        <div>
                                            <p className="text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                                                Rating
                                            </p>
                                            <p className="flex items-center justify-center gap-1 font-display text-lg">
                                                <Star className="size-3.5 fill-gold text-gold" />
                                                {l.kpi.avgRating}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Open tasks */}
                                    {l.openTasks.length > 0 && (
                                        <div className="mt-4 space-y-1.5">
                                            {l.openTasks.slice(0, 2).map((task) => (
                                                <div
                                                    key={task.id}
                                                    className="flex items-start gap-2 rounded-lg bg-secondary/60 px-2.5 py-1.5 text-xs"
                                                >
                                                    <AlertCircle className={`mt-0.5 size-3.5 shrink-0 ${task.severity === "urgent" ? "text-destructive" : task.severity === "warn" ? "text-warning" : "text-muted-foreground"}`} />
                                                    <span className="flex-1">{task.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div className="mt-4 flex gap-2 border-t pt-4">
                                        <Button asChild variant="gold" size="sm" className="flex-1 rounded-full">
                                            <Link to="/account/listings/$slug" params={{ slug: l.slug }}>
                                                <Eye className="size-3.5" /> Manage
                                            </Link>
                                        </Button>
                                        <Button asChild variant="outline" size="sm" className="rounded-full">
                                            <Link to="/hotels/$slug" params={{ slug: l.slug }}>
                                                Public page
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </AccountCard>
                        ))}
                    </div>
                </>
            )}
        </AccountPage>
    );
}