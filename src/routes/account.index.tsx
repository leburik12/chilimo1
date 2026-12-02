// src/routes/account.index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
    AlertCircle, MessageSquare, CalendarCheck, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TourCard } from "@/components/site/Cards";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { bookings, profile } from "@/lib/account-data";
import { formatPrice, images, tours } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/")({
    component: Dashboard,
});

const chip: Record<string, string> = {
    Confirmed: "bg-success/15 text-success",
    "Pending payment": "bg-warning/20 text-foreground",
    Completed: "bg-muted text-muted-foreground",
    Cancelled: "bg-destructive/10 text-destructive",
};

function Countdown({ iso }: { iso: string }) {
    const [d, setD] = useState<number | null>(null);
    useEffect(() => {
        setD(Math.max(0, Math.ceil((Date.parse(iso) - Date.now()) / 86400000)));
    }, [iso]);
    return <span className="font-display text-6xl text-gold">{d ?? "—"}</span>;
}

function Dashboard() {
    const upcoming = bookings.find((b) => b.status === "Confirmed") ?? bookings[0]!;
    return (
        <AccountPage
            eyebrow="Dashboard"
            title={`Welcome back, ${profile.firstName}`}
            intro="Your next journey, pending actions and recent bookings."
        >
            {/* Upcoming hero */}
            <div className="relative overflow-hidden rounded-[2rem] text-ink-foreground shadow-lift">
                <img src={upcoming.tour.image} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-hero-overlay" />
                <div className="relative flex flex-wrap items-end justify-between gap-6 p-8 md:p-10">
                    <div>
                        <p className="eyebrow !text-gold">Upcoming journey</p>
                        <h2 className="mt-2 text-4xl">{upcoming.tour.name}</h2>
                        <p className="mt-1 text-ink-foreground/80">
                            {new Date(upcoming.departureDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                            {" – "}
                            {new Date(upcoming.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                            {" · "}{upcoming.travelers.length} traveler{upcoming.travelers.length === 1 ? "" : "s"}
                            {" · Ref "}{upcoming.ref}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            <Button asChild variant="gold" size="sm" className="rounded-full">
                                <Link to="/account/bookings/$ref" params={{ ref: upcoming.ref }}>View itinerary</Link>
                            </Button>
                            <Button asChild variant="glass" size="sm" className="rounded-full">
                                <Link to="/account/support"><MessageSquare /> Message {upcoming.consultant.name.split(" ")[0]}</Link>
                            </Button>
                        </div>
                    </div>
                    <div className="text-right">
                        <Countdown iso={upcoming.departureDate} />
                        <p className="text-xs uppercase tracking-widest">days to go</p>
                    </div>
                </div>
            </div>

            {/* Needs attention */}
            <div>
                <h2 className="mb-4 text-2xl">Needs your attention</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {[
                        { title: "Balance due", body: "Timkat in Gondar — pay deposit by 20 Dec", cta: "Pay now", href: "/account/payments" },
                        { title: "Passport details missing", body: "1 traveler on Historic North Circuit", cta: "Add details", href: "/account/profile" },
                        { title: "Quotation ready", body: "Your custom VIP request CHL-PLN-27A41", cta: "Review quote", href: "/account/itineraries/CHL-PLN-27A41" },
                    ].map((n) => (
                        <AccountCard key={n.title}>
                            <AlertCircle className="size-5 text-primary" />
                            <p className="mt-3 font-semibold">{n.title}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
                            <Link to={n.href as any} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                                {n.cta} <ArrowRight className="size-3" />
                            </Link>
                        </AccountCard>
                    ))}
                </div>
            </div>

            {/* Recent bookings */}
            <AccountCard
                title="My bookings"
                action={
                    <Link to="/account/bookings" className="text-sm font-bold text-primary hover:underline">
                        View all bookings →
                    </Link>
                }
            >
                <div className="divide-y">
                    {bookings.map((b) => (
                        <div key={b.ref} className="flex flex-wrap items-center gap-4 py-4">
                            <img src={b.tour.image} alt="" className="size-16 rounded-2xl object-cover" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate font-display text-lg">{b.tour.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {b.ref} · {new Date(b.departureDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                                </p>
                            </div>
                            <div className="w-40">
                                <p className="text-xs text-muted-foreground">
                                    {formatPrice(b.paid)} of {formatPrice(b.total)}
                                </p>
                                <Progress value={(b.paid / b.total) * 100} className="mt-1 h-1.5" />
                            </div>
                            <span className={cn("rounded-full px-3 py-1 text-xs font-bold", chip[b.status])}>{b.status}</span>
                            <Button asChild variant="outline" size="sm" className="rounded-full">
                                <Link to="/account/bookings/$ref" params={{ ref: b.ref }}>Details</Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </AccountCard>

            {/* Recommended */}
            <div>
                <h2 className="mb-4 text-2xl">Recommended for you</h2>
                <div className="grid gap-6 md:grid-cols-3">
                    {tours.slice(2, 5).map((t) => <TourCard key={t.slug} t={t} />)}
                </div>
            </div>
        </AccountPage>
    );
}