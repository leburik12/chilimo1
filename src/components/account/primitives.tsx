// src/components/account/primitives.tsx
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── StatusChip — one component, all tones ── */
type Tone = "success" | "warning" | "muted" | "destructive" | "primary" | "gold";

const TONE_CLASS: Record<Tone, string> = {
    success: "bg-success/15 text-success",
    warning: "bg-warning/20 text-foreground",
    muted: "bg-muted text-muted-foreground",
    destructive: "bg-destructive/10 text-destructive",
    primary: "bg-primary/10 text-primary",
    gold: "bg-gold/20 text-foreground",
};

const STATUS_TONE: Record<string, Tone> = {
    // bookings
    Confirmed: "success", "Pending payment": "warning", Completed: "muted", Cancelled: "destructive",
    // payments
    Paid: "success", Pending: "warning", Refunded: "muted", Failed: "destructive",
    // itineraries
    Draft: "muted", Submitted: "primary", Quoted: "gold", Accepted: "success", Declined: "destructive",
    // reviews
    Approved: "success", Rejected: "destructive",
    // tickets
    Open: "primary", Replied: "success", Closed: "muted",
};

export function StatusChip({ status, tone }: { status: string; tone?: Tone }) {
    const t = tone ?? STATUS_TONE[status] ?? "muted";
    return (
        <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap", TONE_CLASS[t])}>
            {status}
        </span>
    );
}

/* ── FilterTabs — reusable horizontal pill filter ── */
export type FilterOption = { value: string; label: string; count?: number };

export function FilterTabs({
    options, value, onChange,
}: { options: FilterOption[]; value: string; onChange: (v: string) => void }) {
    return (
        <div role="tablist" className="flex flex-wrap gap-1 rounded-full border bg-card p-1">
            {options.map((o) => {
                const active = value === o.value;
                return (
                    <button
                        key={o.value}
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(o.value)}
                        className={cn(
                            "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition",
                            active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                        )}
                    >
                        {o.label}
                        {o.count !== undefined && (
                            <span className={cn("rounded-full px-1.5 text-[0.6rem]", active ? "bg-primary-foreground/20" : "bg-muted")}>
                                {o.count}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}

/* ── SearchInput — inline search box ── */
export function SearchInput({
    value, onChange, placeholder,
}: { value: string; onChange: (v: string) => void; placeholder: string }) {
    return (
        <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-full border bg-card px-9 py-2 text-sm focus:border-primary focus:outline-none"
            />
            {value && (
                <button
                    onClick={() => onChange("")}
                    aria-label="Clear"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                >
                    <X className="size-3.5" />
                </button>
            )}
        </div>
    );
}

/* ── DataTable — light table with optional row-link ── */
export type Column<T> = {
    key: string;
    header: string;
    cell: (row: T) => ReactNode;
    align?: "left" | "right";
    width?: string;
};

export function DataTable<T extends { id?: string; ref?: string }>({
    columns, rows, rowHref,
}: {
    columns: Column<T>[];
    rows: T[];
    rowHref?: (row: T) => string;
}) {
    return (
        <div className="overflow-hidden rounded-2xl border bg-card">
            <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-[0.65rem] font-bold uppercase tracking-widest text-muted-foreground">
                    <tr>
                        {columns.map((c) => (
                            <th key={c.key} className={cn("px-5 py-3", c.align === "right" && "text-right")} style={c.width ? { width: c.width } : undefined}>
                                {c.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => {
                        const href = rowHref?.(row);
                        const Wrapper = href ? "tr" : "tr";
                        const inner = (
                            <Wrapper className={cn("border-t transition hover:bg-secondary/30", href && "cursor-pointer")}>
                                {columns.map((c) => (
                                    <td key={c.key} className={cn("px-5 py-3 align-middle", c.align === "right" && "text-right")}>
                                        {href ? (
                                            <Link to={href as any} className="block -mx-5 -my-3 px-5 py-3">
                                                {c.cell(row)}
                                            </Link>
                                        ) : c.cell(row)}
                                    </td>
                                ))}
                            </Wrapper>
                        );
                        return <>{inner}</>;
                    })}
                </tbody>
            </table>
        </div>
    );
}