// src/routes/account.support.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { LifeBuoy, MessageSquare, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import {
    FilterTabs, SearchInput, StatusChip, type FilterOption,
} from "@/components/account/primitives";
import { tickets, bookings } from "@/lib/account-data";

export const Route = createFileRoute("/account/support")({
    component: Support,
});

function Support() {
    const [tab, setTab] = useState("all");
    const [q, setQ] = useState("");
    const [composing, setComposing] = useState(false);
    const [subject, setSubject] = useState("");
    const [bookingRef, setBookingRef] = useState("");
    const [body, setBody] = useState("");

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: tickets.length },
        { value: "open", label: "Open", count: tickets.filter((t) => t.status === "Open").length },
        { value: "replied", label: "Replied", count: tickets.filter((t) => t.status === "Replied").length },
        { value: "closed", label: "Closed", count: tickets.filter((t) => t.status === "Closed").length },
    ];

    const filtered = useMemo(
        () =>
            tickets
                .filter((t) => tab === "all" || t.status.toLowerCase() === tab)
                .filter((t) => !q || `${t.id} ${t.subject}`.toLowerCase().includes(q.toLowerCase())),
        [tab, q],
    );

    return (
        <AccountPage
            eyebrow="Support"
            title="Support tickets"
            intro="Questions about a booking? Message your consultant — we reply within 24 hours."
            action={
                <Button variant="gold" className="rounded-full" onClick={() => setComposing((v) => !v)}>
                    <Plus className="size-4" /> New ticket
                </Button>
            }
        >
            {composing && (
                <AccountCard title="New ticket">
                    <div className="space-y-3">
                        <div>
                            <label className="text-sm font-semibold">Subject</label>
                            <input
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Briefly describe your question"
                                className="mt-2 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-semibold">Related booking (optional)</label>
                            <select
                                value={bookingRef}
                                onChange={(e) => setBookingRef(e.target.value)}
                                className="mt-2 w-full rounded-xl border bg-background px-3 py-2 text-sm"
                            >
                                <option value="">— None —</option>
                                {bookings.map((b) => (
                                    <option key={b.ref} value={b.ref}>{b.ref} · {b.tour.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-semibold">Message</label>
                            <textarea
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                rows={4}
                                placeholder="Tell us more so we can help quickly…"
                                className="mt-2 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" className="rounded-full" onClick={() => setComposing(false)}>Cancel</Button>
                            <Button variant="gold" className="rounded-full" disabled={!subject.trim() || !body.trim()} onClick={() => setComposing(false)}>
                                Send ticket
                            </Button>
                        </div>
                    </div>
                </AccountCard>
            )}

            <div className="flex flex-wrap items-center gap-3">
                <FilterTabs options={tabs} value={tab} onChange={setTab} />
                <SearchInput value={q} onChange={setQ} placeholder="Search tickets…" />
            </div>

            {filtered.length === 0 ? (
                <EmptyState
                    icon={LifeBuoy}
                    title="No tickets here"
                    body="Open a new ticket and we'll reply within 24 hours."
                    cta={<Button variant="gold" className="rounded-full" onClick={() => setComposing(true)}>New ticket</Button>}
                />
            ) : (
                <div className="space-y-3">
                    {filtered.map((t) => (
                        <AccountCard key={t.id}>
                            <div className="flex flex-wrap items-center gap-4">
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="font-display text-lg">{t.subject}</p>
                                        <StatusChip status={t.status} />
                                    </div>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {t.id}
                                        {t.bookingRef && ` · Booking ${t.bookingRef}`}
                                        {" · "}Updated {t.updatedAt}
                                    </p>
                                    <p className="mt-2 line-clamp-1 text-sm text-muted-foreground">
                                        {t.messages[t.messages.length - 1]?.body}
                                    </p>
                                </div>
                                <Button asChild variant="outline" size="sm" className="shrink-0 rounded-full">
                                    <Link to="/account/support/$ticketId" params={{ ticketId: t.id }}>
                                        <MessageSquare className="size-3.5" /> Open <ArrowRight className="size-3" />
                                    </Link>
                                </Button>
                            </div>
                        </AccountCard>
                    ))}
                </div>
            )}
        </AccountPage>
    );
}