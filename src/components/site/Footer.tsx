import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="tibeb" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm text-ink-foreground/65">Private journeys through Ethiopia — the hub of Africa. Thirteen months of sunshine, three thousand years of history.</p>
          <form className="mt-6 flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Your email for festival dates" className="border-ink-foreground/20 bg-ink-foreground/5 text-ink-foreground placeholder:text-ink-foreground/40" />
            <Button variant="gold">Join</Button>
          </form>
        </div>
        <div>
          <h4 className="eyebrow !text-gold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li><Link to="/destinations">Destinations</Link></li><li><Link to="/tours">Tours & packages</Link></li>
            <li><Link to="/events">Festival calendar</Link></li><li><Link to="/map">Map explorer</Link></li><li><Link to="/plan-a-trip">Plan a custom trip</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="eyebrow !text-gold">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li><Link to="/about">About Chilimo</Link></li><li><Link to="/contact">Contact</Link></li><li><Link to="/account">My account</Link></li>
            <li>Terms · Privacy · Cancellation</li>
          </ul>
        </div>
        <div>
          <h4 className="eyebrow !text-gold">Addis Ababa HQ</h4>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/70">
            <li className="flex gap-2"><MapPin className="size-4 shrink-0 text-gold" /> Bole Road, Friendship Tower, 9th floor</li>
            <li className="flex gap-2"><Phone className="size-4 text-gold" /> +251 11 000 0000</li>
            <li className="flex gap-2"><Mail className="size-4 text-gold" /> concierge@chilimo.travel</li>
            <li className="flex gap-2"><MessageCircle className="size-4 text-gold" /> WhatsApp 24/7</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-6 text-center text-xs text-ink-foreground/45">© 2026 Chilimo Tour and Travel · ቺሊሞ · Licensed by the Ethiopian Ministry of Tourism</div>
    </footer>
  );
}
