import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarPlus, CheckCircle2, Clock, CreditCard, Download, Loader2, Smartphone, Landmark } from "lucide-react";
import { TaskShell } from "@/components/site/TaskShell";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { findDestination, findTour, formatPrice } from "@/lib/data";
import { quote } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/book/$tourSlug")({
  validateSearch: (s: Record<string, unknown>) => ({
    date: typeof s["date"] === "string" ? s["date"] : undefined,
    pax: typeof s["pax"] === "number" ? s["pax"] : undefined,
  }),
  loader: ({ params }) => { const t = findTour(params.tourSlug); if (!t) throw notFound(); return t; },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `Book ${loaderData.name} — Chilimo` : "Booking" }, { name: "description", content: "Secure booking with Chilimo Tour and Travel." },
    { property: "og:title", content: "Secure booking — Chilimo" }, { property: "og:description", content: "Reserve your Ethiopian journey." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: Booking,
});

const steps = ["Trip", "Travelers", "Extras", "Review", "Payment"];
const addons = [
  { id: "transfer", name: "Bole VIP airport transfer & fast-track", price: 180 },
  { id: "heli", name: "Helicopter over the Simien escarpment", price: 2400 },
  { id: "insurance", name: "Comprehensive travel insurance", price: 220 },
  { id: "night", name: "Extra night at Kuriftu Resort, Bahir Dar", price: 340 },
  { id: "photo", name: "Private photographer for one day", price: 650 },
];

