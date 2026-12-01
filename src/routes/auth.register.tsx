import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { images } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth/register")({
  head: () => ({ meta: [
    { title: "Create account — Chilimo Tour and Travel" }, { name: "description", content: "Join Chilimo to save places and book Ethiopian journeys." },
    { property: "og:title", content: "Join Chilimo" }, { property: "og:description", content: "Create your Chilimo account." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Register,
});

function Register() {
  const [pw, setPw] = useState("");
  const score = [/.{10,}/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  return (
    <AuthShell image={images.bluenile} quote="Tis Abay — the smoking water of the Blue Nile.">
      <h1 className="text-4xl">Create your account</h1><p className="mt-2 text-muted-foreground">Save destinations, track bookings, talk to your consultant.</p>
      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-3"><Input placeholder="First name" className="h-12" /><Input placeholder="Last name" className="h-12" /></div>
        <Input type="email" placeholder="Email" className="h-12" /><Input placeholder="Phone (+251…)" className="h-12" />
        <Input type="password" placeholder="Password" className="h-12" value={pw} onChange={(e) => setPw(e.target.value)} />
        <div className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < score ? (score > 2 ? "bg-success" : "bg-warning") : "bg-muted")} />)}</div>
        <label className="flex items-start gap-2 text-sm text-muted-foreground"><Checkbox className="mt-0.5" /> I agree to the terms and privacy policy.</label>
        <Button variant="ink" size="xl" className="w-full">Create account</Button>
      </form>
      <p className="mt-8 text-sm text-muted-foreground">Already a member? <Link to="/auth/login" className="font-semibold text-primary">Sign in</Link></p>
    </AuthShell>
  );
}
