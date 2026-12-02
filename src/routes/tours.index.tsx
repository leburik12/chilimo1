// src/routes/tours.index.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronRight, Flame } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { TourCardElite } from "@/components/tours/TourCardElite";
import { ToursFilterSidebar } from "@/components/tours/ToursFilterSidebar";
import { ToursFilterBar } from "@/components/tours/ToursFilterBar";
import { QuickViewDialog } from "@/components/tours/QuickViewDialog";
import { SectionHead } from "@/components/site/Cards";
import { images, tours } from "@/lib/data";
import {
  computeDeal,
  defaultFilters,
  filterTours,
  type TourFilters,
} from "@/lib/tour-filters";

export const Route = createFileRoute("/tours/")({
  head: () => ({
    meta: [
      { title: "Ethiopia tours & packages — Chilimo Tour and Travel" },
      { name: "description", content: "Historic North, Timkat, Danakil, Simien and Omo Valley — luxury Ethiopian tours. Filter by price, duration, difficulty and deals." },
      { property: "og:title", content: "Ethiopia tours — Chilimo" },
      { property: "og:description", content: "Signature luxury journeys across Ethiopia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tours,
});

function Tours() {
  const [filters, setFiltersState] = useState<TourFilters>(defaultFilters());
  const [view, setView] = useState<"grid" | "list">("grid");
  const [quickView, setQuickView] = useState<string | null>(null);

  const setFilters = (next: Partial<TourFilters>) =>
    setFiltersState((f) => ({ ...f, ...next }));

  const list = useMemo(() => filterTours(tours, filters), [filters]);

  const dealTours = useMemo(
    () =>
      tours
        .map((t, i) => ({ t, deal: computeDeal(t, i) }))
        .filter(({ deal }) => deal.value || deal.topRated)
        .map(({ t }) => t)
        .slice(0, 3),
    [],
  );

  return (
    <MarketingShell>
      <PageHero
        eyebrow="Tours & packages"
        title="Signature journeys through Ethiopia"
        intro="Every tour is private by default. Filter by what matters — deal, price, duration or difficulty."
        image={images.danakil}
      />

      {dealTours.length > 0 && (
        <section className="border-b bg-secondary/40">
          <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
            <SectionHead
              eyebrow="Deals of the week"
              title="Save up to 15% on select journeys"
              intro="Best value + top-rated tours. Limited departures."
              action={
                <Link to="/tours" className="text-sm font-bold text-primary">
                  See all deals <ChevronRight className="inline size-4" />
                </Link>
              }
            />
            <div className="grid gap-5 md:grid-cols-3">
              {dealTours.map((t) => {
                const i = tours.findIndex((x) => x.slug === t.slug);
                return (
                  <TourCardElite
                    key={t.slug}
                    t={t}
                    index={i}
                    onQuickView={setQuickView}
                  />
                );
              })}
            </div>
          </div>
        </section>
      )}

      <div
        id="grid"
        className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8"
      >
        <ToursFilterSidebar filters={filters} setFilters={setFilters} />
        <div>
          <ToursFilterBar
            filters={filters}
            setFilters={setFilters}
            count={list.length}
            view={view}
            setView={setView}
          />

          {list.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed p-16 text-center text-muted-foreground">
              <Flame className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-3 font-display text-xl text-foreground">
                No tours match your filters
              </p>
              <p className="mt-1 text-sm">
                Widen your price or duration — or let us design one for you.
              </p>
              <Link
                to="/plan-a-trip"
                className="mt-4 inline-block rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
              >
                Design a custom trip
              </Link>
            </div>
          ) : view === "grid" ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {list.map((t) => {
                const i = tours.findIndex((x) => x.slug === t.slug);
                return (
                  <TourCardElite
                    key={t.slug}
                    t={t}
                    index={i}
                    onQuickView={setQuickView}
                  />
                );
              })}
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {list.map((t) => {
                const i = tours.findIndex((x) => x.slug === t.slug);
                const deal = computeDeal(t, i);
                return (
                  <div
                    key={t.slug}
                    className="flex gap-5 rounded-3xl border bg-card p-4 shadow-soft"
                  >
                    <Link
                      to="/tours/$slug"
                      params={{ slug: t.slug }}
                      className="relative h-36 w-56 shrink-0 overflow-hidden rounded-2xl"
                    >
                      <img
                        src={t.image}
                        alt={t.name}
                        className="size-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col py-1">
                      <p className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">
                        {t.type}
                      </p>
                      <Link
                        to="/tours/$slug"
                        params={{ slug: t.slug }}
                        className="mt-1 font-display text-xl hover:underline"
                      >
                        {t.name}
                      </Link>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                        {t.summary}
                      </p>
                      <div className="mt-auto flex items-end justify-between pt-3">
                        <div>
                          {deal.wasPrice && (
                            <p className="text-xs line-through text-muted-foreground">
                              From ${deal.wasPrice.toLocaleString()}
                            </p>
                          )}
                          <p className="font-display text-2xl">
                            ${t.priceUSD.toLocaleString()}{" "}
                            <span className="text-xs font-sans text-muted-foreground">
                              / person · {t.days} days
                            </span>
                          </p>
                        </div>
                        <button
                          onClick={() => setQuickView(t.slug)}
                          className="rounded-full border px-3 py-1.5 text-xs font-bold hover:border-primary"
                        >
                          Quick view
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <QuickViewDialog slug={quickView} onClose={() => setQuickView(null)} />
    </MarketingShell>
  );
}












// // src/components/tours/QuickViewDialog.tsx
// import { Link } from "@tanstack/react-router";
// import { Clock, MapPin, Star, Users, ShieldCheck, ChevronRight } from "lucide-react";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { findDestination, findTour, formatPrice } from "@/lib/data";
// import { computeDeal } from "@/lib/tour-filters";
// import { tours } from "@/lib/data";

// export function QuickViewDialog({ slug, onClose }: { slug: string | null; onClose: () => void }) {
//   const t = slug ? findTour(slug) : null;
//   if (!t) return <Dialog open={false} onOpenChange={() => { }}><DialogContent><DialogTitle /></DialogContent></Dialog>;
//   const index = tours.findIndex((x) => x.slug === t.slug);
//   const deal = computeDeal(t, index);
//   const start = findDestination(t.stops[0]!);

//   return (
//     <Dialog open={!!slug} onOpenChange={(o) => !o && onClose()}>
//       <DialogContent className="max-w-3xl overflow-hidden border-0 p-0">
//         <DialogTitle className="sr-only">{t.name}</DialogTitle>
//         <div className="relative h-56">
//           <img src={t.image} alt={t.name} className="size-full object-cover" />
//           <div className="absolute inset-0 bg-hero-overlay" />
//           <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
//             <p className="eyebrow !text-gold">{t.type} · {t.days} days</p>
//             <h2 className="mt-1 font-display text-3xl">{t.name}</h2>
//             <div className="mt-2 flex flex-wrap gap-4 text-xs font-bold">
//               <span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{t.rating} ({t.reviews})</span>
//               <span className="flex items-center gap-1"><Users className="size-3.5" />Max {t.groupMax}</span>
//               <span className="flex items-center gap-1"><Clock className="size-3.5" />{t.difficulty}</span>
//               {start && <span className="flex items-center gap-1"><MapPin className="size-3.5" />Starts {start.name}</span>}
//             </div>
//           </div>
//         </div>

//         <div className="grid gap-6 p-6 md:grid-cols-[1fr_220px]">
//           <div>
//             <p className="text-sm text-muted-foreground">{t.summary}</p>

//             <p className="eyebrow mt-5">Itinerary preview</p>
//             <ol className="mt-2 space-y-2">
//               {t.itinerary.slice(0, 3).map((d) => (
//                 <li key={d.day} className="flex gap-3 rounded-xl border bg-card p-3">
//                   <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-display text-xs text-primary-foreground">{d.day}</span>
//                   <div>
//                     <p className="text-sm font-semibold">{d.title}</p>
//                     <p className="text-xs text-muted-foreground">{d.location} · {d.stay}</p>
//                   </div>
//                 </li>
//               ))}
//               {t.itinerary.length > 3 && (
//                 <li className="text-center text-xs font-bold text-muted-foreground">+ {t.itinerary.length - 3} more days</li>
//               )}
//             </ol>
//           </div>

//           <div className="rounded-2xl border bg-card p-4 h-fit">
//             {deal.wasPrice && <p className="text-xs line-through text-muted-foreground">{formatPrice(deal.wasPrice)}</p>}
//             <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
//             <p className="font-display text-3xl">{formatPrice(t.priceUSD)}</p>
//             <p className="text-[0.7rem] text-muted-foreground">per person</p>
//             <p className="mt-3 flex items-center gap-1 text-xs font-bold text-success"><ShieldCheck className="size-3.5" /> Free cancellation</p>
//             <Button asChild variant="gold" className="mt-4 w-full rounded-full">
//               <Link to="/tours/$slug" params={{ slug: t.slug }}>See full tour <ChevronRight className="size-4" /></Link>
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }













// // import { createFileRoute } from "@tanstack/react-router";
// // import { useMemo, useState } from "react";
// // import { MarketingShell, PageHero } from "@/components/site/Shell";
// // import { TourCard } from "@/components/site/Cards";
// // import { Slider } from "@/components/ui/slider";
// // import { destinations, images, tours } from "@/lib/data";
// // import { cn } from "@/lib/utils";

// // export const Route = createFileRoute("/tours/")({
// //   head: () => ({ meta: [
// //     { title: "Ethiopia tours & packages — Chilimo Tour and Travel" },
// //     { name: "description", content: "Historic North, Timkat, Danakil, Simien and Omo Valley — luxury Ethiopian tours." },
// //     { property: "og:title", content: "Ethiopia tours — Chilimo" }, { property: "og:description", content: "Signature luxury journeys across Ethiopia." },
// //     { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
// //   ] }),
// //   component: Tours,
// // });

// // const types = ["All", ...new Set(tours.map((t) => t.type))];

// // function Tours() {
// //   const [type, setType] = useState("All");
// //   const [maxPrice, setMaxPrice] = useState(8000);
// //   const [maxDays, setMaxDays] = useState(14);
// //   const [dest, setDest] = useState("All");
// //   const [diff, setDiff] = useState("All");
// //   const [sort, setSort] = useState("popular");
// //   const list = useMemo(() => tours.filter((t) => (type === "All" || t.type === type) && t.priceUSD <= maxPrice && t.days <= maxDays && (dest === "All" || t.stops.includes(dest)) && (diff === "All" || t.difficulty === diff))
// //     .sort((a, b) => sort === "price" ? a.priceUSD - b.priceUSD : sort === "days" ? a.days - b.days : b.reviews - a.reviews), [type, maxPrice, maxDays, dest, diff, sort]);
// //   return (
// //     <MarketingShell>
// //       <PageHero eyebrow="Tours & packages" title="Signature journeys through Ethiopia" intro="Every tour is private by default and can be tailored day by day." image={images.danakil} />
// //       <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
// //         <aside className="space-y-8 rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
// //           <div><p className="eyebrow">Type</p><div className="mt-3 flex flex-wrap gap-2">{types.map((t) => <button key={t} onClick={() => setType(t)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", type === t && "border-primary bg-primary text-primary-foreground")}>{t}</button>)}</div></div>
// //           <div><p className="eyebrow">Max price · ${maxPrice.toLocaleString()}</p><Slider className="mt-4" min={1500} max={8000} step={250} value={[maxPrice]} onValueChange={(v) => setMaxPrice(v[0]!)} /></div>
// //           <div><p className="eyebrow">Max duration · {maxDays} days</p><Slider className="mt-4" min={3} max={14} step={1} value={[maxDays]} onValueChange={(v) => setMaxDays(v[0]!)} /></div>
// //           <div><p className="eyebrow">Destination</p><select value={dest} onChange={(e) => setDest(e.target.value)} className="mt-3 w-full rounded-xl border bg-background px-3 py-2 text-sm"><option value="All">Anywhere</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
// //           <div><p className="eyebrow">Difficulty</p><select value={diff} onChange={(e) => setDiff(e.target.value)} className="mt-3 w-full rounded-xl border bg-background px-3 py-2 text-sm">{["All", "Easy", "Moderate", "Challenging"].map((x) => <option key={x}>{x}</option>)}</select></div>
// //         </aside>
// //         <div>
// //           <div className="mb-6 flex items-center justify-between"><p className="text-sm text-muted-foreground">{list.length} journeys</p>
// //             <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"><option value="popular">Most popular</option><option value="price">Price: low to high</option><option value="days">Shortest first</option></select></div>
// //           {list.length ? <div className="grid gap-6 md:grid-cols-2">{list.map((t) => <TourCard key={t.slug} t={t} />)}</div>
// //             : <div className="rounded-3xl border border-dashed p-16 text-center text-muted-foreground">No tours match. Widen your filters, or let us design one for you.</div>}
// //         </div>
// //       </div>
// //     </MarketingShell>
// //   );
// // }
