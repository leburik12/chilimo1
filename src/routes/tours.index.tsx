import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { TourCard } from "@/components/site/Cards";
import { Slider } from "@/components/ui/slider";
import { destinations, images, tours } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tours/")({
  head: () => ({ meta: [
    { title: "Ethiopia tours & packages — Chilimo Tour and Travel" },
    { name: "description", content: "Historic North, Timkat, Danakil, Simien and Omo Valley — luxury Ethiopian tours." },
    { property: "og:title", content: "Ethiopia tours — Chilimo" }, { property: "og:description", content: "Signature luxury journeys across Ethiopia." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Tours,
});

const types = ["All", ...new Set(tours.map((t) => t.type))];

function Tours() {
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(8000);
  const [maxDays, setMaxDays] = useState(14);
  const [dest, setDest] = useState("All");
  const [diff, setDiff] = useState("All");
  const [sort, setSort] = useState("popular");
  const list = useMemo(() => tours.filter((t) => (type === "All" || t.type === type) && t.priceUSD <= maxPrice && t.days <= maxDays && (dest === "All" || t.stops.includes(dest)) && (diff === "All" || t.difficulty === diff))
    .sort((a, b) => sort === "price" ? a.priceUSD - b.priceUSD : sort === "days" ? a.days - b.days : b.reviews - a.reviews), [type, maxPrice, maxDays, dest, diff, sort]);
  return (
    <MarketingShell>
      <PageHero eyebrow="Tours & packages" title="Signature journeys through Ethiopia" intro="Every tour is private by default and can be tailored day by day." image={images.danakil} />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="space-y-8 rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-28 lg:self-start">
          <div><p className="eyebrow">Type</p><div className="mt-3 flex flex-wrap gap-2">{types.map((t) => <button key={t} onClick={() => setType(t)} className={cn("rounded-full border px-3 py-1 text-xs font-semibold", type === t && "border-primary bg-primary text-primary-foreground")}>{t}</button>)}</div></div>
          <div><p className="eyebrow">Max price · ${maxPrice.toLocaleString()}</p><Slider className="mt-4" min={1500} max={8000} step={250} value={[maxPrice]} onValueChange={(v) => setMaxPrice(v[0]!)} /></div>
          <div><p className="eyebrow">Max duration · {maxDays} days</p><Slider className="mt-4" min={3} max={14} step={1} value={[maxDays]} onValueChange={(v) => setMaxDays(v[0]!)} /></div>
          <div><p className="eyebrow">Destination</p><select value={dest} onChange={(e) => setDest(e.target.value)} className="mt-3 w-full rounded-xl border bg-background px-3 py-2 text-sm"><option value="All">Anywhere</option>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></div>
          <div><p className="eyebrow">Difficulty</p><select value={diff} onChange={(e) => setDiff(e.target.value)} className="mt-3 w-full rounded-xl border bg-background px-3 py-2 text-sm">{["All", "Easy", "Moderate", "Challenging"].map((x) => <option key={x}>{x}</option>)}</select></div>
        </aside>
        <div>
          <div className="mb-6 flex items-center justify-between"><p className="text-sm text-muted-foreground">{list.length} journeys</p>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border bg-card px-4 py-1.5 text-sm font-semibold"><option value="popular">Most popular</option><option value="price">Price: low to high</option><option value="days">Shortest first</option></select></div>
          {list.length ? <div className="grid gap-6 md:grid-cols-2">{list.map((t) => <TourCard key={t.slug} t={t} />)}</div>
            : <div className="rounded-3xl border border-dashed p-16 text-center text-muted-foreground">No tours match. Widen your filters, or let us design one for you.</div>}
        </div>
      </div>
    </MarketingShell>
  );
}
