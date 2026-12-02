// src/routes/account.bookings.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import {
    FilterTabs, SearchInput, StatusChip, type FilterOption,
} from "@/components/account/primitives";
import { bookings } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";

export const Route = createFileRoute("/account/bookings")({
    component: Bookings,
});

function Bookings() {
    const [tab, setTab] = useState("all");
    const [q, setQ] = useState("");

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: bookings.length },
        { value: "upcoming", label: "Upcoming", count: bookings.filter((b) => b.status !== "Completed" && b.status !== "Cancelled").length },
        { value: "completed", label: "Completed", count: bookings.filter((b) => b.status === "Completed").length },
        { value: "cancelled", label: "Cancelled", count: bookings.filter((b) => b.status === "Cancelled").length },
    ];

    const filtered = useMemo(() => {
        return bookings
            .filter((b) => {
                if (tab === "upcoming") return b.status !== "Completed" && b.status !== "Cancelled";
                if (tab === "completed") return b.status === "Completed";
                if (tab === "cancelled") return b.status === "Cancelled";
                return true;
            })
            .filter((b) => {
                if (!q) return true;
                const hay = `${b.ref} ${b.tour.name}`.toLowerCase();
                return hay.includes(q.toLowerCase());
            });
    }, [tab, q]);

    return (
        <AccountPage
            eyebrow="My bookings"
            title="My bookings"
            intro="Every confirmed, pending and completed journey."
            action={
                <Button asChild variant="gold" className="rounded-full">
                    <Link to="/tours">Book a new trip <ArrowRight className="size-4" /></Link>
                </Button>
            }
        >
            <div className="flex flex-wrap items-center gap-3">
                <FilterTabs options={tabs} value={tab} onChange={setTab} />
                <SearchInput value={q} onChange={setQ} placeholder="Search by ref or tour…" />
            </div>

            {filtered.length === 0 ? (
                <EmptyState
                    icon={CalendarCheck}
                    title="No bookings match"
                    body="Try a different filter, or browse our signature tours."
                    cta={<Button asChild variant="gold" className="rounded-full"><Link to="/tours">Browse tours</Link></Button>}
                />
            ) : (
                <div className="space-y-4">
                    {filtered.map((b) => (
                        <AccountCard key={b.ref}>
                            <div className="flex flex-wrap items-center gap-5">
                                <img
                                    src={b.tour.image}
                                    alt=""
                                    className="size-20 shrink-0 rounded-2xl object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-display text-lg">{b.tour.name}</p>
                                        <StatusChip status={b.status} />
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {b.ref} ·{" "}
                                        {new Date(b.departureDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                                        {" – "}
                                        {new Date(b.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                                        {" · "}{b.travelers.length} traveler{b.travelers.length === 1 ? "" : "s"}
                                    </p>
                                    <div className="mt-3 max-w-xs">
                                        <p className="text-xs text-muted-foreground">
                                            {formatPrice(b.paid)} of {formatPrice(b.total)} paid
                                        </p>
                                        <Progress value={(b.paid / b.total) * 100} className="mt-1 h-1.5" />
                                    </div>
                                </div>
                                <div className="flex shrink-0 gap-2">
                                    <Button asChild variant="outline" size="sm" className="rounded-full">
                                        <Link to="/account/bookings/$ref" params={{ ref: b.ref }}>Details</Link>
                                    </Button>
                                    {b.status === "Pending payment" && (
                                        <Button asChild variant="gold" size="sm" className="rounded-full">
                                            <Link to="/account/payments">Pay balance</Link>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </AccountCard>
                    ))}
                </div>
            )}
        </AccountPage>
    );
}