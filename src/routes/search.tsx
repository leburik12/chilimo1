import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { MarketingShell } from "@/components/site/Shell";
import { DestinationCard, EventCard, TourCard } from "@/components/site/Cards";
import { destinations, events, tours } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({ meta: [
    { title: "Search Ethiopia — Chilimo Tour and Travel" }, { name: "description", content: "Search destinations, tours and festivals in Ethiopia." },
    { property: "og:title", content: "Search — Chilimo" }, { property: "og:description", content: "Find your Ethiopian journey." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [tab, setTab] = useState("All");
  const [val, setVal] = useState(q);
  const m = (s: string) => s.toLowerCase().includes(q.toLowerCase());
  const ds = destinations.filter((d) => !q || m(d.name) || m(d.region) || m(d.tagline) || m(d.category));
  const ts = tours.filter((t) => !q || m(t.name) || m(t.summary) || m(t.type));
  const es = events.filter((e) => !q || m(e.name) || m(e.location));
  const tabs = [["All", ds.length + ts.length + es.length], ["Destinations", ds.length], ["Tours", ts.length], ["Festivals", es.length]] as const;
  return (
    <MarketingShell>
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <form onSubmit={(e) => { e.preventDefault(); navigate({ search: { q: val } }); }} className="flex items-center gap-3 rounded-full border bg-card px-6 py-4 shadow-soft">
          <SearchIcon className="text-primary" /><input autoFocus value={val} onChange={(e) => setVal(e.target.value)} placeholder="Try “Lalibela”, “trek”, “Timkat”…" className="flex-1 bg-transparent font-display text-2xl outline-none" />
        </form>
        <div className="mt-8 flex gap-2">{tabs.map(([t, n]) => <button key={t} onClick={() => setTab(t)} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", tab === t && "border-primary bg-primary text-primary-foreground")}>{t} <span className="opacity-60">{n}</span></button>)}</div>
        {(tab === "All" || tab === "Destinations") && ds.length > 0 && <><h2 className="mt-12 text-2xl">Destinations</h2><div className="mt-5 grid gap-5 md:grid-cols-3">{ds.map((d) => <DestinationCard key={d.slug} d={d} />)}</div></>}
        {(tab === "All" || tab === "Tours") && ts.length > 0 && <><h2 className="mt-12 text-2xl">Tours</h2><div className="mt-5 grid gap-5 md:grid-cols-3">{ts.map((t) => <TourCard key={t.slug} t={t} />)}</div></>}
        {(tab === "All" || tab === "Festivals") && es.length > 0 && <><h2 className="mt-12 text-2xl">Festivals</h2><div className="mt-5 grid gap-5 lg:grid-cols-2">{es.map((e) => <EventCard key={e.slug} e={e} />)}</div></>}
        {ds.length + ts.length + es.length === 0 && <p className="mt-16 text-center text-muted-foreground">Nothing found for “{q}”. Our concierge can still make it happen.</p>}
      </section>
    </MarketingShell>
  );
}
