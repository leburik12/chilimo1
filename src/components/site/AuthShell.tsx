import type { ReactNode } from "react";
import { Logo } from "./Logo";

export function AuthShell({ image, quote, children }: { image: string; quote: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block"><img src={image} alt="" className="absolute inset-0 size-full object-cover" /><div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute bottom-12 left-12 right-12"><Logo light /><p className="mt-6 max-w-md font-display text-3xl text-ink-foreground">{quote}</p></div></div>
      <div className="flex items-center justify-center p-8"><div className="w-full max-w-md"><div className="mb-10 lg:hidden"><Logo /></div>{children}</div></div>
    </div>
  );
}
