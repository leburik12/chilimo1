// src/routes/account.reviews.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Edit3, MessageSquareQuote, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AccountCard, AccountPage, EmptyState,
} from "@/components/account/AccountShell";
import { FilterTabs, StatusChip, type FilterOption } from "@/components/account/primitives";
import { myReviews, bookings } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/reviews")({
    component: Reviews,
});

function Stars({ value, size = 16, onChange }: { value: number; size?: number; onChange?: (v: number) => void }) {
    return (
        <span className="inline-flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
                <button
                    key={i}
                    type="button"
                    disabled={!onChange}
                    onClick={() => onChange?.(i)}
                    className={cn(!onChange && "cursor-default", onChange && "cursor-pointer hover:scale-110 transition")}
                    aria-label={`${i} star${i > 1 ? "s" : ""}`}
                >
                    <Star
                        style={{ width: size, height: size }}
                        className={cn(i <= value ? "fill-gold text-gold" : "text-muted-foreground/40")}
                    />
                </button>
            ))}
        </span>
    );
}

function Reviews() {
    const [tab, setTab] = useState("all");
    const [writing, setWriting] = useState<string | null>(null);
    const [draftRating, setDraftRating] = useState(5);
    const [draftTitle, setDraftTitle] = useState("");
    const [draftBody, setDraftBody] = useState("");

    const tabs: FilterOption[] = [
        { value: "all", label: "All", count: myReviews.length },
        { value: "pending", label: "Pending", count: myReviews.filter((r) => r.status === "Pending").length },
        { value: "approved", label: "Approved", count: myReviews.filter((r) => r.status === "Approved").length },
        { value: "awaiting", label: "Awaiting review", count: bookings.filter((b) => b.status === "Completed" && !myReviews.some((r) => r.tourName === b.tour.name)).length },
    ];

    const filtered = myReviews.filter((r) => tab === "all" || r.status.toLowerCase() === tab);
    const awaiting = bookings.filter(
        (b) => b.status === "Completed" && !myReviews.some((r) => r.tourName === b.tour.name),
    );

    const submitDraft = () => {
        // Prototype only — real submit will POST to backend
        setWriting(null);
        setDraftRating(5);
        setDraftTitle("");
        setDraftBody("");
    };

    return (
        <AccountPage
            eyebrow="Reviews"
            title="My reviews"
            intro="Share what you loved. Your review appears publicly once approved."
        >
            <FilterTabs options={tabs} value={tab} onChange={setTab} />

            {/* Write review panel */}
            {writing && (
                <AccountCard title="Write your review">
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm font-semibold">Your rating</p>
                            <div className="mt-2">
                                <Stars value={draftRating} size={28} onChange={setDraftRating} />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-semibold">Headline</label>
                            <input
                                value={draftTitle}
                                onChange={(e) => setDraftTitle(e.target.value)}
                                placeholder="e.g. The most profound journey of our lives"
                                className="mt-2 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-semibold">Your review</label>
                            <textarea
                                value={draftBody}
                                onChange={(e) => setDraftBody(e.target.value)}
                                rows={5}
                                placeholder="What stood out? Your guide, the sites, the lodges, the small moments…"
                                className="mt-2 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" className="rounded-full" onClick={() => setWriting(null)}>Cancel</Button>
                            <Button variant="gold" className="rounded-full" onClick={submitDraft} disabled={!draftTitle.trim() || !draftBody.trim()}>
                                Submit for approval
                            </Button>
                        </div>
                    </div>
                </AccountCard>
            )}

            {/* Existing reviews */}
            {filtered.length === 0 && tab !== "awaiting" ? (
                <EmptyState
                    icon={MessageSquareQuote}
                    title="No reviews here yet"
                    body="Once you complete a trip, write a review and it will appear here."
                />
            ) : (
                <div className="space-y-4">
                    {filtered.map((r) => (
                        <AccountCard key={r.id}>
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Stars value={r.rating} />
                                        <StatusChip status={r.status} />
                                    </div>
                                    <p className="mt-2 font-display text-lg">{r.title}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {r.tourName} · {r.date}
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
                                </div>
                                <Button variant="outline" size="sm" className="rounded-full">
                                    <Edit3 className="size-3.5" /> Edit
                                </Button>
                            </div>
                            {r.adminReply && (
                                <div className="mt-4 rounded-2xl border-l-2 border-primary bg-secondary/40 p-3">
                                    <p className="text-xs font-bold text-primary">{r.adminReply.author} · {r.adminReply.date}</p>
                                    <p className="mt-1 text-sm text-muted-foreground">{r.adminReply.body}</p>
                                </div>
                            )}
                        </AccountCard>
                    ))}
                </div>
            )}

            {/* Awaiting review — completed trips */}
            {(tab === "awaiting" || tab === "all") && awaiting.length > 0 && (
                <div>
                    <h2 className="mb-4 text-2xl">Awaiting your review</h2>
                    <div className="space-y-3">
                        {awaiting.map((b) => (
                            <AccountCard key={b.ref}>
                                <div className="flex flex-wrap items-center gap-4">
                                    <img src={b.tour.image} alt="" className="size-16 rounded-2xl object-cover" />
                                    <div className="min-w-0 flex-1">
                                        <p className="font-display text-lg">{b.tour.name}</p>
                                        <p className="text-xs text-muted-foreground">Completed {b.endDate}</p>
                                    </div>
                                    <Button variant="gold" size="sm" className="rounded-full" onClick={() => setWriting(b.ref)}>
                                        Write a review <ArrowRight className="size-3.5" />
                                    </Button>
                                </div>
                            </AccountCard>
                        ))}
                    </div>
                </div>
            )}
        </AccountPage>
    );
}