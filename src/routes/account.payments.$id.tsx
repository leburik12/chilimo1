// src/routes/account.payments.$id.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import {
    ArrowLeft, CreditCard, Download, FileText, RefreshCw, ShieldCheck, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import { findPayment } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/payments/$id")({
    loader: ({ params }) => {
        const p = findPayment(params.id);
        if (!p) throw notFound();
        return p;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [{ title: `Payment ${loaderData.id} | Chilimo` }, { name: "robots", content: "noindex" }]
            : [{ title: "Payment not found" }, { name: "robots", content: "noindex" }],
    }),
    component: PaymentDetail,
});

function PaymentDetail() {
    const p = Route.useLoaderData();
    const navigate = useNavigate();

    return (
        <AccountPage
            eyebrow={`Payment ${p.id}`}
            title={p.status === "Paid" ? "Payment received" : p.status === "Refunded" ? "Payment refunded" : p.status === "Failed" ? "Payment failed" : "Payment pending"}
            intro={`${p.tourName} · ${p.bookingRef}`}
            action={
                <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/payments" })}>
                    <ArrowLeft className="size-4" /> All payments
                </Button>
            }
        >
            {/* Status banner */}
            <div
                className={cn(
                    "flex items-start gap-3 rounded-2xl border p-4",
                    p.status === "Paid" && "border-success/30 bg-success/5",
                    p.status === "Pending" && "border-warning/40 bg-warning/10",
                    p.status === "Refunded" && "border-border bg-muted/40",
                    p.status === "Failed" && "border-destructive/30 bg-destructive/5",
                )}
            >
                {p.status === "Paid" && <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" />}
                {p.status === "Pending" && <AlertCircle className="mt-0.5 size-5 shrink-0 text-warning" />}
                {p.status === "Refunded" && <RefreshCw className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
                {p.status === "Failed" && <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />}
                <div className="flex-1">
                    <p className="font-semibold">
                        {p.status === "Paid" && `${formatPrice(p.amount)} received on ${new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}`}
                        {p.status === "Pending" && "This payment is awaiting confirmation from the provider."}
                        {p.status === "Refunded" && (p.refund ? `${formatPrice(p.refund.amount)} refunded on ${p.refund.issuedAt}` : "This payment was refunded.")}
                        {p.status === "Failed" && "This payment did not go through. Try a different method."}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {p.status === "Refunded" && p.refund ? `Reason: ${p.refund.reason}` : `Method: ${p.method}`}
                    </p>
                </div>
                <StatusChip status={p.status} />
            </div>

            {/* Amount */}
            <AccountCard>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">Amount</p>
                        <p className="mt-1 font-display text-4xl">{formatPrice(p.amount)}</p>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                        <p>Currency · USD</p>
                        <p>ID · {p.id}</p>
                    </div>
                </div>
            </AccountCard>

            {/* Details */}
            <AccountCard title="Transaction details">
                <dl className="grid gap-4 sm:grid-cols-2">
                    {[
                        ["Payment ID", p.id],
                        ["Booking", p.bookingRef],
                        ["Tour", p.tourName],
                        ["Method", p.method],
                        ["Created", new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })],
                        ["Status", p.status],
                    ].map(([k, v]) => (
                        <div key={k}>
                            <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                            <dd className="mt-1 font-semibold">{v}</dd>
                        </div>
                    ))}
                </dl>
            </AccountCard>

            {/* Refund */}
            {p.refund && (
                <AccountCard title="Refund">
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <p className="text-xs text-muted-foreground">Amount</p>
                            <p className="font-display text-2xl">{formatPrice(p.refund.amount)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Issued</p>
                            <p className="font-display text-2xl">{p.refund.issuedAt}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Reason</p>
                            <p className="font-semibold">{p.refund.reason}</p>
                        </div>
                    </div>
                </AccountCard>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
                {p.status === "Paid" && (
                    <Button variant="gold" className="rounded-full">
                        <Download className="size-4" /> Download receipt
                    </Button>
                )}
                <Button asChild variant="outline" className="rounded-full">
                    <Link to="/account/bookings/$ref" params={{ ref: p.bookingRef }}>
                        <FileText className="size-4" /> View booking
                    </Link>
                </Button>
                {p.status === "Failed" && (
                    <Button variant="outline" className="rounded-full">
                        <CreditCard className="size-4" /> Retry payment
                    </Button>
                )}
            </div>
        </AccountPage>
    );
}