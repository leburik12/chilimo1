// src/components/account/AccountShell.tsx
import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
    LayoutDashboard, CalendarCheck, CreditCard, Heart, Map as MapIcon,
    Star, LifeBuoy, Bell, User, Shield, Lock, LogOut, ArrowLeft, BedDouble,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { profile } from "@/lib/account-data";
import { hasListings } from "@/lib/partner-listings";
import { cn } from "@/lib/utils";

export type NavItem = {
    to: string;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
};

const NAV: NavItem[] = [
    { to: "/account", label: "Dashboard", icon: LayoutDashboard },
    { to: "/account/bookings", label: "My bookings", icon: CalendarCheck },
    { to: "/account/payments", label: "Payments", icon: CreditCard },
    { to: "/account/saved", label: "Saved", icon: Heart },
    { to: "/account/itineraries", label: "Itineraries", icon: MapIcon },
    { to: "/account/reviews", label: "Reviews", icon: Star },
    { to: "/account/support", label: "Support", icon: LifeBuoy },
    { to: "/account/notifications", label: "Notifications", icon: Bell, badge: 2 },
    { to: "/account/profile", label: "Profile", icon: User },
    { to: "/account/security", label: "Security", icon: Shield },
    { to: "/account/privacy", label: "Privacy", icon: Lock },
];

export function AccountShell({ children }: { children: ReactNode }) {
    const path = useRouterState({ select: (s) => s.location.pathname });
    const ownsProperties = hasListings();

    return (
        <div className="min-h-screen bg-secondary/40">
            <Header />
            <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 pt-28 lg:grid-cols-[260px_1fr] lg:px-8">
                <aside className="h-fit rounded-3xl border bg-card p-3 shadow-soft lg:sticky lg:top-28 lg:self-start">
                    {/* Member card */}
                    <div className="flex items-center gap-3 p-3">
                        <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">
                            {profile.initials}
                        </span>
                        <span className="min-w-0">
                            <b className="block truncate text-sm">
                                {profile.firstName} {profile.lastName}
                            </b>
                            <span className="text-xs font-semibold text-gold">★ {profile.tier}</span>
                        </span>
                    </div>

                    {/* Customer nav */}
                    <nav className="mt-2 space-y-0.5" aria-label="Account">
                        {NAV.map(({ to, label, icon: Icon, badge }) => {
                            const active =
                                to === "/account" ? path === "/account" : path === to || path.startsWith(to + "/");
                            return (
                                <Link
                                    key={to}
                                    to={to}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                                        active
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                    )}
                                >
                                    <Icon className="size-4 shrink-0" />
                                    <span className="flex-1">{label}</span>
                                    {badge ? (
                                        <span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
                                            {badge}
                                        </span>
                                    ) : null}
                                </Link>
                            );
                        })}

                        {/* Partner section — visible only when the user owns properties */}
                        {ownsProperties && (
                            <>
                                <p className="mt-4 px-3 pb-1 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground">
                                    Partner
                                </p>
                                {(() => {
                                    const active =
                                        path === "/account/listings" || path.startsWith("/account/listings/");
                                    return (
                                        <Link
                                            to="/account/listings"
                                            aria-current={active ? "page" : undefined}
                                            className={cn(
                                                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                                                active
                                                    ? "bg-primary/10 text-primary"
                                                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                            )}
                                        >
                                            <BedDouble className="size-4 shrink-0" />
                                            <span className="flex-1">My listings</span>
                                        </Link>
                                    );
                                })()}
                            </>
                        )}
                    </nav>

                    {/* Footer actions */}
                    <div className="mt-3 space-y-0.5 border-t pt-3">
                        <Link
                            to="/"
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                            <ArrowLeft className="size-4" /> Back to site
                        </Link>
                        <Link
                            to="/auth/login"
                            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-destructive"
                        >
                            <LogOut className="size-4" /> Sign out
                        </Link>
                    </div>
                </aside>

                <main className="min-w-0">{children}</main>
            </div>
        </div>
    );
}

/* ─────────────── Page primitives ─────────────── */

export function AccountPage({
    eyebrow,
    title,
    intro,
    action,
    children,
}: {
    eyebrow: string;
    title: string;
    intro?: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="space-y-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="eyebrow">{eyebrow}</p>
                    <h1 className="mt-2 text-4xl font-medium">{title}</h1>
                    {intro && <p className="mt-2 max-w-2xl text-muted-foreground">{intro}</p>}
                </div>
                {action}
            </header>
            {children}
        </div>
    );
}

