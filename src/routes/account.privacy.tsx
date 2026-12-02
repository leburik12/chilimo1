// src/routes/account.privacy.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Trash2, Shield, MapPin, Lock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { privacy } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/privacy")({
    component: Privacy,
});

function Privacy() {
    const [consents, setConsents] = useState(privacy.consents);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [confirmText, setConfirmText] = useState("");

    const toggle = (key: string) =>
        setConsents((prev) => prev.map((c) => (c.key === key ? { ...c, granted: !c.granted } : c)));

    return (
        <AccountPage
            eyebrow="Privacy"
            title="Privacy & data"
            intro="Control how your data is used. Withdraw consent anytime."
        >
            {/* Consents */}
            <AccountCard
                title="Your consents"
                description="Toggle what you're comfortable with. Marketing and analytics are optional."
            >
                <div className="space-y-2">
                    {consents.map((c) => (
                        <div key={c.key} className="flex items-start justify-between gap-4 rounded-2xl border bg-background p-4">
                            <div className="min-w-0 flex-1">
                                <p className="flex items-center gap-2 font-semibold">
                                    {c.key === "location_share" && <MapPin className="size-4 text-primary" />}
                                    {c.label}
                                </p>
                                <p className="mt-0.5 text-xs text-muted-foreground">{c.desc}</p>
                            </div>
                            <button
                                onClick={() => toggle(c.key)}
                                role="switch"
                                aria-checked={c.granted}
                                className={cn(
                                    "relative h-6 w-11 shrink-0 rounded-full transition",
                                    c.granted ? "bg-primary" : "bg-muted",
                                )}
                            >
                                <span
                                    className={cn(
                                        "absolute top-0.5 size-5 rounded-full bg-card shadow-soft transition-all",
                                        c.granted ? "left-[1.4rem]" : "left-0.5",
                                    )}
                                />
                            </button>
                        </div>
                    ))}
                </div>
            </AccountCard>

            {/* Data export */}
            <AccountCard
                title="Download your data"
                description="A copy of everything we hold about you — bookings, payments, reviews, communications."
                action={
                    <Button variant="outline" className="rounded-full">
                        <Download className="size-4" /> Request export
                    </Button>
                }
            >
                <p className="text-sm text-muted-foreground">
                    We email a link within 48 hours. The file contains all your personal data in a portable format (JSON + PDF).
                </p>
            </AccountCard>

            {/* Data handling */}
            <AccountCard title="How we handle your data">
                <ul className="space-y-3 text-sm text-muted-foreground">
                    {[
                        { icon: Lock, text: "Passwords are hashed with Argon2; passport data is encrypted at rest." },
                        { icon: Shield, text: "We never sell your data. Third parties are limited to payment providers and airlines." },
                        { icon: AlertCircle, text: "You can request correction or deletion of any data at any time." },
                    ].map(({ icon: Icon, text }, i) => (
                        <li key={i} className="flex items-start gap-3">
                            <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                            <span>{text}</span>
                        </li>
                    ))}
                </ul>
            </AccountCard>

            {/* Danger zone */}
            <AccountCard title="Delete account" className="border-destructive/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="font-semibold">Permanently delete your account</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            This removes your profile, saved travelers, reviews and preferences. Bookings remain for legal and financial record-keeping.
                        </p>
                    </div>
                    <Button variant="destructive" className="rounded-full" onClick={() => setConfirmDelete(true)}>
                        <Trash2 className="size-4" /> Delete account
                    </Button>
                </div>

                {confirmDelete && (
                    <div className="mt-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-4">
                        <p className="text-sm font-semibold text-destructive">This action cannot be undone.</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Type <b>DELETE</b> below to confirm.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <input
                                value={confirmText}
                                onChange={(e) => setConfirmText(e.target.value)}
                                placeholder="Type DELETE"
                                className="flex-1 min-w-[180px] rounded-xl border bg-background px-3 py-2 text-sm focus:border-destructive focus:outline-none"
                            />
                            <Button variant="ghost" className="rounded-full" onClick={() => { setConfirmDelete(false); setConfirmText(""); }}>
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                className="rounded-full"
                                disabled={confirmText !== "DELETE"}
                                onClick={() => { setConfirmDelete(false); setConfirmText(""); }}
                            >
                                Confirm deletion
                            </Button>
                        </div>
                    </div>
                )}
            </AccountCard>
        </AccountPage>
    );
}