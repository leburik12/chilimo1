// src/lib/listing-store.ts
import { myListings as seedListings, Listing } from "./partner-listings";
import { ListingDraft } from "./listing-draft";

// In-memory mutable store (simulating a database)
let listings: Listing[] = [...seedListings];

export const listingStore = {
    getAll: () => listings,
    getBySlug: (slug: string) => listings.find((l) => l.slug === slug),

    update: (slug: string, updates: Partial<Listing>) => {
        listings = listings.map((l) => (l.slug === slug ? { ...l, ...updates } : l));
        return listings.find((l) => l.slug === slug);
    },

    remove: (slug: string) => {
        listings = listings.filter((l) => l.slug !== slug);
    },

    // Simulates POST for new listings
    create: (draft: ListingDraft) => {
        const newListing: Listing = {
            slug: draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            hotel: {
                slug: draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                name: draft.name,
                tagline: draft.summary,
                category: "luxury", // Mapping default
                starRating: draft.starRating || 3,
                checkIn: draft.checkIn,
                checkOut: draft.checkOut,
                amenities: draft.amenities,
                rooms: [],
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
                freeCancellation: true,
            },
            status: "In review", // New listings start as In Review
            kpi: {
                occupancy: 0, adr: 0, revpar: 0, cancellations30d: 0,
                bookings30d: 0, revenue30d: 0, avgRating: 0, reviewCount: 0, qualityScore: 50,
            },
            reservations: [],
            openTasks: [{ id: "t-new", label: "Wait for verification", severity: "info" }],
            lastAriUpdate: new Date().toISOString(),
            commissionPct: 15,
            nextPayoutUSD: 0, nextPayoutDate: new Date().toISOString(),
        };
        listings.push(newListing);
        return newListing;
    }
};

// Helper to convert a Listing back into a Draft for the Edit form
export function listingToDraft(l: Listing): ListingDraft {
    return {
        propertyType: l.hotel.category === "luxury" ? "Hotel" : "Guest house",
        propertyFamily: "Hotel-style",
        country: "Ethiopia",
        region: "Addis Ababa", // Mocked hydration
        city: "Addis Ababa",
        subCity: "Bole",
        address: "Bole Road",
        directions: "",
        lat: 9.0192,
        lng: 38.7578,
        name: l.hotel.name,
        localName: "",
        summary: l.hotel.tagline || "",
        description: "A beautiful property...", // Would come from API
        starRating: l.hotel.starRating,
        totalRooms: l.hotel.rooms?.length || 10,
        photoCount: 5,
        legalEntityName: l.hotel.name + " PLC",
        taxId: "123456789",
        payoutMethod: "bank",
        bankName: "Commercial Bank of Ethiopia (CBE)",
        bankAccount: "1000123456789",
        mobileProvider: "telebirr",
        mobileNumber: "",
        documents: [],
        currentStep: 0,
        lastSaved: new Date().toISOString(),
    };
}