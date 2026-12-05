// src/components/site/Cards.tsx
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Destination, EventItem, Tour } from "@/lib/data";
import { formatPrice, images, findDestination } from "@/lib/data";
import { type Hotel, hotelCategoryLabel, amenityLabel } from "@/lib/hotels";
import type { Attraction } from "@/lib/attractions";
import { attractionCategoryLabel } from "@/lib/attractions";
import { cn } from "@/lib/utils";
import { Clock, Heart, MapPin, Star, Users, BedDouble, Check, Ticket } from "lucide-react";

/* ───────────── FavButton ───────────── */
export function FavButton({ className }: { className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      aria-label="Save"
      onClick={(e) => { e.preventDefault(); setOn(!on); }}
      className={cn("grid size-9 place-items-center rounded-full bg-card/90 backdrop-blur", className)}
    >
      <Heart className={cn("size-4", on ? "fill-primary text-primary" : "text-foreground")} />
    </button>
  );
}

/* ───────────── DestinationCard ───────────── */
export function DestinationCard({ d, tall }: { d: Destination; tall?: boolean }) {
  return (
    <Link
      to="/destinations/$slug"
      params={{ slug: d.slug }}
      className={cn("group relative block overflow-hidden rounded-3xl shadow-soft", tall ? "aspect-[3/4]" : "aspect-[4/3]")}
    >
      <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-card-overlay" />
      <FavButton className="absolute right-4 top-4" />
      <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-foreground">
        {d.category}{d.unesco && " · UNESCO"}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
        <p className="font-display text-sm text-gold">{d.amharic}</p>
        <h3 className="text-2xl font-medium">{d.name}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-ink-foreground/75">{d.tagline}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-ink-foreground/80">
          <span className="flex items-center gap-1"><MapPin className="size-3.5" />{d.region}</span>
          <span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{d.rating}</span>
        </div>
      </div>
    </Link>
  );
}

