// src/lib/reviews.ts
export interface TourReview {
    id: string;
    tourSlug: string;
    customerName: string;
    customerCountry: string;
    countryFlag: string;
    date: string;              // ISO
    verified: boolean;         // booking_id present
    travelerType: "solo" | "couple" | "family" | "group";
    ratingOverall: number;     // 1-5
    ratingGuide: number;
    ratingValue: number;
    ratingAccommodation: number;
    ratingOrganization: number;
    title: string;
    body: string;
    photos?: string[];         // media URLs (reuse asset imports in UI)
    helpful: number;
    adminReply?: { author: string; date: string; body: string };
}

export const reviews: TourReview[] = [
    {
        id: "rv-001", tourSlug: "historic-north-circuit",
        customerName: "Lord & Lady Harrington", customerCountry: "United Kingdom", countryFlag: "🇬🇧",
        date: "2026-11-22", verified: true, travelerType: "couple",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 5, ratingAccommodation: 5, ratingOrganization: 5,
        title: "The most profound journey of our lives",
        body: "From the dawn liturgy at Bete Giyorgis to the geladas at Sankaber, every hour was choreographed with quiet precision. Our historian guide, Yonas, read the Ge'ez inscriptions aloud — we wept. The private flights meant no wasted days. The Limalimo suite is worth the entire trip on its own. Chilimo has redefined what a luxury tour can be.",
        helpful: 47,
    },
    {
        id: "rv-002", tourSlug: "historic-north-circuit",
        customerName: "Amara Okafor", customerCountry: "Nigeria", countryFlag: "🇳🇬",
        date: "2026-10-14", verified: true, travelerType: "solo",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 4, ratingAccommodation: 5, ratingOrganization: 5,
        title: "Flawless execution, genuinely warm team",
        body: "I have travelled with five luxury operators across Africa. Chilimo is the only one where the guide felt like a friend and the logistics were invisible. The only small note: the Axum hotel is a step below the rest — but the itinerary more than compensates.",
        helpful: 31,
        adminReply: {
            author: "Selam T. · Chilimo Guest Experience",
            date: "2026-10-16",
            body: "Thank you, Amara — and you are right about Axum. We are finalising a new property there for the 2027 season and will write to you personally when it opens.",
        },
    },
    {
        id: "rv-003", tourSlug: "historic-north-circuit",
        customerName: "Kenji & Hana Mori", customerCountry: "Japan", countryFlag: "🇯🇵",
        date: "2026-09-03", verified: true, travelerType: "couple",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 5, ratingAccommodation: 5, ratingOrganization: 4,
        title: "Photography dream, unhurried pacing",
        body: "We came for the churches and left with a hundred rolls of film. The pacing is generous — three nights in Lalibela let us shoot both sunrise and dusk services. Organization was near-perfect; only a minor flight delay in Gondar, which Chilimo handled before we even noticed.",
        helpful: 22,
    },
    {
        id: "rv-004", tourSlug: "historic-north-circuit",
        customerName: "The Adeyemi Family", customerCountry: "Ghana", countryFlag: "🇬🇭",
        date: "2026-08-19", verified: true, travelerType: "family",
        ratingOverall: 4, ratingGuide: 5, ratingValue: 4, ratingAccommodation: 4, ratingOrganization: 5,
        title: "Wonderful for our teenagers",
        body: "We travelled with two teens (14 and 16) and the guide adjusted everything for them — the mule ride to Asheten Maryam was the highlight. Accommodation at Kuriftu was lovely but the Lake Tana boat felt rushed on day 11.",
        helpful: 18,
    },
    {
        id: "rv-005", tourSlug: "historic-north-circuit",
        customerName: "Dr. Sofia Rossi", customerCountry: "Italy", countryFlag: "🇮🇹",
        date: "2026-07-05", verified: true, travelerType: "solo",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 5, ratingAccommodation: 5, ratingOrganization: 5,
        title: "A scholar's dream itinerary",
        body: "As an art historian, I expected to be corrected constantly. Instead I learned. The Debre Berhan Selassie angel ceiling visit was timed for the exact afternoon light. Extraordinary attention to detail.",
        helpful: 39,
    },
    {
        id: "rv-006", tourSlug: "historic-north-circuit",
        customerName: "Marcus Lindqvist", customerCountry: "Sweden", countryFlag: "🇸🇪",
        date: "2026-06-11", verified: true, travelerType: "group",
        ratingOverall: 5, ratingGuide: 4, ratingValue: 5, ratingAccommodation: 5, ratingOrganization: 5,
        title: "Private flights changed everything",
        body: "Six of us, twelve days, zero wasted hours. The domestic flight between Axum and Lalibela saved us two full days of driving. Group discount was applied automatically without us asking.",
        helpful: 14,
    },
    {
        id: "rv-007", tourSlug: "historic-north-circuit",
        customerName: "Priya Raman", customerCountry: "India", countryFlag: "🇮🇳",
        date: "2026-05-20", verified: true, travelerType: "family",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 5, ratingAccommodation: 5, ratingOrganization: 5,
        title: "Fasting menu was a revelation",
        body: "We are vegetarian and had worried about food for weeks. Every lodge prepared a fasting platter that was better than the main menu. The team also arranged a private coffee ceremony in Addis on our last morning.",
        helpful: 27,
    },
    {
        id: "rv-008", tourSlug: "historic-north-circuit",
        customerName: "Jean-Pierre Dubois", customerCountry: "France", countryFlag: "🇫🇷",
        date: "2026-04-02", verified: true, travelerType: "couple",
        ratingOverall: 5, ratingGuide: 5, ratingValue: 4, ratingAccommodation: 5, ratingOrganization: 5,
        title: "Worth every centime",
        body: "It is not a cheap tour, and it should not be. The value is in the invisible things: the VIP Bole fast-track, the private dawn access, the historian who remembered our names on day one.",
        helpful: 21,
    },
];

export function reviewsForTour(slug: string) { return reviews.filter((r) => r.tourSlug === slug); }

export function ratingSummary(list: TourReview[]) {
    const n = list.length || 1;
    const sum = (k: keyof TourReview) => list.reduce((a, r) => a + (r[k] as number), 0);
    return {
        count: list.length,
        overall: +(sum("ratingOverall") / n).toFixed(2),
        guide: +(sum("ratingGuide") / n).toFixed(2),
        value: +(sum("ratingValue") / n).toFixed(2),
        accommodation: +(sum("ratingAccommodation") / n).toFixed(2),
        organization: +(sum("ratingOrganization") / n).toFixed(2),
        histogram: [5, 4, 3, 2, 1].map((star) => ({
            star,
            count: list.filter((r) => Math.round(r.ratingOverall) === star).length,
            pct: Math.round((list.filter((r) => Math.round(r.ratingOverall) === star).length / n) * 100),
        })),
    };
}