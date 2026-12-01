import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Search, User, X, Globe } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/destinations", label: "Destinations" },
  { to: "/tours", label: "Tours" },
  { to: "/events", label: "Festivals" },
  { to: "/map", label: "Map" },
  { to: "/plan-a-trip", label: "Plan a Trip" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const light = overlay && !scrolled && !open;
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", light ? "bg-transparent" : "border-b bg-background/90 backdrop-blur-xl")}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo light={light} />
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className={cn("text-sm font-semibold transition-colors", light ? "text-ink-foreground/85 hover:text-gold" : "text-foreground/75 hover:text-primary", path.startsWith(n.to) && (light ? "text-gold" : "text-primary"))}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className={cn("hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold md:flex", light ? "text-ink-foreground" : "text-foreground")}><Globe className="size-3.5" /> EN · USD</button>
          <Link to="/search" search={{ q: "" }} aria-label="Search" className={cn("rounded-full p-2", light ? "text-ink-foreground" : "text-foreground")}><Search className="size-5" /></Link>
          <Button asChild variant={light ? "glass" : "ink"} size="sm" className="hidden rounded-full md:inline-flex">
            <Link to="/account"><User /> Account</Link>
          </Button>
          <button className={cn("p-2 lg:hidden", light ? "text-ink-foreground" : "text-foreground")} onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-background px-5 pb-6 lg:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b py-3 font-display text-lg">{n.label}</Link>)}
          <Link to="/account" onClick={() => setOpen(false)} className="block py-3 font-display text-lg">My account</Link>
        </div>
      )}
    </header>
  );
}
