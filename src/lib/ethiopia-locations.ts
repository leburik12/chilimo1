// src/lib/ethiopia-locations.ts
// Practical seed covering launch destinations + full Addis sub-cities.
// Extend from AD-DST-14 when the backend is ready.

export interface SubCity {
    name: string;
    lat: number;
    lng: number;
}

export interface CityEntry {
    name: string;
    region: string;
    lat: number;
    lng: number;
    subCities?: SubCity[];
}

export const ETHIOPIA_REGIONS = [
    "Addis Ababa",
    "Amhara",
    "Tigray",
    "Oromia",
    "Sidama",
    "South Ethiopia",
    "Afar",
    "Somali",
    "Harari",
    "Dire Dawa",
    "Gambela",
    "Benishangul-Gumuz",
    "Central Ethiopia",
    "South West Ethiopia",
] as const;

// Key launch cities with coordinates and (where applicable) sub-cities.
export const ETHIOPIA_CITIES: CityEntry[] = [
    // ── Addis Ababa ──
    {
        name: "Addis Ababa",
        region: "Addis Ababa",
        lat: 9.0192,
        lng: 38.7578,
        subCities: [
            { name: "Akaki Kaliti", lat: 8.9250, lng: 38.7833 },
            { name: "Nefas Silk Lafto", lat: 8.9667, lng: 38.7167 },
            { name: "Kolfe Keraniyo", lat: 9.0333, lng: 38.7167 },
            { name: "Gulele", lat: 9.0667, lng: 38.7500 },
            { name: "Lideta", lat: 9.0167, lng: 38.7333 },
            { name: "Kirkos", lat: 9.0000, lng: 38.7500 },
            { name: "Arada", lat: 9.0333, lng: 38.7500 },
            { name: "Addis Ketema", lat: 9.0333, lng: 38.7333 },
            { name: "Yeka", lat: 9.0667, lng: 38.8167 },
            { name: "Bole", lat: 8.9833, lng: 38.7833 },
        ],
    },
    // ── Amhara ──
    { name: "Lalibela", region: "Amhara", lat: 12.0317, lng: 39.0457 },
    { name: "Gondar", region: "Amhara", lat: 12.6000, lng: 37.4667 },
    { name: "Bahir Dar", region: "Amhara", lat: 11.5936, lng: 37.3908 },
    { name: "Dessie", region: "Amhara", lat: 11.1333, lng: 39.6333 },
    // ── Tigray ──
    { name: "Axum", region: "Tigray", lat: 14.1211, lng: 38.7167 },
    { name: "Mekelle", region: "Tigray", lat: 13.4967, lng: 39.4753 },
    // ── Oromia ──
    { name: "Adama", region: "Oromia", lat: 8.5400, lng: 39.2694 },
    { name: "Jimma", region: "Oromia", lat: 7.6667, lng: 36.8333 },
    // ── Sidama / South ──
    { name: "Hawassa", region: "Sidama", lat: 7.0625, lng: 38.4764 },
    { name: "Arba Minch", region: "South Ethiopia", lat: 6.0667, lng: 37.5500 },
    { name: "Jinka", region: "South Ethiopia", lat: 5.7833, lng: 36.5667 },
    // ── Harari / Dire Dawa ──
    { name: "Harar", region: "Harari", lat: 9.3117, lng: 42.1281 },
    { name: "Dire Dawa", region: "Dire Dawa", lat: 9.5931, lng: 41.8661 },
    // ── Afar ──
    { name: "Semera", region: "Afar", lat: 11.7936, lng: 41.0056 },
];

export function getCitiesForRegion(region: string): CityEntry[] {
    return ETHIOPIA_CITIES.filter((c) => c.region === region);
}

export function getSubCitiesForCity(cityName: string): SubCity[] {
    const city = ETHIOPIA_CITIES.find((c) => c.name === cityName);
    return city?.subCities ?? [];
}

export function getCityCoords(cityName: string): { lat: number; lng: number } | null {
    const city = ETHIOPIA_CITIES.find((c) => c.name === cityName);
    return city ? { lat: city.lat, lng: city.lng } : null;
}