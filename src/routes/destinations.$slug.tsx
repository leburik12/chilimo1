// src/routes/destinations.$slug.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Calendar, Compass, MapPin, Mountain, Share2, Star } from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { AttractionCard, DestinationCard, EventCard, FavButton, TourCard } from "@/components/site/Cards";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { destinations, events, findDestination, tours, getDestinationAttractions } from "@/lib/data";

export const Route = createFileRoute("/destinations/$slug")({
  loader: ({ params }) => {
    const d = findDestination(params.slug);
    if (!d) throw notFound();
    return d;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
        { title: `${loaderData.name}, Ethiopia — Chilimo Tour and Travel` },
        { name: "description", content: loaderData.tagline },
        { property: "og:title", content: `${loaderData.name} — Chilimo` },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ]
      : [{ title: "Destination unavailable" }, { name: "robots", content: "noindex" }],
  }),
  component: DestinationDetail,
});

function DestinationDetail() {
  const d = Route.useLoaderData();
  const navigate = useNavigate();
  const [gallery, setGallery] = useState<string | null>(null);

  const attractions = getDestinationAttractions(d.slug);
  const related = destinations.filter(
    (x) => x.slug !== d.slug && (x.region === d.region || x.category === d.category),
  ).slice(0, 3);
  const inTours = tours.filter((t) => t.stops.includes(d.slug));
  const ev = events.filter((e) => e.destination === d.slug);
  const gal = [d.image, ...related.map((r) => r.image)];

  return (
    <MarketingShell overlay>
      <section className="relative h-[82vh] overflow-hidden">
        <img src={d.image} alt={d.name} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
          <nav className="text-xs font-semibold text-ink-foreground/70">
            <Link to="/">Home</Link> / <Link to="/destinations">Destinations</Link> / {d.name}
          </nav>
          <p className="mt-6 font-display text-3xl text-gold">{d.amharic}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-gold-gradient px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground">
              {d.type === "city" ? "City" : "Region"}
            </span>
            <span className="rounded-full bg-card/95 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground">
              {d.category}
            </span>
            {d.unesco && (
              <span className="rounded-full bg-primary px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-primary-foreground">
                UNESCO
              </span>
            )}
          </div>
          <h1 className="mt-3 text-6xl font-medium text-ink-foreground md:text-7xl">{d.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-foreground/85">{d.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <FavButton />
            <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigator.clipboard?.writeText(location.href)}>
              <Share2 /> Share
            </Button>
            <Button variant="glass" size="sm" className="rounded-full" onClick={() => setGallery(d.image)}>View gallery</Button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              [MapPin, "Region", d.region],
              [Calendar, "Best time", d.bestTime],
              [Mountain, "Altitude", d.altitude],
              [Star, "Rating", `${d.rating} · ${d.reviews} reviews`],
            ].map(([I, l, v]) => {
              const Icon = I as typeof MapPin;
              return (
                <div key={l as string} className="rounded-2xl border bg-card p-4">
                  <Icon className="size-5 text-primary" />
                  <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{l as string}</p>
                  <p className="text-sm font-semibold">{v as string}</p>
                </div>
              );
            })}
          </div>

          <h2 className="mt-12 text-3xl">About {d.name}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{d.description}</p>

          {/* ATTRACTIONS GRID */}
          {attractions.length > 0 && (
            <section className="mt-12">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="eyebrow">Things to do</p>
                  <h2 className="mt-2 text-3xl">Top attractions in {d.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {attractions.length} bookable experiences curated for this destination.
                  </p>
                </div>
                <Button asChild variant="outline" className="rounded-full">
                  <Link to="/attractions" search={{ destinationSlug: d.slug }}>
                    See all <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {attractions.slice(0, 6).map((a) => <AttractionCard key={a.slug} a={a} />)}
              </div>
            </section>
          )}

          <h2 className="mt-12 text-3xl">Highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {d.highlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-2xl bg-secondary/60 p-4 text-sm font-medium">
                <Compass className="size-5 shrink-0 text-primary" /> {h}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-3xl">Gallery</h2>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {gal.map((g, i) => (
              <button key={i} onClick={() => setGallery(g)} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <img src={g} alt="" className="size-full rounded-2xl object-cover aspect-square" />
              </button>
            ))}
          </div>

          {ev.length > 0 && (
            <>
              <h2 className="mt-12 text-3xl">Festivals here</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {ev.map((e) => <EventCard key={e.slug} e={e} />)}
              </div>
            </>
          )}

          {inTours.length > 0 && (
            <>
              <h2 className="mt-12 text-3xl">Tours that include {d.name}</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                {inTours.map((t) => <TourCard key={t.slug} t={t} />)}
              </div>
            </>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <EthiopiaMap items={[d, ...related]} active={d.slug} className="aspect-square" />
          <div className="rounded-3xl border bg-card p-6 shadow-soft">
            <h3 className="text-xl">Nearby</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {d.nearby.map((n) => (
                <li key={n} className="flex gap-2"><MapPin className="size-4 text-primary" />{n}</li>
              ))}
            </ul>
            <Button asChild variant="gold" className="mt-6 w-full rounded-full">
              <Link to="/plan-a-trip">Plan a trip here</Link>
            </Button>
          </div>
        </aside>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <h2 className="mb-6 text-3xl">You may also love</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((r) => <DestinationCard key={r.slug} d={r} />)}
        </div>
      </section>

      <Dialog open={!!gallery} onOpenChange={(o) => !o && setGallery(null)}>
        <DialogContent className="max-w-5xl border-0 bg-ink p-2">
          <DialogTitle className="sr-only">Gallery</DialogTitle>
          {gallery && <img src={gallery} alt="" className="w-full rounded-lg" />}
        </DialogContent>
      </Dialog>
    </MarketingShell>
  );
}






