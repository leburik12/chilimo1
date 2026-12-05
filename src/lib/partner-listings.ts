// src/lib/partner-listings.ts
// A light partner-portal view of DOC-009 Property + ARI + reservations.
// This is what a property owner sees inside /account — not the full Partner Hub.

import { hotels, type Hotel, type HotelCategory } from "@/lib/hotels";

export type ListingStatus =
    | "Live" | "Paused" | "In review" | "Needs changes" | "Draft" | "Suspended";

export interface ListingReservation {
    ref: string;
    guestName: string;
    guestCountry: string;
    arrival: string;      // ISO
    departure: string;    // ISO
    nights: number;
    roomType: string;
    ratePlan: string;
    adults: number;
    children: number;
    total: number;
    currency: "USD" | "ETB";
    status: "Confirmed" | "Pending" | "Cancelled" | "Checked out";
    channel: "Chilimo" | "Direct" | "Channel manager";
    createdAt: string;
}

export interface ListingKpi {
    occupancy: number;     // 0–1 for next 30 days
    adr: number;           // average daily rate USD
    revpar: number;        // USD
    cancellations30d: number;
    bookings30d: number;
    revenue30d: number;
    avgRating: number;
    reviewCount: number;
    qualityScore: number;  // 0–100 (DOC-009 §11.7)
}

export interface Listing {
    slug: string;              // = the corresponding hotel slug
    hotel: Hotel;              // source of truth: rooms, amenities, etc.
    status: ListingStatus;
    kpi: ListingKpi;
    reservations: ListingReservation[];
    openTasks: Array<{ id: string; label: string; severity: "info" | "warn" | "urgent" }>;
    lastAriUpdate: string;     // ISO
    commissionPct: number;     // e.g. 15
    nextPayoutUSD: number;     // pending balance
    nextPayoutDate: string;
}

/* ── Mock ownership: the current signed-in user (Alexander Harrington) owns 2 properties ── */
const sheraton = hotels.find((h) => h.slug === "sheraton-addis")!;
const maribela = hotels.find((h) => h.slug === "maribela-hotel")!;

export const myListings: Listing[] = [
    {
        slug: sheraton.slug,
        hotel: sheraton,
        status: "Live",
        kpi: {
            occupancy: 0.78, adr: 412, revpar: 321,
            cancellations30d: 2, bookings30d: 24, revenue30d: 28840,
            avgRating: 4.8, reviewCount: 1240, qualityScore: 92,
        },
        reservations: [
            { ref: "CHL-STY-8K2F", guestName: "M. Okafor", guestCountry: "Nigeria", arrival: "2027-01-15", departure: "2027-01-18", nights: 3, roomType: "Deluxe King", ratePlan: "Flexible · Breakfast", adults: 2, children: 0, total: 1130, currency: "USD", status: "Confirmed", channel: "Chilimo", createdAt: "2026-12-01" },
            { ref: "CHL-STY-8K3Q", guestName: "K. Tanaka", guestCountry: "Japan", arrival: "2027-01-17", departure: "2027-01-20", nights: 3, roomType: "Executive Suite", ratePlan: "Flexible · Breakfast", adults: 2, children: 0, total: 1980, currency: "USD", status: "Confirmed", channel: "Chilimo", createdAt: "2026-12-02" },
            { ref: "CHL-STY-8K4R", guestName: "S. Rossi", guestCountry: "Italy", arrival: "2027-01-20", departure: "2027-01-22", nights: 2, roomType: "Deluxe King", ratePlan: "Non-refundable · Room only", adults: 2, children: 0, total: 620, currency: "USD", status: "Pending", channel: "Chilimo", createdAt: "2026-12-02" },
        ],
        openTasks: [
            { id: "t-1", label: "2 reservations arriving today", severity: "info" },
            { id: "t-2", label: "Guest asked about airport pickup — reply within 6h", severity: "warn" },
        ],
        lastAriUpdate: "2026-12-03T09:14:00Z",
        commissionPct: 15,
        nextPayoutUSD: 24710, nextPayoutDate: "2026-12-08",
    },
    {
        slug: maribela.slug,
        hotel: maribela,
        status: "Live",
        kpi: {
            occupancy: 0.64, adr: 218, revpar: 139,
            cancellations30d: 1, bookings30d: 18, revenue30d: 9410,
            avgRating: 4.7, reviewCount: 420, qualityScore: 88,
        },
        reservations: [
            { ref: "CHL-STY-9L1A", guestName: "A. Aydin", guestCountry: "Türkiye", arrival: "2027-01-05", departure: "2027-01-08", nights: 3, roomType: "Church View Suite", ratePlan: "Flexible · Breakfast", adults: 2, children: 0, total: 1010, currency: "USD", status: "Confirmed", channel: "Chilimo", createdAt: "2026-11-28" },
        ],
        openTasks: [
            { id: "t-3", label: "Upload 2 more photos to reach 90+ quality score", severity: "info" },
        ],
        lastAriUpdate: "2026-12-03T07:42:00Z",
        commissionPct: 15,
        nextPayoutUSD: 8020, nextPayoutDate: "2026-12-08",
    },
];

export const findListing = (slug: string) => myListings.find((l) => l.slug === slug);

export const hasListings = () => myListings.length > 0;

/* KPI aggregation across all listings — for the account dashboard tile */
export function aggregateKpis(listings: Listing[]) {
    const bookings30d = listings.reduce((s, l) => s + l.kpi.bookings30d, 0);
    const revenue30d = listings.reduce((s, l) => s + l.kpi.revenue30d, 0);
    const pendingPayout = listings.reduce((s, l) => s + l.nextPayoutUSD, 0);
    const occupancyAvg = listings.length
        ? listings.reduce((s, l) => s + l.kpi.occupancy, 0) / listings.length
        : 0;
    return { bookings30d, revenue30d, pendingPayout, occupancyAvg };
}

export const listingStatusTone: Record<ListingStatus, "success" | "warning" | "muted" | "destructive" | "primary" | "gold"> = {
    Live: "success",
    Paused: "warning",
    "In review": "primary",
    "Needs changes": "warning",
    Draft: "muted",
    Suspended: "destructive",
};