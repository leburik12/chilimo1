// src/routes/account.itineraries.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Map, ArrowRight, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import {
    FilterTabs, SearchInput, StatusChip, type FilterOption,
} from "@/components/account/primitives";
import { itineraries } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";

export const Route = createFileRoute("/account/itineraries")({
    component: Itineraries,
});

function Itineraries() {
    const [tab, setTab] = useState("all");
    const [q, setQ] = useState("");

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: itineraries.length },
        { value: "draft", label: "Drafts", count: itineraries.filter((i) => i.status === "Draft").length },
        { value: "quoted", label: "Quoted", count: itineraries.filter((i) => i.status === "Quoted").length },
        { value: "accepted", label: "Accepted", count: itineraries.filter((i) => i.status === "Accepted").length },
    ];

    const filtered = useMemo(() => {
        return itineraries
            .filter((i) => tab === "all" || i.status.toLowerCase() === tab)
            .filter((i) => !q || `${i.id} ${i.title}`.toLowerCase().includes(q.toLowerCase()));
    }, [tab, q]);

    return (
        <AccountPage
            eyebrow="Itineraries"
            title="Your itineraries"
            intro="Drafts of journeys in progress, submitted requests and accepted quotes."
            action={
                <Button asChild variant="gold" className="rounded-full">
                    <Link to="/plan-a-trip">New custom trip <ArrowRight className="size-4" /></Link>
                </Button>
            }
        >
            <div className="flex flex-wrap items-center gap-3">
                <FilterTabs options={tabs} value={tab} onChange={setTab} />
                <SearchInput value={q} onChange={setQ} placeholder="Search by ID or title…" />
            </div>

            {filtered.length === 0 ? (
                <EmptyState
                    icon={Map}
                    title="No itineraries here"
                    body="Start a custom trip and a consultant will propose an itinerary within 24 hours."
                    cta={<Button asChild variant="gold" className="rounded-full"><Link to="/plan-a-trip">Start a custom trip</Link></Button>}
                />
            ) : (
                <div className="space-y-4">
                    {filtered.map((i) => (
                        <AccountCard key={i.id}>
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-display text-lg">{i.title}</p>
                                        <StatusChip status={i.status} />
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">{i.id} · updated {i.updatedAt}</p>
                                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold text-muted-foreground">
                                        <span className="flex items-center gap-1"><Users className="size-3.5" />{i.travelers}</span>
                                        <span className="flex items-center gap-1"><Calendar className="size-3.5" />{i.stops.length} stops</span>
                                        <span className="flex items-center gap-1">Budget · {formatPrice(i.budgetUSD)}</span>
                                    </div>
                                    <p className="mt-3 text-sm text-muted-foreground">{i.stops.join(" → ")}</p>
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-2">
                                    {i.quote && (
                                        <div className="rounded-2xl bg-secondary/50 p-3 text-right">
                                            <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">Quote</p>
                                            <p className="font-display text-xl">{formatPrice(i.quote.amount)}</p>
                                            <p className="text-[0.65rem] text-muted-foreground">Valid until {i.quote.validUntil}</p>
                                        </div>
                                    )}
                                    <Button asChild variant="outline" size="sm" className="rounded-full">
                                        <Link to="/account/itineraries/$id" params={{ id: i.id }}>
                                            {i.quote ? "Review quote" : "Continue editing"}
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </AccountCard>
                    ))}
                </div>
            )}
        </AccountPage>
    );
}