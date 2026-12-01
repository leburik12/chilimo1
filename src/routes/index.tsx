import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, MapPin, Users, ShieldCheck, Plane, Crown, Compass, Quote, ArrowRight } from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { DestinationCard, EventCard, SectionHead, TourCard } from "@/components/site/Cards";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { destinations, events, images, testimonials, tours } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chilimo Tour and Travel — Private journeys through Ethiopia" },
      { name: "description", content: "Lalibela, the Simien Mountains, Danakil and Timkat in Gondar — bespoke luxury travel from the hub of Africa." },
      { property: "og:title", content: "Chilimo Tour and Travel — Ethiopia, privately" },
      { property: "og:description", content: "Bespoke luxury tours and festival journeys across Ethiopia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const [where, setWhere] = useState("");
  const [active, setActive] = useState("lalibela");
  const activeD = destinations.find((d) => d.slug === active)!;
  return (
    <MarketingShell overlay>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <img src={images.simien} alt="Simien Mountains at golden hour" className="absolute inset-0 size-full scale-105 object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 lg:px-8">
          <p className="eyebrow !text-gold animate-rise">Ethiopia · The hub of Africa · ኢትዮጵያ</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-light leading-[1.02] text-ink-foreground md:text-7xl lg:text-8xl animate-rise">
            Where history was <em className="font-medium text-gold">carved in stone</em>, and still sings.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/80 animate-rise">Private journeys to rock-hewn churches, the roof of Africa and the lava lakes of the Afar — orchestrated end to end.</p>
          {/* Search */}
          <form onSubmit={(e) => { e.preventDefault(); navigate({ to: "/search", search: { q: where } }); }} className="mt-10 grid max-w-4xl gap-2 rounded-3xl border border-ink-foreground/20 bg-card/95 p-2 shadow-lift backdrop-blur md:grid-cols-[1.4fr_1fr_1fr_auto]">
            <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-muted"><MapPin className="size-5 text-primary" /><span className="flex-1"><span className="block text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Where</span><input value={where} onChange={(e) => setWhere(e.target.value)} placeholder="Lalibela, Simien, Danakil…" className="w-full bg-transparent text-sm font-semibold outline-none" /></span></label>
            <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-muted"><Calendar className="size-5 text-primary" /><span><span className="block text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">When</span><input type="month" defaultValue="2027-01" className="bg-transparent text-sm font-semibold outline-none" /></span></label>
            <label className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-muted"><Users className="size-5 text-primary" /><span><span className="block text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">Travelers</span><select className="bg-transparent text-sm font-semibold outline-none"><option>2 adults</option><option>1 adult</option><option>Family (4)</option><option>Private group (8)</option></select></span></label>
            <Button type="submit" variant="gold" size="xl" className="h-auto">Explore</Button>
          </form>
          <div className="mt-10 flex flex-wrap gap-8 text-ink-foreground/80">
            {[["9", "UNESCO World Heritage sites"], ["13", "Months of sunshine"], ["3,000+", "Years of recorded history"]].map(([n, l]) => (
              <div key={l}><span className="font-display text-3xl text-gold">{n}</span><span className="block text-xs uppercase tracking-widest">{l}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead eyebrow="Featured destinations" title="Eight worlds within one country" intro="From 4,550 m peaks to 125 m below sea level, Ethiopia holds more contrast than a continent." action={<Button asChild variant="outline" className="rounded-full"><Link to="/destinations">All destinations <ArrowRight /></Link></Button>} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map((d, i) => <div key={d.slug} className={i % 2 ? "lg:mt-12" : ""}><DestinationCard d={d} tall /></div>)}
        </div>
      </section>

      {/* MAP */}
      <section className="bg-secondary/60 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1.3fr_1fr] lg:px-8">
          <EthiopiaMap active={active} onSelect={setActive} className="aspect-[5/4]" />
          <div className="flex flex-col justify-center">
            <p className="eyebrow">Explore by map</p>
            <h2 className="mt-3 text-4xl font-medium">Tap a place. Begin a story.</h2>
            <div key={active} className="mt-8 overflow-hidden rounded-3xl border bg-card shadow-soft animate-rise">
              <img src={activeD.image} alt={activeD.name} className="aspect-[16/9] w-full object-cover" />
              <div className="p-6">
                <p className="font-display text-primary">{activeD.amharic}</p>
                <h3 className="text-2xl">{activeD.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{activeD.tagline}. Best: {activeD.bestTime}.</p>
                <Button asChild variant="link" className="mt-2 px-0"><Link to="/destinations/$slug" params={{ slug: active }}>Discover {activeD.name} →</Link></Button>
              </div>
            </div>
            <Button asChild variant="ink" className="mt-6 self-start rounded-full"><Link to="/map">Open full map explorer</Link></Button>
          </div>
        </div>
      </section>

      {/* TOURS */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead eyebrow="Signature journeys" title="Curated, then made entirely yours" action={<Button asChild variant="outline" className="rounded-full"><Link to="/tours">All tours <ArrowRight /></Link></Button>} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{tours.slice(0, 3).map((t) => <TourCard key={t.slug} t={t} />)}</div>
      </section>

      {/* EVENTS */}
      <section className="relative overflow-hidden bg-ink py-24 text-ink-foreground">
        <img src={images.meskel} alt="" className="absolute inset-0 size-full object-cover opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <p className="eyebrow !text-gold">Festival calendar</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="mt-3 max-w-2xl text-4xl font-medium md:text-5xl">Time your journey to Timkat, Meskel and Genna</h2>
            <Button asChild variant="gold" className="rounded-full"><Link to="/events">Full calendar</Link></Button>
          </div>
          <div className="mt-10 grid gap-5 text-foreground lg:grid-cols-2">{events.filter((e) => e.tour).concat(events[0]!).map((e) => <EventCard key={e.slug} e={e} />)}</div>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHead eyebrow="Why Chilimo" title="Born in Addis. Built for the discerning." />
        <div className="grid gap-6 md:grid-cols-4">
          {[[Crown, "VIP & private", "Private flights, presidential suites and reserved festival access."], [Compass, "Local masters", "Historians, priests' blessings and community-led visits."], [ShieldCheck, "Safety first", "Licensed operator, 24/7 concierge, expedition-grade logistics."], [Plane, "Seamless", "Visa, fast-track and transfers handled before you land at Bole."]].map(([Icon, t, d]) => {
            const I = Icon as typeof Crown;
            return <div key={t as string} className="rounded-3xl border bg-card p-7 shadow-soft"><I className="size-8 text-primary" /><h3 className="mt-5 text-xl">{t as string}</h3><p className="mt-2 text-sm text-muted-foreground">{d as string}</p></div>;
          })}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/60 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHead eyebrow="Guests" title="Words from the road" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-3xl bg-card p-8 shadow-soft">
                <Quote className="size-8 text-gold" />
                <blockquote className="mt-4 font-display text-lg leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-6 text-sm"><b>{t.name}</b> · {t.from}<span className="block text-xs text-primary">{t.trip}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem]">
          <img src={images.coffee} alt="Ethiopian coffee ceremony" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative p-10 md:p-16">
            <h2 className="max-w-xl text-4xl text-ink-foreground md:text-5xl">Let us pour the first cup. Tell us your dream journey.</h2>
            <p className="mt-4 max-w-lg text-ink-foreground/80">A dedicated consultant replies within 24 hours with a handcrafted itinerary.</p>
            <Button asChild variant="gold" size="xl" className="mt-8"><Link to="/plan-a-trip">Plan a custom trip</Link></Button>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
