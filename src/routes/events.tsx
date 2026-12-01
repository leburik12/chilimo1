import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { EventCard } from "@/components/site/Cards";
import { events, images } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [
    { title: "Ethiopian festival calendar — Timkat, Meskel, Genna | Chilimo" },
    { name: "description", content: "Plan your journey around Timkat, Meskel, Genna, Irreechaa, Ashenda and Enkutatash." },
    { property: "og:title", content: "Ethiopian festival calendar" }, { property: "og:description", content: "Time your journey to Ethiopia's great celebrations." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Events,
});

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Events() {
  const [kind, setKind] = useState("All");
  const kinds = ["All", ...new Set(events.map((e) => e.kind))];
  const sorted = [...events].sort((a, b) => new Date(a.date).getUTCMonth() - new Date(b.date).getUTCMonth()).filter((e) => kind === "All" || e.kind === kind);
  return (
    <MarketingShell>
      <PageHero eyebrow="Festivals & events" title="A year of celebration" intro="Ethiopia follows its own 13-month calendar. These are the moments worth crossing the world for." image={images.timkat} />
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid grid-cols-6 gap-2 md:grid-cols-12">
          {months.map((m, i) => { const has = events.filter((e) => new Date(e.date).getUTCMonth() === i); return (
            <div key={m} className={cn("rounded-2xl border p-3 text-center", has.length ? "border-primary bg-primary/5" : "bg-card")}>
              <p className="text-xs font-bold uppercase tracking-widest">{m}</p>
              <p className="mt-1 font-display text-2xl text-primary">{has.length || "·"}</p>
            </div>); })}
        </div>
        <div className="mt-10 flex flex-wrap gap-2">{kinds.map((k) => <button key={k} onClick={() => setKind(k)} className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", kind === k ? "border-primary bg-primary text-primary-foreground" : "bg-card")}>{k}</button>)}</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">{sorted.map((e) => <EventCard key={e.slug} e={e} />)}</div>
      </section>
    </MarketingShell>
  );
}
