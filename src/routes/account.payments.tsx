// src/routes/account.payments.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CreditCard, Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import {
    DataTable, FilterTabs, SearchInput, StatusChip, type Column, type FilterOption,
} from "@/components/account/primitives";
import { payments, type Payment } from "@/lib/account-data";
import { formatPrice } from "@/lib/data";

export const Route = createFileRoute("/account/payments")({
    component: Payments,
});

function Payments() {
    const [tab, setTab] = useState("all");
    const [q, setQ] = useState("");

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: payments.length },
        { value: "paid", label: "Paid", count: payments.filter((p) => p.status === "Paid").length },
        { value: "pending", label: "Pending", count: payments.filter((p) => p.status === "Pending").length },
        { value: "refunded", label: "Refunded", count: payments.filter((p) => p.status === "Refunded").length },
    ];

    const filtered = useMemo(() => {
        return payments
            .filter((p) => tab === "all" || p.status.toLowerCase() === tab)
            .filter((p) => {
                if (!q) return true;
                const hay = `${p.id} ${p.bookingRef} ${p.tourName}`.toLowerCase();
                return hay.includes(q.toLowerCase());
            });
    }, [tab, q]);

    const totals = useMemo(() => {
        const paid = payments.filter((p) => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
        const pending = payments.filter((p) => p.status === "Pending").reduce((s, p) => s + p.amount, 0);
        const refunded = payments.filter((p) => p.status === "Refunded").reduce((s, p) => s + p.amount, 0);
        return { paid, pending, refunded };
    }, []);

    const columns: Column<Payment>[] = [
        {
            key: "id", header: "Payment", cell: (p) => (
                <div>
                    <p className="font-semibold">{p.id}</p>
                    <p className="text-xs text-muted-foreground">
                        {new Date(p.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                    </p>
                </div>
            ),
        },
        {
            key: "booking", header: "Booking", cell: (p) => (
                <div>
                    <p className="font-semibold">{p.bookingRef}</p>
                    <p className="text-xs text-muted-foreground">{p.tourName}</p>
                </div>
            ),
        },
        { key: "method", header: "Method", cell: (p) => <span className="text-sm">{p.method}</span> },
        {
            key: "amount", header: "Amount", align: "right", cell: (p) => (
                <span className="font-display text-base">{formatPrice(p.amount)}</span>
            ),
        },
        { key: "status", header: "Status", cell: (p) => <StatusChip status={p.status} /> },
        {
            key: "actions", header: "", align: "right", width: "160px", cell: (p) => (
                <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <Button asChild variant="outline" size="sm" className="rounded-full">
                        <Link to="/account/payments/$id" params={{ id: p.id }}>Details</Link>
                    </Button>
                    {p.status === "Paid" && (
                        <Button variant="ghost" size="icon" aria-label="Download receipt">
                            <Download className="size-4" />
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <AccountPage
            eyebrow="Payments"
            title="Payments & receipts"
            intro="Every transaction, refund and receipt — in one place."
        >
            {/* Summary */}
            <div className="grid gap-4 sm:grid-cols-3">
                {[
                    { label: "Total paid", value: totals.paid, tone: "text-success" },
                    { label: "Pending", value: totals.pending, tone: "text-warning" },
                    { label: "Refunded", value: totals.refunded, tone: "text-muted-foreground" },
                ].map((s) => (
                    <AccountCard key={s.label}>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
                        <p className={`mt-2 font-display text-3xl ${s.tone}`}>{formatPrice(s.value)}</p>
                    </AccountCard>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <FilterTabs options={tabs} value={tab} onChange={setTab} />
                <SearchInput value={q} onChange={setQ} placeholder="Search by payment, booking or tour…" />
            </div>

            {filtered.length === 0 ? (
                <EmptyState
                    icon={CreditCard}
                    title="No payments yet"
                    body="Once you book a tour, all receipts and refunds appear here."
                    cta={<Button asChild variant="gold" className="rounded-full"><Link to="/tours">Browse tours <ArrowRight className="size-4" /></Link></Button>}
                />
            ) : (
                <DataTable columns={columns} rows={filtered} />
            )}
        </AccountPage>
    );
}