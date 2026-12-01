import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { MarketingShell, PageHero } from "@/components/site/Shell";
import { EthiopiaMap } from "@/components/site/EthiopiaMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { destinations, images } from "@/lib/data";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Chilimo — Addis Ababa concierge" }, { name: "description", content: "Call, WhatsApp or write to our Addis Ababa concierge team." },
    { property: "og:title", content: "Contact Chilimo" }, { property: "og:description", content: "Our concierge replies within hours." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => (
    <MarketingShell>
      <PageHero eyebrow="Contact" title="Our concierge is listening." intro="Replies within 4 hours, 7 days a week." image={images.gondar} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8">
        <form className="space-y-4 rounded-3xl border bg-card p-8 shadow-soft" onSubmit={(e) => { e.preventDefault(); toast.success("Thank you — enquiry CHL-ENQ-5521 received", { description: "We'll reply within 4 hours." }); (e.target as HTMLFormElement).reset(); }}>
          <h2 className="text-3xl">Send an enquiry</h2>
          <div className="grid gap-3 md:grid-cols-2"><Input required placeholder="Full name" /><Input required type="email" placeholder="Email" /></div>
          <Input placeholder="Phone / WhatsApp" /><Input placeholder="Subject — e.g. Timkat 2027 for 6 guests" />
          <Textarea required rows={6} placeholder="Tell us about your journey" />
          <Button variant="gold" size="xl" className="w-full">Send enquiry</Button>
        </form>
        <div className="space-y-6">
          {[[MapPin, "Head office", "Bole Road, Friendship Tower 9th floor, Addis Ababa"], [Phone, "Phone", "+251 11 000 0000"], [MessageCircle, "WhatsApp", "+251 91 000 0000 · 24/7"], [Mail, "Email", "concierge@chilimo.travel"], [Clock, "Hours", "Mon–Sat 8:30–18:00 EAT · concierge 24/7 for guests"]].map(([I, l, v]) => { const Icon = I as typeof MapPin; return <div key={l as string} className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10"><Icon className="size-5 text-primary" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{l as string}</p><p className="font-semibold">{v as string}</p></div></div>; })}
          <EthiopiaMap items={destinations.filter((d) => ["addis-ababa", "lalibela", "gondar"].includes(d.slug))} className="aspect-[4/3]" />
          <p className="text-xs text-muted-foreground">Branches: Addis Ababa (HQ) · Lalibela · Gondar</p>
        </div>
      </section>
    </MarketingShell>
  ),
});
