import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { LayoutGrid, List, Map as MapIcon } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { DestinationCard } from "@/components/site/Cards";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { destinations, images, type Category } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/destinations/")({
  head: () => ({ meta: [
    { title: "Destinations in Ethiopia — Chilimo Tour and Travel" },
    { name: "description", content: "Lalibela, Simien Mountains, Danakil, Gondar, Axum, Omo Valley, Lake Tana and Addis Ababa." },
    { property: "og:title", content: "Ethiopian destinations — Chilimo" },
    { property: "og:description", content: "Explore Ethiopia's historic, natural and cultural wonders." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Catalog,
});

const cats: ("All" | Category)[] = ["All", "Historical", "Religious", "Nature", "Adventure", "Cultural"];

function Catalog() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [region, setRegion] = useState("All");
  const [sort, setSort] = useState("rating");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showMap, setShowMap] = useState(true);
  const regions = ["All", ...new Set(destinations.map((d) => d.region))];
  const list = useMemo(() => destinations
    .filter((d) => (cat === "All" || d.category === cat) && (region === "All" || d.region === region))
    .sort((a, b) => sort === "rating" ? b.rating - a.rating : a.name.localeCompare(b.name)), [cat, region, sort]);
  return (
    <MarketingShell>
      <PageHero eyebrow="Destinations" title="The many faces of Ethiopia" intro="Nine UNESCO sites, endemic wildlife and living traditions — filter by what moves you." image={images.gondar} />
      <div className="sticky top-20 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-4 lg:px-8">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", cat === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>{c}</button>)}
          <select value={region} onChange={(e) => setRegion(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">{regions.map((r) => <option key={r}>{r === "All" ? "All regions" : r}</option>)}</select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"><option value="rating">Top rated</option><option value="name">A – Z</option></select>
          <div className="ml-auto flex gap-1 rounded-full border bg-card p-1">
            <button aria-label="Grid" onClick={() => setView("grid")} className={cn("rounded-full p-1.5", view === "grid" && "bg-muted")}><LayoutGrid className="size-4" /></button>
            <button aria-label="List" onClick={() => setView("list")} className={cn("rounded-full p-1.5", view === "list" && "bg-muted")}><List className="size-4" /></button>
            <button aria-label="Map" onClick={() => setShowMap(!showMap)} className={cn("rounded-full p-1.5", showMap && "bg-muted")}><MapIcon className="size-4" /></button>
          </div>
        </div>
      </div>
      <div className={cn("mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:px-8", showMap && "lg:grid-cols-[1fr_420px]")}>
        <div>
          <p className="mb-6 text-sm text-muted-foreground">{list.length} destinations</p>
          {view === "grid" ? (
            <div className={cn("grid gap-5 sm:grid-cols-2", !showMap && "lg:grid-cols-3")}>{list.map((d) => <DestinationCard key={d.slug} d={d} />)}</div>
          ) : (
            <div className="space-y-4">{list.map((d) => (
              <Link key={d.slug} to="/destinations/$slug" params={{ slug: d.slug }} className="flex gap-5 rounded-3xl border bg-card p-3 shadow-soft">
                <img src={d.image} alt={d.name} className="h-32 w-48 rounded-2xl object-cover" />
                <div className="py-2"><p className="eyebrow">{d.category} · {d.region}</p><h3 className="mt-1 text-xl">{d.name}</h3><p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p><p className="mt-2 text-xs font-semibold">Best time: {d.bestTime} · ★ {d.rating}</p></div>
              </Link>
            ))}</div>
          )}
        </div>
        {showMap && <div className="lg:sticky lg:top-44 lg:h-[calc(100vh-12rem)]"><EthiopiaMap items={list} className="h-[420px] lg:h-full" /></div>}
      </div>
    </MarketingShell>
  );
}
