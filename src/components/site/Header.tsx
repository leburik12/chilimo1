// src/components/site/Header.tsx
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronDown, Globe, Menu, Search, User, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { NavMegaMenu } from "./NavMegaMenu";
import { cn } from "@/lib/utils";

type MegaKind = "destinations" | "attractions" | "tours" | "hotels";

const nav: Array<
  | { to: string; label: string; mega?: undefined }
  | { to: string; label: string; mega: MegaKind }
> = [
    { to: "/", label: "Home" },
    { to: "/destinations", label: "Destinations", mega: "destinations" },
    { to: "/attractions", label: "Attractions", mega: "attractions" },
    { to: "/tours", label: "Tours", mega: "tours" },
    { to: "/hotels", label: "Hotels", mega: "hotels" },
    { to: "/events", label: "Festivals" },
    { to: "/plan-a-trip", label: "Plan a Trip" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMega, setOpenMega] = useState<MegaKind | null>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });

  // Reset any open menus when route changes
  useEffect(() => {
    setMobileOpen(false);
    setOpenMega(null);
  }, [path]);

  // Track scroll position for solid-vs-transparent header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mega-menu on Escape
  useEffect(() => {
    if (!openMega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMega(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMega]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [mobileOpen]);

  const light = overlay && !scrolled && !mobileOpen && !openMega;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          light ? "bg-transparent" : "border-b bg-background/90 backdrop-blur-xl",
        )}
        onMouseLeave={() => setOpenMega(null)}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo light={light} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const isActive =
                item.to === "/" ? path === "/" : path === item.to || path.startsWith(item.to + "/");
              const isOpen = item.mega && openMega === item.mega;
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => item.mega && setOpenMega(item.mega)}
                >
                  <Link
                    to={item.to}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors",
                      light
                        ? isActive
                          ? "text-gold"
                          : "text-ink-foreground/85 hover:text-gold"
                        : isActive
                          ? "text-primary"
                          : "text-foreground/75 hover:text-primary",
                      isOpen && !light && "bg-secondary/60",
                    )}
                    aria-haspopup={item.mega ? "menu" : undefined}
                    aria-expanded={item.mega ? isOpen : undefined}
                  >
                    {item.label}
                    {item.mega && (
                      <ChevronDown
                        className={cn("size-3.5 transition-transform", isOpen && "rotate-180")}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            <button
              className={cn(
                "hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold md:flex",
                light ? "text-ink-foreground" : "text-foreground",
              )}
              aria-label="Language and currency: English, US Dollar"
            >
              <Globe className="size-3.5" /> EN · USD
            </button>
            <Link
              to="/search"
              aria-label="Search"
              className={cn(
                "rounded-full p-2 transition-colors",
                light ? "text-ink-foreground hover:text-gold" : "text-foreground hover:text-primary",
              )}
            >
              <Search className="size-5" />
            </Link>
            <Button
              asChild
              variant={light ? "glass" : "ink"}
              size="sm"
              className="hidden rounded-full md:inline-flex"
            >
              <Link to="/account">
                <User /> Account
              </Link>
            </Button>
            <button
              className={cn("p-2 lg:hidden", light ? "text-ink-foreground" : "text-foreground")}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Desktop mega-menu panel */}
        {openMega && !mobileOpen && (
          <div
            className="absolute inset-x-0 top-20 hidden border-b bg-card shadow-lift lg:block"
            onMouseLeave={() => setOpenMega(null)}
            role="menu"
          >
            <div className="mx-auto max-w-7xl">
              <NavMegaMenu kind={openMega} />
            </div>
          </div>
        )}

        {/* Mobile drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t bg-background px-5 pb-6 lg:hidden"
          >
            <nav className="space-y-1" aria-label="Mobile primary">
              {nav.map((item) => (
                <MobileItem key={item.to} item={item} />
              ))}
            </nav>
            <Link
              to="/account"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 font-display text-base text-ink-foreground"
            >
              <User className="size-4" /> My account
            </Link>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs font-bold text-muted-foreground">
              <button className="flex items-center gap-1">
                <Globe className="size-3.5" /> EN · USD
              </button>
              <Link to="/search" onClick={() => setMobileOpen(false)} className="flex items-center gap-1">
                <Search className="size-3.5" /> Search
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Dim the page beneath the mega-menu */}
      {openMega && (
        <div
          className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-[1px]"
          onClick={() => setOpenMega(null)}
          aria-hidden
        />
      )}
    </>
  );
}

/* ─── Mobile accordion item ─── */
function MobileItem({ item }: { item: (typeof nav)[number] }) {
  const [open, setOpen] = useState(false);

  if (!item.mega) {
    return (
      <Link
        to={item.to}
        className="block border-b py-3 font-display text-lg text-foreground"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="border-b">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-3 font-display text-lg text-foreground"
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="pb-3 pl-2">
          <MobileMega kind={item.mega} />
        </div>
      )}
    </div>
  );
}

