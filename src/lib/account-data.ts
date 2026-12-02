// src/lib/account-data.ts
import { tours, type Tour } from "@/lib/data";

/* ─────────────── BOOKINGS ─────────────── */
export type BookingStatus = "Confirmed" | "Pending payment" | "Completed" | "Cancelled";
export type BookingTraveler = {
    name: string; type: "adult" | "child"; dob: string; passport: string | null; dietary?: string;
};
export type BookingDocument = {
    kind: "voucher" | "receipt" | "itinerary" | "visa" | "insurance";
    label: string; issuedAt: string; href: string;
};
export type Booking = {
    ref: string;
    tour: Tour;
    departureDate: string;
    endDate: string;
    travelers: BookingTraveler[];
    paid: number;
    total: number;
    currency: "USD" | "ETB";
    status: BookingStatus;
    leadName: string;
    leadEmail: string;
    leadPhone: string;
    documents: BookingDocument[];
    consultant: { name: string; role: string; avatarInitials: string };
    createdAt: string;
    notes?: string;
};

export const bookings: Booking[] = [
    {
        ref: "CHL-27-0B4F2",
        tour: tours[0]!,
        departureDate: "2027-01-15", endDate: "2027-01-26",
        travelers: [
            { name: "Alexander Harrington", type: "adult", dob: "1981-04-12", passport: "GB1234567" },
            { name: "Isabella Harrington", type: "adult", dob: "1984-08-22", passport: "GB7654321", dietary: "Vegetarian" },
        ],
        paid: 2100, total: 15960, currency: "USD", status: "Confirmed",
        leadName: "Alexander Harrington", leadEmail: "a.harrington@example.com", leadPhone: "+44 7700 900123",
        documents: [
            { kind: "voucher", label: "Travel voucher", issuedAt: "2026-11-20", href: "#" },
            { kind: "receipt", label: "Deposit receipt", issuedAt: "2026-11-15", href: "#" },
        ],
        consultant: { name: "Meron T.", role: "Senior consultant", avatarInitials: "MT" },
        createdAt: "2026-11-15",
    },
    {
        ref: "CHL-27-0A118",
        tour: tours[1]!,
        departureDate: "2027-01-16", endDate: "2027-01-22",
        travelers: [
            { name: "Alexander Harrington", type: "adult", dob: "1981-04-12", passport: "GB1234567" },
            { name: "Isabella Harrington", type: "adult", dob: "1984-08-22", passport: "GB7654321" },
        ],
        paid: 0, total: 9660, currency: "USD", status: "Pending payment",
        leadName: "Alexander Harrington", leadEmail: "a.harrington@example.com", leadPhone: "+44 7700 900123",
        documents: [],
        consultant: { name: "Meron T.", role: "Senior consultant", avatarInitials: "MT" },
        createdAt: "2026-11-25",
        notes: "Balance due before 20 Dec 2026.",
    },
    {
        ref: "CHL-25-09C77",
        tour: tours[5]!,
        departureDate: "2025-09-25", endDate: "2025-09-28",
        travelers: [
            { name: "Alexander Harrington", type: "adult", dob: "1981-04-12", passport: "GB1234567" },
        ],
        paid: 4945, total: 4945, currency: "USD", status: "Completed",
        leadName: "Alexander Harrington", leadEmail: "a.harrington@example.com", leadPhone: "+44 7700 900123",
        documents: [
            { kind: "voucher", label: "Travel voucher", issuedAt: "2025-09-15", href: "#" },
            { kind: "receipt", label: "Receipt", issuedAt: "2025-09-01", href: "#" },
        ],
        consultant: { name: "Meron T.", role: "Senior consultant", avatarInitials: "MT" },
        createdAt: "2025-08-12",
    },
];

export const findBooking = (ref: string) => bookings.find((b) => b.ref === ref);

/* ─────────────── PAYMENTS ─────────────── */
export type PaymentStatus = "Paid" | "Pending" | "Refunded" | "Failed";
export type Payment = {
    id: string;
    bookingRef: string;
    tourName: string;
    amount: number;
    currency: "USD" | "ETB";
    method: "Visa ···· 4242" | "Mastercard ···· 8810" | "Bank transfer" | "Telebirr" | "PayPal";
    status: PaymentStatus;
    createdAt: string;
    receiptHref: string;
    refund?: { amount: number; issuedAt: string; reason: string };
};

