import { Link } from "@tanstack/react-router";
import { destinations, type Destination } from "@/lib/data";
import { cn } from "@/lib/utils";

// Simplified Ethiopia outline in lng/lat projected into a 0-100 box (approximate, illustrative).
const outline: [number, number][] = [[33.0,8.4],[34.1,10.6],[35.2,12.6],[36.5,14.3],[37.9,14.9],[39.0,14.6],[40.1,14.5],[41.2,13.4],[42.4,12.5],[42.9,11.0],[43.4,9.4],[44.9,8.0],[47.9,8.0],[45.0,5.0],[43.6,4.8],[42.0,4.2],[41.0,3.9],[39.9,3.6],[38.6,3.6],[36.9,4.4],[36.0,4.5],[35.0,5.2],[34.4,6.5],[33.0,8.4]];
const proj = ([lng, lat]: [number, number]) => [((lng - 32.5) / 16) * 100, ((15.5 - lat) / 12.5) * 100] as const;
const path = outline.map((p, i) => { const [x, y] = proj(p); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ") + "Z";

export function EthiopiaMap({ items = destinations, route, active, onSelect, className }: { items?: Destination[]; route?: string[]; active?: string; onSelect?: (slug: string) => void; className?: string }) {
  const routePts = (route ?? []).map((s) => destinations.find((d) => d.slug === s)).filter(Boolean) as Destination[];
  return (
    <div className={cn("relative overflow-hidden rounded-3xl border bg-secondary grain", className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-6" style={{ width: "calc(100% - 3rem)", height: "calc(100% - 3rem)" }}>
        <path d={path} className="fill-card stroke-primary/40" strokeWidth="0.4" />
        {routePts.length > 1 && (
          <polyline points={routePts.map((d) => proj([d.lng, d.lat]).join(",")).join(" ")} fill="none" className="stroke-primary" strokeWidth="0.6" strokeDasharray="1.5 1" />
        )}
      </svg>
      <div className="absolute inset-6">
        {items.map((d) => {
          const [x, y] = proj([d.lng, d.lat]);
          const on = active === d.slug;
          const inner = (
            <>
              <span className={cn("block size-3.5 rounded-full border-2 border-card shadow-soft transition-transform group-hover:scale-125", on ? "bg-gold scale-125" : "bg-primary")} />
              <span className={cn("absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-card/95 px-2 py-0.5 text-[0.65rem] font-bold shadow-soft", on ? "text-primary" : "text-foreground")}>{d.name}</span>
            </>
          );
          return (
            <div key={d.slug} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              {onSelect ? <button onClick={() => onSelect(d.slug)} className="relative block">{inner}</button> : <Link to="/destinations/$slug" params={{ slug: d.slug }} className="relative block">{inner}</Link>}
            </div>
          );
        })}
      </div>
      <span className="absolute bottom-3 right-4 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground">Ethiopia · illustrative map</span>
    </div>
  );
}