/* ─── Mobile mega-menu content ─── */
function MobileMega({ kind }: { kind: MegaKind }) {
  if (kind === "destinations") {
    return (
      <div className="grid grid-cols-2 gap-1">
        {[
          { to: "/destinations", label: "All destinations" },
          { to: "/map", label: "Map explorer" },
          { to: "/destinations/addis-ababa", label: "Addis Ababa" },
          { to: "/destinations/lalibela", label: "Lalibela" },
          { to: "/destinations/simien-mountains", label: "Simien Mountains" },
          { to: "/destinations/danakil-depression", label: "Danakil" },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to as never}
            className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
          >
            {l.label}
          </Link>
        ))}
      </div>
    );
  }
  if (kind === "attractions") {
    return (
      <div className="grid grid-cols-2 gap-1">
        {[
          { to: "/attractions", label: "All 58 attractions" },
          { to: "/attractions/national-museum-lucy", label: "National Museum" },
          { to: "/attractions/bete-giyorgis", label: "Bete Giyorgis" },
          { to: "/attractions/erta-ale-lava-lake", label: "Erta Ale" },
          { to: "/attractions/fasil-ghebbi", label: "Fasil Ghebbi" },
          { to: "/attractions/harar-jugol", label: "Harar Jugol" },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to as never}
            className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
          >
            {l.label}
          </Link>
        ))}
      </div>
    );
  }
  if (kind === "hotels") {
    return (
      <div className="grid grid-cols-2 gap-1">
        {[
          { to: "/hotels", label: "All stays" },
          { to: "/hotels/sheraton-addis", label: "Sheraton Addis" },
          { to: "/hotels/limalimo-lodge", label: "Limalimo Lodge" },
          { to: "/hotels/kuriftu-resort", label: "Kuriftu Resort" },
          { to: "/hotels/maribela-hotel", label: "Maribela" },
          { to: "/hotels/buska-lodge", label: "Buska Lodge" },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to as never}
            className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
          >
            {l.label}
          </Link>
        ))}
      </div>
    );
  }
  // tours
  return (
    <div className="grid grid-cols-2 gap-1">
      {[
        { to: "/tours", label: "All tours" },
        { to: "/tours/historic-north-circuit", label: "Historic North" },
        { to: "/tours/timkat-gondar-festival", label: "Timkat" },
        { to: "/tours/danakil-fire-and-salt", label: "Danakil" },
        { to: "/tours/simien-summit-trek", label: "Simien trek" },
        { to: "/tours/omo-cultures-journey", label: "Omo" },
      ].map((l) => (
        <Link
          key={l.to}
          to={l.to as never}
          className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}







// // src/components/site/Header.tsx
// import { Link, useRouterState } from "@tanstack/react-router";
// import { useEffect, useState } from "react";
// import { ChevronDown, Globe, Menu, Search, User, X } from "lucide-react";
// import { Logo } from "./Logo";
// import { Button } from "@/components/ui/button";
// import { NavMegaMenu } from "./NavMegaMenu";
// import { cn } from "@/lib/utils";

// type MegaKind = "destinations" | "attractions" | "tours";

// const nav: Array<
//   | { to: string; label: string; mega?: undefined }
//   | { to: string; label: string; mega: MegaKind }
// > = [
//     { to: "/", label: "Home" },
//     { to: "/destinations", label: "Destinations", mega: "destinations" },
//     { to: "/attractions", label: "Attractions", mega: "attractions" },
//     { to: "/tours", label: "Tours", mega: "tours" },
//     { to: "/hotels", label: "Hotels", mega: "hotels" },
//     { to: "/events", label: "Festivals" },
//     { to: "/plan-a-trip", label: "Plan a Trip" },
//     { to: "/about", label: "About" },
//     { to: "/contact", label: "Contact" },
//   ];

// export function Header({ overlay = false }: { overlay?: boolean }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openMega, setOpenMega] = useState<MegaKind | null>(null);
//   const path = useRouterState({ select: (s) => s.location.pathname });

//   // Reset any open menus when route changes
//   useEffect(() => {
//     setMobileOpen(false);
//     setOpenMega(null);
//   }, [path]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     onScroll();
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Close mega on Escape
//   useEffect(() => {
//     if (!openMega) return;
//     const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMega(null);
//     document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [openMega]);

//   const light = overlay && !scrolled && !mobileOpen && !openMega;

//   return (
//     <>
//       <header
//         className={cn(
//           "fixed inset-x-0 top-0 z-50 transition-all duration-300",
//           light ? "bg-transparent" : "border-b bg-background/90 backdrop-blur-xl",
//         )}
//         onMouseLeave={() => setOpenMega(null)}
//       >
//         <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
//           <Logo light={light} />

//           {/* Desktop nav */}
//           <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
//             {nav.map((item) => {
//               const isActive = path === item.to || path.startsWith(item.to + "/");
//               const isOpen = item.mega && openMega === item.mega;
//               return (
//                 <div
//                   key={item.to}
//                   className="relative"
//                   onMouseEnter={() => item.mega && setOpenMega(item.mega)}
//                 >
//                   <Link
//                     to={item.to}
//                     className={cn(
//                       "flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors",
//                       light
//                         ? isActive
//                           ? "text-gold"
//                           : "text-ink-foreground/85 hover:text-gold"
//                         : isActive
//                           ? "text-primary"
//                           : "text-foreground/75 hover:text-primary",
//                       isOpen && !light && "bg-secondary/60",
//                     )}
//                   >
//                     {item.label}
//                     {item.mega && (
//                       <ChevronDown
//                         className={cn("size-3.5 transition-transform", isOpen && "rotate-180")}
//                       />
//                     )}
//                   </Link>
//                 </div>
//               );
//             })}
//           </nav>

//           {/* Right cluster */}
//           <div className="flex items-center gap-2">
//             <button
//               className={cn(
//                 "hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold md:flex",
//                 light ? "text-ink-foreground" : "text-foreground",
//               )}
//               aria-label="Language and currency"
//             >
//               <Globe className="size-3.5" /> EN · USD
//             </button>
//             <Link
//               to="/search"
//               aria-label="Search"
//               className={cn("rounded-full p-2", light ? "text-ink-foreground" : "text-foreground")}
//             >
//               <Search className="size-5" />
//             </Link>
//             <Button
//               asChild
//               variant={light ? "glass" : "ink"}
//               size="sm"
//               className="hidden rounded-full md:inline-flex"
//             >
//               <Link to="/account">
//                 <User /> Account
//               </Link>
//             </Button>
//             <button
//               className={cn("p-2 lg:hidden", light ? "text-ink-foreground" : "text-foreground")}
//               onClick={() => setMobileOpen((v) => !v)}
//               aria-label="Menu"
//               aria-expanded={mobileOpen}
//             >
//               {mobileOpen ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>

//         {/* Desktop mega-menu panel */}
//         {openMega && !mobileOpen && (
//           <div
//             className="absolute inset-x-0 top-20 hidden border-b bg-card shadow-lift lg:block"
//             onMouseLeave={() => setOpenMega(null)}
//           >
//             <div className="mx-auto max-w-7xl">
//               <NavMegaMenu kind={openMega} />
//             </div>
//           </div>
//         )}

//         {/* Mobile drawer */}
//         {mobileOpen && (
//           <div className="border-t bg-background px-5 pb-6 lg:hidden">
//             <nav className="space-y-1" aria-label="Mobile primary">
//               {nav.map((item) => (
//                 <MobileItem key={item.to} item={item} light={false} />
//               ))}
//             </nav>
//             <Link
//               to="/account"
//               onClick={() => setMobileOpen(false)}
//               className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 font-display text-base text-ink-foreground"
//             >
//               <User className="size-4" /> My account
//             </Link>
//           </div>
//         )}
//       </header>

//       {/* Dim the page below mega menu */}
//       {openMega && (
//         <div
//           className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-[1px]"
//           onClick={() => setOpenMega(null)}
//           aria-hidden
//         />
//       )}
//     </>
//   );
// }

// /* ─── Mobile accordion ─── */
// function MobileItem({
//   item,
//   light,
// }: {
//   item: (typeof nav)[number];
//   light: boolean;
// }) {
//   const [open, setOpen] = useState(false);
//   if (!item.mega) {
//     return (
//       <Link
//         to={item.to}
//         className={cn(
//           "block border-b py-3 font-display text-lg",
//           light ? "text-ink-foreground" : "text-foreground",
//         )}
//       >
//         {item.label}
//       </Link>
//     );
//   }
//   return (
//     <div className="border-b">
//       <button
//         onClick={() => setOpen((v) => !v)}
//         className="flex w-full items-center justify-between py-3 font-display text-lg"
//         aria-expanded={open}
//       >
//         {item.label}
//         <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
//       </button>
//       {open && (
//         <div className="pb-3 pl-2">
//           <MobileMega kind={item.mega} />
//         </div>
//       )}
//     </div>
//   );
// }

// function MobileMega({ kind }: { kind: MegaKind }) {
//   if (kind === "destinations") {
//     return (
//       <div className="grid grid-cols-2 gap-1">
//         {[
//           { to: "/destinations", label: "All destinations" },
//           { to: "/map", label: "Map explorer" },
//           { to: "/destinations/addis-ababa", label: "Addis Ababa" },
//           { to: "/destinations/lalibela", label: "Lalibela" },
//           { to: "/destinations/simien-mountains", label: "Simien Mountains" },
//           { to: "/destinations/danakil-depression", label: "Danakil" },
//         ].map((l) => (
//           <Link
//             key={l.to}
//             to={l.to as never}
//             className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//           >
//             {l.label}
//           </Link>
//         ))}
//       </div>
//     );
//   }
//   if (kind === "attractions") {
//     return (
//       <div className="grid grid-cols-2 gap-1">
//         {[
//           { to: "/attractions", label: "All 58 attractions" },
//           { to: "/attractions/national-museum-lucy", label: "National Museum" },
//           { to: "/attractions/bete-giyorgis", label: "Bete Giyorgis" },
//           { to: "/attractions/erta-ale-lava-lake", label: "Erta Ale" },
//           { to: "/attractions/fasil-ghebbi", label: "Fasil Ghebbi" },
//           { to: "/attractions/harar-jugol", label: "Harar Jugol" },
//         ].map((l) => (
//           <Link
//             key={l.to}
//             to={l.to as never}
//             className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//           >
//             {l.label}
//           </Link>
//         ))}
//       </div>
//     );
//   }
//   return (
//     <div className="grid grid-cols-2 gap-1">
//       {[
//         { to: "/tours", label: "All tours" },
//         { to: "/tours/historic-north-circuit", label: "Historic North" },
//         { to: "/tours/timkat-gondar-festival", label: "Timkat" },
//         { to: "/tours/danakil-fire-and-salt", label: "Danakil" },
//         { to: "/tours/simien-summit-trek", label: "Simien trek" },
//         { to: "/tours/omo-cultures-journey", label: "Omo" },
//       ].map((l) => (
//         <Link
//           key={l.to}
//           to={l.to as never}
//           className="rounded-lg px-2 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60"
//         >
//           {l.label}
//         </Link>
//       ))}
//     </div>
//   );
// }





// // import { Link, useRouterState } from "@tanstack/react-router";
// // import { useEffect, useState } from "react";
// // import { Menu, Search, User, X, Globe } from "lucide-react";
// // import { Logo } from "./Logo";
// // import { Button } from "@/components/ui/button";
// // import { cn } from "@/lib/utils";

// // const nav = [
// //   { to: "/destinations", label: "Destinations" },
// //   { to: "/tours", label: "Tours" },
// //   { to: "/events", label: "Festivals" },
// //   { to: "/map", label: "Map" },
// //   { to: "/plan-a-trip", label: "Plan a Trip" },
// //   { to: "/about", label: "About" },
// //   { to: "/contact", label: "Contact" },
// // ] as const;

// // export function Header({ overlay = false }: { overlay?: boolean }) {
// //   const [scrolled, setScrolled] = useState(false);
// //   const [open, setOpen] = useState(false);
// //   const path = useRouterState({ select: (s) => s.location.pathname });
// //   useEffect(() => {
// //     const on = () => setScrolled(window.scrollY > 40);
// //     on();
// //     window.addEventListener("scroll", on);
// //     return () => window.removeEventListener("scroll", on);
// //   }, []);
// //   const light = overlay && !scrolled && !open;
// //   return (
// //     <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", light ? "bg-transparent" : "border-b bg-background/90 backdrop-blur-xl")}>
// //       <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
// //         <Logo light={light} />
// //         <nav className="hidden items-center gap-7 lg:flex">
// //           {nav.map((n) => (
// //             <Link key={n.to} to={n.to} className={cn("text-sm font-semibold transition-colors", light ? "text-ink-foreground/85 hover:text-gold" : "text-foreground/75 hover:text-primary", path.startsWith(n.to) && (light ? "text-gold" : "text-primary"))}>
// //               {n.label}
// //             </Link>
// //           ))}
// //         </nav>
// //         <div className="flex items-center gap-2">
// //           <button className={cn("hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold md:flex", light ? "text-ink-foreground" : "text-foreground")}><Globe className="size-3.5" /> EN · USD</button>
// //           <Link to="/search" search={{ q: "" }} aria-label="Search" className={cn("rounded-full p-2", light ? "text-ink-foreground" : "text-foreground")}><Search className="size-5" /></Link>
// //           <Button asChild variant={light ? "glass" : "ink"} size="sm" className="hidden rounded-full md:inline-flex">
// //             <Link to="/account"><User /> Account</Link>
// //           </Button>
// //           <button className={cn("p-2 lg:hidden", light ? "text-ink-foreground" : "text-foreground")} onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
// //         </div>
// //       </div>
// //       {open && (
// //         <div className="border-t bg-background px-5 pb-6 lg:hidden">
// //           {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b py-3 font-display text-lg">{n.label}</Link>)}
// //           <Link to="/account" onClick={() => setOpen(false)} className="block py-3 font-display text-lg">My account</Link>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }
