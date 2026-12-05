// src/routes/account.listings.$slug.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState, Component, type ReactNode } from "react";
import {
    ArrowLeft, BedDouble, DollarSign, Star, TrendingUp,
    Clock, AlertCircle, Download, Power, Settings, ExternalLink, 
    AlertTriangle, Trash2, Pencil, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import { findListing, listingStatusTone, type Listing } from "@/lib/partner-listings";
import { listingStore } from "@/lib/listing-store"; // Added for CRUD
import { amenityLabel, hotelCategoryLabel } from "@/lib/hotels";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/listings/$slug/")({
    loader: ({ params }) => {
        // We use the store now to ensure we get the latest edits
        const l = listingStore.getBySlug(params.slug);
        if (!l || !l.hotel) throw notFound();
        return l;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [
                { title: `${loaderData.hotel.name} — Manage listing | Chilimo` },
                { name: "robots", content: "noindex" },
            ]
            : [{ title: "Listing not found" }, { name: "robots", content: "noindex" }],
    }),
    component: ListingDetail,
});

const TABS = ["Overview", "Calendar", "Reservations", "Reviews", "Finance"] as const;
type Tab = (typeof TABS)[number];

function ListingDetail() {
    const l = Route.useLoaderData();
    const navigate = useNavigate();
    const [tab, setTab] = useState<Tab>("Overview");
    
    // CRUD: Delete State
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = () => {
        setIsDeleting(true);
        // Simulate API delay
        setTimeout(() => {
            listingStore.remove(l.slug);
            navigate({ to: "/account/listings" });
        }, 800);
    };

    return (
        <AccountPage
            eyebrow={`Partner · ${hotelCategoryLabel[l.hotel.category] ?? "Listing"}`}
            title={l.hotel.name}
            intro={l.hotel.tagline ?? ""}
            action={
                <div className="flex flex-wrap gap-2">
                    <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/listings" })}>
                        <ArrowLeft className="size-4" /> All listings
                    </Button>
                    
                    {/* CRUD: Update Route */}
                    <Button asChild variant="gold" className="rounded-full">
                        <Link to="/account/listings/$slug/edit" params={{ slug: l.slug }}>
                            <Pencil className="size-4" /> Edit listing
                        </Link>
                    </Button>

                    {/* CRUD: Delete Action */}
                    <Button 
                        variant="outline" 
                        className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setShowDeleteModal(true)}
                    >
                        <Trash2 className="size-4" /> Delete
                    </Button>

                    <Button asChild variant="outline" className="rounded-full">
                        <Link to="/hotels/$slug" params={{ slug: l.slug }}>
                            <ExternalLink className="size-4" /> Public page
                        </Link>
                    </Button>
                </div>
            }
        >
            <StatusBanner l={l} />
            {l.openTasks && l.openTasks.length > 0 && <OpenTasks l={l} />}
            <TabBar tab={tab} setTab={setTab} />
            
            <TabErrorBoundary tab={tab}>
                {tab === "Overview" && <OverviewTab l={l} />}
                {tab === "Calendar" && <CalendarTab l={l} />}
                {tab === "Reservations" && <ReservationsTab l={l} />}
                {tab === "Reviews" && <ReviewsTab l={l} />}
                {tab === "Finance" && <FinanceTab l={l} />}
            </TabErrorBoundary>

            {/* Elite Destructive Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="w-full max-w-md overflow-hidden rounded-3xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="mb-5 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                            <AlertTriangle className="size-6" />
                        </div>
                        <h3 className="font-display text-2xl mb-2">Delete listing?</h3>
                        <p className="text-sm text-muted-foreground mb-6">
                            This action cannot be undone. This will permanently delete <strong>{l.hotel.name}</strong> and remove all associated data, including reservations and historical metrics, from our servers.
                        </p>
                        <div className="flex justify-end gap-3">
                            <Button 
                                variant="outline" 
                                className="rounded-full" 
                                onClick={() => setShowDeleteModal(false)}
                                disabled={isDeleting}
                            >
                                Cancel
                            </Button>
                            <Button 
                                className="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90" 
                                onClick={handleDelete}
                                disabled={isDeleting}
                            >
                                {isDeleting ? (
                                    <><Loader2 className="mr-2 size-4 animate-spin" /> Deleting...</>
                                ) : (
                                    "Yes, delete listing"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </AccountPage>
    );
}

/* ── Error Boundary ── */
class TabErrorBoundary extends Component<{ tab: string; children: ReactNode }, { error: Error | null }> {
    state = { error: null as Error | null };
    static getDerivedStateFromError(error: Error) {
        return { error };
    }
    componentDidCatch(error: Error, info: unknown) {
        console.error(`[listing-detail] tab "${this.props.tab}" crashed`, error, info);
    }
    render() {
        if (this.state.error) {
            return (
                <AccountCard>
                    <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
                        <div>
                            <p className="font-semibold text-destructive">This tab failed to render</p>
                            <p className="mt-1 text-sm text-muted-foreground">{this.state.error.message}</p>
                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-3 rounded-full"
                                onClick={() => this.setState({ error: null })}
                            >
                                Retry
                            </Button>
                        </div>
                    </div>
                </AccountCard>
            );
        }
        return this.props.children;
    }
}

/* ── Utilities ── */
function safeDate(iso: string | undefined | null) {
    if (!iso) return "—";
    const d = new Date(iso);
    return isNaN(d.getTime()) ? "—" : d.toLocaleString("en-GB");
}

function safeDateShort(iso: string | undefined | null) {
    if (!iso) return "—";
    const d = new Date(iso);
    return isNaN(d.getTime())
        ? "—"
        : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function StatusBanner({ l }: { l: Listing }) {
    return (
        <div className={cn(
            "flex flex-wrap items-center gap-3 rounded-2xl border p-4",
            l.status === "Live" && "border-success/30 bg-success/5",
            l.status === "Paused" && "border-warning/40 bg-warning/10",
            l.status === "In review" && "border-primary/30 bg-primary/5",
            l.status === "Needs changes" && "border-warning/40 bg-warning/10",
            l.status === "Suspended" && "border-destructive/30 bg-destructive/5",
        )}>
            <StatusChip status={l.status} tone={listingStatusTone[l.status]} />
            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">
                    {l.status === "Live" && "Your property is live and accepting bookings."}
                    {l.status === "Paused" && "Your property is paused — it's not accepting bookings."}
                    {l.status === "In review" && "Chilimo is reviewing your listing. This usually takes 2 business days."}
                    {l.status === "Needs changes" && "Chilimo requested changes. Check the tasks below."}
                    {l.status === "Suspended" && "Your listing is suspended. Contact partner support."}
                </p>
                <p className="text-xs text-muted-foreground">Last ARI update: {safeDate(l.lastAriUpdate)}</p>
            </div>
            {l.status === "Live" && (
                <Button variant="outline" size="sm" className="rounded-full">
                    <Power className="size-3.5" /> Pause
                </Button>
            )}
            <Button variant="ghost" size="sm" className="rounded-full">
                <Settings className="size-3.5" /> Settings
            </Button>
        </div>
    );
}

function OpenTasks({ l }: { l: Listing }) {
    return (
        <AccountCard title="Open tasks" description="Things that need your attention.">
            <div className="space-y-2">
                {l.openTasks.map((t) => (
                    <div key={t.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm">
                        <AlertCircle className={cn(
                            "size-4 shrink-0",
                            t.severity === "urgent" ? "text-destructive" : t.severity === "warn" ? "text-warning" : "text-muted-foreground",
                        )} />
                        <span className="flex-1">{t.label}</span>
                        <Button variant="ghost" size="sm" className="rounded-full text-xs">View</Button>
                    </div>
                ))}
            </div>
        </AccountCard>
    );
}

function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
    return (
        <div className="flex flex-wrap gap-1 rounded-full border bg-card p-1">
            {TABS.map((t) => (
                <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={cn(
                        "rounded-full px-4 py-1.5 text-sm font-bold transition",
                        tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary",
                    )}
                >
                    {t}
                </button>
            ))}
        </div>
    );
}

/* ── Overview ── */
function OverviewTab({ l }: { l: Listing }) {
    const rooms = l.hotel.rooms ?? [];
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { icon: TrendingUp, label: "Occupancy · 30d", value: `${Math.round((l.kpi?.occupancy ?? 0) * 100)}%` },
                    { icon: DollarSign, label: "ADR", value: formatPrice(l.kpi?.adr ?? 0) },
                    { icon: DollarSign, label: "RevPAR", value: formatPrice(l.kpi?.revpar ?? 0) },
                    { icon: Star, label: "Quality score", value: `${l.kpi?.qualityScore ?? 0}/100` },
                ].map(({ icon: Icon, label, value }) => (
                    <AccountCard key={label}>
                        <Icon className="size-5 text-primary" />
                        <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                        <p className="mt-0.5 font-display text-2xl">{value}</p>
                    </AccountCard>
                ))}
            </div>

            <AccountCard title="Property details">
                <dl className="grid gap-4 sm:grid-cols-2">
                    {[
                        ["Category", hotelCategoryLabel[l.hotel.category] ?? "—"],
                        ["Star rating", `${l.hotel.starRating ?? "—"}★`],
                        ["Check-in", l.hotel.checkIn ?? "—"],
                        ["Check-out", l.hotel.checkOut ?? "—"],
                        ["Room types", String(rooms.length)],
                        ["Free cancellation", l.hotel.freeCancellation ? "Yes" : "No"],
                    ].map(([k, v]) => (
                        <div key={k}>
                            <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                            <dd className="mt-1 font-semibold">{v}</dd>
                        </div>
                    ))}
                </dl>
            </AccountCard>

            <AccountCard title="Amenities" description="These appear on your public page.">
                <div className="flex flex-wrap gap-2">
                    {(l.hotel.amenities ?? []).map((a) => (
                        <span key={a} className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold">
                            {amenityLabel[a] ?? a}
                        </span>
                    ))}
                    {(l.hotel.amenities ?? []).length === 0 && (
                        <p className="text-sm text-muted-foreground">No amenities listed.</p>
                    )}
                </div>
            </AccountCard>

            <AccountCard title="Room types">
                {rooms.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">No room types yet.</p>
                ) : (
                    <div className="divide-y">
                        {rooms.map((r) => (
                            <div key={r.slug} className="flex flex-wrap items-center gap-3 py-3">
                                <BedDouble className="size-4 text-primary" />
                                <div className="min-w-0 flex-1">
                                    <p className="font-semibold">{r.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {r.bedType ?? "Bed"} · {r.sizeSqm ?? "—"} m² · sleeps {r.capacity ?? "—"}
                                    </p>
                                </div>
                                <span className="font-display text-lg">
                                    {formatPrice(r.priceUSD ?? 0)}
                                    <span className="text-xs font-sans text-muted-foreground"> /night</span>
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </AccountCard>
        </>
    );
}

/* ── Calendar ── */
function CalendarTab({ l }: { l: Listing }) {
    const rooms = l.hotel.rooms ?? [];
    const days = 14;
    const start = new Date();
    const dates = Array.from({ length: days }, (_, i) => {
        const d = new Date(start);
        d.setDate(d.getDate() + i);
        return d;
    });

    return (
        <AccountCard
            title="Availability & rates"
            description="Next 14 days. Full calendar with per-night editing lives in the Partner Hub."
            action={<Button variant="outline" size="sm" className="rounded-full">Open full calendar</Button>}
        >
            {rooms.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No room types to display.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b">
                                <th className="sticky left-0 bg-card px-3 py-2 text-left text-xs uppercase tracking-widest text-muted-foreground">
                                    Room / Rate
                                </th>
                                {dates.map((d) => (
                                    <th key={d.toISOString()} className="px-2 py-2 text-center text-xs font-bold">
                                        {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rooms.map((r) => (
                                <tr key={r.slug} className="border-b">
                                    <td className="sticky left-0 bg-card px-3 py-2 text-xs font-semibold">{r.name}</td>
                                    {dates.map((d, i) => {
                                        const price = r.priceUSD ?? 0;
                                        const soldOut = i % 5 === 0 && price > 300;
                                        return (
                                            <td key={d.toISOString()} className="px-1 py-1 text-center">
                                                <button className={cn(
                                                    "w-full rounded-md px-1 py-1.5 text-xs font-semibold transition",
                                                    soldOut ? "bg-destructive/10 text-destructive line-through" : "bg-success/10 text-success hover:bg-success/20",
                                                )}>
                                                    {soldOut ? "—" : formatPrice(price).replace("$", "")}
                                                </button>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
                Click a cell to edit the price for that night. Bulk edit by date range is available in the Partner Hub.
            </p>
        </AccountCard>
    );
}

/* ── Reservations ── */
function ReservationsTab({ l }: { l: Listing }) {
    const rs = l.reservations ?? [];
    return (
        <AccountCard
            title="Reservations"
            description="Recent and upcoming bookings for this property."
            action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Export</Button>}
        >
            {rs.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No reservations yet.</p>
            ) : (
                <div className="divide-y">
                    {rs.map((r) => (
                        <div key={r.ref} className="flex flex-wrap items-center gap-4 py-3">
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold">
                                    {r.guestName ?? "Guest"} <span className="text-xs text-muted-foreground">· {r.guestCountry ?? ""}</span>
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {r.ref} · {r.nights} nights · {r.roomType}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {safeDateShort(r.arrival)} – {safeDateShort(r.departure)}
                                    {" · "}{r.adults} adults{r.children > 0 ? `, ${r.children} children` : ""}
                                </p>
                            </div>
                            <StatusChip status={r.status} />
                            <span className="font-display text-lg">{formatPrice(r.total ?? 0)}</span>
                        </div>
                    ))}
                </div>
            )}
        </AccountCard>
    );
}

/* ── Reviews ── */
function ReviewsTab({ l }: { l: Listing }) {
    return (
        <>
            <AccountCard>
                <div className="flex flex-wrap items-center gap-6">
                    <div>
                        <p className="font-display text-6xl">{(l.kpi?.avgRating ?? 0).toFixed(1)}</p>
                        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                            <Star className="size-3.5 fill-gold text-gold" /> {l.kpi?.reviewCount ?? 0} verified reviews
                        </p>
                    </div>
                    <div className="flex-1 space-y-1">
                        {[5, 4, 3, 2, 1].map((s) => {
                            const pct = s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1;
                            return (
                                <div key={s} className="flex items-center gap-2">
                                    <span className="w-6 text-xs font-bold">{s}★</span>
                                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                                        <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
                                    </div>
                                    <span className="w-8 text-right text-xs text-muted-foreground">{pct}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </AccountCard>

            <AccountCard title="Recent reviews" action={<Button variant="outline" size="sm" className="rounded-full">View all</Button>}>
                <div className="space-y-3">
                    {[
                        { name: "M. Okafor", date: "2 Dec 2026", stars: 5, text: "Exceptional stay. The staff remembered our names from check-in." },
                        { name: "K. Tanaka", date: "28 Nov 2026", stars: 5, text: "The suite was flawless. Breakfast selection is unmatched in Addis." },
                        { name: "A. Rossi", date: "21 Nov 2026", stars: 4, text: "Great property, minor noise from the street. Would stay again." },
                    ].map((r) => (
                        <div key={r.name} className="rounded-xl border bg-background p-4">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{r.name}</p>
                                <div className="flex gap-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} className={cn("size-3.5", i < r.stars ? "fill-gold text-gold" : "text-muted-foreground/30")} />
                                    ))}
                                </div>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
                        </div>
                    ))}
                </div>
            </AccountCard>
        </>
    );
}

/* ── Finance ── */
function FinanceTab({ l }: { l: Listing }) {
    return (
        <>
            <div className="grid gap-4 sm:grid-cols-3">
                <AccountCard>
                    <DollarSign className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Revenue · 30d</p>
                    <p className="mt-0.5 font-display text-2xl">{formatPrice(l.kpi?.revenue30d ?? 0)}</p>
                </AccountCard>
                <AccountCard>
                    <Clock className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Next payout</p>
                    <p className="mt-0.5 font-display text-2xl">{formatPrice(l.nextPayoutUSD ?? 0)}</p>
                    <p className="text-xs text-muted-foreground">{safeDateShort(l.nextPayoutDate)}</p>
                </AccountCard>
                <AccountCard>
                    <TrendingUp className="size-5 text-primary" />
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Commission</p>
                    <p className="mt-0.5 font-display text-2xl">{l.commissionPct ?? 0}%</p>
                    <p className="text-xs text-muted-foreground">Per the Chilimo contract</p>
                </AccountCard>
            </div>

            <AccountCard title="Payout history" action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Statements</Button>}>
                <div className="divide-y">
                    {[
                        { date: "2026-12-01", gross: 26400, commission: 3960, net: 22440, status: "Paid" },
                        { date: "2026-11-24", gross: 21800, commission: 3270, net: 18530, status: "Paid" },
                        { date: "2026-11-17", gross: 19620, commission: 2943, net: 16677, status: "Paid" },
                    ].map((p) => (
                        <div key={p.date} className="flex flex-wrap items-center gap-4 py-3 text-sm">
                            <span className="w-24 font-semibold">{safeDateShort(p.date)}</span>
                            <span className="text-muted-foreground">Gross {formatPrice(p.gross)}</span>
                            <span className="text-muted-foreground">· Commission {formatPrice(p.commission)}</span>
                            <span className="ml-auto font-display text-base">{formatPrice(p.net)}</span>
                            <StatusChip status={p.status} tone="success" />
                        </div>
                    ))}
                </div>
            </AccountCard>

            <AccountCard title="Payment account" description="Where your payouts are sent.">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="min-w-0 flex-1">
                        <p className="font-semibold">Commercial Bank of Ethiopia ···· 8821</p>
                        <p className="text-xs text-muted-foreground">Verified · last changed 12 Aug 2026</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full">Update</Button>
                </div>
            </AccountCard>
        </>
    );
}








// // src/routes/account.listings.$slug.tsx
// import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
// import { useState, Component, type ReactNode } from "react";
// import {
//     ArrowLeft, BedDouble, DollarSign, Star, TrendingUp,
//     Clock, AlertCircle, Download, Power, Settings, ExternalLink, AlertTriangle, Trash2
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { AccountCard, AccountPage } from "@/components/account/AccountShell";
// import { StatusChip } from "@/components/account/primitives";
// import { findListing, listingStatusTone, type Listing } from "@/lib/partner-listings";
// import { amenityLabel, hotelCategoryLabel } from "@/lib/hotels";
// import { formatPrice } from "@/lib/data";
// import { cn } from "@/lib/utils";


// export const Route = createFileRoute("/account/listings/$slug")({
//     loader: ({ params }) => {
//         const l = findListing(params.slug);
//         if (!l || !l.hotel) throw notFound();
//         return l;
//     },
//     head: ({ loaderData }) => ({
//         meta: loaderData
//             ? [
//                 { title: `${loaderData.hotel.name} — Manage listing | Chilimo` },
//                 { name: "robots", content: "noindex" },
//             ]
//             : [{ title: "Listing not found" }, { name: "robots", content: "noindex" }],
//     }),
//     component: ListingDetail,
// });

// const TABS = ["Overview", "Calendar", "Reservations", "Reviews", "Finance"] as const;
// type Tab = (typeof TABS)[number];

// function ListingDetail() {
//     const l = Route.useLoaderData();
//     const navigate = useNavigate();
//     const [tab, setTab] = useState<Tab>("Overview");
    

//     return (
//         <AccountPage
//             eyebrow={`Partner · ${hotelCategoryLabel[l.hotel.category] ?? "Listing"}`}
//             title={l.hotel.name}
//             intro={l.hotel.tagline ?? ""}
//             action={
//                 <div className="flex gap-2">
//                     <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/listings" })}>
//                         <ArrowLeft className="size-4" /> All listings
//                     </Button>
//                     <Button asChild variant="outline" className="rounded-full">
//                         <Link to="/hotels/$slug" params={{ slug: l.slug }}>
//                             <ExternalLink className="size-4" /> Public page
//                         </Link>
//                     </Button>
//                 </div>
//             }
//         >
//             <StatusBanner l={l} />
//             {l.openTasks && l.openTasks.length > 0 && <OpenTasks l={l} />}
//             <TabBar tab={tab} setTab={setTab} />
//             <TabErrorBoundary tab={tab}>
//                 {tab === "Overview" && <OverviewTab l={l} />}
//                 {tab === "Calendar" && <CalendarTab l={l} />}
//                 {tab === "Reservations" && <ReservationsTab l={l} />}
//                 {tab === "Reviews" && <ReviewsTab l={l} />}
//                 {tab === "Finance" && <FinanceTab l={l} />}
//             </TabErrorBoundary>
//         </AccountPage>
//     );
// }

// class TabErrorBoundary extends Component<{ tab: string; children: ReactNode }, { error: Error | null }> {
//     state = { error: null as Error | null };
//     static getDerivedStateFromError(error: Error) {
//         return { error };
//     }
//     componentDidCatch(error: Error, info: unknown) {
//         console.error(`[listing-detail] tab "${this.props.tab}" crashed`, error, info);
//     }
//     render() {
//         if (this.state.error) {
//             return (
//                 <AccountCard>
//                     <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
//                         <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
//                         <div>
//                             <p className="font-semibold text-destructive">This tab failed to render</p>
//                             <p className="mt-1 text-sm text-muted-foreground">{this.state.error.message}</p>
//                             <Button
//                                 variant="outline"
//                                 size="sm"
//                                 className="mt-3 rounded-full"
//                                 onClick={() => this.setState({ error: null })}
//                             >
//                                 Retry
//                             </Button>
//                         </div>
//                     </div>
//                 </AccountCard>
//             );
//         }
//         return this.props.children;
//     }
// }

// function safeDate(iso: string | undefined | null) {
//     if (!iso) return "—";
//     const d = new Date(iso);
//     return isNaN(d.getTime()) ? "—" : d.toLocaleString("en-GB");
// }

// function safeDateShort(iso: string | undefined | null) {
//     if (!iso) return "—";
//     const d = new Date(iso);
//     return isNaN(d.getTime())
//         ? "—"
//         : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
// }

// function StatusBanner({ l }: { l: Listing }) {
//     return (
//         <div className={cn(
//             "flex flex-wrap items-center gap-3 rounded-2xl border p-4",
//             l.status === "Live" && "border-success/30 bg-success/5",
//             l.status === "Paused" && "border-warning/40 bg-warning/10",
//             l.status === "In review" && "border-primary/30 bg-primary/5",
//             l.status === "Needs changes" && "border-warning/40 bg-warning/10",
//             l.status === "Suspended" && "border-destructive/30 bg-destructive/5",
//         )}>
//             <StatusChip status={l.status} tone={listingStatusTone[l.status]} />
//             <div className="min-w-0 flex-1">
//                 <p className="text-sm font-semibold">
//                     {l.status === "Live" && "Your property is live and accepting bookings."}
//                     {l.status === "Paused" && "Your property is paused — it's not accepting bookings."}
//                     {l.status === "In review" && "Chilimo is reviewing your listing. This usually takes 2 business days."}
//                     {l.status === "Needs changes" && "Chilimo requested changes. Check the tasks below."}
//                     {l.status === "Suspended" && "Your listing is suspended. Contact partner support."}
//                 </p>
//                 <p className="text-xs text-muted-foreground">Last ARI update: {safeDate(l.lastAriUpdate)}</p>
//             </div>
//             {l.status === "Live" && (
//                 <Button variant="outline" size="sm" className="rounded-full">
//                     <Power className="size-3.5" /> Pause
//                 </Button>
//             )}
//             <Button variant="ghost" size="sm" className="rounded-full">
//                 <Settings className="size-3.5" /> Settings
//             </Button>
//         </div>
//     );
// }

// function OpenTasks({ l }: { l: Listing }) {
//     return (
//         <AccountCard title="Open tasks" description="Things that need your attention.">
//             <div className="space-y-2">
//                 {l.openTasks.map((t) => (
//                     <div key={t.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm">
//                         <AlertCircle className={cn(
//                             "size-4 shrink-0",
//                             t.severity === "urgent" ? "text-destructive" : t.severity === "warn" ? "text-warning" : "text-muted-foreground",
//                         )} />
//                         <span className="flex-1">{t.label}</span>
//                         <Button variant="ghost" size="sm" className="rounded-full text-xs">View</Button>
//                     </div>
//                 ))}
//             </div>
//         </AccountCard>
//     );
// }

// function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
//     return (
//         <div className="flex flex-wrap gap-1 rounded-full border bg-card p-1">
//             {TABS.map((t) => (
//                 <button
//                     key={t}
//                     onClick={() => setTab(t)}
//                     className={cn(
//                         "rounded-full px-4 py-1.5 text-sm font-bold transition",
//                         tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary",
//                     )}
//                 >
//                     {t}
//                 </button>
//             ))}
//         </div>
//     );
// }

// /* ── Overview ── */
// function OverviewTab({ l }: { l: Listing }) {
//     const rooms = l.hotel.rooms ?? [];
//     return (
//         <>
//             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//                 {[
//                     { icon: TrendingUp, label: "Occupancy · 30d", value: `${Math.round((l.kpi?.occupancy ?? 0) * 100)}%` },
//                     { icon: DollarSign, label: "ADR", value: formatPrice(l.kpi?.adr ?? 0) },
//                     { icon: DollarSign, label: "RevPAR", value: formatPrice(l.kpi?.revpar ?? 0) },
//                     { icon: Star, label: "Quality score", value: `${l.kpi?.qualityScore ?? 0}/100` },
//                 ].map(({ icon: Icon, label, value }) => (
//                     <AccountCard key={label}>
//                         <Icon className="size-5 text-primary" />
//                         <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
//                         <p className="mt-0.5 font-display text-2xl">{value}</p>
//                     </AccountCard>
//                 ))}
//             </div>

//             <AccountCard title="Property details">
//                 <dl className="grid gap-4 sm:grid-cols-2">
//                     {[
//                         ["Category", hotelCategoryLabel[l.hotel.category] ?? "—"],
//                         ["Star rating", `${l.hotel.starRating ?? "—"}★`],
//                         ["Check-in", l.hotel.checkIn ?? "—"],
//                         ["Check-out", l.hotel.checkOut ?? "—"],
//                         ["Room types", String(rooms.length)],
//                         ["Free cancellation", l.hotel.freeCancellation ? "Yes" : "No"],
//                     ].map(([k, v]) => (
//                         <div key={k}>
//                             <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
//                             <dd className="mt-1 font-semibold">{v}</dd>
//                         </div>
//                     ))}
//                 </dl>
//             </AccountCard>

//             <AccountCard title="Amenities" description="These appear on your public page.">
//                 <div className="flex flex-wrap gap-2">
//                     {(l.hotel.amenities ?? []).map((a) => (
//                         <span key={a} className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold">
//                             {amenityLabel[a] ?? a}
//                         </span>
//                     ))}
//                     {(l.hotel.amenities ?? []).length === 0 && (
//                         <p className="text-sm text-muted-foreground">No amenities listed.</p>
//                     )}
//                 </div>
//             </AccountCard>

//             <AccountCard title="Room types">
//                 {rooms.length === 0 ? (
//                     <p className="py-4 text-center text-sm text-muted-foreground">No room types yet.</p>
//                 ) : (
//                     <div className="divide-y">
//                         {rooms.map((r) => (
//                             <div key={r.slug} className="flex flex-wrap items-center gap-3 py-3">
//                                 <BedDouble className="size-4 text-primary" />
//                                 <div className="min-w-0 flex-1">
//                                     <p className="font-semibold">{r.name}</p>
//                                     <p className="text-xs text-muted-foreground">
//                                         {r.bedType ?? "Bed"} · {r.sizeSqm ?? "—"} m² · sleeps {r.capacity ?? "—"}
//                                     </p>
//                                 </div>
//                                 <span className="font-display text-lg">
//                                     {formatPrice(r.priceUSD ?? 0)}
//                                     <span className="text-xs font-sans text-muted-foreground"> /night</span>
//                                 </span>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </AccountCard>
//         </>
//     );
// }

// /* ── Calendar ── */
// function CalendarTab({ l }: { l: Listing }) {
//     const rooms = l.hotel.rooms ?? [];
//     const days = 14;
//     const start = new Date();
//     const dates = Array.from({ length: days }, (_, i) => {
//         const d = new Date(start);
//         d.setDate(d.getDate() + i);
//         return d;
//     });

//     return (
//         <AccountCard
//             title="Availability & rates"
//             description="Next 14 days. Full calendar with per-night editing lives in the Partner Hub."
//             action={<Button variant="outline" size="sm" className="rounded-full">Open full calendar</Button>}
//         >
//             {rooms.length === 0 ? (
//                 <p className="py-6 text-center text-sm text-muted-foreground">No room types to display.</p>
//             ) : (
//                 <div className="overflow-x-auto">
//                     <table className="w-full text-sm">
//                         <thead>
//                             <tr className="border-b">
//                                 <th className="sticky left-0 bg-card px-3 py-2 text-left text-xs uppercase tracking-widest text-muted-foreground">
//                                     Room / Rate
//                                 </th>
//                                 {dates.map((d) => (
//                                     <th key={d.toISOString()} className="px-2 py-2 text-center text-xs font-bold">
//                                         {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
//                                     </th>
//                                 ))}
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {rooms.map((r) => (
//                                 <tr key={r.slug} className="border-b">
//                                     <td className="sticky left-0 bg-card px-3 py-2 text-xs font-semibold">{r.name}</td>
//                                     {dates.map((d, i) => {
//                                         const price = r.priceUSD ?? 0;
//                                         const soldOut = i % 5 === 0 && price > 300;
//                                         return (
//                                             <td key={d.toISOString()} className="px-1 py-1 text-center">
//                                                 <button className={cn(
//                                                     "w-full rounded-md px-1 py-1.5 text-xs font-semibold transition",
//                                                     soldOut ? "bg-destructive/10 text-destructive line-through" : "bg-success/10 text-success hover:bg-success/20",
//                                                 )}>
//                                                     {soldOut ? "—" : formatPrice(price).replace("$", "")}
//                                                 </button>
//                                             </td>
//                                         );
//                                     })}
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}
//             <p className="mt-3 text-xs text-muted-foreground">
//                 Click a cell to edit the price for that night. Bulk edit by date range is available in the Partner Hub.
//             </p>
//         </AccountCard>
//     );
// }

// /* ── Reservations ── */
// function ReservationsTab({ l }: { l: Listing }) {
//     const rs = l.reservations ?? [];
//     return (
//         <AccountCard
//             title="Reservations"
//             description="Recent and upcoming bookings for this property."
//             action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Export</Button>}
//         >
//             {rs.length === 0 ? (
//                 <p className="py-6 text-center text-sm text-muted-foreground">No reservations yet.</p>
//             ) : (
//                 <div className="divide-y">
//                     {rs.map((r) => (
//                         <div key={r.ref} className="flex flex-wrap items-center gap-4 py-3">
//                             <div className="min-w-0 flex-1">
//                                 <p className="font-semibold">
//                                     {r.guestName ?? "Guest"} <span className="text-xs text-muted-foreground">· {r.guestCountry ?? ""}</span>
//                                 </p>
//                                 <p className="text-xs text-muted-foreground">
//                                     {r.ref} · {r.nights} nights · {r.roomType}
//                                 </p>
//                                 <p className="text-xs text-muted-foreground">
//                                     {safeDateShort(r.arrival)} – {safeDateShort(r.departure)}
//                                     {" · "}{r.adults} adults{r.children > 0 ? `, ${r.children} children` : ""}
//                                 </p>
//                             </div>
//                             <StatusChip status={r.status} />
//                             <span className="font-display text-lg">{formatPrice(r.total ?? 0)}</span>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </AccountCard>
//     );
// }

// /* ── Reviews ── */
// function ReviewsTab({ l }: { l: Listing }) {
//     return (
//         <>
//             <AccountCard>
//                 <div className="flex flex-wrap items-center gap-6">
//                     <div>
//                         <p className="font-display text-6xl">{(l.kpi?.avgRating ?? 0).toFixed(1)}</p>
//                         <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
//                             <Star className="size-3.5 fill-gold text-gold" /> {l.kpi?.reviewCount ?? 0} verified reviews
//                         </p>
//                     </div>
//                     <div className="flex-1 space-y-1">
//                         {[5, 4, 3, 2, 1].map((s) => {
//                             const pct = s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1;
//                             return (
//                                 <div key={s} className="flex items-center gap-2">
//                                     <span className="w-6 text-xs font-bold">{s}★</span>
//                                     <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
//                                         <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
//                                     </div>
//                                     <span className="w-8 text-right text-xs text-muted-foreground">{pct}%</span>
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </AccountCard>

//             <AccountCard title="Recent reviews" action={<Button variant="outline" size="sm" className="rounded-full">View all</Button>}>
//                 <div className="space-y-3">
//                     {[
//                         { name: "M. Okafor", date: "2 Dec 2026", stars: 5, text: "Exceptional stay. The staff remembered our names from check-in." },
//                         { name: "K. Tanaka", date: "28 Nov 2026", stars: 5, text: "The suite was flawless. Breakfast selection is unmatched in Addis." },
//                         { name: "A. Rossi", date: "21 Nov 2026", stars: 4, text: "Great property, minor noise from the street. Would stay again." },
//                     ].map((r) => (
//                         <div key={r.name} className="rounded-xl border bg-background p-4">
//                             <div className="flex items-center justify-between">
//                                 <p className="font-semibold">{r.name}</p>
//                                 <div className="flex gap-0.5">
//                                     {Array.from({ length: 5 }).map((_, i) => (
//                                         <Star key={i} className={cn("size-3.5", i < r.stars ? "fill-gold text-gold" : "text-muted-foreground/30")} />
//                                     ))}
//                                 </div>
//                             </div>
//                             <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
//                             <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
//                         </div>
//                     ))}
//                 </div>
//             </AccountCard>
//         </>
//     );
// }

// /* ── Finance ── */
// function FinanceTab({ l }: { l: Listing }) {
//     return (
//         <>
//             <div className="grid gap-4 sm:grid-cols-3">
//                 <AccountCard>
//                     <DollarSign className="size-5 text-primary" />
//                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Revenue · 30d</p>
//                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.kpi?.revenue30d ?? 0)}</p>
//                 </AccountCard>
//                 <AccountCard>
//                     <Clock className="size-5 text-primary" />
//                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Next payout</p>
//                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.nextPayoutUSD ?? 0)}</p>
//                     <p className="text-xs text-muted-foreground">{safeDateShort(l.nextPayoutDate)}</p>
//                 </AccountCard>
//                 <AccountCard>
//                     <TrendingUp className="size-5 text-primary" />
//                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Commission</p>
//                     <p className="mt-0.5 font-display text-2xl">{l.commissionPct ?? 0}%</p>
//                     <p className="text-xs text-muted-foreground">Per the Chilimo contract</p>
//                 </AccountCard>
//             </div>

//             <AccountCard title="Payout history" action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Statements</Button>}>
//                 <div className="divide-y">
//                     {[
//                         { date: "2026-12-01", gross: 26400, commission: 3960, net: 22440, status: "Paid" },
//                         { date: "2026-11-24", gross: 21800, commission: 3270, net: 18530, status: "Paid" },
//                         { date: "2026-11-17", gross: 19620, commission: 2943, net: 16677, status: "Paid" },
//                     ].map((p) => (
//                         <div key={p.date} className="flex flex-wrap items-center gap-4 py-3 text-sm">
//                             <span className="w-24 font-semibold">{safeDateShort(p.date)}</span>
//                             <span className="text-muted-foreground">Gross {formatPrice(p.gross)}</span>
//                             <span className="text-muted-foreground">· Commission {formatPrice(p.commission)}</span>
//                             <span className="ml-auto font-display text-base">{formatPrice(p.net)}</span>
//                             <StatusChip status={p.status} tone="success" />
//                         </div>
//                     ))}
//                 </div>
//             </AccountCard>

//             <AccountCard title="Payment account" description="Where your payouts are sent.">
//                 <div className="flex flex-wrap items-center gap-3">
//                     <div className="min-w-0 flex-1">
//                         <p className="font-semibold">Commercial Bank of Ethiopia ···· 8821</p>
//                         <p className="text-xs text-muted-foreground">Verified · last changed 12 Aug 2026</p>
//                     </div>
//                     <Button variant="outline" size="sm" className="rounded-full">Update</Button>
//                 </div>
//             </AccountCard>
//         </>
//     );
// }











// // // src/routes/account.listings.$slug.tsx
// // import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
// // import { useState, Component, type ReactNode } from "react";
// // import {
// //     ArrowLeft, BedDouble, Calendar, DollarSign, MessageSquare, Star, TrendingUp,
// //     Users, Clock, AlertCircle, Download, Power, Settings, ExternalLink, AlertTriangle,
// // } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import { AccountCard, AccountPage } from "@/components/account/AccountShell";
// // import { StatusChip } from "@/components/account/primitives";
// // import { findListing, listingStatusTone, type Listing } from "@/lib/partner-listings";
// // import { amenityLabel, hotelCategoryLabel } from "@/lib/hotels";
// // import { formatPrice } from "@/lib/data";
// // import { cn } from "@/lib/utils";

// // export const Route = createFileRoute("/account/listings/$slug")({
// //     loader: ({ params }) => {
// //         // eslint-disable-next-line no-console
// //         console.log("[listing-detail] loading", params.slug);
// //         const l = findListing(params.slug);
// //         // eslint-disable-next-line no-console
// //         console.log("[listing-detail] resolved", l);
// //         if (!l) throw notFound();
// //         if (!l.hotel) {
// //             // Defensive: partner-listings created a broken entry because the hotel lookup failed
// //             console.error(
// //                 "[listing-detail] listing exists but hotel is missing",
// //                 { slug: params.slug, listing: l },
// //             );
// //             throw notFound();
// //         }
// //         return l;
// //     },
// //     head: ({ loaderData }) => ({
// //         meta: loaderData
// //             ? [
// //                 { title: `${loaderData.hotel.name} — Manage listing | Chilimo` },
// //                 { name: "robots", content: "noindex" },
// //             ]
// //             : [{ title: "Listing not found" }, { name: "robots", content: "noindex" }],
// //     }),
// //     component: ListingDetail,
// // });

// // const TABS = ["Overview", "Calendar", "Reservations", "Reviews", "Finance"] as const;
// // type Tab = (typeof TABS)[number];

// // function ListingDetail() {
// //     const l = Route.useLoaderData();
// //     const navigate = useNavigate();
// //     const [tab, setTab] = useState<Tab>("Overview");

// //     return (
// //         <AccountPage
// //             eyebrow={`Partner · ${hotelCategoryLabel[l.hotel.category]}`}
// //             title={l.hotel.name}
// //             intro={l.hotel.tagline}
// //             action={
// //                 <div className="flex gap-2">
// //                     <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/listings" })}>
// //                         <ArrowLeft className="size-4" /> All listings
// //                     </Button>
// //                     <Button asChild variant="outline" className="rounded-full">
// //                         <Link to="/hotels/$slug" params={{ slug: l.slug }}>
// //                             <ExternalLink className="size-4" /> Public page
// //                         </Link>
// //                     </Button>
// //                 </div>
// //             }
// //         >
// //             <StatusBanner l={l} />
// //             {l.openTasks.length > 0 && <OpenTasks l={l} />}
// //             <TabBar tab={tab} setTab={setTab} />
// //             <TabErrorBoundary tab={tab}>
// //                 {tab === "Overview" && <OverviewTab l={l} />}
// //                 {tab === "Calendar" && <CalendarTab l={l} />}
// //                 {tab === "Reservations" && <ReservationsTab l={l} />}
// //                 {tab === "Reviews" && <ReviewsTab l={l} />}
// //                 {tab === "Finance" && <FinanceTab l={l} />}
// //             </TabErrorBoundary>
// //         </AccountPage>
// //     );
// // }

// // /* ── Local error boundary: one tab crashing doesn't blank the page ── */
// // class TabErrorBoundary extends Component<{ tab: string; children: ReactNode }, { error: Error | null }> {
// //     state = { error: null as Error | null };
// //     static getDerivedStateFromError(error: Error) {
// //         return { error };
// //     }
// //     componentDidCatch(error: Error, info: unknown) {
// //         console.error(`[listing-detail] tab "${this.props.tab}" crashed`, error, info);
// //     }
// //     render() {
// //         if (this.state.error) {
// //             return (
// //                 <AccountCard>
// //                     <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
// //                         <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
// //                         <div>
// //                             <p className="font-semibold text-destructive">This tab failed to render</p>
// //                             <p className="mt-1 text-sm text-muted-foreground">
// //                                 {this.state.error.message || "Unknown error"}
// //                             </p>
// //                             <Button
// //                                 variant="outline"
// //                                 size="sm"
// //                                 className="mt-3 rounded-full"
// //                                 onClick={() => this.setState({ error: null })}
// //                             >
// //                                 Retry
// //                             </Button>
// //                         </div>
// //                     </div>
// //                 </AccountCard>
// //             );
// //         }
// //         return this.props.children;
// //     }
// // }

// // /* ── Status banner ── */
// // function StatusBanner({ l }: { l: Listing }) {
// //     return (
// //         <div className={cn(
// //             "flex flex-wrap items-center gap-3 rounded-2xl border p-4",
// //             l.status === "Live" && "border-success/30 bg-success/5",
// //             l.status === "Paused" && "border-warning/40 bg-warning/10",
// //             l.status === "In review" && "border-primary/30 bg-primary/5",
// //             l.status === "Needs changes" && "border-warning/40 bg-warning/10",
// //             l.status === "Suspended" && "border-destructive/30 bg-destructive/5",
// //         )}>
// //             <StatusChip status={l.status} tone={listingStatusTone[l.status]} />
// //             <div className="min-w-0 flex-1">
// //                 <p className="text-sm font-semibold">
// //                     {l.status === "Live" && "Your property is live and accepting bookings."}
// //                     {l.status === "Paused" && "Your property is paused — it's not accepting bookings."}
// //                     {l.status === "In review" && "Chilimo is reviewing your listing. This usually takes 2 business days."}
// //                     {l.status === "Needs changes" && "Chilimo requested changes. Check the tasks below."}
// //                     {l.status === "Suspended" && "Your listing is suspended. Contact partner support."}
// //                 </p>
// //                 <p className="text-xs text-muted-foreground">
// //                     Last ARI update: {new Date(l.lastAriUpdate).toLocaleString("en-GB")}
// //                 </p>
// //             </div>
// //             {l.status === "Live" && (
// //                 <Button variant="outline" size="sm" className="rounded-full">
// //                     <Power className="size-3.5" /> Pause
// //                 </Button>
// //             )}
// //             <Button variant="ghost" size="sm" className="rounded-full">
// //                 <Settings className="size-3.5" /> Settings
// //             </Button>
// //         </div>
// //     );
// // }

// // /* ── Open tasks ── */
// // function OpenTasks({ l }: { l: Listing }) {
// //     return (
// //         <AccountCard title="Open tasks" description="Things that need your attention.">
// //             <div className="space-y-2">
// //                 {l.openTasks.map((t) => (
// //                     <div key={t.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm">
// //                         <AlertCircle className={cn(
// //                             "size-4 shrink-0",
// //                             t.severity === "urgent" ? "text-destructive" : t.severity === "warn" ? "text-warning" : "text-muted-foreground",
// //                         )} />
// //                         <span className="flex-1">{t.label}</span>
// //                         <Button variant="ghost" size="sm" className="rounded-full text-xs">View</Button>
// //                     </div>
// //                 ))}
// //             </div>
// //         </AccountCard>
// //     );
// // }

// // /* ── Tab bar ── */
// // function TabBar({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
// //     return (
// //         <div className="flex flex-wrap gap-1 rounded-full border bg-card p-1">
// //             {TABS.map((t) => (
// //                 <button
// //                     key={t}
// //                     onClick={() => setTab(t)}
// //                     className={cn(
// //                         "rounded-full px-4 py-1.5 text-sm font-bold transition",
// //                         tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary",
// //                     )}
// //                 >
// //                     {t}
// //                 </button>
// //             ))}
// //         </div>
// //     );
// // }

// // /* ─── Overview ─── */
// // function OverviewTab({ l }: { l: Listing }) {
// //     return (
// //         <>
// //             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
// //                 {[
// //                     { icon: TrendingUp, label: "Occupancy · 30d", value: `${Math.round(l.kpi.occupancy * 100)}%` },
// //                     { icon: DollarSign, label: "ADR", value: formatPrice(l.kpi.adr) },
// //                     { icon: DollarSign, label: "RevPAR", value: formatPrice(l.kpi.revpar) },
// //                     { icon: Star, label: "Quality score", value: `${l.kpi.qualityScore}/100` },
// //                 ].map(({ icon: Icon, label, value }) => (
// //                     <AccountCard key={label}>
// //                         <Icon className="size-5 text-primary" />
// //                         <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
// //                         <p className="mt-0.5 font-display text-2xl">{value}</p>
// //                     </AccountCard>
// //                 ))}
// //             </div>

// //             <AccountCard title="Property details">
// //                 <dl className="grid gap-4 sm:grid-cols-2">
// //                     {[
// //                         ["Category", hotelCategoryLabel[l.hotel.category]],
// //                         ["Star rating", `${l.hotel.starRating}★`],
// //                         ["Check-in", l.hotel.checkIn],
// //                         ["Check-out", l.hotel.checkOut],
// //                         ["Room types", String(l.hotel.rooms.length)],
// //                         ["Free cancellation", l.hotel.freeCancellation ? "Yes" : "No"],
// //                     ].map(([k, v]) => (
// //                         <div key={k}>
// //                             <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
// //                             <dd className="mt-1 font-semibold">{v}</dd>
// //                         </div>
// //                     ))}
// //                 </dl>
// //             </AccountCard>

// //             <AccountCard title="Amenities" description="These appear on your public page.">
// //                 <div className="flex flex-wrap gap-2">
// //                     {l.hotel.amenities.map((a) => (
// //                         <span key={a} className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold">
// //                             {amenityLabel[a]}
// //                         </span>
// //                     ))}
// //                 </div>
// //             </AccountCard>

// //             <AccountCard title="Room types">
// //                 <div className="divide-y">
// //                     {l.hotel.rooms.map((r) => (
// //                         <div key={r.slug} className="flex flex-wrap items-center gap-3 py-3">
// //                             <BedDouble className="size-4 text-primary" />
// //                             <div className="min-w-0 flex-1">
// //                                 <p className="font-semibold">{r.name}</p>
// //                                 <p className="text-xs text-muted-foreground">{r.bedType} · {r.sizeSqm} m² · sleeps {r.capacity}</p>
// //                             </div>
// //                             <span className="font-display text-lg">
// //                                 {formatPrice(r.priceUSD)}<span className="text-xs font-sans text-muted-foreground"> /night</span>
// //                             </span>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </AccountCard>
// //         </>
// //     );
// // }

// // /* ─── Calendar ─── */
// // function CalendarTab({ l }: { l: Listing }) {
// //     const days = 14;
// //     const start = new Date();
// //     const dates = Array.from({ length: days }, (_, i) => {
// //         const d = new Date(start);
// //         d.setDate(d.getDate() + i);
// //         return d;
// //     });

// //     return (
// //         <AccountCard
// //             title="Availability & rates"
// //             description="Next 14 days. Full calendar with per-night editing lives in the Partner Hub."
// //             action={<Button variant="outline" size="sm" className="rounded-full">Open full calendar</Button>}
// //         >
// //             <div className="overflow-x-auto">
// //                 <table className="w-full text-sm">
// //                     <thead>
// //                         <tr className="border-b">
// //                             <th className="sticky left-0 bg-card px-3 py-2 text-left text-xs uppercase tracking-widest text-muted-foreground">
// //                                 Room / Rate
// //                             </th>
// //                             {dates.map((d) => (
// //                                 <th key={d.toISOString()} className="px-2 py-2 text-center text-xs font-bold">
// //                                     {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
// //                                 </th>
// //                             ))}
// //                         </tr>
// //                     </thead>
// //                     <tbody>
// //                         {l.hotel.rooms.map((r) => (
// //                             <tr key={r.slug} className="border-b">
// //                                 <td className="sticky left-0 bg-card px-3 py-2 text-xs font-semibold">{r.name}</td>
// //                                 {dates.map((d, i) => {
// //                                     const soldOut = i % 5 === 0 && r.priceUSD > 300;
// //                                     return (
// //                                         <td key={d.toISOString()} className="px-1 py-1 text-center">
// //                                             <button className={cn(
// //                                                 "w-full rounded-md px-1 py-1.5 text-xs font-semibold transition",
// //                                                 soldOut ? "bg-destructive/10 text-destructive line-through" : "bg-success/10 text-success hover:bg-success/20",
// //                                             )}>
// //                                                 {soldOut ? "—" : formatPrice(r.priceUSD).replace("$", "")}
// //                                             </button>
// //                                         </td>
// //                                     );
// //                                 })}
// //                             </tr>
// //                         ))}
// //                     </tbody>
// //                 </table>
// //             </div>
// //             <p className="mt-3 text-xs text-muted-foreground">
// //                 Click a cell to edit the price for that night. Bulk edit by date range is available in the Partner Hub.
// //             </p>
// //         </AccountCard>
// //     );
// // }

// // /* ─── Reservations ─── */
// // function ReservationsTab({ l }: { l: Listing }) {
// //     return (
// //         <AccountCard
// //             title="Reservations"
// //             description="Recent and upcoming bookings for this property."
// //             action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Export</Button>}
// //         >
// //             {l.reservations.length === 0 ? (
// //                 <p className="py-6 text-center text-sm text-muted-foreground">No reservations yet.</p>
// //             ) : (
// //                 <div className="divide-y">
// //                     {l.reservations.map((r) => (
// //                         <div key={r.ref} className="flex flex-wrap items-center gap-4 py-3">
// //                             <div className="min-w-0 flex-1">
// //                                 <p className="font-semibold">
// //                                     {r.guestName} <span className="text-xs text-muted-foreground">· {r.guestCountry}</span>
// //                                 </p>
// //                                 <p className="text-xs text-muted-foreground">{r.ref} · {r.nights} nights · {r.roomType}</p>
// //                                 <p className="text-xs text-muted-foreground">
// //                                     {new Date(r.arrival).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} –{" "}
// //                                     {new Date(r.departure).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
// //                                     {" · "}{r.adults} adults{r.children > 0 ? `, ${r.children} children` : ""}
// //                                 </p>
// //                             </div>
// //                             <StatusChip status={r.status} />
// //                             <span className="font-display text-lg">{formatPrice(r.total)}</span>
// //                         </div>
// //                     ))}
// //                 </div>
// //             )}
// //         </AccountCard>
// //     );
// // }

// // /* ─── Reviews ─── */
// // function ReviewsTab({ l }: { l: Listing }) {
// //     return (
// //         <>
// //             <AccountCard>
// //                 <div className="flex flex-wrap items-center gap-6">
// //                     <div>
// //                         <p className="font-display text-6xl">{l.kpi.avgRating.toFixed(1)}</p>
// //                         <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
// //                             <Star className="size-3.5 fill-gold text-gold" /> {l.kpi.reviewCount} verified reviews
// //                         </p>
// //                     </div>
// //                     <div className="flex-1 space-y-1">
// //                         {[5, 4, 3, 2, 1].map((s) => {
// //                             const pct = s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1;
// //                             return (
// //                                 <div key={s} className="flex items-center gap-2">
// //                                     <span className="w-6 text-xs font-bold">{s}★</span>
// //                                     <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
// //                                         <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
// //                                     </div>
// //                                     <span className="w-8 text-right text-xs text-muted-foreground">{pct}%</span>
// //                                 </div>
// //                             );
// //                         })}
// //                     </div>
// //                 </div>
// //             </AccountCard>

// //             <AccountCard title="Recent reviews" action={<Button variant="outline" size="sm" className="rounded-full">View all</Button>}>
// //                 <div className="space-y-3">
// //                     {[
// //                         { name: "M. Okafor", date: "2 Dec 2026", stars: 5, text: "Exceptional stay. The staff remembered our names from check-in." },
// //                         { name: "K. Tanaka", date: "28 Nov 2026", stars: 5, text: "The suite was flawless. Breakfast selection is unmatched in Addis." },
// //                         { name: "A. Rossi", date: "21 Nov 2026", stars: 4, text: "Great property, minor noise from the street. Would stay again." },
// //                     ].map((r) => (
// //                         <div key={r.name} className="rounded-xl border bg-background p-4">
// //                             <div className="flex items-center justify-between">
// //                                 <p className="font-semibold">{r.name}</p>
// //                                 <div className="flex gap-0.5">
// //                                     {Array.from({ length: 5 }).map((_, i) => (
// //                                         <Star key={i} className={cn("size-3.5", i < r.stars ? "fill-gold text-gold" : "text-muted-foreground/30")} />
// //                                     ))}
// //                                 </div>
// //                             </div>
// //                             <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
// //                             <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </AccountCard>
// //         </>
// //     );
// // }

// // /* ─── Finance ─── */
// // function FinanceTab({ l }: { l: Listing }) {
// //     return (
// //         <>
// //             <div className="grid gap-4 sm:grid-cols-3">
// //                 <AccountCard>
// //                     <DollarSign className="size-5 text-primary" />
// //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Revenue · 30d</p>
// //                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.kpi.revenue30d)}</p>
// //                 </AccountCard>
// //                 <AccountCard>
// //                     <Clock className="size-5 text-primary" />
// //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Next payout</p>
// //                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.nextPayoutUSD)}</p>
// //                     <p className="text-xs text-muted-foreground">
// //                         {new Date(l.nextPayoutDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
// //                     </p>
// //                 </AccountCard>
// //                 <AccountCard>
// //                     <TrendingUp className="size-5 text-primary" />
// //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Commission</p>
// //                     <p className="mt-0.5 font-display text-2xl">{l.commissionPct}%</p>
// //                     <p className="text-xs text-muted-foreground">Per the Chilimo contract</p>
// //                 </AccountCard>
// //             </div>

// //             <AccountCard title="Payout history" action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Statements</Button>}>
// //                 <div className="divide-y">
// //                     {[
// //                         { date: "2026-12-01", gross: 26400, commission: 3960, net: 22440, status: "Paid" },
// //                         { date: "2026-11-24", gross: 21800, commission: 3270, net: 18530, status: "Paid" },
// //                         { date: "2026-11-17", gross: 19620, commission: 2943, net: 16677, status: "Paid" },
// //                     ].map((p) => (
// //                         <div key={p.date} className="flex flex-wrap items-center gap-4 py-3 text-sm">
// //                             <span className="w-24 font-semibold">{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
// //                             <span className="text-muted-foreground">Gross {formatPrice(p.gross)}</span>
// //                             <span className="text-muted-foreground">· Commission {formatPrice(p.commission)}</span>
// //                             <span className="ml-auto font-display text-base">{formatPrice(p.net)}</span>
// //                             <StatusChip status={p.status} tone="success" />
// //                         </div>
// //                     ))}
// //                 </div>
// //             </AccountCard>

// //             <AccountCard title="Payment account" description="Where your payouts are sent.">
// //                 <div className="flex flex-wrap items-center gap-3">
// //                     <div className="min-w-0 flex-1">
// //                         <p className="font-semibold">Commercial Bank of Ethiopia ···· 8821</p>
// //                         <p className="text-xs text-muted-foreground">Verified · last changed 12 Aug 2026</p>
// //                     </div>
// //                     <Button variant="outline" size="sm" className="rounded-full">Update</Button>
// //                 </div>
// //             </AccountCard>
// //         </>
// //     );
// // }




















// // // // src/routes/account.listings.$slug.tsx
// // // import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
// // // import { useState } from "react";
// // // import {
// // //     ArrowLeft, BedDouble, Calendar, DollarSign, MessageSquare, Star, TrendingUp,
// // //     Users, Clock, AlertCircle, Download, Power, Settings, ExternalLink,
// // // } from "lucide-react";
// // // import { Button } from "@/components/ui/button";
// // // import { AccountCard, AccountPage } from "@/components/account/AccountShell";
// // // import { StatusChip } from "@/components/account/primitives";
// // // import { findListing, listingStatusTone, type Listing } from "@/lib/partner-listings";
// // // import { amenityLabel, hotelCategoryLabel } from "@/lib/hotels";
// // // import { formatPrice } from "@/lib/data";
// // // import { cn } from "@/lib/utils";

// // // export const Route = createFileRoute("/account/listings/$slug")({
// // //     loader: ({ params }) => {
// // //         const l = findListing(params.slug);
// // //         if (!l) throw notFound();
// // //         return l;
// // //     },
// // //     head: ({ loaderData }) => ({
// // //         meta: loaderData
// // //             ? [{ title: `${loaderData.hotel.name} — Manage listing | Chilimo` }, { name: "robots", content: "noindex" }]
// // //             : [{ title: "Listing not found" }, { name: "robots", content: "noindex" }],
// // //     }),
// // //     component: ListingDetail,
// // // });

// // // const TABS = ["Overview", "Calendar", "Reservations", "Reviews", "Finance"] as const;
// // // type Tab = (typeof TABS)[number];

// // // function ListingDetail() {
// // //     const l = Route.useLoaderData();
// // //     const navigate = useNavigate();
// // //     const [tab, setTab] = useState<Tab>("Overview");

// // //     return (
// // //         <AccountPage
// // //             eyebrow={`Partner · ${hotelCategoryLabel[l.hotel.category]}`}
// // //             title={l.hotel.name}
// // //             intro={l.hotel.tagline}
// // //             action={
// // //                 <div className="flex gap-2">
// // //                     <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/listings" })}>
// // //                         <ArrowLeft className="size-4" /> All listings
// // //                     </Button>
// // //                     <Button asChild variant="outline" className="rounded-full">
// // //                         <Link to="/hotels/$slug" params={{ slug: l.slug }}>
// // //                             <ExternalLink className="size-4" /> Public page
// // //                         </Link>
// // //                     </Button>
// // //                 </div>
// // //             }
// // //         >
// // //             {/* Status banner */}
// // //             <div className={cn(
// // //                 "flex flex-wrap items-center gap-3 rounded-2xl border p-4",
// // //                 l.status === "Live" && "border-success/30 bg-success/5",
// // //                 l.status === "Paused" && "border-warning/40 bg-warning/10",
// // //                 l.status === "In review" && "border-primary/30 bg-primary/5",
// // //                 l.status === "Needs changes" && "border-warning/40 bg-warning/10",
// // //                 l.status === "Suspended" && "border-destructive/30 bg-destructive/5",
// // //             )}>
// // //                 <StatusChip status={l.status} tone={listingStatusTone[l.status]} />
// // //                 <div className="min-w-0 flex-1">
// // //                     <p className="text-sm font-semibold">
// // //                         {l.status === "Live" && "Your property is live and accepting bookings."}
// // //                         {l.status === "Paused" && "Your property is paused — it's not accepting bookings."}
// // //                         {l.status === "In review" && "Chilimo is reviewing your listing. This usually takes 2 business days."}
// // //                         {l.status === "Needs changes" && "Chilimo requested changes. Check the tasks below."}
// // //                         {l.status === "Suspended" && "Your listing is suspended. Contact partner support."}
// // //                     </p>
// // //                     <p className="text-xs text-muted-foreground">Last ARI update: {new Date(l.lastAriUpdate).toLocaleString("en-GB")}</p>
// // //                 </div>
// // //                 {l.status === "Live" && (
// // //                     <Button variant="outline" size="sm" className="rounded-full">
// // //                         <Power className="size-3.5" /> Pause
// // //                     </Button>
// // //                 )}
// // //                 <Button variant="ghost" size="sm" className="rounded-full">
// // //                     <Settings className="size-3.5" /> Settings
// // //                 </Button>
// // //             </div>

// // //             {/* Open tasks */}
// // //             {l.openTasks.length > 0 && (
// // //                 <AccountCard title="Open tasks" description="Things that need your attention.">
// // //                     <div className="space-y-2">
// // //                         {l.openTasks.map((t) => (
// // //                             <div key={t.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm">
// // //                                 <AlertCircle className={cn(
// // //                                     "size-4 shrink-0",
// // //                                     t.severity === "urgent" ? "text-destructive" : t.severity === "warn" ? "text-warning" : "text-muted-foreground",
// // //                                 )} />
// // //                                 <span className="flex-1">{t.label}</span>
// // //                                 <Button variant="ghost" size="sm" className="rounded-full text-xs">View</Button>
// // //                             </div>
// // //                         ))}
// // //                     </div>
// // //                 </AccountCard>
// // //             )}

// // //             {/* Tab nav */}
// // //             <div className="flex flex-wrap gap-1 rounded-full border bg-card p-1">
// // //                 {TABS.map((t) => (
// // //                     <button
// // //                         key={t}
// // //                         onClick={() => setTab(t)}
// // //                         className={cn(
// // //                             "rounded-full px-4 py-1.5 text-sm font-bold transition",
// // //                             tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary",
// // //                         )}
// // //                     >
// // //                         {t}
// // //                     </button>
// // //                 ))}
// // //             </div>

// // //             {tab === "Overview" && <OverviewTab l={l} />}
// // //             {tab === "Calendar" && <CalendarTab l={l} />}
// // //             {tab === "Reservations" && <ReservationsTab l={l} />}
// // //             {tab === "Reviews" && <ReviewsTab l={l} />}
// // //             {tab === "Finance" && <FinanceTab l={l} />}
// // //         </AccountPage>
// // //     );
// // // }

// // // /* ─── Overview ─── */
// // // function OverviewTab({ l }: { l: Listing }) {
// // //     return (
// // //         <>
// // //             <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
// // //                 {[
// // //                     { icon: TrendingUp, label: "Occupancy · 30d", value: `${Math.round(l.kpi.occupancy * 100)}%` },
// // //                     { icon: DollarSign, label: "ADR", value: formatPrice(l.kpi.adr) },
// // //                     { icon: DollarSign, label: "RevPAR", value: formatPrice(l.kpi.revpar) },
// // //                     { icon: Star, label: "Quality score", value: `${l.kpi.qualityScore}/100` },
// // //                 ].map(({ icon: Icon, label, value }) => (
// // //                     <AccountCard key={label}>
// // //                         <Icon className="size-5 text-primary" />
// // //                         <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
// // //                         <p className="mt-0.5 font-display text-2xl">{value}</p>
// // //                     </AccountCard>
// // //                 ))}
// // //             </div>

// // //             <AccountCard title="Property details">
// // //                 <dl className="grid gap-4 sm:grid-cols-2">
// // //                     {[
// // //                         ["Category", hotelCategoryLabel[l.hotel.category]],
// // //                         ["Star rating", `${l.hotel.starRating}★`],
// // //                         ["Check-in", l.hotel.checkIn],
// // //                         ["Check-out", l.hotel.checkOut],
// // //                         ["Room types", String(l.hotel.rooms.length)],
// // //                         ["Free cancellation", l.hotel.freeCancellation ? "Yes" : "No"],
// // //                     ].map(([k, v]) => (
// // //                         <div key={k}>
// // //                             <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
// // //                             <dd className="mt-1 font-semibold">{v}</dd>
// // //                         </div>
// // //                     ))}
// // //                 </dl>
// // //             </AccountCard>

// // //             <AccountCard title="Amenities" description="These appear on your public page.">
// // //                 <div className="flex flex-wrap gap-2">
// // //                     {l.hotel.amenities.map((a) => (
// // //                         <span key={a} className="rounded-full bg-secondary/60 px-3 py-1 text-xs font-semibold">
// // //                             {amenityLabel[a]}
// // //                         </span>
// // //                     ))}
// // //                 </div>
// // //             </AccountCard>

// // //             <AccountCard title="Room types">
// // //                 <div className="divide-y">
// // //                     {l.hotel.rooms.map((r) => (
// // //                         <div key={r.slug} className="flex flex-wrap items-center gap-3 py-3">
// // //                             <BedDouble className="size-4 text-primary" />
// // //                             <div className="min-w-0 flex-1">
// // //                                 <p className="font-semibold">{r.name}</p>
// // //                                 <p className="text-xs text-muted-foreground">{r.bedType} · {r.sizeSqm} m² · sleeps {r.capacity}</p>
// // //                             </div>
// // //                             <span className="font-display text-lg">{formatPrice(r.priceUSD)}<span className="text-xs font-sans text-muted-foreground"> /night</span></span>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </AccountCard>
// // //         </>
// // //     );
// // // }

// // // /* ─── Calendar (simplified ARI grid) ─── */
// // // function CalendarTab({ l }: { l: Listing }) {
// // //     const days = 14;
// // //     const start = new Date();
// // //     const dates = Array.from({ length: days }, (_, i) => {
// // //         const d = new Date(start);
// // //         d.setDate(d.getDate() + i);
// // //         return d;
// // //     });

// // //     return (
// // //         <AccountCard
// // //             title="Availability & rates"
// // //             description="Next 14 days. Full calendar with per-night editing lives in the Partner Hub."
// // //             action={<Button variant="outline" size="sm" className="rounded-full">Open full calendar</Button>}
// // //         >
// // //             <div className="overflow-x-auto">
// // //                 <table className="w-full text-sm">
// // //                     <thead>
// // //                         <tr className="border-b">
// // //                             <th className="sticky left-0 bg-card px-3 py-2 text-left text-xs uppercase tracking-widest text-muted-foreground">
// // //                                 Room / Rate
// // //                             </th>
// // //                             {dates.map((d) => (
// // //                                 <th key={d.toISOString()} className="px-2 py-2 text-center text-xs font-bold">
// // //                                     {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
// // //                                 </th>
// // //                             ))}
// // //                         </tr>
// // //                     </thead>
// // //                     <tbody>
// // //                         {l.hotel.rooms.map((r) => (
// // //                             <tr key={r.slug} className="border-b">
// // //                                 <td className="sticky left-0 bg-card px-3 py-2 text-xs font-semibold">{r.name}</td>
// // //                                 {dates.map((d, i) => {
// // //                                     const soldOut = i % 5 === 0 && r.priceUSD > 300;
// // //                                     return (
// // //                                         <td key={d.toISOString()} className="px-1 py-1 text-center">
// // //                                             <button
// // //                                                 className={cn(
// // //                                                     "w-full rounded-md px-1 py-1.5 text-xs font-semibold transition",
// // //                                                     soldOut
// // //                                                         ? "bg-destructive/10 text-destructive line-through"
// // //                                                         : "bg-success/10 text-success hover:bg-success/20",
// // //                                                 )}
// // //                                             >
// // //                                                 {soldOut ? "—" : formatPrice(r.priceUSD).replace("$", "")}
// // //                                             </button>
// // //                                         </td>
// // //                                     );
// // //                                 })}
// // //                             </tr>
// // //                         ))}
// // //                     </tbody>
// // //                 </table>
// // //             </div>
// // //             <p className="mt-3 text-xs text-muted-foreground">
// // //                 Click a cell to edit the price for that night. Bulk edit by date range is available in the Partner Hub.
// // //             </p>
// // //         </AccountCard>
// // //     );
// // // }

// // // /* ─── Reservations ─── */
// // // function ReservationsTab({ l }: { l: Listing }) {
// // //     return (
// // //         <AccountCard
// // //             title="Reservations"
// // //             description="Recent and upcoming bookings for this property."
// // //             action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Export</Button>}
// // //         >
// // //             {l.reservations.length === 0 ? (
// // //                 <p className="py-6 text-center text-sm text-muted-foreground">No reservations yet.</p>
// // //             ) : (
// // //                 <div className="divide-y">
// // //                     {l.reservations.map((r) => (
// // //                         <div key={r.ref} className="flex flex-wrap items-center gap-4 py-3">
// // //                             <div className="min-w-0 flex-1">
// // //                                 <p className="font-semibold">{r.guestName} <span className="text-xs text-muted-foreground">· {r.guestCountry}</span></p>
// // //                                 <p className="text-xs text-muted-foreground">
// // //                                     {r.ref} · {r.nights} nights · {r.roomType}
// // //                                 </p>
// // //                                 <p className="text-xs text-muted-foreground">
// // //                                     {new Date(r.arrival).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} –{" "}
// // //                                     {new Date(r.departure).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
// // //                                     {" · "}{r.adults} adults{r.children > 0 ? `, ${r.children} children` : ""}
// // //                                 </p>
// // //                             </div>
// // //                             <StatusChip status={r.status} />
// // //                             <span className="font-display text-lg">{formatPrice(r.total)}</span>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             )}
// // //         </AccountCard>
// // //     );
// // // }

// // // /* ─── Reviews ─── */
// // // function ReviewsTab({ l }: { l: Listing }) {
// // //     return (
// // //         <>
// // //             <AccountCard>
// // //                 <div className="flex flex-wrap items-center gap-6">
// // //                     <div>
// // //                         <p className="font-display text-6xl">{l.kpi.avgRating.toFixed(1)}</p>
// // //                         <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
// // //                             <Star className="size-3.5 fill-gold text-gold" /> {l.kpi.reviewCount} verified reviews
// // //                         </p>
// // //                     </div>
// // //                     <div className="flex-1 space-y-1">
// // //                         {[5, 4, 3, 2, 1].map((s) => {
// // //                             const pct = s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : s === 2 ? 1 : 1;
// // //                             return (
// // //                                 <div key={s} className="flex items-center gap-2">
// // //                                     <span className="w-6 text-xs font-bold">{s}★</span>
// // //                                     <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
// // //                                         <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
// // //                                     </div>
// // //                                     <span className="w-8 text-right text-xs text-muted-foreground">{pct}%</span>
// // //                                 </div>
// // //                             );
// // //                         })}
// // //                     </div>
// // //                 </div>
// // //             </AccountCard>

// // //             <AccountCard title="Recent reviews" action={<Button variant="outline" size="sm" className="rounded-full">View all</Button>}>
// // //                 <div className="space-y-3">
// // //                     {[
// // //                         { name: "M. Okafor", date: "2 Dec 2026", stars: 5, text: "Exceptional stay. The staff remembered our names from check-in." },
// // //                         { name: "K. Tanaka", date: "28 Nov 2026", stars: 5, text: "The suite was flawless. Breakfast selection is unmatched in Addis." },
// // //                         { name: "A. Rossi", date: "21 Nov 2026", stars: 4, text: "Great property, minor noise from the street. Would stay again." },
// // //                     ].map((r) => (
// // //                         <div key={r.name} className="rounded-xl border bg-background p-4">
// // //                             <div className="flex items-center justify-between">
// // //                                 <p className="font-semibold">{r.name}</p>
// // //                                 <div className="flex gap-0.5">
// // //                                     {Array.from({ length: 5 }).map((_, i) => (
// // //                                         <Star key={i} className={cn("size-3.5", i < r.stars ? "fill-gold text-gold" : "text-muted-foreground/30")} />
// // //                                     ))}
// // //                                 </div>
// // //                             </div>
// // //                             <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
// // //                             <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </AccountCard>
// // //         </>
// // //     );
// // // }

// // // /* ─── Finance ─── */
// // // function FinanceTab({ l }: { l: Listing }) {
// // //     return (
// // //         <>
// // //             <div className="grid gap-4 sm:grid-cols-3">
// // //                 <AccountCard>
// // //                     <DollarSign className="size-5 text-primary" />
// // //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Revenue · 30d</p>
// // //                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.kpi.revenue30d)}</p>
// // //                 </AccountCard>
// // //                 <AccountCard>
// // //                     <Clock className="size-5 text-primary" />
// // //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Next payout</p>
// // //                     <p className="mt-0.5 font-display text-2xl">{formatPrice(l.nextPayoutUSD)}</p>
// // //                     <p className="text-xs text-muted-foreground">{new Date(l.nextPayoutDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</p>
// // //                 </AccountCard>
// // //                 <AccountCard>
// // //                     <TrendingUp className="size-5 text-primary" />
// // //                     <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Commission</p>
// // //                     <p className="mt-0.5 font-display text-2xl">{l.commissionPct}%</p>
// // //                     <p className="text-xs text-muted-foreground">Per the Chilimo contract</p>
// // //                 </AccountCard>
// // //             </div>

// // //             <AccountCard title="Payout history" action={<Button variant="outline" size="sm" className="rounded-full"><Download className="size-3.5" /> Statements</Button>}>
// // //                 <div className="divide-y">
// // //                     {[
// // //                         { date: "2026-12-01", gross: 26400, commission: 3960, net: 22440, status: "Paid" },
// // //                         { date: "2026-11-24", gross: 21800, commission: 3270, net: 18530, status: "Paid" },
// // //                         { date: "2026-11-17", gross: 19620, commission: 2943, net: 16677, status: "Paid" },
// // //                     ].map((p) => (
// // //                         <div key={p.date} className="flex flex-wrap items-center gap-4 py-3 text-sm">
// // //                             <span className="w-24 font-semibold">{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
// // //                             <span className="text-muted-foreground">Gross {formatPrice(p.gross)}</span>
// // //                             <span className="text-muted-foreground">· Commission {formatPrice(p.commission)}</span>
// // //                             <span className="ml-auto font-display text-base">{formatPrice(p.net)}</span>
// // //                             <StatusChip status={p.status} tone="success" />
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             </AccountCard>

// // //             <AccountCard title="Payment account" description="Where your payouts are sent.">
// // //                 <div className="flex flex-wrap items-center gap-3">
// // //                     <div className="min-w-0 flex-1">
// // //                         <p className="font-semibold">Commercial Bank of Ethiopia ···· 8821</p>
// // //                         <p className="text-xs text-muted-foreground">Verified · last changed 12 Aug 2026</p>
// // //                     </div>
// // //                     <Button variant="outline" size="sm" className="rounded-full">Update</Button>
// // //                 </div>
// // //             </AccountCard>
// // //         </>
// // //     );
// // // }