export function AccountCard({
    title,
    description,
    action,
    children,
    className,
}: {
    title?: string;
    description?: string;
    action?: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    return (
        <section className={cn("rounded-3xl border bg-card p-6 shadow-soft", className)}>
            {(title || action) && (
                <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
                    <div>
                        {title && <h2 className="text-xl">{title}</h2>}
                        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
                    </div>
                    {action}
                </header>
            )}
            {children}
        </section>
    );
}

export function EmptyState({
    icon: Icon,
    title,
    body,
    cta,
}: {
    icon: typeof LayoutDashboard;
    title: string;
    body: string;
    cta?: ReactNode;
}) {
    return (
        <div className="rounded-3xl border border-dashed p-12 text-center">
            <Icon className="mx-auto size-10 text-muted-foreground/40" />
            <p className="mt-3 font-display text-xl">{title}</p>
            <p className="mt-1 mx-auto max-w-md text-sm text-muted-foreground">{body}</p>
            {cta && <div className="mt-5 flex justify-center">{cta}</div>}
        </div>
    );
}






// // src/components/account/AccountShell.tsx
// import type { ReactNode } from "react";
// import { Link, useRouterState } from "@tanstack/react-router";
// import {
//     LayoutDashboard, CalendarCheck, CreditCard, Heart, Map as MapIcon,
//     Star, LifeBuoy, Bell, User, Shield, Lock, LogOut, ArrowLeft,
// } from "lucide-react";
// import { Header } from "@/components/site/Header";
// import { profile } from "@/lib/account-data";
// import { cn } from "@/lib/utils";
// import { BedDouble } from "lucide-react";
// import { hasListings } from "@/lib/partner-listings";

// export type NavItem = {
//     to: string;
//     label: string;
//     icon: typeof LayoutDashboard;
//     badge?: number;
// };

// const NAV: NavItem[] = [
//     { to: "/account", label: "Dashboard", icon: LayoutDashboard },
//     { to: "/account/bookings", label: "My bookings", icon: CalendarCheck },
//     { to: "/account/payments", label: "Payments", icon: CreditCard },
//     { to: "/account/saved", label: "Saved", icon: Heart },
//     { to: "/account/itineraries", label: "Itineraries", icon: MapIcon },
//     { to: "/account/reviews", label: "Reviews", icon: Star },
//     { to: "/account/support", label: "Support", icon: LifeBuoy },
//     { to: "/account/notifications", label: "Notifications", icon: Bell, badge: 2 },
//     { to: "/account/profile", label: "Profile", icon: User },
//     { to: "/account/security", label: "Security", icon: Shield },
//     { to: "/account/privacy", label: "Privacy", icon: Lock },
// ];

// export function AccountShell({ children }: { children: ReactNode }) {
//     const path = useRouterState({ select: (s) => s.location.pathname });

//     return (
//         <div className="min-h-screen bg-secondary/40">
//             <Header />
//             <div className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 pt-28 lg:grid-cols-[260px_1fr] lg:px-8">
//                 <aside className="h-fit rounded-3xl border bg-card p-3 shadow-soft lg:sticky lg:top-28 lg:self-start">
//                     {/* Member card */}
//                     <div className="flex items-center gap-3 p-3">
//                         <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">
//                             {profile.initials}
//                         </span>
//                         <span className="min-w-0">
//                             <b className="block truncate text-sm">{profile.firstName} {profile.lastName}</b>
//                             <span className="text-xs font-semibold text-gold">★ {profile.tier}</span>
//                         </span>
//                     </div>

//                     {/* Nav */}
//                     <nav className="mt-2 space-y-0.5" aria-label="Account">
//                         {NAV.map(({ to, label, icon: Icon, badge }) => {
//                             const active = to === "/account" ? path === "/account" : path === to || path.startsWith(to + "/");
//                             return (
//                                 <Link
//                                     key={to}
//                                     to={to}
//                                     aria-current={active ? "page" : undefined}
//                                     className={cn(
//                                         "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
//                                         active
//                                             ? "bg-primary/10 text-primary"
//                                             : "text-muted-foreground hover:bg-muted hover:text-foreground",
//                                     )}
//                                 >
//                                     <Icon className="size-4 shrink-0" />
//                                     <span className="flex-1">{label}</span>
//                                     {badge ? (
//                                         <span className="grid size-5 place-items-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground">
//                                             {badge}
//                                         </span>
//                                     ) : null}
//                                 </Link>
//                             );
//                         })}
//                     </nav>

//                     {/* Footer actions */}
//                     <div className="mt-3 space-y-0.5 border-t pt-3">
//                         <Link
//                             to="/"
//                             className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
//                         >
//                             <ArrowLeft className="size-4" /> Back to site
//                         </Link>
//                         <Link
//                             to="/auth/login"
//                             className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-destructive"
//                         >
//                             <LogOut className="size-4" /> Sign out
//                         </Link>
//                     </div>
//                 </aside>

//                 <main className="min-w-0">{children}</main>
//             </div>
//         </div>
//     );
// }

// /* ─────────────── Page primitives ─────────────── */

// export function AccountPage({
//     eyebrow, title, intro, action, children,
// }: {
//     eyebrow: string;
//     title: string;
//     intro?: string;
//     action?: ReactNode;
//     children: ReactNode;
// }) {
//     return (
//         <div className="space-y-8">
//             <header className="flex flex-wrap items-end justify-between gap-4">
//                 <div>
//                     <p className="eyebrow">{eyebrow}</p>
//                     <h1 className="mt-2 text-4xl font-medium">{title}</h1>
//                     {intro && <p className="mt-2 max-w-2xl text-muted-foreground">{intro}</p>}
//                 </div>
//                 {action}
//             </header>
//             {children}
//         </div>
//     );
// }

// export function AccountCard({
//     title, description, action, children, className,
// }: {
//     title?: string;
//     description?: string;
//     action?: ReactNode;
//     children: ReactNode;
//     className?: string;
// }) {
//     return (
//         <section className={cn("rounded-3xl border bg-card p-6 shadow-soft", className)}>
//             {(title || action) && (
//                 <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
//                     <div>
//                         {title && <h2 className="text-xl">{title}</h2>}
//                         {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
//                     </div>
//                     {action}
//                 </header>
//             )}
//             {children}
//         </section>
//     );
// }

// export function EmptyState({
//     icon: Icon, title, body, cta,
// }: {
//     icon: typeof LayoutDashboard;
//     title: string;
//     body: string;
//     cta?: ReactNode;
// }) {
//     return (
//         <div className="rounded-3xl border border-dashed p-12 text-center">
//             <Icon className="mx-auto size-10 text-muted-foreground/40" />
//             <p className="mt-3 font-display text-xl">{title}</p>
//             <p className="mt-1 max-w-md mx-auto text-sm text-muted-foreground">{body}</p>
//             {cta && <div className="mt-5 flex justify-center">{cta}</div>}
//         </div>
//     );
// }