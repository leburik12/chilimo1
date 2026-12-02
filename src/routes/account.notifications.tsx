// src/routes/account.notifications.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
    Bell, Calendar, CreditCard, MessageSquare, Sparkles, CheckCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import { FilterTabs, type FilterOption } from "@/components/account/primitives";
import { notifications as mock, type NotificationKind } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/notifications")({
    component: Notifications,
});

const KIND_ICON: Record<NotificationKind, typeof Bell> = {
    payment: CreditCard, booking: Calendar, message: MessageSquare,
    reminder: Calendar, promo: Sparkles,
};

function Notifications() {
    const [tab, setTab] = useState("all");
    const [items, setItems] = useState(mock);

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: items.length },
        { value: "unread", label: "Unread", count: items.filter((n) => !n.read).length },
        { value: "payment", label: "Payments", count: items.filter((n) => n.kind === "payment").length },
        { value: "message", label: "Messages", count: items.filter((n) => n.kind === "message").length },
    ];

    const filtered = useMemo(
        () => items.filter((n) => tab === "all" || (tab === "unread" ? !n.read : n.kind === tab)),
        [items, tab],
    );

    const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    const toggleRead = (id: string) => setItems((prev) => prev.map((n) => n.id === id ? { ...n, read: !n.read } : n));

    return (
        <AccountPage
            eyebrow="Notifications"
            title="Your notifications"
            intro="Booking updates, payment reminders, messages from your consultant, and offers."
            action={
                <Button variant="outline" className="rounded-full" onClick={markAllRead} disabled={items.every((n) => n.read)}>
                    <CheckCheck className="size-4" /> Mark all read
                </Button>
            }
        >
            <FilterTabs options={tabs} value={tab} onChange={setTab} />

            {filtered.length === 0 ? (
                <EmptyState
                    icon={Bell}
                    title="You're all caught up"
                    body="Notifications about your bookings, payments, and messages will appear here."
                />
            ) : (
                <div className="space-y-2">
                    {filtered.map((n) => {
                        const Icon = KIND_ICON[n.kind];
                        return (
                            <div
                                key={n.id}
                                className={cn(
                                    "flex items-start gap-3 rounded-2xl border bg-card p-4 transition",
                                    !n.read && "border-primary/30 bg-primary/5",
                                )}
                            >
                                <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-full", !n.read ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground")}>
                                    <Icon className="size-4" />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{n.title}</p>
                                        {!n.read && <span className="size-1.5 rounded-full bg-primary" aria-label="Unread" />}
                                    </div>
                                    <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">{n.date}</p>
                                </div>
                                <div className="flex shrink-0 flex-col gap-1">
                                    {n.href && (
                                        <Button asChild variant="ghost" size="sm" className="rounded-full">
                                            <Link to={n.href as any}>Open</Link>
                                        </Button>
                                    )}
                                    <Button variant="ghost" size="sm" className="rounded-full text-xs" onClick={() => toggleRead(n.id)}>
                                        Mark {n.read ? "unread" : "read"}
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <AccountCard title="Notification preferences" description="Choose what you want to be notified about.">
                <div className="space-y-3">
                    {[
                        ["Booking updates", "Confirmation, documents, reminders", true],
                        ["Payment reminders", "Balance due, receipt, refunds", true],
                        ["Consultant messages", "Replies to your support tickets", true],
                        ["Trip ideas & offers", "New tours, festivals, promotions", false],
                    ].map(([label, desc, on]) => (
                        <label key={label as string} className="flex items-start justify-between gap-4 rounded-xl border bg-background p-3">
                            <div>
                                <p className="text-sm font-semibold">{label as string}</p>
                                <p className="text-xs text-muted-foreground">{desc as string}</p>
                            </div>
                            <input type="checkbox" defaultChecked={on as boolean} className="mt-1 size-4 accent-primary" />
                        </label>
                    ))}
                </div>
            </AccountCard>
        </AccountPage>
    );
}