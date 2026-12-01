import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Crown, Plane, Building2, Car, Users } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { Button } from "@/components/ui/button";
import { images } from "@/lib/data";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Chilimo Tour and Travel — Addis Ababa" }, { name: "description", content: "Our story, our services and the team behind Ethiopia's most refined journeys." },
    { property: "og:title", content: "About Chilimo" }, { property: "og:description", content: "Ethiopian hospitality, elevated." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <MarketingShell>
      <PageHero eyebrow="About Chilimo" title="Named for an ancient forest. Rooted in Ethiopian hospitality." image={images.coffee} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <div><p className="eyebrow">Our story</p><h2 className="mt-3 text-4xl">From the hub of Africa, outward.</h2></div>
        <div className="space-y-4 text-lg text-muted-foreground"><p>Chilimo takes its name from one of Ethiopia's last native highland forests, west of Addis Ababa — old, rooted and quietly magnificent. That is how we design journeys.</p><p>We begin in Ethiopia, the cradle of humankind and seat of the African Union, and will grow across the continent. Every itinerary is private, every guide a specialist, every detail handled before you think to ask.</p></div>
      </section>
      <section className="bg-secondary/60 py-20"><div className="mx-auto max-w-7xl px-5 lg:px-8"><p className="eyebrow">Services</p><h2 className="mt-3 text-4xl">Everything, end to end</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{[[Plane, "Tours & packages", "Signature circuits and festival journeys."], [Building2, "Accommodation", "Ethiopia's finest lodges, suites and resorts."], [Car, "Transport", "Private 4×4s, domestic flights, helicopters."], [Users, "Custom travel", "Handcrafted itineraries for any party."], [Crown, "Corporate & VIP", "Delegations, incentives, royal-grade protocol."], [Award, "Licensed & insured", "Ministry of Tourism licensed operator."]].map(([I, t, d]) => { const Icon = I as typeof Plane; return <div key={t as string} className="rounded-3xl bg-card p-7 shadow-soft"><Icon className="size-7 text-primary" /><h3 className="mt-4 text-xl">{t as string}</h3><p className="mt-2 text-sm text-muted-foreground">{d as string}</p></div>; })}</div>
        <Button asChild variant="gold" size="xl" className="mt-10"><Link to="/plan-a-trip">Start planning</Link></Button></div></section>
    </MarketingShell>
  ),
});
