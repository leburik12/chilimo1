// src/routes/destinations.index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import {
  LayoutGrid, List, ChevronLeft, ChevronRight, MapPin, Star,
  Calendar, Compass, Plane, Clock, CheckCircle2, ShieldCheck, Users,
  Headphones, BadgeCheck, Wallet, Map as MapIcon,
} from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { DestinationCard, SectionHead, TourCard } from "@/components/site/Cards";
import { DestinationCatalogMap } from "@/components/destinations/DestinationCatalogMap";
import { destinations, images, tours, type Category } from "@/lib/data";
import { ethiopiaRegions, travelTips } from "@/lib/ethiopia-regions";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/destinations/")({
  head: () => ({
    meta: [
      { title: "Destinations in Ethiopia — Chilimo Tour and Travel" },
      { name: "description", content: "Lalibela, Simien, Danakil, Gondar, Axum, Omo, Harar, Gambela — every region of Ethiopia. Travel tips, best time, itineraries and FAQ." },
      { property: "og:title", content: "Ethiopian destinations — Chilimo" },
      { property: "og:description", content: "Explore Ethiopia's historic, natural and cultural wonders." },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ]
  }),
  component: Catalog,
});

const cats: ("All" | Category)[] = ["All", "Historical", "Religious", "Nature", "Adventure", "Cultural"];
const PAGE_SIZE = 9;

