// src/routes/tours.$slug.tsx
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Check, Clock, Minus, Plus, Star, Users, X, BedDouble, ShieldCheck,
  MapPin, Calendar, Languages, Mountain, Plane, Utensils, Camera, Share2, ChevronRight,
} from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { TourCard } from "@/components/site/Cards";
import { TourRouteMap } from "@/components/tours/TourRouteMap";
import { ReviewsSection } from "@/components/tours/ReviewsSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { findDestination, findTour, formatPrice, tours, ETB_PER_USD } from "@/lib/data";
import { buildTourStops } from "@/lib/coordinates";
import { quote } from "@/lib/pricing";
import { reviewsForTour, ratingSummary } from "@/lib/reviews";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tours/$slug")({
  loader: ({ params }) => { const t = findTour(params.slug); if (!t) throw notFound(); return t; },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.name} — ${loaderData.days}-day Ethiopia tour | Chilimo` },
      { name: "description", content: loaderData.summary },
      { property: "og:title", content: loaderData.name }, { property: "og:description", content: loaderData.summary },
      { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
    ] : [{ title: "Tour unavailable" }, { name: "robots", content: "noindex" }]
  }),
  component: TourDetail,
});

function Stat({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <Icon className="size-5 text-primary" />
      <p className="mt-2 text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}

function TourDetail() {
  const t = Route.useLoaderData();
  const navigate = useNavigate();
  const [dep, setDep] = useState(t.departures[0]!);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [activeStop, setActiveStop] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string | null>(null);

  const pax = adults + children;
  const q = quote(t.priceUSD, pax);
  const related = tours.filter((x) => x.slug !== t.slug).slice(0, 3);
  const stops = useMemo(() => buildTourStops(t.slug, t.stops, t.days), [t]);
  const rs = ratingSummary(reviewsForTour(t.slug));

  const nav = [
    ["Overview", "overview"], ["Route", "route"], ["Itinerary", "itinerary"],
    ["Inclusions", "inclusions"], ["Departures", "departures"], ["Reviews", "reviews"], ["FAQ", "faq"],
  ] as const;

  return (
    <MarketingShell overlay>
      {/* HERO */}
      <section className="relative h-[78vh] overflow-hidden">
        <img src={t.image} alt={t.name} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
          <nav className="text-xs font-semibold text-ink-foreground/70">
            <Link to="/">Home</Link> / <Link to="/tours">Tours</Link> / {t.name}
          </nav>
          <p className="eyebrow mt-6 !text-gold">{t.type} · {t.days} days</p>
          <h1 className="mt-2 max-w-4xl text-5xl font-medium text-ink-foreground md:text-7xl">{t.name}</h1>
          <div className="mt-5 flex flex-wrap gap-6 text-sm font-semibold text-ink-foreground/85">
            <span className="flex items-center gap-1"><Star className="size-4 fill-gold text-gold" />{rs.overall || t.rating} · {rs.count || t.reviews} reviews</span>
            <span className="flex items-center gap-1"><Users className="size-4" />Max {t.groupMax} guests</span>
            <span className="flex items-center gap-1"><Clock className="size-4" />{t.difficulty}</span>
            <span className="flex items-center gap-1"><Languages className="size-4" />English · Amharic</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="glass" size="sm" className="rounded-full" onClick={() => navigator.clipboard?.writeText(location.href)}><Share2 /> Share</Button>
            <Button variant="glass" size="sm" className="rounded-full" onClick={() => setGallery(t.image)}><Camera /> Gallery</Button>
          </div>
        </div>
      </section>

      {/* Sticky sub-nav */}
      <nav className="sticky top-20 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-3 text-xs font-bold lg:px-8">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-full px-3 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">{label}</a>
          ))}
        </div>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8">
        <div className="min-w-0">
          {/* OVERVIEW */}
          <section id="overview">
            <p className="text-xl leading-relaxed">{t.summary}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat icon={Calendar} label="Duration" value={`${t.days} days`} />
              <Stat icon={Mountain} label="Difficulty" value={t.difficulty} />
              <Stat icon={Users} label="Group" value={`Max ${t.groupMax}`} />
              <Stat icon={MapPin} label="Starts" value={findDestination(t.stops[0]!)?.name ?? "—"} />
            </div>
          </section>

          {/* ROUTE + real map */}
          <section id="route" className="mt-14">
            <h2 className="text-3xl">Your route</h2>
            <p className="mt-2 text-sm text-muted-foreground">Real coordinates. Every numbered pin is a scheduled stop. Filter by day, or click a pin to jump.</p>
            <div className="mt-5">
              <TourRouteMap
                stops={stops}
                activeDay={activeDay}
                onDayChange={setActiveDay}
                activeStop={activeStop}
                onStopSelect={(slug) => {
                  setActiveStop(slug);
                  const s = stops.find((x) => x.slug === slug);
                  if (s) setActiveDay(s.day);
                }}
              />
            </div>
            <ol className="mt-5 grid gap-2 sm:grid-cols-2">
              {t.stops.map((s, i) => (
                <li key={s} className="flex items-center gap-3 rounded-2xl border bg-card p-3 text-sm font-semibold">
                  <span className="grid size-7 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{i + 1}</span>
                  {findDestination(s)!.name}
                  <span className="ml-auto text-xs font-normal text-muted-foreground">{findDestination(s)!.region}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ITINERARY */}
          <section id="itinerary" className="mt-14">
            <h2 className="text-3xl">Day by day</h2>
            <Accordion type="single" collapsible defaultValue="d1" className="mt-5">
              {t.itinerary.map((d) => (
                <AccordionItem key={d.day} value={`d${d.day}`} className="border-b">
                  <AccordionTrigger className="py-5 hover:no-underline">
                    <span className="flex items-center gap-4 text-left">
                      <span className="font-display text-3xl text-primary">{String(d.day).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-display text-lg">{d.title}</span>
                        <span className="text-xs font-semibold text-muted-foreground">{d.location}</span>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-14 text-muted-foreground">
                    <p>{d.detail}</p>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs font-bold">
                      <span className="flex items-center gap-1.5 text-foreground"><BedDouble className="size-4 text-primary" />{d.stay}</span>
                      <button onClick={() => { setActiveDay(d.day); setActiveStop(null); document.getElementById("route")?.scrollIntoView({ behavior: "smooth" }); }}
                        className="flex items-center gap-1 text-primary hover:underline">
                        <MapPin className="size-4" /> View day {d.day} on map <ChevronRight className="size-3" />
                      </button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* INCLUSIONS */}
          <section id="inclusions" className="mt-14">
            <h2 className="text-3xl">Inclusions & exclusions</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-secondary/60 p-7">
                <h3 className="flex items-center gap-2 text-xl"><Plane className="size-5 text-primary" /> Included</h3>
                <ul className="mt-4 space-y-2 text-sm">{t.inclusions.map((x) => <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-success" />{x}</li>)}</ul>
              </div>
              <div className="rounded-3xl border p-7">
                <h3 className="flex items-center gap-2 text-xl"><Utensils className="size-5 text-destructive" /> Not included</h3>
                <ul className="mt-4 space-y-2 text-sm">{t.exclusions.map((x) => <li key={x} className="flex gap-2"><X className="size-4 shrink-0 text-destructive" />{x}</li>)}</ul>
              </div>
            </div>
          </section>

          {/* DEPARTURES */}
          <section id="departures" className="mt-14">
            <h2 className="text-3xl">Departures</h2>
            <p className="mt-1 text-sm text-muted-foreground">Deposits from {formatPrice(q.deposit)} ({30}%). Balance due 45 days before departure.</p>
            <div className="mt-5 overflow-hidden rounded-3xl border bg-card">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-widest text-muted-foreground">
                  <tr><th className="px-5 py-3">Date</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Per person</th><th className="px-5 py-3">Deposit today</th><th className="px-5 py-3"></th></tr>
                </thead>
                <tbody>
                  {t.departures.map((d, i) => (
                    <tr key={d} className={cn("border-t", dep === d && "bg-primary/5")}>
                      <td className="px-5 py-3 font-semibold">{new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</td>
                      <td className="px-5 py-3">{i % 2 === 0 ? <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-bold text-success">Guaranteed</span> : <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-bold text-warning-foreground">Limited</span>}</td>
                      <td className="px-5 py-3">{formatPrice(t.priceUSD)}</td>
                      <td className="px-5 py-3">{formatPrice(Math.round(t.priceUSD * pax * 0.3 * 1.15))}</td>
                      <td className="px-5 py-3 text-right"><Button size="sm" variant={dep === d ? "gold" : "outline"} className="rounded-full" onClick={() => setDep(d)}>{dep === d ? "Selected" : "Select"}</Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* REVIEWS */}
          <div className="mt-14"><ReviewsSection tourSlug={t.slug} /></div>

          {/* FAQ */}
          <section id="faq" className="mt-14">
            <h2 className="text-3xl">Policies & FAQ</h2>
            <Accordion type="single" collapsible className="mt-4">
              {[
                ["Cancellation", "Full refund up to 60 days before departure; 50% from 59–30 days; non-refundable within 30 days."],
                ["Deposit", "Secure your place with 30% deposit; balance due 45 days before departure."],
                ["Visa", "We arrange your Ethiopian e-Visa and Bole VIP fast-track."],
                ["Altitude", "Most highland stops are 2,100–3,200 m. We pace the first days for acclimatisation."],
              ].map(([k, v]) => (
                <AccordionItem key={k} value={k!}><AccordionTrigger>{k}</AccordionTrigger><AccordionContent className="text-muted-foreground">{v}</AccordionContent></AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        {/* STICKY BOOKING PANEL */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border bg-card p-6 shadow-lift">
            <p className="text-xs text-muted-foreground">From</p>
            <p className="font-display text-4xl">{formatPrice(t.priceUSD)}<span className="font-sans text-sm text-muted-foreground"> / person</span></p>
            <p className="text-xs text-muted-foreground">≈ ETB {(t.priceUSD * ETB_PER_USD).toLocaleString()}</p>

            <p className="mt-6 eyebrow">Departure</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {t.departures.map((d) => (
                <button key={d} onClick={() => setDep(d)} className={cn("rounded-xl border p-2.5 text-left text-xs font-semibold", dep === d ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:border-primary")}>
                  {new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}
                  <span className="block font-normal text-success">Available</span>
                </button>
              ))}
            </div>

            <p className="mt-6 eyebrow">Travellers</p>
            <div className="mt-3 space-y-2">
              {([["Adults", adults, setAdults, 1], ["Children (2–11)", children, setChildren, 0]] as const).map(([l, v, set, min]) => (
                <div key={l} className="flex items-center justify-between rounded-xl border p-2">
                  <span className="text-sm font-semibold">{l}</span>
                  <span className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" onClick={() => set(Math.max(min, v - 1))}><Minus /></Button>
                    <span className="w-6 text-center font-semibold">{v}</span>
                    <Button size="icon" variant="ghost" onClick={() => set(v + 1)}><Plus /></Button>
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-2 border-t pt-4 text-sm">
              <div className="flex justify-between"><span>{formatPrice(t.priceUSD)} × {pax}</span><span>{formatPrice(q.base)}</span></div>
              {q.singleSupplement > 0 && <div className="flex justify-between"><span>Single supplement</span><span>{formatPrice(q.singleSupplement)}</span></div>}
              {q.groupDiscount > 0 && <div className="flex justify-between text-success"><span>Group saving</span><span>−{formatPrice(q.groupDiscount)}</span></div>}
              <div className="flex justify-between"><span>VAT (15%)</span><span>{formatPrice(q.tax)}</span></div>
              <div className="flex justify-between border-t pt-2 font-display text-xl"><span>Total</span><span>{formatPrice(q.total)}</span></div>
              <div className="flex justify-between text-xs text-muted-foreground"><span>Deposit today (30%)</span><span>{formatPrice(q.deposit)}</span></div>
            </div>

            <Button variant="gold" size="xl" className="mt-6 w-full"
              onClick={() => navigate({ to: "/book/$tourSlug", params: { tourSlug: t.slug }, search: { date: dep, pax } })}>
              Book now
            </Button>
            <p className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground"><ShieldCheck className="size-3.5" /> 30% deposit · free cancellation 60 days out</p>
          </div>
          <Button asChild variant="outline" className="mt-4 w-full rounded-full"><Link to="/contact">Ask a question about this tour</Link></Button>
        </aside>
      </div>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <h2 className="mb-6 text-3xl">Related journeys</h2>
        <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <TourCard key={r.slug} t={r} />)}</div>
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














// import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
// import { useState } from "react";
// import { Check, Clock, Minus, Plus, Star, Users, X, BedDouble, ShieldCheck } from "lucide-react";
// import { MarketingShell } from "@/components/site/Shell";
// import { TourCard } from "@/components/site/Cards";
// import { EthiopiaMap } from "@/components/site/EthiopiaMap";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";
// import { findDestination, findTour, formatPrice, tours } from "@/lib/data";
// import { quote } from "@/lib/pricing";
// import { cn } from "@/lib/utils";

// export const Route = createFileRoute("/tours/$slug")({
//   loader: ({ params }) => { const t = findTour(params.slug); if (!t) throw notFound(); return t; },
//   head: ({ loaderData }) => ({ meta: loaderData ? [
//     { title: `${loaderData.name} — ${loaderData.days}-day Ethiopia tour | Chilimo` },
//     { name: "description", content: loaderData.summary },
//     { property: "og:title", content: loaderData.name }, { property: "og:description", content: loaderData.summary },
//     { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
//   ] : [{ title: "Tour unavailable" }, { name: "robots", content: "noindex" }] }),
//   component: TourDetail,
// });

// function TourDetail() {
//   const t = Route.useLoaderData();
//   const navigate = useNavigate();
//   const [dep, setDep] = useState(t.departures[0]!);
//   const [pax, setPax] = useState(2);
//   const q = quote(t.priceUSD, pax);
//   const related = tours.filter((x) => x.slug !== t.slug).slice(0, 3);
//   return (
//     <MarketingShell overlay>
//       <section className="relative h-[78vh] overflow-hidden">
//         <img src={t.image} alt={t.name} className="absolute inset-0 size-full object-cover" />
//         <div className="absolute inset-0 bg-hero-overlay" />
//         <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-14 lg:px-8">
//           <nav className="text-xs font-semibold text-ink-foreground/70"><Link to="/">Home</Link> / <Link to="/tours">Tours</Link> / {t.name}</nav>
//           <p className="eyebrow mt-6 !text-gold">{t.type} · {t.days} days</p>
//           <h1 className="mt-2 max-w-4xl text-5xl font-medium text-ink-foreground md:text-7xl">{t.name}</h1>
//           <div className="mt-5 flex flex-wrap gap-6 text-sm font-semibold text-ink-foreground/85">
//             <span className="flex items-center gap-1"><Star className="size-4 fill-gold text-gold" />{t.rating} · {t.reviews} reviews</span>
//             <span className="flex items-center gap-1"><Users className="size-4" />Max {t.groupMax} guests</span>
//             <span className="flex items-center gap-1"><Clock className="size-4" />{t.difficulty}</span>
//           </div>
//         </div>
//       </section>

//       <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_380px] lg:px-8">
//         <div>
//           <p className="text-xl leading-relaxed">{t.summary}</p>
//           <h2 className="mt-14 text-3xl">Your route</h2>
//           <div className="mt-5 grid gap-6 md:grid-cols-[1fr_220px]">
//             <EthiopiaMap items={t.stops.map((s) => findDestination(s)!)} route={t.stops} className="aspect-[4/3]" />
//             <ol className="space-y-3">{t.stops.map((s, i) => <li key={s} className="flex items-center gap-3 rounded-2xl border bg-card p-3 text-sm font-semibold"><span className="grid size-7 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{i + 1}</span>{findDestination(s)!.name}</li>)}</ol>
//           </div>
//           <h2 className="mt-14 text-3xl">Day by day</h2>
//           <Accordion type="single" collapsible defaultValue="d1" className="mt-5">
//             {t.itinerary.map((d) => (
//               <AccordionItem key={d.day} value={`d${d.day}`} className="border-b">
//                 <AccordionTrigger className="py-5 hover:no-underline"><span className="flex items-center gap-4 text-left"><span className="font-display text-3xl text-primary">{String(d.day).padStart(2, "0")}</span><span><span className="block font-display text-lg">{d.title}</span><span className="text-xs font-semibold text-muted-foreground">{d.location}</span></span></span></AccordionTrigger>
//                 <AccordionContent className="pb-6 pl-14 text-muted-foreground"><p>{d.detail}</p><p className="mt-3 flex items-center gap-2 text-xs font-bold text-foreground"><BedDouble className="size-4 text-primary" />{d.stay}</p></AccordionContent>
//               </AccordionItem>
//             ))}
//           </Accordion>
//           <div className="mt-14 grid gap-6 md:grid-cols-2">
//             <div className="rounded-3xl bg-secondary/60 p-7"><h3 className="text-xl">Included</h3><ul className="mt-4 space-y-2 text-sm">{t.inclusions.map((x) => <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-success" />{x}</li>)}</ul></div>
//             <div className="rounded-3xl border p-7"><h3 className="text-xl">Not included</h3><ul className="mt-4 space-y-2 text-sm">{t.exclusions.map((x) => <li key={x} className="flex gap-2"><X className="size-4 shrink-0 text-destructive" />{x}</li>)}</ul></div>
//           </div>
//           <h2 className="mt-14 text-3xl">Policies & FAQ</h2>
//           <Accordion type="single" collapsible className="mt-4">
//             {[["Cancellation", "Full refund up to 60 days before departure; 50% from 59–30 days; non-refundable within 30 days."], ["Deposit", "Secure your place with 30% deposit; balance due 45 days before departure."], ["Visa", "We arrange your Ethiopian e-Visa and Bole VIP fast-track."], ["Altitude", "Most highland stops are 2,100–3,200 m. We pace the first days for acclimatisation."]].map(([k, v]) => (
//               <AccordionItem key={k} value={k!}><AccordionTrigger>{k}</AccordionTrigger><AccordionContent className="text-muted-foreground">{v}</AccordionContent></AccordionItem>
//             ))}
//           </Accordion>
//         </div>

//         {/* Sticky booking panel */}
//         <aside className="lg:sticky lg:top-28 lg:self-start">
//           <div className="rounded-3xl border bg-card p-6 shadow-lift">
//             <p className="text-xs text-muted-foreground">From</p>
//             <p className="font-display text-4xl">{formatPrice(t.priceUSD)}<span className="text-sm font-sans text-muted-foreground"> / person</span></p>
//             <p className="text-xs text-muted-foreground">≈ {formatPrice(t.priceUSD, "ETB")}</p>
//             <p className="mt-6 eyebrow">Departure</p>
//             <div className="mt-3 grid grid-cols-2 gap-2">{t.departures.map((d) => (
//               <button key={d} onClick={() => setDep(d)} className={cn("rounded-xl border p-2.5 text-left text-xs font-semibold", dep === d ? "border-primary bg-primary/5 ring-1 ring-primary" : "hover:border-primary")}>
//                 {new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}<span className="block font-normal text-success">Available</span>
//               </button>))}</div>
//             <p className="mt-6 eyebrow">Travelers</p>
//             <div className="mt-3 flex items-center justify-between rounded-xl border p-2">
//               <Button size="icon" variant="ghost" onClick={() => setPax(Math.max(1, pax - 1))}><Minus /></Button>
//               <span className="font-semibold">{pax} {pax === 1 ? "guest" : "guests"}</span>
//               <Button size="icon" variant="ghost" onClick={() => setPax(Math.min(t.groupMax, pax + 1))}><Plus /></Button>
//             </div>
//             <div className="mt-6 space-y-2 border-t pt-4 text-sm">
//               <div className="flex justify-between"><span>{formatPrice(t.priceUSD)} × {pax}</span><span>{formatPrice(q.base)}</span></div>
//               {q.singleSupplement > 0 && <div className="flex justify-between"><span>Single supplement</span><span>{formatPrice(q.singleSupplement)}</span></div>}
//               {q.groupDiscount > 0 && <div className="flex justify-between text-success"><span>Group saving</span><span>−{formatPrice(q.groupDiscount)}</span></div>}
//               <div className="flex justify-between"><span>Taxes & fees (15% VAT)</span><span>{formatPrice(q.tax)}</span></div>
//               <div className="flex justify-between border-t pt-2 font-display text-xl"><span>Total</span><span>{formatPrice(q.total)}</span></div>
//             </div>
//             <Button variant="gold" size="xl" className="mt-6 w-full" onClick={() => navigate({ to: "/book/$tourSlug", params: { tourSlug: t.slug }, search: { date: dep, pax } })}>Reserve this journey</Button>
//             <p className="mt-3 flex items-center justify-center gap-1 text-xs text-muted-foreground"><ShieldCheck className="size-3.5" /> 30% deposit · free cancellation 60 days out</p>
//           </div>
//           <Button asChild variant="outline" className="mt-4 w-full rounded-full"><Link to="/contact">Ask a question about this tour</Link></Button>
//         </aside>
//       </div>
//       <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8"><h2 className="mb-6 text-3xl">Related journeys</h2><div className="grid gap-6 md:grid-cols-3">{related.map((r) => <TourCard key={r.slug} t={r} />)}</div></section>
//     </MarketingShell>
//   );
// }
