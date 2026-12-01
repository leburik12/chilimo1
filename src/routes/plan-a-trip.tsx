import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, GripVertical, X } from "lucide-react";
import { TaskShell } from "@/components/site/TaskShell";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { destinations, findDestination, images } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/plan-a-trip")({
  head: () => ({ meta: [
    { title: "Plan a custom trip to Ethiopia — Chilimo" }, { name: "description", content: "Design your private Ethiopian journey in six steps; a consultant replies within 24 hours." },
    { property: "og:title", content: "Plan a custom Ethiopia trip" }, { property: "og:description", content: "Your journey, handcrafted by Chilimo consultants." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Planner,
});

const steps = ["Trip type", "Destinations", "Dates", "Preferences", "Budget", "Review"];
const tripTypes = [["Leisure", "Unhurried discovery"], ["Family", "All ages, gentle pace"], ["Honeymoon", "Romance at altitude"], ["Corporate", "Teams & incentives"], ["VIP", "Private aviation & suites"], ["Pilgrimage", "Lalibela, Axum, monasteries"]];

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return <button type="button" onClick={onClick} className={cn("rounded-full border px-4 py-2 text-sm font-semibold", on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>{children}</button>;
}

function Planner() {
  const [step, setStep] = useState(-1);
  const [type, setType] = useState("VIP");
  const [stops, setStops] = useState<string[]>(["addis-ababa", "lalibela"]);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [flex, setFlex] = useState(true);
  const [stay, setStay] = useState("Ultra-luxury");
  const [pace, setPace] = useState("Relaxed");
  const [acts, setActs] = useState<string[]>(["History", "Coffee culture"]);
  const [budget, setBudget] = useState(25000);
  const [done, setDone] = useState(false);
  const toggle = (s: string) => setStops((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);
  const move = (i: number, dir: number) => setStops((p) => { const n = [...p]; const j = i + dir; if (j < 0 || j >= n.length) return p; [n[i], n[j]] = [n[j]!, n[i]!]; return n; });

  if (step === -1) return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block"><img src={images.coffee} alt="" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-hero-overlay" /></div>
      <div className="flex flex-col justify-center p-8 md:p-16">
        <Link to="/" className="text-sm font-semibold text-muted-foreground">← Back to Chilimo</Link>
        <p className="eyebrow mt-10">Custom trip planner</p>
        <h1 className="mt-3 text-5xl">Design a journey only you could take.</h1>
        <p className="mt-4 text-muted-foreground">Six short steps. A senior consultant replies within 24 hours with a costed itinerary and route map. Your progress is saved as you go.</p>
        <p className="mt-10 eyebrow">What kind of trip?</p>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">{tripTypes.map(([t, d]) => (
          <button key={t} onClick={() => setType(t!)} className={cn("rounded-2xl border p-4 text-left", type === t ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card")}><span className="block font-display text-lg">{t}</span><span className="text-xs text-muted-foreground">{d}</span></button>))}</div>
        <Button variant="gold" size="xl" className="mt-10 self-start" onClick={() => setStep(1)}>Begin <ArrowRight /></Button>
      </div>
    </div>
  );

  if (done) return (
    <TaskShell steps={steps} current={steps.length}>
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <CheckCircle2 className="mx-auto size-16 text-success" />
        <h1 className="mt-6 text-5xl">Request received</h1>
        <p className="mt-3 text-muted-foreground">Reference <b className="text-foreground">CHL-PLN-27A41</b>. Selam — your consultant will reply within 24 hours with a proposed itinerary, map and price breakdown.</p>
        <ol className="mx-auto mt-10 max-w-md space-y-3 text-left text-sm">{["Consultant review (within 24 h)", "Proposed itinerary & quotation in your account", "Refine together, then confirm with a deposit"].map((s, i) => <li key={s} className="flex gap-3 rounded-2xl border bg-card p-4"><span className="font-display text-primary">{i + 1}</span>{s}</li>)}</ol>
        <div className="mt-10 flex justify-center gap-3"><Button asChild variant="ink" className="rounded-full"><Link to="/account">Track in my account</Link></Button><Button asChild variant="outline" className="rounded-full"><Link to="/">Back home</Link></Button></div>
      </div>
    </TaskShell>
  );

  return (
    <TaskShell steps={steps} current={step}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_380px] lg:px-8">
        <div>
          <p className="eyebrow">Step {step + 1} of {steps.length}</p>
          {step === 1 && (<>
            <h1 className="mt-2 text-4xl">Where would you like to go?</h1>
            <p className="mt-2 text-muted-foreground">Pick places on the map or the list, then reorder your stops.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <EthiopiaMap route={stops} onSelect={toggle} active={stops[stops.length - 1]} className="aspect-square" />
              <div className="space-y-2">{destinations.map((d) => (
                <label key={d.slug} className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border p-2", stops.includes(d.slug) ? "border-primary bg-primary/5" : "bg-card")}>
                  <Checkbox checked={stops.includes(d.slug)} onCheckedChange={() => toggle(d.slug)} className="ml-2" />
                  <img src={d.image} alt="" className="size-12 rounded-xl object-cover" /><span className="text-sm font-semibold">{d.name}<span className="block text-xs font-normal text-muted-foreground">{d.region}</span></span>
                </label>))}</div>
            </div>
          </>)}
          {step === 2 && (<>
            <h1 className="mt-2 text-4xl">When, and who is travelling?</h1>
            <div className="mt-8 flex gap-3"><Chip on={flex} onClick={() => setFlex(true)}>Flexible dates</Chip><Chip on={!flex} onClick={() => setFlex(false)}>Fixed dates</Chip></div>
            {flex ? <div className="mt-6"><p className="text-sm font-semibold">Preferred month</p><div className="mt-3 flex flex-wrap gap-2">{["Oct 2027", "Nov 2027", "Dec 2027", "Jan 2028 (Timkat)", "Feb 2028"].map((m) => <Chip key={m} on={false} onClick={() => {}}>{m}</Chip>)}</div></div>
              : <div className="mt-6 grid max-w-md grid-cols-2 gap-3"><Input type="date" /><Input type="date" /></div>}
            <div className="mt-10 grid max-w-md gap-4">
              {([["Adults", adults, setAdults], ["Children", kids, setKids]] as const).map(([l, v, set]) => (
                <div key={l} className="flex items-center justify-between rounded-2xl border bg-card p-4"><span className="font-semibold">{l}</span><span className="flex items-center gap-3"><Button size="icon" variant="outline" onClick={() => set(Math.max(0, v - 1))}>−</Button><b className="w-6 text-center">{v}</b><Button size="icon" variant="outline" onClick={() => set(v + 1)}>+</Button></span></div>))}
              <label className="flex items-center gap-3 text-sm"><Checkbox /> Someone in our party needs special assistance</label>
            </div>
          </>)}
          {step === 3 && (<>
            <h1 className="mt-2 text-4xl">How do you like to travel?</h1>
            {[["Accommodation", ["Comfort", "Luxury", "Ultra-luxury", "Eco-lodges"], stay, setStay], ["Pace", ["Relaxed", "Balanced", "Active"], pace, setPace]].map(([l, opts, v, set]) => (
              <div key={l as string} className="mt-8"><p className="font-semibold">{l as string}</p><div className="mt-3 flex flex-wrap gap-2">{(opts as string[]).map((o) => <Chip key={o} on={v === o} onClick={() => (set as (x: string) => void)(o)}>{o}</Chip>)}</div></div>))}
            <div className="mt-8"><p className="font-semibold">Interests</p><div className="mt-3 flex flex-wrap gap-2">{["History", "Coffee culture", "Trekking", "Wildlife", "Photography", "Festivals", "Cuisine", "Spirituality", "Helicopter flights"].map((a) => <Chip key={a} on={acts.includes(a)} onClick={() => setActs((p) => p.includes(a) ? p.filter((x) => x !== a) : [...p, a])}>{a}</Chip>)}</div></div>
            <div className="mt-8"><p className="font-semibold">Dietary needs</p><Input className="mt-3 max-w-md" placeholder="e.g. vegan (fasting dishes are wonderful!), halal, no gluten" /></div>
          </>)}
          {step === 4 && (<>
            <h1 className="mt-2 text-4xl">Budget & special requests</h1>
            <p className="mt-8 font-semibold">Total budget · <span className="font-display text-2xl text-primary">${budget.toLocaleString()}</span>{budget >= 100000 && "+"}</p>
            <Slider className="mt-5 max-w-xl" min={5000} max={100000} step={2500} value={[budget]} onValueChange={(v) => setBudget(v[0]!)} />
            <p className="mt-2 text-xs text-muted-foreground">≈ ETB {(budget * 128).toLocaleString()}</p>
            <p className="mt-8 font-semibold">Anything we should know?</p>
            <Textarea className="mt-3 max-w-xl" rows={5} placeholder="Private helicopter over the Simien, a coffee farm visit in Yirgacheffe, celebrating an anniversary in Lalibela…" />
            <p className="mt-6 font-semibold">Inspiration links</p><Input className="mt-3 max-w-xl" placeholder="Paste a link or Pinterest board" />
          </>)}
          {step === 5 && (<>
            <h1 className="mt-2 text-4xl">Review and send</h1>
            <div className="mt-8 grid max-w-xl gap-4">
              <Input placeholder="Full name" defaultValue="" /><Input type="email" placeholder="Email" /><Input placeholder="Phone / WhatsApp" />
              <label className="flex items-start gap-3 text-sm text-muted-foreground"><Checkbox className="mt-0.5" /> I agree that Chilimo may contact me about this request and process my details per the privacy policy.</label>
            </div>
          </>)}
          <div className="mt-12 flex justify-between border-t pt-6">
            <Button variant="ghost" onClick={() => setStep(step === 1 ? -1 : step - 1)}><ArrowLeft /> Back</Button>
            {step < 5 ? <Button variant="ink" size="lg" className="rounded-full" disabled={step === 1 && stops.length === 0} onClick={() => setStep(step + 1)}>Continue <ArrowRight /></Button>
              : <Button variant="gold" size="xl" onClick={() => setDone(true)}>Send to my consultant</Button>}
          </div>
        </div>
        <aside className="h-fit rounded-3xl border bg-card p-6 shadow-soft lg:sticky lg:top-8">
          <p className="eyebrow">Your journey</p>
          <h3 className="mt-2 text-2xl">{type} trip</h3>
          <ol className="mt-5 space-y-2">{stops.map((s, i) => (
            <li key={s} className="flex items-center gap-2 rounded-xl bg-secondary/60 p-2 text-sm font-semibold">
              <GripVertical className="size-4 text-muted-foreground" /><span className="grid size-6 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{i + 1}</span><span className="flex-1">{findDestination(s)?.name}</span>
              <button onClick={() => move(i, -1)} className="px-1 text-xs">↑</button><button onClick={() => move(i, 1)} className="px-1 text-xs">↓</button><button onClick={() => toggle(s)} aria-label="Remove"><X className="size-4" /></button>
            </li>))}</ol>
          <dl className="mt-6 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Travelers</dt><dd>{adults} adults{kids ? `, ${kids} children` : ""}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Stay</dt><dd>{stay}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Pace</dt><dd>{pace}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Budget</dt><dd>${budget.toLocaleString()}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Est. duration</dt><dd>~{Math.max(3, stops.length * 2 + 1)} days</dd></div>
          </dl>
        </aside>
      </div>
    </TaskShell>
  );
}