/* ───────────── TourCard ───────────── */
export function TourCard({ t }: { t: Tour }) {
  return (
    <Link
      to="/tours/$slug"
      params={{ slug: t.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={t.image} alt={t.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {t.badge && <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold text-gold-foreground">{t.badge}</span>}
        <FavButton className="absolute right-4 top-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{t.type}</p>
        <h3 className="mt-2 text-xl font-medium">{t.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{t.summary}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="size-3.5" />{t.days} days</span>
          <span className="flex items-center gap-1"><Users className="size-3.5" />Max {t.groupMax}</span>
          <span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{t.rating} ({t.reviews})</span>
        </div>
        <div className="mt-auto flex items-end justify-between border-t pt-4 mt-5">
          <span className="text-xs text-muted-foreground">
            From
            <span className="block font-display text-2xl text-foreground">{formatPrice(t.priceUSD)}</span>
            per person
          </span>
          <span className="rounded-full border px-3 py-1 text-xs font-bold">{t.difficulty}</span>
        </div>
      </div>
    </Link>
  );
}

/* ───────────── EventCard ───────────── */
export function EventCard({ e }: { e: EventItem }) {
  const d = new Date(e.date);
  return (
    <div className="group flex overflow-hidden rounded-3xl border bg-card shadow-soft">
      <div className="relative w-2/5 shrink-0 overflow-hidden">
        <img src={e.image} alt={e.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute left-3 top-3 rounded-2xl bg-card px-3 py-2 text-center shadow-soft">
          <span className="block font-display text-2xl leading-none">{d.getUTCDate()}</span>
          <span className="text-[0.6rem] font-bold uppercase tracking-widest text-primary">
            {d.toLocaleString("en", { month: "short", timeZone: "UTC" })}
          </span>
        </div>
      </div>
      <div className="flex flex-col p-5">
        <p className="eyebrow">{e.kind}</p>
        <h3 className="mt-1 text-lg font-medium">{e.name}</h3>
        <p className="font-display text-sm text-primary">{e.amharic}</p>
        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{e.description}</p>
        <p className="mt-auto pt-3 flex items-center gap-1 text-xs font-semibold">
          <MapPin className="size-3.5 text-primary" />{e.location} · {e.dateLabel}
        </p>
        {e.tour && (
          <Link to="/tours/$slug" params={{ slug: e.tour }} className="mt-2 text-sm font-bold text-primary">
            See festival tour →
          </Link>
        )}
      </div>
    </div>
  );
}

/* ───────────── SectionHead ───────────── */
export function SectionHead({
  eyebrow, title, intro, action,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-4xl font-medium md:text-5xl">{title}</h2>
        {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/* ───────────── AttractionCard ───────────── */
export function AttractionCard({ a }: { a: Attraction }) {
  const dest = findDestination(a.destinationSlug);
  const imgSrc = a.image.startsWith("local:")
    ? images[a.image.slice(6) as keyof typeof images]
    : a.image;

  return (
    <Link
      to="/attractions/$slug"
      params={{ slug: a.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={imgSrc as string}
          alt={a.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-card/95 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground shadow-soft backdrop-blur">
            {attractionCategoryLabel[a.category]}
          </span>
          {a.tags.includes("unesco") && (
            <span className="rounded-full bg-gold-gradient px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground shadow-soft">
              UNESCO
            </span>
          )}
        </div>
        {a.priceUSD === 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-success/90 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-white shadow-soft backdrop-blur">
            Free
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">
          {dest?.name ?? "Ethiopia"}
          {dest && a.tags.includes("must-see") && <span className="ml-2 text-gold">· Must-see</span>}
        </p>
        <h3 className="mt-1 line-clamp-2 font-display text-lg leading-snug group-hover:underline">
          {a.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{a.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-gold text-gold" />
            {a.rating} <span className="text-muted-foreground/70">({a.reviewCount})</span>
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {a.durationMinutes >= 60
              ? `${Math.round(a.durationMinutes / 60)}h${a.durationMinutes % 60 ? ` ${a.durationMinutes % 60}m` : ""}`
              : `${a.durationMinutes}m`}
          </span>
          {dest && (
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" />
              {dest.region}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between border-t pt-4 mt-4">
          <div>
            <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
            <p className="font-display text-xl">
              {a.priceUSD === 0 ? "Free entry" : formatPrice(a.priceUSD)}
              {a.priceUSD > 0 && <span className="text-[0.65rem] font-sans text-muted-foreground"> / person</span>}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-bold text-primary-foreground group-hover:opacity-90">
            <Ticket className="size-3" /> Book
          </span>
        </div>
      </div>
    </Link>
  );
}

export function HotelCard({ h }: { h: Hotel }) {
  const imgSrc = h.image;
  const lowestRoom = h.rooms.reduce((min, r) => r.priceUSD < min.priceUSD ? r : min, h.rooms[0]!);

  return (
    <Link
      to="/hotels/$slug"
      params={{ slug: h.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={imgSrc}
          alt={h.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-card/95 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground shadow-soft backdrop-blur">
            {hotelCategoryLabel[h.category]}
          </span>
          <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-ink-foreground backdrop-blur">
            {"★".repeat(h.starRating)}
          </span>
        </div>
        {h.tags.includes("honeymoon") && (
          <span className="absolute right-3 top-3 rounded-full bg-gold-gradient px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground shadow-soft">
            Honeymoon
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">
          {h.destinationSlug.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 line-clamp-2 font-display text-lg leading-snug group-hover:underline">
          {h.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{h.tagline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground">
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-gold text-gold" />
            {h.rating} <span className="text-muted-foreground/70">({h.reviewCount})</span>
          </span>
          <span className="flex items-center gap-1"><BedDouble className="size-3.5" />{lowestRoom.bedType}</span>
          {h.amenities.slice(0, 2).map((a) => (
            <span key={a} className="flex items-center gap-1"><Check className="size-3.5 text-success" />{amenityLabel[a]}</span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between border-t pt-4 mt-4">
          <div>
            <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
            <p className="font-display text-xl">
              {formatPrice(h.priceFromUSD)}
              <span className="text-[0.65rem] font-sans text-muted-foreground"> / night</span>
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-bold text-primary-foreground group-hover:opacity-90">
            <BedDouble className="size-3" /> View rooms
          </span>
        </div>
      </div>
    </Link>
  );
}





// // ─── append to src/components/site/Cards.tsx ───
// import { Clock, MapPin, Star, Ticket } from "lucide-react";
// import type { Attraction } from "@/lib/attractions";
// import { attractionCategoryLabel } from "@/lib/attractions";
// import { findDestination, formatPrice } from "@/lib/data";

// export function AttractionCard({ a }: { a: Attraction }) {
//   const dest = findDestination(a.destinationSlug);
//   const imgSrc = a.image.startsWith("local:")
//     ? (({ simien, lalibela, danakil, timkat, meskel, omo, bluenile, axum, gondar, coffee }) =>
//       ({ simien, lalibela, danakil, timkat, meskel, omo, bluenile, axum, gondar, coffee })[a.image.slice(6)])(images)
//     : a.image;

//   return (
//     <Link
//       to="/attractions/$slug"
//       params={{ slug: a.slug }}
//       className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift"
//     >
//       <div className="relative aspect-[4/3] overflow-hidden">
//         <img
//           src={imgSrc as string}
//           alt={a.name}
//           loading="lazy"
//           className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
//         />
//         <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
//           <span className="rounded-full bg-card/95 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-foreground shadow-soft backdrop-blur">
//             {attractionCategoryLabel[a.category]}
//           </span>
//           {a.tags.includes("unesco") && (
//             <span className="rounded-full bg-gold-gradient px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-gold-foreground shadow-soft">
//               UNESCO
//             </span>
//           )}
//         </div>
//         {a.priceUSD === 0 && (
//           <span className="absolute right-3 top-3 rounded-full bg-success/90 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-widest text-white shadow-soft backdrop-blur">
//             Free
//           </span>
//         )}
//       </div>
//       <div className="flex flex-1 flex-col p-5">
//         <p className="text-[0.65rem] font-bold uppercase tracking-widest text-primary">
//           {dest?.name ?? "Ethiopia"}
//           {dest && a.tags.includes("must-see") && <span className="ml-2 text-gold">· Must-see</span>}
//         </p>
//         <h3 className="mt-1 line-clamp-2 font-display text-lg leading-snug group-hover:underline">
//           {a.name}
//         </h3>
//         <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{a.description}</p>
//         <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground">
//           <span className="flex items-center gap-1">
//             <Star className="size-3.5 fill-gold text-gold" />
//             {a.rating} <span className="text-muted-foreground/70">({a.reviewCount})</span>
//           </span>
//           <span className="flex items-center gap-1">
//             <Clock className="size-3.5" />
//             {a.durationMinutes >= 60
//               ? `${Math.round(a.durationMinutes / 60)}h${a.durationMinutes % 60 ? ` ${a.durationMinutes % 60}m` : ""}`
//               : `${a.durationMinutes}m`}
//           </span>
//           {dest && (
//             <span className="flex items-center gap-1">
//               <MapPin className="size-3.5" />
//               {dest.region}
//             </span>
//           )}
//         </div>
//         <div className="mt-auto flex items-end justify-between border-t pt-4 mt-4">
//           <div>
//             <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">From</p>
//             <p className="font-display text-xl">
//               {a.priceUSD === 0 ? "Free entry" : formatPrice(a.priceUSD)}
//               {a.priceUSD > 0 && <span className="text-[0.65rem] font-sans text-muted-foreground"> / person</span>}
//             </p>
//           </div>
//           <span className="flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-bold text-primary-foreground group-hover:opacity-90">
//             <Ticket className="size-3" /> Book
//           </span>
//         </div>
//       </div>
//     </Link>
//   );
// }















// // import { Link } from "@tanstack/react-router";
// // import { Clock, Heart, MapPin, Star, Users } from "lucide-react";
// // import { useState } from "react";
// // import type { Destination, EventItem, Tour } from "@/lib/data";
// // import { formatPrice } from "@/lib/data";
// // import { cn } from "@/lib/utils";

// // export function FavButton({ className }: { className?: string }) {
// //   const [on, setOn] = useState(false);
// //   return (
// //     <button aria-label="Save" onClick={(e) => { e.preventDefault(); setOn(!on); }} className={cn("grid size-9 place-items-center rounded-full bg-card/90 backdrop-blur", className)}>
// //       <Heart className={cn("size-4", on ? "fill-primary text-primary" : "text-foreground")} />
// //     </button>
// //   );
// // }

// // export function DestinationCard({ d, tall }: { d: Destination; tall?: boolean }) {
// //   return (
// //     <Link to="/destinations/$slug" params={{ slug: d.slug }} className={cn("group relative block overflow-hidden rounded-3xl shadow-soft", tall ? "aspect-[3/4]" : "aspect-[4/3]")}>
// //       <img src={d.image} alt={d.name} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
// //       <div className="absolute inset-0 bg-card-overlay" />
// //       <FavButton className="absolute right-4 top-4" />
// //       <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-foreground">{d.category}{d.unesco && " · UNESCO"}</span>
// //       <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
// //         <p className="font-display text-sm text-gold">{d.amharic}</p>
// //         <h3 className="text-2xl font-medium">{d.name}</h3>
// //         <p className="mt-1 line-clamp-1 text-sm text-ink-foreground/75">{d.tagline}</p>
// //         <div className="mt-3 flex items-center gap-4 text-xs text-ink-foreground/80"><span className="flex items-center gap-1"><MapPin className="size-3.5" />{d.region}</span><span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{d.rating}</span></div>
// //       </div>
// //     </Link>
// //   );
// // }

// // export function TourCard({ t }: { t: Tour }) {
// //   return (
// //     <Link to="/tours/$slug" params={{ slug: t.slug }} className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift">
// //       <div className="relative aspect-[16/10] overflow-hidden">
// //         <img src={t.image} alt={t.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
// //         {t.badge && <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold text-gold-foreground">{t.badge}</span>}
// //         <FavButton className="absolute right-4 top-4" />
// //       </div>
// //       <div className="flex flex-1 flex-col p-6">
// //         <p className="eyebrow">{t.type}</p>
// //         <h3 className="mt-2 text-xl font-medium">{t.name}</h3>
// //         <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{t.summary}</p>
// //         <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-muted-foreground">
// //           <span className="flex items-center gap-1"><Clock className="size-3.5" />{t.days} days</span>
// //           <span className="flex items-center gap-1"><Users className="size-3.5" />Max {t.groupMax}</span>
// //           <span className="flex items-center gap-1"><Star className="size-3.5 fill-gold text-gold" />{t.rating} ({t.reviews})</span>
// //         </div>
// //         <div className="mt-auto flex items-end justify-between border-t pt-4 mt-5">
// //           <span className="text-xs text-muted-foreground">From<span className="block font-display text-2xl text-foreground">{formatPrice(t.priceUSD)}</span>per person</span>
// //           <span className="rounded-full border px-3 py-1 text-xs font-bold">{t.difficulty}</span>
// //         </div>
// //       </div>
// //     </Link>
// //   );
// // }

// // export function EventCard({ e }: { e: EventItem }) {
// //   const d = new Date(e.date);
// //   return (
// //     <div className="group flex overflow-hidden rounded-3xl border bg-card shadow-soft">
// //       <div className="relative w-2/5 shrink-0 overflow-hidden">
// //         <img src={e.image} alt={e.name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
// //         <div className="absolute left-3 top-3 rounded-2xl bg-card px-3 py-2 text-center shadow-soft">
// //           <span className="block font-display text-2xl leading-none">{d.getUTCDate()}</span>
// //           <span className="text-[0.6rem] font-bold uppercase tracking-widest text-primary">{d.toLocaleString("en", { month: "short", timeZone: "UTC" })}</span>
// //         </div>
// //       </div>
// //       <div className="flex flex-col p-5">
// //         <p className="eyebrow">{e.kind}</p>
// //         <h3 className="mt-1 text-lg font-medium">{e.name}</h3>
// //         <p className="font-display text-sm text-primary">{e.amharic}</p>
// //         <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{e.description}</p>
// //         <p className="mt-auto pt-3 flex items-center gap-1 text-xs font-semibold"><MapPin className="size-3.5 text-primary" />{e.location} · {e.dateLabel}</p>
// //         {e.tour && <Link to="/tours/$slug" params={{ slug: e.tour }} className="mt-2 text-sm font-bold text-primary">See festival tour →</Link>}
// //       </div>
// //     </div>
// //   );
// // }

// // export function SectionHead({ eyebrow, title, intro, action }: { eyebrow: string; title: string; intro?: string; action?: React.ReactNode }) {
// //   return (
// //     <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
// //       <div className="max-w-2xl">
// //         <p className="eyebrow">{eyebrow}</p>
// //         <h2 className="mt-3 text-4xl font-medium md:text-5xl">{title}</h2>
// //         {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
// //       </div>
// //       {action}
// //     </div>
// //   );
// // }