// import { createFileRoute, Link, notFound } from "@tanstack/react-router";
// import { Calendar, Mountain, MapPin, Star, Share2, Check } from "lucide-react";
// import { useState } from "react";
// import { MarketingShell } from "@/components/site/Shell";
// import { DestinationCard, FavButton, TourCard } from "@/components/site/Cards";
// import { EthiopiaMap } from "@/components/site/EthiopiaMap";
// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { destinations, events, findDestination, tours } from "@/lib/data";

// export const Route = createFileRoute("/destinations/$slug")({
//   loader: ({ params }) => { const d = findDestination(params.slug); if (!d) throw notFound(); return d; },
//   head: ({ loaderData }) => ({ meta: loaderData ? [
//     { title: `${loaderData.name}, Ethiopia — Chilimo Tour and Travel` },
//     { name: "description", content: loaderData.tagline },
//     { property: "og:title", content: `${loaderData.name} — Chilimo` },
//     { property: "og:description", content: loaderData.tagline },
//     { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
//   ] : [{ title: "Destination unavailable" }, { name: "robots", content: "noindex" }] }),
//   component: Detail,
// });

// function Detail() {
//   const d = Route.useLoaderData();
//   const [gallery, setGallery] = useState<string | null>(null);
//   const related = destinations.filter((x) => x.slug !== d.slug && (x.region === d.region || x.category === d.category)).slice(0, 3);
//   const inTours = tours.filter((t) => t.stops.includes(d.slug));
//   const ev = events.filter((e) => e.destination === d.slug);
//   const gal = [d.image, ...related.map((r) => r.image)];
//   return (
//     <MarketingShell overlay>
//       <section className="relative h-[82vh] overflow-hidden">
//         <img src={d.image} alt={d.name} className="absolute inset-0 size-full object-cover" />
//         <div className="absolute inset-0 bg-hero-overlay" />
//         <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
//           <nav className="text-xs font-semibold text-ink-foreground/70"><Link to="/">Home</Link> / <Link to="/destinations">Destinations</Link> / {d.name}</nav>
//           <p className="mt-6 font-display text-3xl text-gold">{d.amharic}</p>
//           <h1 className="text-6xl font-medium text-ink-foreground md:text-7xl">{d.name}</h1>
//           <p className="mt-3 max-w-2xl text-lg text-ink-foreground/85">{d.tagline}</p>
//           <div className="mt-6 flex flex-wrap items-center gap-3">
//             <FavButton />
//             <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigator.clipboard?.writeText(location.href)}><Share2 /> Share</Button>
//             <Button variant="glass" size="sm" className="rounded-full" onClick={() => setGallery(d.image)}>View gallery</Button>
//           </div>
//         </div>
//       </section>

