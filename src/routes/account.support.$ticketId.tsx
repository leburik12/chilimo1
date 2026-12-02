// src/routes/account.support.$ticketId.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Send, Paperclip, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { StatusChip } from "@/components/account/primitives";
import { findTicket, type TicketMessage } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/support/$ticketId")({
    loader: ({ params }) => {
        const t = findTicket(params.ticketId);
        if (!t) throw notFound();
        return t;
    },
    head: ({ loaderData }) => ({
        meta: loaderData
            ? [{ title: `${loaderData.subject} — Support | Chilimo` }, { name: "robots", content: "noindex" }]
            : [{ title: "Ticket not found" }, { name: "robots", content: "noindex" }],
    }),
    component: TicketConversation,
});

function TicketConversation() {
    const t = Route.useLoaderData();
    const navigate = useNavigate();
    const [draft, setDraft] = useState("");
    const [messages, setMessages] = useState<TicketMessage[]>(t.messages);

    const send = () => {
        if (!draft.trim()) return;
        setMessages((prev) => [...prev, {
            from: "customer", author: "You", date: new Date().toISOString().slice(0, 10), body: draft,
        }]);
        setDraft("");
    };

    return (
        <AccountPage
            eyebrow={`Ticket ${t.id}`}
            title={t.subject}
            intro={t.bookingRef ? `Linked to booking ${t.bookingRef}` : "General enquiry"}
            action={
                <div className="flex gap-2">
                    <Button variant="outline" className="rounded-full" onClick={() => navigate({ to: "/account/support" })}>
                        <ArrowLeft className="size-4" /> All tickets
                    </Button>
                    <StatusChip status={t.status} />
                </div>
            }
        >
            <AccountCard>
                <ul className="space-y-4">
                    {messages.map((m, i) => (
                        <li
                            key={i}
                            className={cn(
                                "max-w-[85%] rounded-2xl p-4",
                                m.from === "customer" ? "ml-auto bg-primary text-primary-foreground" : "bg-secondary/60 text-foreground",
                            )}
                        >
                            <div className="mb-1 flex items-center justify-between gap-2 text-xs opacity-80">
                                <span className="font-bold">{m.author}</span>
                                <span>{m.date}</span>
                            </div>
                            <p className="text-sm leading-relaxed">{m.body}</p>
                        </li>
                    ))}
                </ul>
            </AccountCard>

            {t.status !== "Closed" ? (
                <AccountCard title="Reply">
                    <div className="space-y-3">
                        <textarea
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            rows={4}
                            placeholder="Type your reply…"
                            className="w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                        />
                        <div className="flex justify-between gap-2">
                            <Button variant="ghost" className="rounded-full">
                                <Paperclip className="size-4" /> Attach
                            </Button>
                            <Button variant="gold" className="rounded-full" onClick={send} disabled={!draft.trim()}>
                                <Send className="size-4" /> Send reply
                            </Button>
                        </div>
                    </div>
                </AccountCard>
            ) : (
                <div className="flex items-center gap-3 rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
                    <XCircle className="size-5 text-muted-foreground" />
                    This ticket is closed. Open a new one if you need anything else.
                    <Button asChild variant="outline" size="sm" className="ml-auto rounded-full">
                        <Link to="/account/support">New ticket</Link>
                    </Button>
                </div>
            )}
        </AccountPage>
    );
}