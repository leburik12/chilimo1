import type { ReactNode } from "react";
import { Lock, LifeBuoy } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

export function TaskShell({ steps, current, children }: { steps: string[]; current: number; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
          <Logo />
          <ol className="hidden flex-1 items-center justify-center gap-2 md:flex">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-2">
                <span className={cn("grid size-7 place-items-center rounded-full text-xs font-bold", i < current ? "bg-success text-primary-foreground" : i === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{i < current ? "✓" : i + 1}</span>
                <span className={cn("text-xs font-semibold", i === current ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-border" />}
              </li>
            ))}
          </ol>
          <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground"><span className="hidden items-center gap-1 sm:flex"><Lock className="size-3.5 text-success" />Secure</span><span className="flex items-center gap-1"><LifeBuoy className="size-3.5" />Help</span></div>
        </div>
        <div className="h-1 bg-muted"><div className="h-full bg-gold-gradient transition-all" style={{ width: `${((current + 1) / steps.length) * 100}%` }} /></div>
      </header>
      {children}
    </div>
  );
}