//       <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_360px] lg:px-8">
//         <div>
//           <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//             {[[MapPin, "Region", d.region], [Calendar, "Best time", d.bestTime], [Mountain, "Altitude", d.altitude], [Star, "Rating", `${d.rating} · ${d.reviews} reviews`]].map(([I, l, v]) => { const Icon = I as typeof MapPin; return (
//               <div key={l as string} className="rounded-2xl border bg-card p-4"><Icon className="size-5 text-primary" /><p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{l as string}</p><p className="text-sm font-semibold">{v as string}</p></div>
//             ); })}
//           </div>
//           <h2 className="mt-12 text-3xl">About {d.name}</h2>
//           <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{d.description}</p>
//           <h2 className="mt-12 text-3xl">Highlights</h2>
//           <ul className="mt-5 grid gap-3 sm:grid-cols-2">{d.highlights.map((h) => <li key={h} className="flex gap-3 rounded-2xl bg-secondary/60 p-4 text-sm font-medium"><Check className="size-5 shrink-0 text-primary" />{h}</li>)}</ul>
//           <h2 className="mt-12 text-3xl">Gallery</h2>
//           <div className="mt-5 grid grid-cols-4 gap-3">{gal.map((g, i) => <button key={i} onClick={() => setGallery(g)} className={i === 0 ? "col-span-2 row-span-2" : ""}><img src={g} alt="" className="size-full rounded-2xl object-cover aspect-square" /></button>)}</div>
//           {ev.length > 0 && (<>
//             <h2 className="mt-12 text-3xl">Festivals here</h2>
//             <div className="mt-5 space-y-3">{ev.map((e) => <div key={e.slug} className="flex items-center justify-between rounded-2xl border bg-card p-5"><div><p className="font-display text-lg">{e.name}</p><p className="text-sm text-muted-foreground">{e.dateLabel} · {e.location}</p></div><Link to="/events" className="text-sm font-bold text-primary">Calendar →</Link></div>)}</div>
//           </>)}
//           {inTours.length > 0 && (<>
//             <h2 className="mt-12 text-3xl">Tours that include {d.name}</h2>
//             <div className="mt-5 grid gap-5 md:grid-cols-2">{inTours.map((t) => <TourCard key={t.slug} t={t} />)}</div>
//           </>)}
//         </div>
//         <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
//           <EthiopiaMap items={[d, ...related]} active={d.slug} className="aspect-square" />
//           <div className="rounded-3xl border bg-card p-6 shadow-soft">
//             <h3 className="text-xl">Nearby</h3>
//             <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{d.nearby.map((n) => <li key={n} className="flex gap-2"><MapPin className="size-4 text-primary" />{n}</li>)}</ul>
//             <Button asChild variant="gold" className="mt-6 w-full rounded-full"><Link to="/plan-a-trip">Plan a trip here</Link></Button>
//           </div>
//         </aside>
//       </div>
//       <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
//         <h2 className="mb-6 text-3xl">You may also love</h2>
//         <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <DestinationCard key={r.slug} d={r} />)}</div>
//       </section>
//       <Dialog open={!!gallery} onOpenChange={(o) => !o && setGallery(null)}>
//         <DialogContent className="max-w-5xl border-0 bg-ink p-2"><DialogTitle className="sr-only">Gallery</DialogTitle>{gallery && <img src={gallery} alt="" className="w-full rounded-lg" />}</DialogContent>
//       </Dialog>
//     </MarketingShell>
//   );
// }