export const payments: Payment[] = [
    { id: "PAY-27-001", bookingRef: "CHL-27-0B4F2", tourName: "The Historic North Circuit", amount: 2100, currency: "USD", method: "Visa ···· 4242", status: "Paid", createdAt: "2026-11-15", receiptHref: "#" },
    { id: "PAY-27-002", bookingRef: "CHL-27-0A118", tourName: "Timkat in Gondar", amount: 2898, currency: "USD", method: "Mastercard ···· 8810", status: "Pending", createdAt: "2026-11-25", receiptHref: "#" },
    { id: "PAY-25-014", bookingRef: "CHL-25-09C77", tourName: "Meskel in Addis Ababa", amount: 4945, currency: "USD", method: "Visa ···· 4242", status: "Paid", createdAt: "2025-09-01", receiptHref: "#" },
    { id: "PAY-25-015", bookingRef: "CHL-25-09C77", tourName: "Meskel in Addis Ababa", amount: 200, currency: "USD", method: "Bank transfer", status: "Refunded", createdAt: "2025-09-20", receiptHref: "#", refund: { amount: 200, issuedAt: "2025-09-25", reason: "Duplicate booking" } },
];

export const findPayment = (id: string) => payments.find((p) => p.id === id);

/* ─────────────── ITINERARIES ─────────────── */
export type ItineraryStatus = "Draft" | "Submitted" | "Quoted" | "Accepted" | "Declined";
export type Itinerary = {
    id: string;
    title: string;
    status: ItineraryStatus;
    stops: string[];
    travelers: string;
    budgetUSD: number;
    createdAt: string;
    updatedAt: string;
    quote?: { amount: number; currency: "USD" | "ETB"; validUntil: string; note: string; href: string };
};

export const itineraries: Itinerary[] = [
    {
        id: "CHL-PLN-27A41", title: "VIP Ethiopia — family of four",
        status: "Quoted", stops: ["Addis Ababa", "Lalibela", "Simien Mountains", "Gondar"],
        travelers: "2 adults · 2 children (ages 9, 12)", budgetUSD: 25000,
        createdAt: "2026-11-20", updatedAt: "2026-11-28",
        quote: { amount: 23400, currency: "USD", validUntil: "2027-01-15", note: "Includes helicopter transfer Simien → Lalibela.", href: "#" },
    },
    {
        id: "CHL-PLN-27B12", title: "Honeymoon in the highlands",
        status: "Draft", stops: ["Addis Ababa", "Bahir Dar", "Gondar"],
        travelers: "2 adults", budgetUSD: 12000,
        createdAt: "2026-11-26", updatedAt: "2026-11-26",
    },
];

export const findItinerary = (id: string) => itineraries.find((i) => i.id === id);

/* ─────────────── SAVED ─────────────── */
export const savedTours = [tours[2]!, tours[3]!, tours[4]!];
export const savedDestinations = ["lalibela", "simien-mountains", "danakil-depression"];

/* ─────────────── REVIEWS ─────────────── */
export type ReviewStatus = "Pending" | "Approved" | "Rejected";
export type MyReview = {
    id: string;
    tourName: string;
    tourSlug: string;
    rating: number;
    title: string;
    body: string;
    date: string;
    status: ReviewStatus;
    adminReply?: { author: string; date: string; body: string };
};

export const myReviews: MyReview[] = [
    { id: "RV-2026-114", tourName: "Meskel in Addis Ababa", tourSlug: "meskel-addis-weekend", rating: 5, title: "The Demera bonfire was unforgettable", body: "Reserved VIP stands were worth every cent — the guide explained each moment of the ceremony.", date: "2025-09-28", status: "Approved", adminReply: { author: "Chilimo Guest Experience", date: "2025-10-01", body: "Thank you — we will pass your kind words to our Addis team." } },
    { id: "RV-2026-115", tourName: "Timkat in Gondar", tourSlug: "timkat-gondar-festival", rating: 5, title: "Planning to book again", body: "Waiting for our booking to be confirmed before writing a full review.", date: "2026-11-25", status: "Pending" },
];

/* ─────────────── SUPPORT ─────────────── */
export type TicketStatus = "Open" | "Replied" | "Closed";
export type TicketMessage = { from: "customer" | "agent"; author: string; date: string; body: string };
export type SupportTicket = {
    id: string;
    subject: string;
    bookingRef?: string;
    status: TicketStatus;
    createdAt: string;
    updatedAt: string;
    messages: TicketMessage[];
};