function Catalog() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [region, setRegion] = useState("All");
  const [sort, setSort] = useState("rating");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const regions = ["All", ...new Set(destinations.map((d) => d.region))];

  const filtered = useMemo(() => destinations
    .filter((d) => (cat === "All" || d.category === cat) && (region === "All" || d.region === region))
    .sort((a, b) => sort === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)),
    [cat, region, sort]);

  useEffect(() => { setPage(1); }, [cat, region, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const pageNumbers = (() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (page <= 4) return [1, 2, 3, 4, 5, "…", totalPages];
    if (page >= totalPages - 3) return [1, "…", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "…", page - 1, page, page + 1, "…", totalPages];
  })() as (number | "…")[];

  const topTours = tours.slice(0, 4);

  return (
    <MarketingShell>
      <PageHero
        eyebrow="Destinations in Ethiopia"
        title="Every region, every wonder"
        intro="Eight UNESCO sites, 3,000 years of history, endemic wildlife and living cultures. Start with a region — or explore the whole country."
        image={images.gondar}
      />

      {/* §1 Region switcher band */}
      <section className="border-b bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
          <SectionHead
            eyebrow="Switch regions"
            title="Every corner of Ethiopia has its own character"
            intro="Choose a region to see its destinations. From the rock churches of Tigray to the lava lakes of Afar."
          />
          <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:px-0">
            {ethiopiaRegions.map((r) => {
              const count = destinations.filter((d) => d.region.toLowerCase() === r.name.toLowerCase()).length;
              const on = region === r.name;
              return (
                <button key={r.slug} onClick={() => { setRegion(r.name); document.getElementById("dest-grid")?.scrollIntoView({ behavior: "smooth" }); }}
                  className={cn("group relative w-[240px] shrink-0 snap-start overflow-hidden rounded-3xl border bg-card text-left shadow-soft transition hover:shadow-lift", on && "ring-2 ring-primary")}>
                  <div className="relative h-32 overflow-hidden">
                    <img src={(images as any)[r.image] ?? images.gondar} alt={r.name} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-card-overlay" />
                    <p className="absolute bottom-2 left-3 font-display text-sm text-gold">{r.amharic}</p>
                  </div>
                  <div className="p-4">
                    <p className="font-display text-lg">{r.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>
                    <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-primary">{count} destination{count === 1 ? "" : "s"}</p>
                  </div>
                </button>
              );
            })}
          </div>
          {region !== "All" && (
            <button onClick={() => setRegion("All")} className="mt-4 text-xs font-bold text-primary hover:underline">Clear region filter →</button>
          )}
        </div>
      </section>

      {/* §2 Filter bar (NON-sticky) */}
      <section id="dest-grid" className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", cat === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>{c}</button>
          ))}
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">
            {regions.map((r) => <option key={r}>{r === "All" ? "All regions" : r}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">
            <option value="rating">Top rated</option><option value="name">A – Z</option>
          </select>
          <div className="ml-auto flex gap-1 rounded-full border bg-card p-1">
            <button aria-label="Grid" onClick={() => setView("grid")} className={cn("rounded-full p-1.5", view === "grid" && "bg-muted")}><LayoutGrid className="size-4" /></button>
            <button aria-label="List" onClick={() => setView("list")} className={cn("rounded-full p-1.5", view === "list" && "bg-muted")}><List className="size-4" /></button>
          </div>
        </div>
      </section>

      {/* §3 Destination grid — paginated, no map card */}
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <p className="mb-6 text-sm text-muted-foreground">{filtered.length} destination{filtered.length === 1 ? "" : "s"} · page {page} of {totalPages}</p>
        {pageItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed p-16 text-center text-muted-foreground">No destinations match. Clear filters or <Link to="/plan-a-trip" className="font-bold text-primary">let us design one</Link>.</div>
        ) : view === "grid" ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((d) => <DestinationCard key={d.slug} d={d} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {pageItems.map((d) => (
              <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="flex gap-5 rounded-3xl border bg-card p-3 shadow-soft">
                <img src={d.image} alt={d.name} className="h-32 w-48 rounded-2xl object-cover" />
                <div className="py-2"><p className="eyebrow">{d.category} · {d.region}</p><h3 className="mt-1 text-xl">{d.name}</h3><p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p><p className="mt-2 text-xs font-semibold">Best time: {d.bestTime} · ★ {d.rating}</p></div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-10 flex items-center justify-center gap-1" aria-label="Pagination">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
              className="grid size-9 place-items-center rounded-full border bg-card text-sm font-bold disabled:opacity-40 hover:border-primary"><ChevronLeft className="size-4" /></button>
            {pageNumbers.map((n, i) => n === "…" ? (
              <span key={`e${i}`} className="px-2 text-muted-foreground">…</span>
            ) : (
              <button key={n} onClick={() => setPage(n)} aria-current={n === page ? "page" : undefined}
                className={cn("grid size-9 place-items-center rounded-full border text-sm font-bold", n === page ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>{n}</button>
            ))}
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="grid size-9 place-items-center rounded-full border bg-card text-sm font-bold disabled:opacity-40 hover:border-primary"><ChevronRight className="size-4" /></button>
          </nav>
        )}
      </section>

      {/* §4 Full-width map band — NOT sticky, scrolls with page */}
      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8">
        <SectionHead
          eyebrow="The map"
          title="Every destination, pinned"
          intro="Click a pin or a list row. Syncs with the grid above."
          action={<Button asChild variant="outline" className="rounded-full"><Link to="/map"><MapIcon className="size-4" /> Open full map</Link></Button>}
        />
        <DestinationCatalogMap items={filtered} activeSlug={activeSlug} onSelect={(s) => {
          setActiveSlug(s);
          const d = destinations.find((x) => x.slug === s);
          if (d) {
            const idx = filtered.findIndex((x) => x.slug === s);
            if (idx >= 0) setPage(Math.floor(idx / PAGE_SIZE) + 1);
          }
        }} />
      </section>

      {/* §5 Top tours strip */}
      <section className="border-y bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <SectionHead
            eyebrow="Top Ethiopia tours & trips"
            title="Signature journeys, handcrafted"
            intro="Every tour is private by default and can be tailored day by day."
            action={<Button asChild variant="outline" className="rounded-full"><Link to="/tours">All tours <ChevronRight className="size-4" /></Link></Button>}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{topTours.map((t) => <TourCard key={t.slug} t={t} />)}</div>
        </div>
      </section>

      {/* §6 Ways to explore */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <SectionHead eyebrow="Ways to explore" title="Ethiopia at your own pace" intro="Three routes through the country — pick the shape of your trip, we'll fill in the details." />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Compass, title: "Classic multi-city", body: "Addis → Bahir Dar → Gondar → Simien → Axum → Lalibela. The historic north by private flight, 10–12 days.", image: images.lalibela },
            { icon: Calendar, title: "Cultural deep-dive", body: "Omo Valley, Konso, Harar, Timkat and Meskel. Living cultures timed to the festival calendar, 12–14 days.", image: images.omo },
            { icon: Plane, title: "Adventure & wilderness", body: "Danakil, Simien trek, Gambela river safari, Awash. Expedition-grade logistics for the wild at heart, 10–21 days.", image: images.danakil },
          ].map(({ icon: Icon, title, body, image }) => (
            <div key={title} className="group overflow-hidden rounded-3xl border bg-card shadow-soft">
              <div className="relative h-44 overflow-hidden">
                <img src={image} alt={title} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-card-overlay" />
                <Icon className="absolute bottom-4 left-4 size-7 text-gold" />
              </div>
              <div className="p-6"><h3 className="text-xl">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{body}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* §7 Themed picks */}
      <section className="border-y bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <SectionHead eyebrow="For what you love" title="Ethiopia tours for every passion" intro="Photography, pilgrimage, coffee, wildlife, trekking, festivals — we have a specialist for each." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Photography", "Golden-hour access to Lalibela, Omo markets and Danakil.", images.lalibela, "/tours/historic-north-circuit"],
              ["Pilgrimage", "Timkat, Genna, Meskel, Axum's St. Mary of Zion.", images.timkat, "/tours/timkat-gondar-festival"],
              ["Coffee", "From Yirgacheffe to Harar — trace the bean with cuppings.", images.coffee, "/tours/meskel-addis-weekend"],
              ["Wildlife", "Geladas, Walia ibex, Ethiopian wolf, Awash oryx.", images.simien, "/tours/simien-summit-trek"],
              ["Trekking", "Ras Dashen 4,550 m, Simien escarpment, Bale Mountains.", images.simien, "/tours/simien-summit-trek"],
              ["Festivals", "Timkat, Meskel, Irreechaa, Fichee — reserved access.", images.meskel, "/tours/timkat-gondar-festival"],
            ].map(([title, body, image, href]) => (
              <Link key={title} to={href as any} className="group flex overflow-hidden rounded-2xl border bg-card shadow-soft">
                <div className="relative w-32 shrink-0 overflow-hidden">
                  <img src={image as string} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <p className="font-display text-lg">{title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{body}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* §8 ETHIOPIA TRAVEL TIPS — the Tours4Fun-style long block */}
      <section className="mx-auto max-w-5xl px-5 py-20 lg:px-8">
        <div className="rounded-3xl border bg-card p-8 shadow-soft lg:p-12">
          <p className="eyebrow">Ethiopia Travel Tips</p>
          <h2 className="mt-3 text-4xl font-medium md:text-5xl">What to know before you go</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{travelTips.intro}</p>

          {/* Best time */}
          <h3 className="mt-14 text-2xl">Best time to travel to Ethiopia</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {travelTips.bestTime.map((b) => (
              <div key={b.season} className="rounded-2xl bg-secondary/60 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{b.season}</p>
                <h4 className="mt-1 font-display text-lg">{b.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>

          {/* Top regions */}
          <h3 className="mt-14 text-2xl">Top regions to visit</h3>
          <div className="mt-5 space-y-3">
            {travelTips.topRegions.map((r) => (
              <div key={r.name} className="rounded-2xl border bg-background/60 p-5">
                <p className="font-display text-lg text-primary">{r.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>

          {/* How many days */}
          <h3 className="mt-14 text-2xl">How many days do you need?</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {travelTips.howManyDays.map((h) => (
              <div key={h.days} className="rounded-2xl bg-secondary/60 p-5">
                <p className="font-display text-2xl text-primary">{h.days}</p>
                <p className="mt-1 font-semibold">{h.title}</p>
                <p className="mt-2 text-sm text-muted-foreground">{h.body}</p>
              </div>
            ))}
          </div>

          {/* Best way */}
          <h3 className="mt-14 text-2xl">Best way to travel</h3>
          <div className="mt-5 space-y-2">
            {travelTips.bestWay.map((w) => (
              <div key={w.mode} className="flex gap-3 rounded-2xl border bg-background/60 p-4">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                <div><p className="font-semibold">{w.mode}</p><p className="mt-1 text-sm text-muted-foreground">{w.body}</p></div>
              </div>
            ))}
          </div>

          {/* Sample itinerary */}
          <h3 className="mt-14 text-2xl">Sample 10-day northern circuit</h3>
          <ol className="mt-5 space-y-2">
            {travelTips.itinerary10Day.map((d) => (
              <li key={d.day} className="flex gap-4 rounded-2xl border bg-background/60 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-display text-sm text-primary-foreground">{d.day}</span>
                <div><p className="font-semibold">{d.place}</p><p className="mt-0.5 text-sm text-muted-foreground">{d.body}</p></div>
              </li>
            ))}
          </ol>

          {/* Tips accordion */}
          <h3 className="mt-14 text-2xl">Travel tips</h3>
          <Accordion type="single" collapsible className="mt-4">
            {travelTips.tips.map((t) => (
              <AccordionItem key={t.title} value={t.title}>
                <AccordionTrigger>{t.title}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{t.body}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* FAQ */}
          <h3 className="mt-14 text-2xl">Frequently asked questions</h3>
          <Accordion type="single" collapsible className="mt-4">
            {travelTips.faq.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* §9 Trust band */}
      <section className="border-y bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <SectionHead eyebrow="Six ways to travel with confidence" title="Why Chilimo" intro="What every guest gets — before, during and after the trip." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Users, title: "Trusted by 12,000+ travellers", body: "18 years, 400+ tours, 4.9/5 average rating." },
              { icon: BadgeCheck, title: "Carefully selected local partners", body: "Lodges and guides vetted for quality, service and reliability." },
              { icon: Wallet, title: "Flexible rewards & pricing", body: "Group discounts, early-bird, 30% deposit, transparent VAT." },
              { icon: ShieldCheck, title: "Best price guarantee", body: "Price match on comparable private tours." },
              { icon: Clock, title: "Clear & secure booking", body: "Idempotent payments, provider-hosted fields, hold windows." },
              { icon: Headphones, title: "24/7 English & Amharic support", body: "Before, during and after your trip — we advocate for you." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border bg-card p-6 shadow-soft">
                <Icon className="size-7 text-primary" />
                <p className="mt-3 font-display text-lg">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §10 Local experts closing */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center lg:px-8">
        <p className="eyebrow">Local experts behind every tour</p>
        <h2 className="mt-3 text-4xl font-medium md:text-5xl">We work only with established Ethiopian operators</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Their expertise — from Ge'ez inscriptions in Tigray to Afar escorts in Danakil — is what makes a Chilimo trip run smoothly. When you book with us, you book with people who know every road.
        </p>
        <Button asChild variant="gold" size="xl" className="mt-8 rounded-full">
          <Link to="/plan-a-trip">Design your trip <ChevronRight /></Link>
        </Button>
      </section>
    </MarketingShell>
  );
}




















// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useMemo, useState } from "react";
// import { LayoutGrid, List, Map as MapIcon } from "lucide-react";
// import { MarketingShell, PageHero } from "@/components/site/Shell";
// import { DestinationCard } from "@/components/site/Cards";
// import { EthiopiaMap } from "@/components/site/EthiopiaMap";
// import { destinations, images, type Category } from "@/lib/data";
// import { cn } from "@/lib/utils";

// export const Route = createFileRoute("/destinations/")({
//   head: () => ({ meta: [
//     { title: "Destinations in Ethiopia — Chilimo Tour and Travel" },
//     { name: "description", content: "Lalibela, Simien Mountains, Danakil, Gondar, Axum, Omo Valley, Lake Tana and Addis Ababa." },
//     { property: "og:title", content: "Ethiopian destinations — Chilimo" },
//     { property: "og:description", content: "Explore Ethiopia's historic, natural and cultural wonders." },
//     { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
//   ] }),
//   component: Catalog,
// });

// const cats: ("All" | Category)[] = ["All", "Historical", "Religious", "Nature", "Adventure", "Cultural"];

// function Catalog() {
//   const [cat, setCat] = useState<(typeof cats)[number]>("All");
//   const [region, setRegion] = useState("All");
//   const [sort, setSort] = useState("rating");
//   const [view, setView] = useState<"grid" | "list">("grid");
//   const [showMap, setShowMap] = useState(true);
//   const regions = ["All", ...new Set(destinations.map((d) => d.region))];
//   const list = useMemo(() => destinations
//     .filter((d) => (cat === "All" || d.category === cat) && (region === "All" || d.region === region))
//     .sort((a, b) => sort === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)), [cat, region, sort]);
//   return (
//     <MarketingShell>
//       <PageHero eyebrow="Destinations" title="The many faces of Ethiopia" intro="Nine UNESCO sites, endemic wildlife and living traditions — filter by what moves you." image={images.gondar} />
//       <div className="sticky top-20 z-30 border-b bg-background/95 backdrop-blur">
//         <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-4 lg:px-8">
//           {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", cat === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>{c}</button>)}
//           <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">{regions.map((r) => <option key={r}>{r === "All" ? "All regions" : r}</option>)}</select>
//           <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"><option value="rating">Top rated</option><option value="name">A – Z</option></select>
//           <div className="ml-auto flex gap-1 rounded-full border bg-card p-1">
//             <button aria-label="Grid" onClick={() => setView("grid")} className={cn("rounded-full p-1.5", view === "grid" && "bg-muted")}><LayoutGrid className="size-4" /></button>
//             <button aria-label="List" onClick={() => setView("list")} className={cn("rounded-full p-1.5", view === "list" && "bg-muted")}><List className="size-4" /></button>
//             <button aria-label="Map" onClick={() => setShowMap(!showMap)} className={cn("rounded-full p-1.5", showMap && "bg-muted")}><MapIcon className="size-4" /></button>
//           </div>
//         </div>
//       </div>
//       <div className={cn("mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:px-8", showMap && "lg:grid-cols-[1fr_420px]")}>
//         <div>
//           <p className="mb-6 text-sm text-muted-foreground">{list.length} destinations</p>
//           {view === "grid" ? (
//             <div className={cn("grid gap-5 sm:grid-cols-2", !showMap && "lg:grid-cols-3")}>{list.map((d) => <DestinationCard key={d.slug} d={d} />)}</div>
//           ) : (
//             <div className="space-y-4">{list.map((d) => (
//               <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="flex gap-5 rounded-3xl border bg-card p-3 shadow-soft">
//                 <img src={d.image} alt={d.name} className="h-32 w-48 rounded-2xl object-cover" />
//                 <div className="py-2"><p className="eyebrow">{d.category} · {d.region}</p><h3 className="mt-1 text-xl">{d.name}</h3><p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p><p className="mt-2 text-xs font-semibold">Best time: {d.bestTime} · ★ {d.rating}</p></div>
//               </Link>
//             ))}</div>
//           )}
//         </div>
//         {showMap && <div className="lg:sticky lg:top-44 lg:h-[calc(100vh-12rem)]"><EthiopiaMap items={list} className="h-[420px] lg:h-full" /></div>}
//       </div>
//     </MarketingShell>
//   );
// }
