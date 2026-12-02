// src/routes/account.itineraries.$id.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
    ArrowLeft, Calendar, Check, ChevronRight, MapPin, MessageSquare, Users, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import { findItinerary } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/itineraries/$id")({
    loader: ({ params }) => {
        const it = findItinerary(params.id);
        if (!it) throw notFound();
        return it;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [{ title: `${loaderData.title} | Chilimo` }, { name: "robots", content: "noindex" }]
            : [{ title: "Itinerary not found" }, { name: "robots", content: "noindex" }],
    }),
    component: ItineraryDetail,
});

function ItineraryDetail() {
    const it = Route.useLoaderData();
    const navigate = useNavigate();
    const [response, setResponse] = useState<"pending" | "accepted" | "declined">("pending");

    return (
        <AccountPage
            eyebrow={`Itinerary ${it.id}`}
            title={it.title}
            intro={`${it.travelers} · ${it.stops.length} stops · budget ${formatPrice(it.budgetUSD)}`}
            action={
                <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/itineraries" })}>
                    <ArrowLeft className="size-4" /> All itineraries
                </Button>
            }
        >
            {/* Status */}
            <div className="flex flex-wrap items-center gap-3">
                <StatusChip status={response === "accepted" ? "Accepted" : response === "declined" ? "Declined" : it.status} />
                <p className="text-sm text-muted-foreground">Last updated {it.updatedAt}</p>
            </div>

            {/* Quote highlight */}
            {it.quote && (
                <AccountCard className="bg-gradient-to-br from-gold/10 to-secondary/60">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="eyebrow">Your quote</p>
                            <p className="mt-2 font-display text-5xl">{formatPrice(it.quote.amount)}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{it.quote.note}</p>
                            <p className="mt-1 text-xs text-muted-foreground">Valid until {it.quote.validUntil}</p>
                        </div>
                        {response === "pending" ? (
                            <div className="flex flex-wrap gap-2">
                                <Button variant="gold" size="lg" className="rounded-full" onClick={() => setResponse("accepted")}>
                                    <Check className="size-4" /> Accept quote
                                </Button>
                                <Button variant="outline" size="lg" className="rounded-full" onClick={() => setResponse("declined")}>
                                    <X className="size-4" /> Decline
                                </Button>
                            </div>
                        ) : (
                            <div className="rounded-2xl bg-card px-4 py-3 shadow-soft">
                                <p className="text-sm font-bold">
                                    {response === "accepted" ? "✓ Quote accepted — we'll be in touch within 24 hours" : "Quote declined — you can request changes below"}
                                </p>
                            </div>
                        )}
                    </div>
                </AccountCard>
            )}

            {/* Route */}
            <AccountCard title="Your route">
                <ol className="space-y-2">
                    {it.stops.map((s, i) => (
                        <li key={s} className="flex items-center gap-3 rounded-2xl border bg-background p-3">
                            <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                {i + 1}
                            </span>
                            <MapPin className="size-4 text-primary" />
                            <span className="flex-1 text-sm font-semibold">{s}</span>
                            <ChevronRight className="size-4 text-muted-foreground" />
                        </li>
                    ))}
                </ol>
            </AccountCard>

            {/* Key facts */}
            <div className="grid gap-4 sm:grid-cols-3">
                <AccountCard>
                    <Users className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Travelers</p>
                    <p className="mt-0.5 text-sm font-semibold">{it.travelers}</p>
                </AccountCard>
                <AccountCard>
                    <Calendar className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Created</p>
                    <p className="mt-0.5 text-sm font-semibold">{it.createdAt}</p>
                </AccountCard>
                <AccountCard>
                    <MapPin className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Stops</p>
                    <p className="mt-0.5 text-sm font-semibold">{it.stops.length}</p>
                </AccountCard>
            </div>

            {/* Actions */}
            <AccountCard title="What next?">
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border p-4">
                        <p className="font-semibold">Request changes</p>
                        <p className="mt-1 text-sm text-muted-foreground">Adjust dates, add a destination, or change the pace.</p>
                        <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                            <Link to="/account/support"><MessageSquare className="size-4" /> Message your consultant</Link>
                        </Button>
                    </div>
                    {response === "accepted" && (
                        <div className="rounded-2xl border border-success/30 bg-success/5 p-4">
                            <p className="font-semibold text-success">Quote accepted</p>
                            <p className="mt-1 text-sm text-muted-foreground">Your consultant will send a booking confirmation with deposit instructions within 24 hours.</p>
                        </div>
                    )}
                    {response === "declined" && (
                        <div className="rounded-2xl border p-4">
                            <p className="font-semibold">Let's try again</p>
                            <p className="mt-1 text-sm text-muted-foreground">Send notes to your consultant for a revised quote.</p>
                            <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                                <Link to="/account/support">Request revised quote</Link>
                            </Button>
                        </div>
                    )}
                </div>
            </AccountCard>
        </AccountPage>
    );
}