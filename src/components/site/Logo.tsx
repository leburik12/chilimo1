// src/components/site/Logo.tsx
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import logoUrl from "@/assets/logo.svg";

/**
 * Brand mark. Renders the client's SVG from src/assets/logo.svg.
 * The `className` prop lets a caller override size or apply filters
 * (e.g. brightness-invert for dark backgrounds) without forking the component.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={logoUrl}
      alt=""
      aria-hidden
      draggable={false}
      className={cn("block size-9 select-none object-contain", className)}
    />
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="Chilimo — home"
      className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
    >
      <LogoMark />
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-xl font-semibold tracking-tight",
            light ? "text-ink-foreground" : "text-foreground",
          )}
        >
          Chilimo
        </span>
        <span
          className={cn(
            "block text-[0.6rem] font-bold uppercase tracking-[0.3em]",
            light ? "text-gold" : "text-primary",
          )}
        >
          Tour & Travel
        </span>
      </span>
    </Link>
  );
}




// import { Link } from "@tanstack/react-router";
// import { cn } from "@/lib/utils";

// /** Placeholder mark: a Lalibela-style cross inside a rising Meskel sun. Swap for the client's logo later. */
// export function LogoMark({ className }: { className?: string }) {
//   return (
//     <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden>
//       <circle cx="24" cy="24" r="22" className="fill-primary" />
//       <circle cx="24" cy="24" r="17" fill="none" className="stroke-gold" strokeWidth="1.5" strokeDasharray="2 3" />
//       <path d="M24 9v30M15 24h18" className="stroke-gold" strokeWidth="3.2" strokeLinecap="round" />
//       <path d="M24 9l-3 4h6zM24 39l-3-4h6zM15 24l4-3v6zM33 24l-4-3v6z" className="fill-gold" />
//       <circle cx="24" cy="24" r="3.2" className="fill-primary stroke-gold" strokeWidth="1.5" />
//     </svg>
//   );
// }

// export function Logo({ light }: { light?: boolean }) {
//   return (
//     <Link to="/" className="flex items-center gap-2.5">
//       <LogoMark />
//       <span className="leading-none">
//         <span className={cn("block font-display text-xl font-semibold tracking-tight", light ? "text-ink-foreground" : "text-foreground")}>Chilimo</span>
//         <span className={cn("block text-[0.6rem] font-bold uppercase tracking-[0.3em]", light ? "text-gold" : "text-primary")}>Tour & Travel</span>
//       </span>
//     </Link>
//   );
// }
