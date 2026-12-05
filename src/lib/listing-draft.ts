// src/lib/listing-draft.ts

export type PropertyFamily = "Hotel-style" | "Whole-place" | "Hosted" | "Outdoor";

export interface UploadedDoc {
    id: string;
    name: string;
    type: "business_licence" | "ownership_proof" | "tourism_licence";
    size: number;
    uploadedAt: string;
    status: "pending" | "uploaded" | "error";
}

export interface ListingDraft {
    // Step 0: Type
    propertyType: string;
    propertyFamily: PropertyFamily | null;

    // Step 1: Location
    country: string;
    region: string;
    city: string;           // or zone
    subCity: string;        // sub-city or woreda
    address: string;
    directions: string;
    lat: number | null;
    lng: number | null;

    // Step 2: Details
    name: string;
    localName: string;
    summary: string;
    description: string;
    starRating: number | null;
    totalRooms: number | null;

    // Step 3: Media (placeholder for now)
    photoCount: number;

    // Step 4: Legal & Payout
    legalEntityName: string;
    taxId: string;
    payoutMethod: "bank" | "mobile";
    bankName: string;       // if bank
    bankAccount: string;
    mobileProvider: string; // if mobile (Telebirr, CBE Birr, M-Pesa)
    mobileNumber: string;
    documents: UploadedDoc[];

    // Meta
    currentStep: number;
    lastSaved: string;
}

export const initialDraft: ListingDraft = {
    propertyType: "",
    propertyFamily: null,
    country: "Ethiopia",
    region: "",
    city: "",
    subCity: "",
    address: "",
    directions: "",
    lat: null,
    lng: null,
    name: "",
    localName: "",
    summary: "",
    description: "",
    starRating: null,
    totalRooms: null,
    photoCount: 0,
    legalEntityName: "",
    taxId: "",
    payoutMethod: "bank",
    bankName: "",
    bankAccount: "",
    mobileProvider: "telebirr",
    mobileNumber: "",
    documents: [],
    currentStep: 0,
    lastSaved: new Date().toISOString(),
};