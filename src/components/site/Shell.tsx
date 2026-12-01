import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function MarketingShell({ children, overlay = false }: { children: ReactNode; overlay?: boolean }) {
  return (
    <div className="min-h-screen">
      <Header overlay={overlay} />
      <main className={overlay ? "" : "pt-20"}>{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image: string }) {
  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 lg:px-8">
        <p className="eyebrow !text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-5xl font-medium text-ink-foreground md:text-6xl animate-rise">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-ink-foreground/80">{intro}</p>}
      </div>
    </section>
  );
}
