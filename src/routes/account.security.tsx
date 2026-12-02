// src/routes/account.security.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
    Shield, Lock, KeyRound, Smartphone, Monitor, CheckCircle2, XCircle, LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { security } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/security")({
    component: Security,
});

function Security() {
    const [pwOpen, setPwOpen] = useState(false);
    const [oldPw, setOldPw] = useState("");
    const [newPw, setNewPw] = useState("");
    const [confirmPw, setConfirmPw] = useState("");
    const [pwError, setPwError] = useState("");
    const [pwSaved, setPwSaved] = useState(false);

    const savePassword = () => {
        if (newPw.length < 8) return setPwError("Password must be at least 8 characters.");
        if (newPw !== confirmPw) return setPwError("Passwords do not match.");
        setPwError("");
        setPwSaved(true);
        setPwOpen(false);
        setOldPw(""); setNewPw(""); setConfirmPw("");
        setTimeout(() => setPwSaved(false), 2500);
    };

    return (
        <AccountPage
            eyebrow="Security"
            title="Security & sign-in"
            intro="Manage your password, two-factor authentication and active sessions."
        >
            {pwSaved && (
                <div className="rounded-2xl border border-success/30 bg-success/5 p-3 text-sm font-semibold text-success">
                    ✓ Password updated.
                </div>
            )}

            {/* Password */}
            <AccountCard
                title="Password"
                description={`Last changed ${security.passwordChangedAt}`}
                action={
                    <Button variant="outline" size="sm" className="rounded-full" onClick={() => setPwOpen((v) => !v)}>
                        {pwOpen ? "Cancel" : "Change password"}
                    </Button>
                }
            >
                {!pwOpen ? (
                    <p className="text-sm text-muted-foreground">A strong, unique password protects your account.</p>
                ) : (
                    <div className="space-y-3">
                        <PwField label="Current password" value={oldPw} onChange={setOldPw} />
                        <PwField label="New password" value={newPw} onChange={setNewPw} hint="At least 8 characters, mix of letters and numbers" />
                        <PwField label="Confirm new password" value={confirmPw} onChange={setConfirmPw} />
                        {pwError && <p className="text-sm font-semibold text-destructive">{pwError}</p>}
                        <div className="flex justify-end">
                            <Button variant="gold" className="rounded-full" onClick={savePassword}>Update password</Button>
                        </div>
                    </div>
                )}
            </AccountCard>

            {/* MFA */}
            <AccountCard
                title="Two-factor authentication"
                description="An extra layer of protection for your account."
                action={<StatusPill on={security.mfaEnabled} label={security.mfaEnabled ? "Enabled" : "Off"} />}
            >
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary/40 p-4">
                    <div className="flex items-center gap-3">
                        <KeyRound className="size-5 text-primary" />
                        <div>
                            <p className="font-semibold">{security.mfaMethod}</p>
                            <p className="text-xs text-muted-foreground">Used at every sign-in on a new device</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full">
                        {security.mfaEnabled ? "Reconfigure" : "Enable"}
                    </Button>
                </div>
            </AccountCard>

            {/* Active sessions */}
            <AccountCard title="Active sessions" description="Sign out of devices you don't recognise.">
                <div className="divide-y">
                    {security.activeSessions.map((s, i) => (
                        <div key={i} className="flex flex-wrap items-center gap-3 py-3">
                            <span className="grid size-9 place-items-center rounded-full bg-secondary text-primary">
                                {s.device.includes("MacBook") || s.device.includes("iPad") ? <Monitor className="size-4" /> : <Smartphone className="size-4" />}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold">{s.device}</p>
                                <p className="text-xs text-muted-foreground">{s.location} · {s.lastSeen}</p>
                            </div>
                            {s.current ? (
                                <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-success">This device</span>
                            ) : (
                                <Button variant="ghost" size="sm" className="rounded-full">
                                    <LogOut className="size-3.5" /> Sign out
                                </Button>
                            )}
                        </div>
                    ))}
                </div>
            </AccountCard>

            {/* Login history */}
            <AccountCard title="Login history" description="Recent sign-in attempts on your account.">
                <div className="divide-y">
                    {security.loginHistory.map((h, i) => (
                        <div key={i} className="flex items-center gap-3 py-2.5 text-sm">
                            {h.ok ? (
                                <CheckCircle2 className="size-4 text-success" />
                            ) : (
                                <XCircle className="size-4 text-destructive" />
                            )}
                            <span className="flex-1">{h.device}</span>
                            <span className="text-xs text-muted-foreground">{h.location}</span>
                            <span className="text-xs text-muted-foreground">{h.date}</span>
                        </div>
                    ))}
                </div>
            </AccountCard>
        </AccountPage>
    );
}

function PwField({ label, value, onChange, hint }: { label: string; value: string; onChange: (v: string) => void; hint?: string }) {
    return (
        <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
            <input
                type="password"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
            {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
    );
}

function StatusPill({ on, label }: { on: boolean; label: string }) {
    return (
        <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold", on ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
            {label}
        </span>
    );
}