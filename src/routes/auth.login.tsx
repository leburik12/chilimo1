import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { images } from "@/lib/data";

export const Route = createFileRoute("/auth/login")({
  head: () => ({ meta: [
    { title: "Sign in — Chilimo Tour and Travel" }, { name: "description", content: "Sign in to manage your Ethiopian journeys." },
    { property: "og:title", content: "Sign in — Chilimo" }, { property: "og:description", content: "Access your Chilimo account." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: () => (
    <AuthShell image={images.axum} quote="Axum — where the Queen of Sheba's story begins.">
      <h1 className="text-4xl">Welcome back</h1><p className="mt-2 text-muted-foreground">Selam! Sign in to your journeys.</p>
      <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Input type="email" placeholder="Email" className="h-12" /><Input type="password" placeholder="Password" className="h-12" />
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><Checkbox /> Remember me</label><span className="font-semibold text-primary">Forgot password?</span></div>
        <Button variant="ink" size="xl" className="w-full">Sign in</Button>
        <Button type="button" variant="outline" size="xl" className="w-full">Continue with Google</Button>
      </form>
      <p className="mt-8 text-sm text-muted-foreground">New to Chilimo? <Link to="/auth/register" className="font-semibold text-primary">Create an account</Link></p>
    </AuthShell>
  ),
});
