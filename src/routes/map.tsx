import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LocateFixed, Star } from "lucide-react";
import { Header } from "@/components/site/Header";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { destinations, type Category } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({ meta: [
    { title: "Map explorer — Discover Ethiopia | Chilimo" },
    { name: "description", content: "Explore Ethiopian destinations on an interactive map." },
    { property: "og:title", content: "Ethiopia map explorer" }, { property: "og:description", content: "Every Chilimo destination on one map." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MapExplorer,
});

const chips: ("All" | Category)[] = ["All", "Historical", "Religious", "Nature", "Adventure", "Cultural"];

function MapExplorer() {
  const [cat, setCat] = useState<(typeof chips)[number]>("All");
  const [active, setActive] = useState<string>("lalibela");
  const [askLoc, setAskLoc] = useState(false);
  const list = destinations.filter((d) => cat === "All" || d.category === cat);
  return (
    <div className="h-screen overflow-hidden">
      <Header />
      <div className="grid h-full pt-20 lg:grid-cols-[400px_1fr]">
        <aside className="order-2 overflow-y-auto border-r bg-background p-5 lg:order-1">
          <p className="eyebrow">{list.length} places in view</p>
          <div className="mt-4 space-y-3">{list.map((d) => (
            <button key={d.slug} onClick={() => setActive(d.slug)} className={cn("flex w-full gap-4 rounded-2xl border p-2 text-left transition", active === d.slug ? "border-primary bg-primary/5" : "bg-card hover:border-primary")}>
              <img src={d.image} alt="" className="size-20 rounded-xl object-cover" />
              <span className="py-1"><span className="block text-xs font-bold text-primary">{d.category}</span><span className="block font-display text-lg">{d.name}</span><span className="flex items-center gap-1 text-xs text-muted-foreground"><Star className="size-3 fill-gold text-gold" />{d.rating} · {d.region}</span></span>
            </button>))}</div>
        </aside>
        <div className="relative order-1 lg:order-2">
          <EthiopiaMap items={list} active={active} onSelect={setActive} className="size-full rounded-none border-0" />
          <div className="absolute left-4 right-4 top-4 flex flex-wrap gap-2">
            {chips.map((c) => <button key={c} onClick={() => setCat(c)} className={cn("rounded-full px-4 py-1.5 text-sm font-semibold shadow-soft", cat === c ? "bg-primary text-primary-foreground" : "bg-card")}>{c}</button>)}
            <Button variant="ink" size="sm" className="ml-auto rounded-full" onClick={() => setAskLoc(true)}><LocateFixed /> Near me</Button>
          </div>
          {(() => { const d = destinations.find((x) => x.slug === active); return d && (
            <div className="absolute bottom-6 left-1/2 w-[min(92%,420px)] -translate-x-1/2 overflow-hidden rounded-3xl bg-card shadow-lift animate-rise" key={d.slug}>
              <img src={d.image} alt="" className="aspect-[16/8] w-full object-cover" />
              <div className="flex items-center justify-between p-5"><div><p className="font-display text-xl">{d.name}</p><p className="text-xs text-muted-foreground">{d.tagline}</p></div>
              <Button asChild variant="gold" size="sm" className="rounded-full"><Link to="/destinations/$slug" params={{ slug: d.slug }}>View</Link></Button></div>
            </div>); })()}
        </div>
      </div>
      <Dialog open={askLoc} onOpenChange={setAskLoc}>
        <DialogContent><DialogTitle>Use your location?</DialogTitle>
          <DialogDescription>We use your location only to show nearby destinations on this screen. It is never stored or shared. You can type a city instead.</DialogDescription>
          <DialogFooter><Button variant="outline" onClick={() => setAskLoc(false)}>Not now</Button><Button onClick={() => { setAskLoc(false); setActive("addis-ababa"); }}>Allow</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
