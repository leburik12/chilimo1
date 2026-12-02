// src/routes/account.bookings.$ref.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
    ArrowLeft, Calendar, Clock, Download, FileText, MapPin, MessageSquare,
    Plane, ShieldCheck, User, Users, AlertCircle, CheckCircle2, XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import { findBooking, type BookingDocument } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/bookings/$ref")({
    loader: ({ params }) => {
        const b = findBooking(params.ref);
        if (!b) throw notFound();
        return b;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [{ title: `${loaderData.tour.name} — ${loaderData.ref} | Chilimo` }, { name: "robots", content: "noindex" }]
            : [{ title: "Booking not found" }, { name: "robots", content: "noindex" }],
    }),
    component: BookingDetail,
});

const DOC_ICON: Record<BookingDocument["kind"], typeof FileText> = {
    voucher: FileText, receipt: FileText, itinerary: MapPin, visa: ShieldCheck, insurance: ShieldCheck,
};

function BookingDetail() {
    const b = Route.useLoaderData();
    const navigate = useNavigate();
    const paidPct = (b.paid / b.total) * 100;
    const isUpcoming = b.status !== "Completed" && b.status !== "Cancelled";
    const isPending = b.status === "Pending payment";

    const timeline = [
        { label: "Booking created", date: b.createdAt, done: true },
        { label: "Deposit received", date: b.paid > 0 ? "2026-11-15" : undefined, done: b.paid > 0 },
        { label: "Balance paid", date: b.paid >= b.total ? b.createdAt : undefined, done: b.paid >= b.total },
        { label: "Travel documents issued", date: b.documents.length > 0 ? "2026-11-20" : undefined, done: b.documents.length > 0 },
        { label: "Departure", date: b.departureDate, done: false },
        { label: "Return", date: b.endDate, done: false },
    ];

    return (
        <AccountPage
            eyebrow={`Booking ${b.ref}`}
            title={b.tour.name}
            intro={`${b.travelers.length} traveler${b.travelers.length === 1 ? "" : "s"} · ${b.tour.days} days · ${b.tour.difficulty}`}
            action={
                <div className="flex gap-2">
                    <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/bookings" })}>
                        <ArrowLeft className="size-4" /> All bookings
                    </Button>
                    <Button asChild variant="gold" className="rounded-full">
                        <Link to="/tours/$slug" params={{ slug: b.tour.slug }}>View tour</Link>
                    </Button>
                </div>
            }
        >
            {/* Status banner */}
            <div
                className={cn(
                    "flex items-start gap-3 rounded-2xl border p-4",
                    b.status === "Confirmed" && "border-success/30 bg-success/5",
                    b.status === "Pending payment" && "border-warning/40 bg-warning/10",
                    b.status === "Completed" && "border-border bg-muted/40",
                    b.status === "Cancelled" && "border-destructive/30 bg-destructive/5",
                )}
            >
                {b.status === "Confirmed" && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />}
                {b.status === "Pending payment" && <AlertCircle className="mt-0.5 size-5 shrink-0 text-warning" />}
                {b.status === "Completed" && <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
                {b.status === "Cancelled" && <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" />}
                <div className="flex-1">
                    <p className="font-semibold">
                        {b.status === "Confirmed" && "Your booking is confirmed."}
                        {b.status === "Pending payment" && "Balance due before departure."}
                        {b.status === "Completed" && "This journey is complete."}
                        {b.status === "Cancelled" && "This booking was cancelled."}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{b.notes ?? "All documents and updates are in your account."}</p>
                </div>
                {isPending && (
                    <Button asChild variant="gold" size="sm" className="rounded-full">
                        <Link to="/account/payments">Pay balance</Link>
                    </Button>
                )}
            </div>

            {/* Key facts */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { icon: Calendar, label: "Departure", value: new Date(b.departureDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) },
                    { icon: Calendar, label: "Return", value: new Date(b.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) },
                    { icon: Users, label: "Travelers", value: String(b.travelers.length) },
                    { icon: Clock, label: "Duration", value: `${b.tour.days} days` },
                ].map(({ icon: Icon, label, value }) => (
                    <AccountCard key={label}>
                        <Icon className="size-5 text-primary" />
                        <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
                        <p className="mt-0.5 font-display text-lg">{value}</p>
                    </AccountCard>
                ))}
            </div>

            {/* Payment summary */}
            <AccountCard title="Payment summary">
                <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <p className="text-xs text-muted-foreground">Paid</p>
                        <p className="font-display text-2xl text-success">{formatPrice(b.paid)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Balance</p>
                        <p className="font-display text-2xl">{formatPrice(b.total - b.paid)}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="font-display text-2xl">{formatPrice(b.total)}</p>
                    </div>
                </div>
                <Progress value={paidPct} className="mt-4 h-2" />
            </AccountCard>

            {/* Timeline */}
            {isUpcoming && (
                <AccountCard title="Journey timeline">
                    <ol className="relative space-y-5 border-l-2 border-border pl-6">
                        {timeline.map((t, i) => (
                            <li key={i} className="relative">
                                <span
                                    className={cn(
                                        "absolute -left-[1.6rem] top-1 grid size-4 place-items-center rounded-full ring-4 ring-card",
                                        t.done ? "bg-success" : "bg-muted",
                                    )}
                                >
                                    {t.done && <CheckCircle2 className="size-3 text-white" />}
                                </span>
                                <p className="text-sm font-semibold">{t.label}</p>
                                {t.date && (
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(t.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ol>
                </AccountCard>
            )}

            {/* Travelers */}
            <AccountCard title={`Travelers (${b.travelers.length})`}>
                <div className="divide-y">
                    {b.travelers.map((t, i) => (
                        <div key={i} className="flex flex-wrap items-center gap-3 py-3">
                            <span className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-bold text-primary">
                                {t.name.split(" ").map((p) => p[0]).join("")}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold">{t.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {t.type} · DOB {t.dob}
                                    {t.passport ? ` · Passport ${t.passport.slice(0, 2)}****${t.passport.slice(-3)}` : " · Passport missing"}
                                </p>
                            </div>
                            {t.dietary && <StatusChip status={t.dietary} tone="primary" />}
                            {!t.passport && <StatusChip status="Details required" tone="warning" />}
                        </div>
                    ))}
                </div>
            </AccountCard>

            {/* Documents */}
            <AccountCard title="Documents">
                {b.documents.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Documents will appear here as they are issued.</p>
                ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                        {b.documents.map((d) => {
                            const Icon = DOC_ICON[d.kind];
                            return (
                                <a
                                    key={d.label}
                                    href={d.href}
                                    className="flex items-center gap-3 rounded-2xl border bg-background p-3 transition hover:border-primary"
                                >
                                    <Icon className="size-5 shrink-0 text-primary" />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold">{d.label}</p>
                                        <p className="text-xs text-muted-foreground">Issued {d.issuedAt}</p>
                                    </div>
                                    <Download className="size-4 shrink-0 text-muted-foreground" />
                                </a>
                            );
                        })}
                    </div>
                )}
            </AccountCard>

            {/* Consultant */}
            <AccountCard title="Your consultant">
                <div className="flex flex-wrap items-center gap-4">
                    <span className="grid size-12 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">
                        {b.consultant.avatarInitials}
                    </span>
                    <div className="flex-1">
                        <p className="font-semibold">{b.consultant.name}</p>
                        <p className="text-xs text-muted-foreground">{b.consultant.role}</p>
                    </div>
                    <Button asChild variant="outline" className="rounded-full">
                        <Link to="/account/support"><MessageSquare className="size-4" /> Message</Link>
                    </Button>
                </div>
            </AccountCard>

            {/* Actions */}
            {isUpcoming && (
                <AccountCard title="Need to change something?">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border p-4">
                            <p className="font-semibold">Request a modification</p>
                            <p className="mt-1 text-sm text-muted-foreground">Dates, travelers, or details — we'll confirm availability and any fee.</p>
                            <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                                <Link to="/account/support">Request modification</Link>
                            </Button>
                        </div>
                        <div className="rounded-2xl border p-4">
                            <p className="font-semibold">Request a cancellation</p>
                            <p className="mt-1 text-sm text-muted-foreground">A refund estimate will be shown based on your policy.</p>
                            <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                                <Link to="/account/support">Request cancellation</Link>
                            </Button>
                        </div>
                    </div>
                </AccountCard>
            )}
        </AccountPage>
    );
}