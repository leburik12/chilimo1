// src/routes/account.profile.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Plus, Save, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccountCard, AccountPage } from "@/components/account/AccountShell";
import { profile } from "@/lib/account-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/profile")({
    component: Profile,
});

function Profile() {
    const [form, setForm] = useState({
        firstName: profile.firstName,
        lastName: profile.lastName,
        email: profile.email,
        phone: profile.phone,
        country: profile.country,
    });
    const [travelers, setTravelers] = useState(profile.travelers);
    const [saved, setSaved] = useState(false);
    const [adding, setAdding] = useState(false);
    const [newName, setNewName] = useState("");
    const [newRelationship, setNewRelationship] = useState("Spouse");

    const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
        setForm((f) => ({ ...f, [k]: v }));

    const save = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2200);
    };

    const addTraveler = () => {
        if (!newName.trim()) return;
        setTravelers((prev) => [...prev, {
            name: newName,
            relationship: newRelationship,
            dob: "",
            passportMasked: "—",
        }]);
        setNewName("");
        setAdding(false);
    };

    const removeTraveler = (i: number) =>
        setTravelers((prev) => prev.filter((_, idx) => idx !== i));

    return (
        <AccountPage
            eyebrow="Profile"
            title="Your profile"
            intro="Your details and saved traveler profiles. Used only for your bookings."
            action={
                <Button variant="gold" className="rounded-full" onClick={save}>
                    <Save className="size-4" /> Save changes
                </Button>
            }
        >
            {saved && (
                <div className="rounded-2xl border border-success/30 bg-success/5 p-3 text-sm font-semibold text-success">
                    ✓ Profile saved.
                </div>
            )}

            {/* Avatar + name */}
            <AccountCard>
                <div className="flex flex-wrap items-center gap-5">
                    <div className="relative">
                        <span className="grid size-20 place-items-center rounded-full bg-primary font-display text-3xl text-primary-foreground">
                            {form.firstName[0]}{form.lastName[0]}
                        </span>
                        <button className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border-2 border-card bg-ink text-ink-foreground shadow-soft hover:bg-ink/90" aria-label="Change photo">
                            <Camera className="size-3.5" />
                        </button>
                    </div>
                    <div>
                        <p className="font-display text-xl">{form.firstName} {form.lastName}</p>
                        <p className="text-sm text-gold">★ {profile.tier} · member since {profile.memberSince}</p>
                    </div>
                </div>
            </AccountCard>

            {/* Personal details */}
            <AccountCard title="Personal details">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="First name" value={form.firstName} onChange={(v) => update("firstName", v)} />
                    <Field label="Last name" value={form.lastName} onChange={(v) => update("lastName", v)} />
                    <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} />
                    <Field label="Phone" value={form.phone} onChange={(v) => update("phone", v)} />
                    <Field label="Country" value={form.country} onChange={(v) => update("country", v)} />
                </div>
            </AccountCard>

            {/* Saved travelers */}
            <AccountCard
                title="Saved travelers"
                description="Prefill names, dates of birth, and passports the next time you book."
                action={
                    <Button variant="outline" size="sm" className="rounded-full" onClick={() => setAdding(true)}>
                        <Plus className="size-3.5" /> Add traveler
                    </Button>
                }
            >
                <div className="divide-y">
                    {travelers.map((t, i) => (
                        <div key={i} className="flex flex-wrap items-center gap-3 py-3">
                            <span className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-bold text-primary">
                                {t.name.split(" ").map((p) => p[0]).join("")}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold">{t.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {t.relationship}
                                    {t.dob && ` · DOB ${t.dob}`}
                                    {` · Passport ${t.passportMasked}`}
                                </p>
                            </div>
                            <Button variant="ghost" size="icon" aria-label="Remove" onClick={() => removeTraveler(i)}>
                                <Trash2 className="size-4 text-muted-foreground" />
                            </Button>
                        </div>
                    ))}
                    {travelers.length === 0 && (
                        <p className="py-4 text-sm text-muted-foreground">No saved travelers yet.</p>
                    )}
                </div>

                {adding && (
                    <div className="mt-4 grid gap-3 rounded-2xl border bg-background p-4 sm:grid-cols-[1fr_1fr_auto]">
                        <div>
                            <label className="text-xs font-semibold text-muted-foreground">Full name</label>
                            <input
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="mt-1 w-full rounded-lg border bg-card px-3 py-2 text-sm focus:border-primary focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-muted-foreground">Relationship</label>
                            <select
                                value={newRelationship}
                                onChange={(e) => setNewRelationship(e.target.value)}
                                className="mt-1 w-full rounded-lg border bg-card px-3 py-2 text-sm"
                            >
                                {["Spouse", "Partner", "Child", "Parent", "Friend", "Colleague"].map((r) => <option key={r}>{r}</option>)}
                            </select>
                        </div>
                        <div className="flex items-end gap-2">
                            <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setAdding(false)}>Cancel</Button>
                            <Button variant="gold" size="sm" className="rounded-full" onClick={addTraveler}>Add</Button>
                        </div>
                    </div>
                )}
            </AccountCard>

            {/* Passport note */}
            <div className="rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm">
                <p className="font-semibold">Your passport details are encrypted.</p>
                <p className="mt-1 text-muted-foreground">
                    We store them masked and never transmit unencrypted. Update them from any booking that requires passport info.
                </p>
            </div>
        </AccountPage>
    );
}

function Field({
    label, value, onChange, type = "text",
}: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
    return (
        <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
        </div>
    );
}