function Booking() {
  const t = Route.useLoaderData();
  const search = Route.useSearch();
  const [step, setStep] = useState(0);
  const [date, setDate] = useState(search.date ?? t.departures[0]!);
  const [pax, setPax] = useState(search.pax ?? 2);
  const [extras, setExtras] = useState<string[]>(["transfer"]);
  const [plan, setPlan] = useState<"full" | "deposit">("deposit");
  const [method, setMethod] = useState("card");
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<"idle" | "processing" | "done">("idle");
  const [hold, setHold] = useState(15 * 60);
  useEffect(() => { const i = setInterval(() => setHold((h) => Math.max(0, h - 1)), 1000); return () => clearInterval(i); }, []);
  const extrasTotal = addons.filter((a) => extras.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const q = quote(t.priceUSD, pax, extrasTotal);
  const due = plan === "full" ? q.total : q.deposit;
  const fmtDate = new Date(date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  const pay = () => { if (status !== "idle") return; setStatus("processing"); setTimeout(() => setStatus("done"), 2200); };

  if (status === "done") return (
    <TaskShell steps={steps} current={steps.length}>
      <div className="mx-auto max-w-5xl px-5 py-16">
        <div className="text-center"><CheckCircle2 className="mx-auto size-16 text-success" /><p className="eyebrow mt-6">Booking confirmed · እንኳን ደስ አለዎት</p><h1 className="mt-2 text-5xl">You're going to Ethiopia.</h1>
          <p className="mt-3 text-muted-foreground">Reference <b className="text-foreground">CHL-27-0B4F2</b> · confirmation sent by email and SMS.</p></div>
        <div className="mt-12 grid gap-6 md:grid-cols-[1fr_1fr]">
          <EthiopiaMap items={t.stops.map((s) => findDestination(s)!)} route={t.stops} className="aspect-square" />
          <div className="rounded-3xl border bg-card p-7 shadow-soft">
            <h3 className="text-2xl">{t.name}</h3><p className="text-sm text-muted-foreground">{fmtDate} · {pax} travelers · {t.days} days</p>
            <dl className="mt-6 space-y-2 border-t pt-4 text-sm"><div className="flex justify-between"><dt>Paid today</dt><dd className="font-semibold">{formatPrice(due)}</dd></div>{plan === "deposit" && <div className="flex justify-between"><dt>Balance due 45 days before</dt><dd>{formatPrice(q.total - due)}</dd></div>}<div className="flex justify-between font-display text-lg"><dt>Total</dt><dd>{formatPrice(q.total)}</dd></div></dl>
            <div className="mt-6 grid gap-2"><Button variant="outline" className="rounded-full"><Download /> Download receipt</Button><Button variant="outline" className="rounded-full"><CalendarPlus /> Add to calendar</Button><Button asChild variant="ink" className="rounded-full"><Link to="/account">Go to my bookings</Link></Button></div>
            <p className="mt-6 text-xs text-muted-foreground">Next: your consultant Meron will contact you within 24 hours to collect passport details for domestic flights and your e-Visa.</p>
          </div>
        </div>
      </div>
    </TaskShell>
  );

  return (
    <TaskShell steps={steps} current={step}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_380px] lg:px-8">
        <div>
          {step === 0 && (<>
            <h1 className="text-4xl">Confirm your departure</h1>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">{t.departures.map((d) => <button key={d} onClick={() => setDate(d)} className={cn("rounded-2xl border p-4 text-left", date === d ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card")}><span className="font-display text-lg">{new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</span><span className="block text-xs text-success">{t.groupMax - 2} places left</span></button>)}</div>
            <div className="mt-8 flex max-w-sm items-center justify-between rounded-2xl border bg-card p-4"><span className="font-semibold">Travelers</span><span className="flex items-center gap-3"><Button size="icon" variant="outline" onClick={() => setPax(Math.max(1, pax - 1))}>−</Button><b>{pax}</b><Button size="icon" variant="outline" onClick={() => setPax(Math.min(t.groupMax, pax + 1))}>+</Button></span></div>
            <div className="mt-8 rounded-2xl bg-secondary/60 p-5 text-sm"><p className="font-semibold">Room preference</p><div className="mt-3 flex gap-2">{["Double", "Twin", "Separate rooms"].map((r, i) => <span key={r} className={cn("rounded-full border px-3 py-1", i === 0 && "border-primary bg-card")}>{r}</span>)}</div></div>
          </>)}
          {step === 1 && (<>
            <h1 className="text-4xl">Who's travelling?</h1>
            <p className="mt-2 text-muted-foreground">Names exactly as in passports — needed for Ethiopian Airlines domestic flights.</p>
            {Array.from({ length: pax }).map((_, i) => (
              <div key={i} className="mt-6 rounded-3xl border bg-card p-6"><p className="eyebrow">{i === 0 ? "Lead traveler" : `Traveler ${i + 1}`}</p>
                <div className="mt-4 grid gap-3 md:grid-cols-2"><Input placeholder="First name" /><Input placeholder="Last name" /><Input type="date" aria-label="Date of birth" /><Input placeholder="Nationality" /><Input placeholder="Passport number" /><Input placeholder="Dietary or medical notes" />{i === 0 && <><Input type="email" placeholder="Email" /><Input placeholder="Phone / WhatsApp" /></>}</div></div>))}
            <div className="mt-6 rounded-3xl border bg-card p-6"><p className="eyebrow">Emergency contact</p><div className="mt-4 grid gap-3 md:grid-cols-3"><Input placeholder="Name" /><Input placeholder="Relationship" /><Input placeholder="Phone" /></div></div>
          </>)}
          {step === 2 && (<>
            <h1 className="text-4xl">Elevate your journey</h1>
            <div className="mt-8 space-y-3">{addons.map((a) => (
              <label key={a.id} className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border p-5", extras.includes(a.id) ? "border-primary bg-primary/5" : "bg-card")}>
                <Checkbox checked={extras.includes(a.id)} onCheckedChange={() => setExtras((p) => p.includes(a.id) ? p.filter((x) => x !== a.id) : [...p, a.id])} /><span className="flex-1 font-semibold">{a.name}</span><span className="font-display text-lg">+{formatPrice(a.price)}</span>
              </label>))}</div>
            <p className="mt-8 font-semibold">Special requests</p><textarea rows={4} className="mt-3 w-full rounded-2xl border bg-card p-4 text-sm" placeholder="Anniversary, accessibility, a private coffee ceremony…" />
          </>)}
          {step === 3 && (<>
            <h1 className="text-4xl">Review & terms</h1>
            <div className="mt-8 rounded-3xl border bg-card p-6"><h3 className="text-xl">{t.name}</h3><p className="text-sm text-muted-foreground">{fmtDate} · {pax} travelers</p>
              <ul className="mt-4 grid gap-1 text-sm">{addons.filter((a) => extras.includes(a.id)).map((a) => <li key={a.id}>+ {a.name}</li>)}</ul></div>
            <div className="mt-6 rounded-3xl bg-secondary/60 p-6 text-sm"><p className="font-semibold">Cancellation policy</p><p className="mt-2 text-muted-foreground">Full refund up to 60 days before departure · 50% from 59–30 days · non-refundable within 30 days.</p></div>
            <div className="mt-6 flex max-w-md gap-2"><Input placeholder="Promo code" /><Button variant="outline">Apply</Button></div>
            <label className="mt-6 flex items-start gap-3 text-sm"><Checkbox checked={agree} onCheckedChange={(v) => setAgree(!!v)} className="mt-0.5" /> I accept the booking terms, cancellation policy and privacy policy.</label>
          </>)}
          {step === 4 && (<>
            <h1 className="text-4xl">Payment</h1>
            <p className="mt-6 font-semibold">Payment plan</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">{([["deposit", "30% deposit now", q.deposit], ["full", "Pay in full", q.total]] as const).map(([id, l, v]) => <button key={id} onClick={() => setPlan(id)} className={cn("rounded-2xl border p-5 text-left", plan === id ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card")}><span className="font-semibold">{l}</span><span className="block font-display text-2xl">{formatPrice(v)}</span></button>)}</div>
            <p className="mt-8 font-semibold">Method</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">{[["card", "Card (Visa, Mastercard, Amex)", CreditCard], ["telebirr", "telebirr", Smartphone], ["bank", "Bank transfer (CBE)", Landmark]].map(([id, l, I]) => { const Icon = I as typeof CreditCard; return <button key={id as string} onClick={() => setMethod(id as string)} className={cn("rounded-2xl border p-5 text-left text-sm font-semibold", method === id ? "border-primary bg-primary/5 ring-1 ring-primary" : "bg-card")}><Icon className="mb-2 size-5 text-primary" />{l as string}</button>; })}</div>
            <p className="mt-6 text-xs text-muted-foreground">You'll complete payment on the provider's secure page. We never see your full card details.</p>
            <Button variant="gold" size="xl" className="mt-8 w-full sm:w-auto" disabled={status !== "idle"} onClick={pay}>
              {status === "processing" ? <><Loader2 className="animate-spin" /> Confirming with provider…</> : <>Pay {formatPrice(due)} securely</>}
            </Button>
          </>)}
          <div className="mt-12 flex justify-between border-t pt-6">
            {step > 0 ? <Button variant="ghost" onClick={() => setStep(step - 1)}><ArrowLeft /> Back</Button> : <Button asChild variant="ghost"><Link to="/tours/$slug" params={{ slug: t.slug }}><ArrowLeft /> Tour</Link></Button>}
            {step < 4 && <Button variant="ink" size="lg" className="rounded-full" disabled={step === 3 && !agree} onClick={() => setStep(step + 1)}>Continue <ArrowRight /></Button>}
          </div>
        </div>
        <aside className="h-fit overflow-hidden rounded-3xl border bg-card shadow-soft lg:sticky lg:top-8">
          <img src={t.image} alt="" className="aspect-[16/9] w-full object-cover" />
          <div className="p-6">
            <div className="flex items-center gap-2 rounded-xl bg-warning/15 px-3 py-2 text-xs font-semibold"><Clock className="size-4" /> Places held for {Math.floor(hold / 60)}:{String(hold % 60).padStart(2, "0")}</div>
            <h3 className="mt-4 text-xl">{t.name}</h3><p className="text-sm text-muted-foreground">{fmtDate}</p>
            <dl className="mt-5 space-y-2 border-t pt-4 text-sm">
              <div className="flex justify-between"><dt>{pax} × {formatPrice(t.priceUSD)}</dt><dd>{formatPrice(q.base)}</dd></div>
              {q.singleSupplement > 0 && <div className="flex justify-between"><dt>Single supplement</dt><dd>{formatPrice(q.singleSupplement)}</dd></div>}
              {q.groupDiscount > 0 && <div className="flex justify-between text-success"><dt>Group saving</dt><dd>−{formatPrice(q.groupDiscount)}</dd></div>}
              {extrasTotal > 0 && <div className="flex justify-between"><dt>Extras</dt><dd>{formatPrice(extrasTotal)}</dd></div>}
              <div className="flex justify-between"><dt>VAT 15%</dt><dd>{formatPrice(q.tax)}</dd></div>
              <div className="flex justify-between border-t pt-2 font-display text-xl"><dt>Total</dt><dd>{formatPrice(q.total)}</dd></div>
              <div className="flex justify-between text-xs text-muted-foreground"><dt>Deposit (30%)</dt><dd>{formatPrice(q.deposit)}</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </TaskShell>
  );
}