export const tickets: SupportTicket[] = [
    {
        id: "TKT-0A91", subject: "Add vegetarian meal plan", bookingRef: "CHL-27-0B4F2", status: "Replied", createdAt: "2026-11-27", updatedAt: "2026-11-28", messages: [
            { from: "customer", author: "Alexander H.", date: "2026-11-27", body: "Could you please ensure both travelers are on a vegetarian menu for the trip?" },
            { from: "agent", author: "Meron T.", date: "2026-11-28", body: "Done — both travelers are noted as vegetarian across all lodges. Thank you!" },
        ]
    },
    {
        id: "TKT-0A88", subject: "Passport expiry — is it valid?", bookingRef: "CHL-27-0A118", status: "Open", createdAt: "2026-11-26", updatedAt: "2026-11-26", messages: [
            { from: "customer", author: "Alexander H.", date: "2026-11-26", body: "My passport expires in August 2027. Will that be an issue for a January 2027 trip?" },
        ]
    },
    {
        id: "TKT-0912", subject: "Request for invoice copy", bookingRef: "CHL-25-09C77", status: "Closed", createdAt: "2025-09-20", updatedAt: "2025-09-22", messages: [
            { from: "customer", author: "Alexander H.", date: "2025-09-20", body: "Could you send a stamped invoice for our records?" },
            { from: "agent", author: "Meron T.", date: "2025-09-21", body: "Attached in the documents section of the booking — let me know if you need it in a different format." },
        ]
    },
];

export const findTicket = (id: string) => tickets.find((t) => t.id === id);

/* ─────────────── NOTIFICATIONS ─────────────── */
export type NotificationKind = "payment" | "booking" | "message" | "reminder" | "promo";
export type AppNotification = {
    id: string;
    kind: NotificationKind;
    title: string;
    body: string;
    date: string;
    read: boolean;
    href?: string;
};

export const notifications: AppNotification[] = [
    { id: "N-001", kind: "payment", title: "Balance due for Timkat in Gondar", body: "Pay $6,762 by 20 Dec 2026 to secure your seats.", date: "2026-11-28", read: false, href: "/account/bookings/CHL-27-0A118" },
    { id: "N-002", kind: "message", title: "Meron replied to your ticket", body: "Vegetarian meal plan added for both travelers.", date: "2026-11-28", read: false, href: "/account/support/TKT-0A91" },
    { id: "N-003", kind: "reminder", title: "48 days to the Historic North Circuit", body: "Your trip begins 15 January 2027.", date: "2026-11-28", read: true, href: "/account/bookings/CHL-27-0B4F2" },
    { id: "N-004", kind: "booking", title: "Quotation ready", body: "Your custom VIP request has a quote — review it when ready.", date: "2026-11-28", read: true, href: "/account/itineraries/CHL-PLN-27A41" },
];

/* ─────────────── PROFILE ─────────────── */
export const profile = {
    firstName: "Alexander",
    lastName: "Harrington",
    initials: "AH",
    email: "a.harrington@example.com",
    phone: "+44 7700 900123",
    country: "United Kingdom",
    memberSince: "2024",
    tier: "Chilimo Black",
    travelers: [
        { name: "Isabella Harrington", relationship: "Spouse", dob: "1984-08-22", passportMasked: "GB*****321" },
        { name: "Frederick Harrington", relationship: "Child", dob: "2015-06-10", passportMasked: "GB*****990" },
        { name: "Charlotte Harrington", relationship: "Child", dob: "2018-02-14", passportMasked: "GB*****774" },
    ],
};

/* ─────────────── SECURITY ─────────────── */
export const security = {
    passwordChangedAt: "2026-08-12",
    mfaEnabled: true,
    mfaMethod: "Authenticator app",
    activeSessions: [
        { device: "MacBook Pro · Chrome", location: "London, UK", lastSeen: "Active now", current: true },
        { device: "iPhone 15 · Safari", location: "London, UK", lastSeen: "2 hours ago", current: false },
        { device: "iPad · Safari", location: "Geneva, Switzerland", lastSeen: "3 days ago", current: false },
    ],
    loginHistory: [
        { date: "2026-11-28 08:14", device: "MacBook Pro · Chrome", location: "London, UK", ok: true },
        { date: "2026-11-27 19:42", device: "iPhone 15 · Safari", location: "London, UK", ok: true },
        { date: "2026-11-25 11:03", device: "Unknown device", location: "Lagos, Nigeria", ok: false },
    ],
};

/* ─────────────── PRIVACY ─────────────── */
export const privacy = {
    consents: [
        { key: "marketing_email", label: "Marketing emails", desc: "Trip ideas, new tours and festival alerts.", granted: true },
        { key: "analytics", label: "Product analytics", desc: "Helps us improve the site experience.", granted: true },
        { key: "personalization", label: "Personalization", desc: "Recommendations based on your trips.", granted: false },
        { key: "location_share", label: "Live location sharing (during tours)", desc: "Shared with your consultant only. Off by default.", granted: false },
    ],
};