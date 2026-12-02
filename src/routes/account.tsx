// src/routes/account.tsx
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AccountShell } from "@/components/account/AccountShell";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "My account — Chilimo Tour and Travel" },
      { name: "description", content: "Your bookings, payments, saved places and trip requests." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountLayout,
});

function AccountLayout() {
  return (
    <AccountShell>
      <Outlet />
    </AccountShell>
  );
}









// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { Bell, CalendarCheck, CreditCard, Heart, LayoutDashboard, LifeBuoy, Map, Shield, Star, User, AlertCircle, MessageSquare } from "lucide-react";
// import { Header } from "@/components/site/Header";
// import { TourCard } from "@/components/site/Cards";
// import { Button } from "@/components/ui/button";
// import { Progress } from "@/components/ui/progress";
// import { formatPrice, images, tours } from "@/lib/data";
// import { cn } from "@/lib/utils";

// export const Route = createFileRoute("/account")({
//   head: () => ({ meta: [
//     { title: "My account — Chilimo Tour and Travel" }, { name: "description", content: "Your bookings, payments, saved places and trip requests." },
//     { property: "og:title", content: "My Chilimo account" }, { property: "og:description", content: "Manage your Ethiopian journeys." },
//     { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
//   ] }),
//   component: Account,
// });

// const side = [[LayoutDashboard, "Dashboard"], [CalendarCheck, "My bookings"], [CreditCard, "Payments"], [Heart, "Saved"], [Map, "Itineraries"], [Star, "Reviews"], [LifeBuoy, "Support"], [Bell, "Notifications"], [User, "Profile"], [Shield, "Security & privacy"]] as const;
// const bookings = [
//   { ref: "CHL-27-0B4F2", tour: tours[0]!, date: "15 Jan 2027", status: "Confirmed", paid: 2100, total: 15960 },
//   { ref: "CHL-27-0A118", tour: tours[1]!, date: "16 Jan 2027", status: "Pending payment", paid: 0, total: 9660 },
//   { ref: "CHL-25-09C77", tour: tours[5]!, date: "25 Sep 2025", status: "Completed", paid: 4945, total: 4945 },
// ];
// const chip: Record<string, string> = { Confirmed: "bg-success/15 text-success", "Pending payment": "bg-warning/20 text-foreground", Completed: "bg-muted text-muted-foreground" };

// function Countdown() {
//   const [d, setD] = useState<number | null>(null);
//   useEffect(() => setD(Math.max(0, Math.ceil((Date.parse("2027-01-15") - Date.now()) / 86400000))), []);
//   return <span className="font-display text-6xl text-gold">{d ?? "—"}</span>;
// }

// function Account() {
//   const [tab, setTab] = useState("Dashboard");
//   return (
//     <div className="min-h-screen bg-secondary/40">
//       <Header />
//       <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 pt-28 lg:grid-cols-[240px_1fr] lg:px-8">
//         <aside className="h-fit rounded-3xl border bg-card p-3 shadow-soft lg:sticky lg:top-28">
//           <div className="flex items-center gap-3 p-3"><span className="grid size-11 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">AH</span><span><b className="block text-sm">Alexander H.</b><span className="text-xs text-gold">★ Chilimo Black member</span></span></div>
//           <nav className="mt-2 space-y-0.5">{side.map(([I, l]) => <button key={l} onClick={() => setTab(l)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold", tab === l ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted")}><I className="size-4" />{l}</button>)}</nav>
//         </aside>
//         <main className="space-y-8">
//           <div className="relative overflow-hidden rounded-[2rem] text-ink-foreground shadow-lift">
//             <img src={images.lalibela} alt="" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-hero-overlay" />
//             <div className="relative flex flex-wrap items-end justify-between gap-6 p-8 md:p-10">
//               <div><p className="eyebrow !text-gold">Upcoming journey</p><h1 className="mt-2 text-4xl">The Historic North Circuit</h1><p className="mt-1 text-ink-foreground/80">15 – 26 January 2027 · 2 travelers · Ref CHL-27-0B4F2</p>
//                 <div className="mt-5 flex gap-2"><Button variant="gold" size="sm" className="rounded-full">View itinerary</Button><Button variant="glass" size="sm" className="rounded-full"><MessageSquare /> Message Meron</Button></div></div>
//               <div className="text-right"><Countdown /><p className="text-xs uppercase tracking-widest">days to go</p></div>
//             </div>
//           </div>
//           <section>
//             <h2 className="text-2xl">Needs your attention</h2>
//             <div className="mt-4 grid gap-4 md:grid-cols-3">
//               {[["Balance due", "Timkat in Gondar — pay deposit by 20 Dec", "Pay now"], ["Passport details missing", "1 traveler on Historic North Circuit", "Add details"], ["Quotation ready", "Your custom VIP request CHL-PLN-27A41", "Review quote"]].map(([t, d, a]) => (
//                 <div key={t} className="rounded-3xl border bg-card p-5 shadow-soft"><AlertCircle className="size-5 text-primary" /><p className="mt-3 font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p><Button variant="link" className="mt-2 px-0">{a} →</Button></div>))}
//             </div>
//           </section>
//           <section className="rounded-3xl border bg-card p-6 shadow-soft">
//             <div className="flex items-center justify-between"><h2 className="text-2xl">My bookings</h2><div className="flex gap-2 text-xs font-semibold">{["All", "Upcoming", "Completed", "Cancelled"].map((f, i) => <span key={f} className={cn("rounded-full border px-3 py-1", i === 0 && "border-primary text-primary")}>{f}</span>)}</div></div>
//             <div className="mt-5 divide-y">{bookings.map((b) => (
//               <div key={b.ref} className="flex flex-wrap items-center gap-4 py-4">
//                 <img src={b.tour.image} alt="" className="size-16 rounded-2xl object-cover" />
//                 <div className="flex-1"><p className="font-display text-lg">{b.tour.name}</p><p className="text-xs text-muted-foreground">{b.ref} · {b.date}</p></div>
//                 <div className="w-40"><p className="text-xs text-muted-foreground">{formatPrice(b.paid)} of {formatPrice(b.total)}</p><Progress value={(b.paid / b.total) * 100} className="mt-1 h-1.5" /></div>
//                 <span className={cn("rounded-full px-3 py-1 text-xs font-bold", chip[b.status])}>{b.status}</span>
//                 <Button variant="outline" size="sm" className="rounded-full">Details</Button>
//               </div>))}</div>
//           </section>
//           <section><h2 className="mb-4 text-2xl">Recommended for you</h2><div className="grid gap-6 md:grid-cols-3">{tours.slice(2, 5).map((t) => <TourCard key={t.slug} t={t} />)}</div></section>
//           <p className="text-center text-xs text-muted-foreground">Preview account with sample data · <Link to="/auth/login" className="font-semibold text-primary">Sign in</Link></p>
//         </main>
//       </div>
//     </div>
//   );
// }
