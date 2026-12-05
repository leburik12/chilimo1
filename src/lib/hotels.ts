// src/lib/hotels.ts

export type HotelCategory =
    | "luxury" | "boutique" | "eco-lodge" | "city-hotel" | "resort" | "guesthouse" | "camp";

export type HotelAmenity =
    | "wifi" | "pool" | "spa" | "restaurant" | "bar" | "gym" | "airport-transfer"
    | "concierge" | "laundry" | "parking" | "pet-friendly" | "family-rooms"
    | "breakfast" | "room-service" | "view" | "fireplace" | "garden";

export interface HotelRoom {
    slug: string;
    name: string;
    description: string;
    priceUSD: number;
    capacity: number;
    bedType: string;
    sizeSqm: number;
    amenities: HotelAmenity[];
}

export interface Hotel {
    slug: string;
    name: string;
    amharic: string;
    destinationSlug: string;
    category: HotelCategory;
    tagline: string;
    description: string;
    image: string;
    gallery?: string[];
    lat: number;
    lng: number;
    starRating: number;
    rating: number;
    reviewCount: number;
    priceFromUSD: number;
    amenities: HotelAmenity[];
    rooms: HotelRoom[];
    checkIn: string;
    checkOut: string;
    highlights: string[];
    bookable: boolean;
    freeCancellation: boolean;   // ← ADDED
    tags: ("unesco-base" | "mountain-view" | "lake-view" | "historic" | "safari" | "honeymoon" | "family" | "business")[];
}

const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

export const hotels: Hotel[] = [
    /* ─────────────── ADDIS ABABA ─────────────── */
    {
        slug: "sheraton-addis", name: "Sheraton Addis", amharic: "ሸራተን አዲስ",
        destinationSlug: "addis-ababa", category: "luxury",
        tagline: "The diplomatic address of Africa",
        description: "A five-star landmark in the heart of Addis, favored by heads of state and the African Union. Manicured gardens, four restaurants, an outdoor pool, and staff who remember your name.",
        image: U("1566073771259-6a8506099945"),
        lat: 9.0204, lng: 38.7532, starRating: 5, rating: 4.8, reviewCount: 1240, priceFromUSD: 340,
        amenities: ["wifi", "pool", "spa", "restaurant", "bar", "gym", "airport-transfer", "concierge", "laundry", "parking", "breakfast", "room-service"],
        checkIn: "14:00", checkOut: "12:00", bookable: true, freeCancellation: true,
        highlights: ["Four restaurants including an Italian and a Japanese", "Olympic-size outdoor pool", "1 km from AU headquarters", "Complimentary Bole airport transfer"],
        tags: ["business", "family"],
        rooms: [
            { slug: "deluxe-king", name: "Deluxe King", description: "Garden view, king bed, marble bath.", priceUSD: 340, capacity: 2, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "room-service"] },
            { slug: "executive-suite", name: "Executive Suite", description: "Corner suite with separate living room and Club Lounge access.", priceUSD: 620, capacity: 3, bedType: "King + Sofa bed", sizeSqm: 85, amenities: ["wifi", "breakfast", "room-service", "view"] },
            { slug: "royal-suite", name: "Royal Suite", description: "The suite where visiting presidents stay. Two bedrooms, private dining, butler.", priceUSD: 1850, capacity: 4, bedType: "2 Kings", sizeSqm: 180, amenities: ["wifi", "breakfast", "room-service", "view", "fireplace"] },
        ],
    },
    {
        slug: "hyatt-regency-addis", name: "Hyatt Regency Addis", amharic: "ሃያት ሪጄንሲ አዲስ",
        destinationSlug: "addis-ababa", category: "luxury",
        tagline: "Contemporary luxury beside Meskel Square",
        description: "A modern tower steps from Meskel Square, with floor-to-ceiling windows over the city and one of the best spas in East Africa.",
        image: U("1571896349842-33c89424de2d"),
        lat: 9.0109, lng: 38.7612, starRating: 5, rating: 4.7, reviewCount: 890, priceFromUSD: 290,
        amenities: ["wifi", "pool", "spa", "restaurant", "bar", "gym", "airport-transfer", "concierge", "parking", "breakfast", "room-service"],
        checkIn: "15:00", checkOut: "12:00", bookable: true, freeCancellation: true,
        highlights: ["Meskel Square views", "Rooftop pool", "Full-service spa", "5 minutes from Bole Road"],
        tags: ["business"],
        rooms: [
            { slug: "city-king", name: "City View King", description: "Skyline view, king bed, walk-in rain shower.", priceUSD: 290, capacity: 2, bedType: "King", sizeSqm: 38, amenities: ["wifi", "breakfast", "view"] },
            { slug: "meskel-suite", name: "Meskel Suite", description: "Corner suite overlooking the square where Timkat and Meskel are celebrated.", priceUSD: 540, capacity: 3, bedType: "King + Sofa", sizeSqm: 72, amenities: ["wifi", "breakfast", "view"] },
        ],
    },
    {
        slug: "capital-hotel-spa", name: "Capital Hotel & Spa", amharic: "ካፒታል ሆቴል",
        destinationSlug: "addis-ababa", category: "city-hotel",
        tagline: "Reliable comfort in Bole",
        description: "A well-run four-star in the diplomatic district of Bole, five minutes from the airport. Popular with business travelers and tour groups.",
        image: U("1551882547-ff40c63fe5fa"),
        lat: 8.9969, lng: 38.7857, starRating: 4, rating: 4.5, reviewCount: 640, priceFromUSD: 145,
        amenities: ["wifi", "restaurant", "bar", "gym", "airport-transfer", "parking", "breakfast", "room-service"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["5 minutes from Bole airport", "Complimentary airport shuttle", "Breakfast buffet", "Business center"],
        tags: ["business"],
        rooms: [
            { slug: "standard-double", name: "Standard Double", description: "Queen bed, work desk, quiet upper floor.", priceUSD: 145, capacity: 2, bedType: "Queen", sizeSqm: 28, amenities: ["wifi", "breakfast"] },
            { slug: "executive-room", name: "Executive Room", description: "Higher floor, lounge access, airport transfer included.", priceUSD: 210, capacity: 2, bedType: "King", sizeSqm: 36, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── LALIBELA ─────────────── */
    {
        slug: "maribela-hotel", name: "Maribela Hotel", amharic: "ማሪቤላ ሆቴል",
        destinationSlug: "lalibela", category: "boutique",
        tagline: "Rock-hewn views from every room",
        description: "A boutique hotel perched above Lalibela with views over the Lasta mountains and the rock-hewn churches. The best base for dawn liturgy.",
        image: U("1520250497591-112f2f40a3f4"),
        lat: 12.0321, lng: 39.0430, starRating: 4, rating: 4.7, reviewCount: 420, priceFromUSD: 180,
        amenities: ["wifi", "restaurant", "bar", "breakfast", "airport-transfer", "view", "garden"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Panoramic Lasta mountain views", "Walking distance to church clusters", "Sunrise breakfast", "Local coffee ceremony daily"],
        tags: ["unesco-base", "mountain-view", "honeymoon"],
        rooms: [
            { slug: "mountain-view-room", name: "Mountain View Room", description: "Balcony overlooking the Lasta mountains.", priceUSD: 180, capacity: 2, bedType: "Queen", sizeSqm: 30, amenities: ["wifi", "breakfast", "view"] },
            { slug: "church-view-suite", name: "Church View Suite", description: "The room where you see Bete Giyorgis from your bath.", priceUSD: 320, capacity: 2, bedType: "King", sizeSqm: 48, amenities: ["wifi", "breakfast", "view", "fireplace"] },
        ],
    },
    {
        slug: "tukul-village", name: "Tukul Village Lodge", amharic: "ቱኩል ቪሌጅ",
        destinationSlug: "lalibela", category: "eco-lodge",
        tagline: "Sleep inside an Ethiopian tukul",
        description: "Hand-built traditional tukuls with modern interiors — stone walls, thatched roofs, but hot water and comfortable beds. The most authentic way to stay in Lalibela.",
        image: U("1571003123894-1f0594d2b5d9"),
        lat: 12.0340, lng: 39.0461, starRating: 4, rating: 4.6, reviewCount: 310, priceFromUSD: 155,
        amenities: ["wifi", "restaurant", "bar", "breakfast", "garden", "view"],
        checkIn: "13:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Traditional tukul architecture", "Locally-sourced food", "Sundowner terrace", "Guided church walks included"],
        tags: ["unesco-base", "historic"],
        rooms: [
            { slug: "tukul-standard", name: "Tukul (Standard)", description: "Private tukul with queen bed and ensuite.", priceUSD: 155, capacity: 2, bedType: "Queen", sizeSqm: 25, amenities: ["wifi", "breakfast"] },
            { slug: "tukul-family", name: "Family Tukul", description: "Two-bedroom tukul with garden.", priceUSD: 260, capacity: 4, bedType: "2 Queens", sizeSqm: 50, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── SIMIEN MOUNTAINS ─────────────── */
    {
        slug: "limalimo-lodge", name: "Limalimo Lodge", amharic: "ሊማሊሞ ሎጅ",
        destinationSlug: "simien-mountains", category: "eco-lodge",
        tagline: "Where the escarpment meets the sky",
        description: "Ethiopia's most celebrated eco-lodge — a set of stone-and-glass suites cantilevered over the Simien escarpment. The view from the terrace at sunset is one of the finest in Africa.",
        image: U("1571896349842-33c89424de2d"),
        lat: 13.2833, lng: 38.0833, starRating: 5, rating: 4.9, reviewCount: 480, priceFromUSD: 420,
        amenities: ["wifi", "restaurant", "bar", "fireplace", "view", "garden", "airport-transfer", "parking"],
        checkIn: "15:00", checkOut: "11:00", bookable: true, freeCancellation: false,
        highlights: ["Escarpment-edge suites", "Fireplace bar", "Ethiopian and continental cuisine", "Guided gelada walks included"],
        tags: ["mountain-view", "honeymoon", "safari"],
        rooms: [
            { slug: "escarpment-suite", name: "Escarpment Suite", description: "Glass wall overlooking the Simien escarpment.", priceUSD: 420, capacity: 2, bedType: "King", sizeSqm: 45, amenities: ["wifi", "breakfast", "view", "fireplace"] },
            { slug: "family-cottage", name: "Family Cottage", description: "Two-bedroom cottage with private terrace.", priceUSD: 720, capacity: 4, bedType: "2 Kings", sizeSqm: 85, amenities: ["wifi", "breakfast", "view", "fireplace"] },
        ],
    },
    {
        slug: "simien-lodge", name: "Simien Lodge", amharic: "ሰሜን ሎጅ",
        destinationSlug: "simien-mountains", category: "eco-lodge",
        tagline: "Africa's highest lodge — 3,260m",
        description: "The highest lodge in Africa, at 3,260m, built in traditional stone with thatched roofs. Basic but comfortable, with stunning Simien views and the highest fireplace in Africa.",
        image: U("1587061949409-02df41d5e562"),
        lat: 13.1667, lng: 38.0833, starRating: 3, rating: 4.4, reviewCount: 290, priceFromUSD: 130,
        amenities: ["restaurant", "bar", "fireplace", "view", "breakfast", "garden"],
        checkIn: "14:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Africa's highest lodge", "Traditional stone architecture", "Highest fireplace in Africa", "Gelada monkeys at dawn"],
        tags: ["mountain-view", "safari"],
        rooms: [
            { slug: "simien-twin", name: "Simien Twin", description: "Twin beds, fireplace, mountain view.", priceUSD: 130, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["breakfast", "view", "fireplace"] },
            { slug: "simien-double", name: "Simien Double", description: "Double bed, fireplace, mountain view.", priceUSD: 130, capacity: 2, bedType: "Double", sizeSqm: 22, amenities: ["breakfast", "view", "fireplace"] },
        ],
    },

    /* ─────────────── GONDAR ─────────────── */
    {
        slug: "goha-hotel", name: "Goha Hotel", amharic: "ጎሃ ሆቴል",
        destinationSlug: "gondar", category: "city-hotel",
        tagline: "The view over Gondar",
        description: "Perched on a hill above Gondar, the Goha offers the best view of the city and the castles of Fasil Ghebbi. A classic Ethiopian-government-era hotel, kept immaculate.",
        image: U("1566073771259-6a8506099945"),
        lat: 12.6050, lng: 37.4625, starRating: 4, rating: 4.6, reviewCount: 380, priceFromUSD: 120,
        amenities: ["wifi", "restaurant", "bar", "breakfast", "parking", "view", "garden"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Panoramic view of Fasil Ghebbi", "Garden terrace restaurant", "5 min drive to the castles", "Timkat viewing from the terrace"],
        tags: ["historic", "family"],
        rooms: [
            { slug: "castle-view-double", name: "Castle View Double", description: "Double bed, direct view of the castles.", priceUSD: 120, capacity: 2, bedType: "Double", sizeSqm: 26, amenities: ["wifi", "breakfast", "view"] },
            { slug: "garden-suite", name: "Garden Suite", description: "Suite with private garden terrace.", priceUSD: 210, capacity: 3, bedType: "King + Sofa", sizeSqm: 52, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── AXUM ─────────────── */
    {
        slug: "sabean-international", name: "Sabean International Hotel", amharic: "ሳበያን ሆቴል",
        destinationSlug: "axum", category: "city-hotel",
        tagline: "Comfort beside the stelae",
        description: "The best full-service hotel in Axum, a short walk from the Northern Stelae Field. Reliable, clean, with the widest breakfast selection in town.",
        image: U("1551882547-ff40c63fe5fa"),
        lat: 14.1200, lng: 38.7250, starRating: 4, rating: 4.4, reviewCount: 220, priceFromUSD: 95,
        amenities: ["wifi", "restaurant", "bar", "gym", "breakfast", "parking", "airport-transfer"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["10 min walk to Northern Stelae", "Largest breakfast in Axum", "Pool", "Free airport shuttle"],
        tags: ["historic"],
        rooms: [
            { slug: "standard-twin", name: "Standard Twin", description: "Two twin beds, quiet side.", priceUSD: 95, capacity: 2, bedType: "2 Twins", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
            { slug: "executive-king", name: "Executive King", description: "King bed, higher floor, city view.", priceUSD: 145, capacity: 2, bedType: "King", sizeSqm: 32, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── DANAKIL ─────────────── */
    {
        slug: "planet-hotel-mekele", name: "Planet Hotel Mekele", amharic: "ፕላኔት ሆቴል መቐለ",
        destinationSlug: "danakil-depression", category: "city-hotel",
        tagline: "The Danakil launchpad",
        description: "The cleanest, most reliable hotel in Mekele — the city where every Danakil expedition begins. Gear storage, early breakfast, and expedition coordination.",
        image: U("1571896349842-33c89424de2d"),
        lat: 13.4967, lng: 39.4750, starRating: 4, rating: 4.5, reviewCount: 340, priceFromUSD: 85,
        amenities: ["wifi", "restaurant", "bar", "breakfast", "parking", "airport-transfer", "laundry"],
        checkIn: "14:00", checkOut: "10:00", bookable: true, freeCancellation: true,
        highlights: ["Danakil expedition coordination", "Gear storage lockers", "Early breakfast (5am)", "Mekele airport transfer"],
        tags: ["safari"],
        rooms: [
            { slug: "expedition-twin", name: "Expedition Twin", description: "Twin beds, gear storage, 4am wake-up call.", priceUSD: 85, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["wifi", "breakfast"] },
            { slug: "comfort-king", name: "Comfort King", description: "King bed, quiet floor, post-expedition soak tub.", priceUSD: 130, capacity: 2, bedType: "King", sizeSqm: 30, amenities: ["wifi", "breakfast"] },
        ],
    },

    /* ─────────────── LAKE TANA ─────────────── */
    {
        slug: "kuriftu-resort", name: "Kuriftu Resort & Spa", amharic: "ኩሪፍቱ ሪዞርት",
        destinationSlug: "blue-nile-falls", category: "resort",
        tagline: "Lake Tana's waterfront retreat",
        description: "A lakeside resort with private beach, infinity pool, and a spa built on Lake Tana's edge. Best base for boat trips to Zege monasteries and Blue Nile Falls.",
        image: U("1571003123894-1f0594d2b5d9"),
        lat: 11.5900, lng: 37.3800, starRating: 5, rating: 4.8, reviewCount: 560, priceFromUSD: 240,
        amenities: ["wifi", "pool", "spa", "restaurant", "bar", "breakfast", "airport-transfer", "parking", "view", "garden"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Private Lake Tana beach", "Infinity pool over the water", "Spa with lake views", "Boat dock for monastery trips"],
        tags: ["lake-view", "honeymoon", "family"],
        rooms: [
            { slug: "lake-view-villa", name: "Lake View Villa", description: "Private villa with deck over Lake Tana.", priceUSD: 340, capacity: 2, bedType: "King", sizeSqm: 55, amenities: ["wifi", "breakfast", "view", "fireplace"] },
            { slug: "garden-room", name: "Garden Room", description: "Garden-facing room, walk to pool.", priceUSD: 240, capacity: 2, bedType: "King", sizeSqm: 38, amenities: ["wifi", "breakfast"] },
            { slug: "family-suite", name: "Family Suite", description: "Two-room suite with lake view.", priceUSD: 480, capacity: 4, bedType: "2 Kings", sizeSqm: 75, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── OMO VALLEY ─────────────── */
    {
        slug: "buska-lodge", name: "Buska Lodge", amharic: "ቡስካ ሎጅ",
        destinationSlug: "omo-valley", category: "eco-lodge",
        tagline: "Turmi's safari base",
        description: "The most comfortable base for exploring the Hamer and Karo peoples. Traditional tukul-style rooms with modern bathrooms, and a nightly campfire.",
        image: U("1520250497591-112f2f40a3f4"),
        lat: 4.9667, lng: 36.4833, starRating: 3, rating: 4.3, reviewCount: 180, priceFromUSD: 95,
        amenities: ["restaurant", "bar", "breakfast", "parking", "garden", "fireplace"],
        checkIn: "14:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Tukul-style rooms", "Campfire dinners", "Turmi market access", "Community guides on site"],
        tags: ["safari"],
        rooms: [
            { slug: "tukul-room", name: "Tukul Room", description: "Traditional tukul with private bathroom.", priceUSD: 95, capacity: 2, bedType: "Double", sizeSqm: 20, amenities: ["breakfast"] },
            { slug: "tukul-suite", name: "Tukul Suite", description: "Larger tukul with sitting area.", priceUSD: 145, capacity: 3, bedType: "Double + Single", sizeSqm: 32, amenities: ["breakfast"] },
        ],
    },
    {
        slug: "haile-resort-arba-minch", name: "Haile Resort Arba Minch", amharic: "ሃይሌ ሪዞርት",
        destinationSlug: "omo-valley", category: "resort",
        tagline: "Overlooking Lake Chamo",
        description: "A comfortable resort built by Olympic legend Haile Gebrselassie on the ridge above Arba Minch, with lake views and crocodile-spotting boat trips.",
        image: U("1566073771259-6a8506099945"),
        lat: 6.0333, lng: 37.5500, starRating: 4, rating: 4.5, reviewCount: 320, priceFromUSD: 110,
        amenities: ["wifi", "pool", "restaurant", "bar", "breakfast", "view", "parking", "gym"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Lake Chamo views", "Crocodile-spotting boat trips", "Fresh tilapia dinners", "Olympic-sized pool"],
        tags: ["lake-view", "family"],
        rooms: [
            { slug: "lake-view-double", name: "Lake View Double", description: "Balcony with Lake Chamo view.", priceUSD: 110, capacity: 2, bedType: "Double", sizeSqm: 28, amenities: ["wifi", "breakfast", "view"] },
            { slug: "family-cottage", name: "Family Cottage", description: "Two-bedroom cottage.", priceUSD: 220, capacity: 4, bedType: "2 Doubles", sizeSqm: 58, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── HARAR ─────────────── */
    {
        slug: "rewaud-plaza", name: "Rewaud Plaza Hotel", amharic: "ረዋውድ ፕላዛ",
        destinationSlug: "harar", category: "city-hotel",
        tagline: "Inside the walled city",
        description: "The most atmospheric place to stay in Harar — a restored merchant's house inside the Jugol walls, walking distance to every mosque and gate.",
        image: U("1551882547-ff40c63fe5fa"),
        lat: 9.3114, lng: 42.1187, starRating: 4, rating: 4.6, reviewCount: 240, priceFromUSD: 105,
        amenities: ["wifi", "restaurant", "breakfast", "garden", "view", "concierge"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Inside the UNESCO walled city", "Rooftop with minaret views", "Traditional Harari breakfast", "5 min walk to Fallana Gate"],
        tags: ["unesco-base", "historic"],
        rooms: [
            { slug: "jugol-double", name: "Jugol Double", description: "Double bed, courtyard view.", priceUSD: 105, capacity: 2, bedType: "Double", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
            { slug: "rooftop-suite", name: "Rooftop Suite", description: "Private terrace overlooking the city.", priceUSD: 195, capacity: 2, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── GAMBELA ─────────────── */
    {
        slug: "gambela-riverside", name: "Gambela Riverside Lodge", amharic: "ጋምቤላ ወንዝ ሎጅ",
        destinationSlug: "gambela", category: "eco-lodge",
        tagline: "Overlooking the Baro",
        description: "A small riverside lodge overlooking the Baro, the only quality accommodation for exploring Gambela National Park.",
        image: U("1571003123894-1f0594d2b5d9"),
        lat: 8.2500, lng: 34.5833, starRating: 3, rating: 4.2, reviewCount: 60, priceFromUSD: 80,
        amenities: ["wifi", "restaurant", "bar", "breakfast", "garden", "view"],
        checkIn: "14:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Baro River view", "Boat safari launch point", "Nuer cultural guides", "Fresh river fish"],
        tags: ["safari"],
        rooms: [
            { slug: "river-view-twin", name: "River View Twin", description: "Twin beds, river view.", priceUSD: 80, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["wifi", "breakfast", "view"] },
            { slug: "river-cabin", name: "River Cabin", description: "Private cabin with deck over the river.", priceUSD: 140, capacity: 2, bedType: "Queen", sizeSqm: 32, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── DIRE DAWA ─────────────── */
    {
        slug: "samrat-hotel", name: "Samrat Hotel", amharic: "ሳምራት ሆቴል",
        destinationSlug: "dire-dawa", category: "city-hotel",
        tagline: "Dire Dawa's dependable classic",
        description: "The most established hotel in Dire Dawa, favored by business travelers and the gateway for Harar day trips.",
        image: U("1551882547-ff40c63fe5fa"),
        lat: 9.5933, lng: 41.8667, starRating: 4, rating: 4.3, reviewCount: 140, priceFromUSD: 85,
        amenities: ["wifi", "restaurant", "bar", "gym", "parking", "breakfast", "airport-transfer"],
        checkIn: "14:00", checkOut: "11:00", bookable: true, freeCancellation: true,
        highlights: ["Central Dire Dawa location", "Day trips to Harar", "Pool", "Airport transfer"],
        tags: ["business"],
        rooms: [
            { slug: "standard-double", name: "Standard Double", description: "Double bed, work desk.", priceUSD: 85, capacity: 2, bedType: "Double", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
            { slug: "executive-suite", name: "Executive Suite", description: "Separate living area, city view.", priceUSD: 165, capacity: 3, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "view"] },
        ],
    },

    /* ─────────────── BENISHANGUL ─────────────── */
    {
        slug: "assosa-guesthouse", name: "Assosa Guesthouse", amharic: "አሶሳ የእንግዳ ማረፊያ",
        destinationSlug: "benishangul", category: "guesthouse",
        tagline: "Simple, clean, local",
        description: "The best option in Assosa for exploring the Blue Nile Gorge and Gumuz cultural sites. Simple rooms, local staff, family-style meals.",
        image: U("1520250497591-112f2f40a3f4"),
        lat: 10.0667, lng: 34.5333, starRating: 3, rating: 4.0, reviewCount: 25, priceFromUSD: 55,
        amenities: ["wifi", "restaurant", "breakfast", "parking", "garden"],
        checkIn: "13:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Local family staff", "Home-cooked meals", "Blue Nile Gorge access", "Gumuz cultural guide"],
        tags: [],
        rooms: [
            { slug: "standard-room", name: "Standard Room", description: "Double bed, ensuite.", priceUSD: 55, capacity: 2, bedType: "Double", sizeSqm: 18, amenities: ["wifi", "breakfast"] },
            { slug: "family-room", name: "Family Room", description: "Two double beds.", priceUSD: 90, capacity: 4, bedType: "2 Doubles", sizeSqm: 30, amenities: ["wifi", "breakfast"] },
        ],
    },

    /* ─────────────── SOMALI ─────────────── */
    {
        slug: "ras-hotel-jijiga", name: "Ras Hotel Jijiga", amharic: "ራስ ሆቴል ጅጅጋ",
        destinationSlug: "somali-region", category: "city-hotel",
        tagline: "Gateway to the Ogaden",
        description: "The most comfortable hotel in Jijiga, base for the camel markets and Awash National Park's eastern reaches.",
        image: U("1566073771259-6a8506099945"),
        lat: 9.3500, lng: 42.8000, starRating: 3, rating: 4.1, reviewCount: 70, priceFromUSD: 70,
        amenities: ["wifi", "restaurant", "breakfast", "parking", "airport-transfer"],
        checkIn: "14:00", checkOut: "10:00", bookable: true, freeCancellation: false,
        highlights: ["Camel market access", "Awash park trips", "Local guides", "Airport transfer"],
        tags: [],
        rooms: [
            { slug: "standard-twin", name: "Standard Twin", description: "Two twin beds.", priceUSD: 70, capacity: 2, bedType: "2 Twins", sizeSqm: 20, amenities: ["wifi", "breakfast"] },
            { slug: "suite", name: "Suite", description: "Suite with sitting area.", priceUSD: 130, capacity: 3, bedType: "King + Sofa", sizeSqm: 38, amenities: ["wifi", "breakfast"] },
        ],
    },
];

/* ── Helpers ── */
export const getHotelsByDestination = (slug: string) =>
    hotels.filter((h) => h.destinationSlug === slug);

export const findHotel = (slug: string) =>
    hotels.find((h) => h.slug === slug);

export const hotelCategoryLabel: Record<HotelCategory, string> = {
    luxury: "Luxury", boutique: "Boutique", "eco-lodge": "Eco-lodge",
    "city-hotel": "City hotel", resort: "Resort", guesthouse: "Guesthouse", camp: "Camp",
};

export const amenityLabel: Record<HotelAmenity, string> = {
    wifi: "Wi-Fi", pool: "Pool", spa: "Spa", restaurant: "Restaurant", bar: "Bar",
    gym: "Gym", "airport-transfer": "Airport transfer", concierge: "Concierge",
    laundry: "Laundry", parking: "Parking", "pet-friendly": "Pet friendly",
    "family-rooms": "Family rooms", breakfast: "Breakfast", "room-service": "Room service",
    view: "View", fireplace: "Fireplace", garden: "Garden",
};






// // src/lib/hotels.ts

// export type HotelCategory =
//     | "luxury" | "boutique" | "eco-lodge" | "city-hotel" | "resort" | "guesthouse" | "camp";

// export type HotelAmenity =
//     | "wifi" | "pool" | "spa" | "restaurant" | "bar" | "gym" | "airport-transfer"
//     | "concierge" | "laundry" | "parking" | "pet-friendly" | "family-rooms"
//     | "breakfast" | "room-service" | "view" | "fireplace" | "garden";

// export interface HotelRoom {
//     slug: string;
//     name: string;
//     description: string;
//     priceUSD: number;      // per night
//     capacity: number;      // max guests
//     bedType: string;
//     sizeSqm: number;
//     amenities: HotelAmenity[];
// }

// export interface Hotel {
//     slug: string;
//     name: string;
//     amharic: string;
//     destinationSlug: string;
//     category: HotelCategory;
//     tagline: string;
//     description: string;
//     image: string;
//     gallery?: string[];
//     lat: number;
//     lng: number;
//     starRating: number;    // 3, 4, 5
//     rating: number;        // guest rating 0–5
//     reviewCount: number;
//     priceFromUSD: number;  // cheapest room per night
//     amenities: HotelAmenity[];
//     rooms: HotelRoom[];
//     checkIn: string;       // "14:00"
//     checkOut: string;      // "11:00"
//     highlights: string[];
//     bookable: boolean;     // true for all — matches attraction pattern
//     tags: ("unesco-base" | "mountain-view" | "lake-view" | "historic" | "safari" | "honeymoon" | "family" | "business")[];
// }

// const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

// export const hotels: Hotel[] = [
//     /* ─────────────── ADDIS ABABA ─────────────── */
//     {
//         slug: "sheraton-addis", name: "Sheraton Addis", amharic: "ሸራተን አዲስ",
//         destinationSlug: "addis-ababa", category: "luxury",
//         tagline: "The diplomatic address of Africa",
//         description: "A five-star landmark in the heart of Addis, favored by heads of state and the African Union. Manicured gardens, four restaurants, an outdoor pool, and staff who remember your name.",
//         image: U("1566073771259-6a8506099945"),
//         lat: 9.0204, lng: 38.7532, starRating: 5, rating: 4.8, reviewCount: 1240, priceFromUSD: 340,
//         amenities: ["wifi", "pool", "spa", "restaurant", "bar", "gym", "airport-transfer", "concierge", "laundry", "parking", "breakfast", "room-service"],
//         checkIn: "14:00", checkOut: "12:00", bookable: true,
//         highlights: ["Four restaurants including an Italian and a Japanese", "Olympic-size outdoor pool", "1 km from AU headquarters", "Complimentary Bole airport transfer"],
//         tags: ["business", "family"],
//         rooms: [
//             { slug: "deluxe-king", name: "Deluxe King", description: "Garden view, king bed, marble bath.", priceUSD: 340, capacity: 2, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "room-service"] },
//             { slug: "executive-suite", name: "Executive Suite", description: "Corner suite with separate living room and Club Lounge access.", priceUSD: 620, capacity: 3, bedType: "King + Sofa bed", sizeSqm: 85, amenities: ["wifi", "breakfast", "room-service", "view"] },
//             { slug: "royal-suite", name: "Royal Suite", description: "The suite where visiting presidents stay. Two bedrooms, private dining, butler.", priceUSD: 1850, capacity: 4, bedType: "2 Kings", sizeSqm: 180, amenities: ["wifi", "breakfast", "room-service", "view", "fireplace"] },
//         ],
//     },
//     {
//         slug: "hyatt-regency-addis", name: "Hyatt Regency Addis", amharic: "ሃያት ሪጄንሲ አዲስ",
//         destinationSlug: "addis-ababa", category: "luxury",
//         tagline: "Contemporary luxury beside Meskel Square",
//         description: "A modern tower steps from Meskel Square, with floor-to-ceiling windows over the city and one of the best spas in East Africa.",
//         image: U("1571896349842-33c89424de2d"),
//         lat: 9.0109, lng: 38.7612, starRating: 5, rating: 4.7, reviewCount: 890, priceFromUSD: 290,
//         amenities: ["wifi", "pool", "spa", "restaurant", "bar", "gym", "airport-transfer", "concierge", "parking", "breakfast", "room-service"],
//         checkIn: "15:00", checkOut: "12:00", bookable: true,
//         highlights: ["Meskel Square views", "Rooftop pool", "Full-service spa", "5 minutes from Bole Road"],
//         tags: ["business"],
//         rooms: [
//             { slug: "city-king", name: "City View King", description: "Skyline view, king bed, walk-in rain shower.", priceUSD: 290, capacity: 2, bedType: "King", sizeSqm: 38, amenities: ["wifi", "breakfast", "view"] },
//             { slug: "meskel-suite", name: "Meskel Suite", description: "Corner suite overlooking the square where Timkat and Meskel are celebrated.", priceUSD: 540, capacity: 3, bedType: "King + Sofa", sizeSqm: 72, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },
//     {
//         slug: "capital-hotel-spa", name: "Capital Hotel & Spa", amharic: "ካፒታል ሆቴል",
//         destinationSlug: "addis-ababa", category: "city-hotel",
//         tagline: "Reliable comfort in Bole",
//         description: "A well-run four-star in the diplomatic district of Bole, five minutes from the airport. Popular with business travelers and tour groups.",
//         image: U("1551882547-ff40c63fe5fa"),
//         lat: 8.9969, lng: 38.7857, starRating: 4, rating: 4.5, reviewCount: 640, priceFromUSD: 145,
//         amenities: ["wifi", "restaurant", "bar", "gym", "airport-transfer", "parking", "breakfast", "room-service"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["5 minutes from Bole airport", "Complimentary airport shuttle", "Breakfast buffet", "Business center"],
//         tags: ["business"],
//         rooms: [
//             { slug: "standard-double", name: "Standard Double", description: "Queen bed, work desk, quiet upper floor.", priceUSD: 145, capacity: 2, bedType: "Queen", sizeSqm: 28, amenities: ["wifi", "breakfast"] },
//             { slug: "executive-room", name: "Executive Room", description: "Higher floor, lounge access, airport transfer included.", priceUSD: 210, capacity: 2, bedType: "King", sizeSqm: 36, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── LALIBELA ─────────────── */
//     {
//         slug: "maribela-hotel", name: "Maribela Hotel", amharic: "ማሪቤላ ሆቴል",
//         destinationSlug: "lalibela", category: "boutique",
//         tagline: "Rock-hewn views from every room",
//         description: "A boutique hotel perched above Lalibela with views over the Lasta mountains and the rock-hewn churches. The best base for dawn liturgy.",
//         image: U("1520250497591-112f2f40a3f4"),
//         lat: 12.0321, lng: 39.0430, starRating: 4, rating: 4.7, reviewCount: 420, priceFromUSD: 180,
//         amenities: ["wifi", "restaurant", "bar", "breakfast", "airport-transfer", "view", "garden"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Panoramic Lasta mountain views", "Walking distance to church clusters", "Sunrise breakfast", "Local coffee ceremony daily"],
//         tags: ["unesco-base", "mountain-view", "honeymoon"],
//         rooms: [
//             { slug: "mountain-view-room", name: "Mountain View Room", description: "Balcony overlooking the Lasta mountains.", priceUSD: 180, capacity: 2, bedType: "Queen", sizeSqm: 30, amenities: ["wifi", "breakfast", "view"] },
//             { slug: "church-view-suite", name: "Church View Suite", description: "The room where you see Bete Giyorgis from your bath.", priceUSD: 320, capacity: 2, bedType: "King", sizeSqm: 48, amenities: ["wifi", "breakfast", "view", "fireplace"] },
//         ],
//     },
//     {
//         slug: "tukul-village", name: "Tukul Village Lodge", amharic: "ቱኩል ቪሌጅ",
//         destinationSlug: "lalibela", category: "eco-lodge",
//         tagline: "Sleep inside an Ethiopian tukul",
//         description: "Hand-built traditional tukuls with modern interiors — stone walls, thatched roofs, but hot water and comfortable beds. The most authentic way to stay in Lalibela.",
//         image: U("1571003123894-1f0594d2b5d9"),
//         lat: 12.0340, lng: 39.0461, starRating: 4, rating: 4.6, reviewCount: 310, priceFromUSD: 155,
//         amenities: ["wifi", "restaurant", "bar", "breakfast", "garden", "view"],
//         checkIn: "13:00", checkOut: "10:00", bookable: true,
//         highlights: ["Traditional tukul architecture", "Locally-sourced food", "Sundowner terrace", "Guided church walks included"],
//         tags: ["unesco-base", "historic"],
//         rooms: [
//             { slug: "tukul-standard", name: "Tukul (Standard)", description: "Private tukul with queen bed and ensuite.", priceUSD: 155, capacity: 2, bedType: "Queen", sizeSqm: 25, amenities: ["wifi", "breakfast"] },
//             { slug: "tukul-family", name: "Family Tukul", description: "Two-bedroom tukul with garden.", priceUSD: 260, capacity: 4, bedType: "2 Queens", sizeSqm: 50, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── SIMIEN MOUNTAINS ─────────────── */
//     {
//         slug: "limalimo-lodge", name: "Limalimo Lodge", amharic: "ሊማሊሞ ሎጅ",
//         destinationSlug: "simien-mountains", category: "eco-lodge",
//         tagline: "Where the escarpment meets the sky",
//         description: "Ethiopia's most celebrated eco-lodge — a set of stone-and-glass suites cantilevered over the Simien escarpment. The view from the terrace at sunset is one of the finest in Africa.",
//         image: U("1571896349842-33c89424de2d"),
//         lat: 13.2833, lng: 38.0833, starRating: 5, rating: 4.9, reviewCount: 480, priceFromUSD: 420,
//         amenities: ["wifi", "restaurant", "bar", "fireplace", "view", "garden", "airport-transfer", "parking"],
//         checkIn: "15:00", checkOut: "11:00", bookable: true,
//         highlights: ["Escarpment-edge suites", "Fireplace bar", "Ethiopian and continental cuisine", "Guided gelada walks included"],
//         tags: ["mountain-view", "honeymoon", "safari"],
//         rooms: [
//             { slug: "escarpment-suite", name: "Escarpment Suite", description: "Glass wall overlooking the Simien escarpment.", priceUSD: 420, capacity: 2, bedType: "King", sizeSqm: 45, amenities: ["wifi", "breakfast", "view", "fireplace"] },
//             { slug: "family-cottage", name: "Family Cottage", description: "Two-bedroom cottage with private terrace.", priceUSD: 720, capacity: 4, bedType: "2 Kings", sizeSqm: 85, amenities: ["wifi", "breakfast", "view", "fireplace"] },
//         ],
//     },
//     {
//         slug: "simien-lodge", name: "Simien Lodge", amharic: "ሰሜን ሎጅ",
//         destinationSlug: "simien-mountains", category: "eco-lodge",
//         tagline: "Africa's highest lodge — 3,260m",
//         description: "The highest lodge in Africa, at 3,260m, built in traditional stone with thatched roofs. Basic but comfortable, with stunning Simien views and the highest fireplace in Africa.",
//         image: U("1587061949409-02df41d5e562"),
//         lat: 13.1667, lng: 38.0833, starRating: 3, rating: 4.4, reviewCount: 290, priceFromUSD: 130,
//         amenities: ["restaurant", "bar", "fireplace", "view", "breakfast", "garden"],
//         checkIn: "14:00", checkOut: "10:00", bookable: true,
//         highlights: ["Africa's highest lodge", "Traditional stone architecture", "Highest fireplace in Africa", "Gelada monkeys at dawn"],
//         tags: ["mountain-view", "safari"],
//         rooms: [
//             { slug: "simien-twin", name: "Simien Twin", description: "Twin beds, fireplace, mountain view.", priceUSD: 130, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["breakfast", "view", "fireplace"] },
//             { slug: "simien-double", name: "Simien Double", description: "Double bed, fireplace, mountain view.", priceUSD: 130, capacity: 2, bedType: "Double", sizeSqm: 22, amenities: ["breakfast", "view", "fireplace"] },
//         ],
//     },

//     /* ─────────────── GONDAR ─────────────── */
//     {
//         slug: "goha-hotel", name: "Goha Hotel", amharic: "ጎሃ ሆቴል",
//         destinationSlug: "gondar", category: "city-hotel",
//         tagline: "The view over Gondar",
//         description: "Perched on a hill above Gondar, the Goha offers the best view of the city and the castles of Fasil Ghebbi. A classic Ethiopian-government-era hotel, kept immaculate.",
//         image: U("1566073771259-6a8506099945"),
//         lat: 12.6050, lng: 37.4625, starRating: 4, rating: 4.6, reviewCount: 380, priceFromUSD: 120,
//         amenities: ["wifi", "restaurant", "bar", "breakfast", "parking", "view", "garden"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Panoramic view of Fasil Ghebbi", "Garden terrace restaurant", "5 min drive to the castles", "Timkat viewing from the terrace"],
//         tags: ["historic", "family"],
//         rooms: [
//             { slug: "castle-view-double", name: "Castle View Double", description: "Double bed, direct view of the castles.", priceUSD: 120, capacity: 2, bedType: "Double", sizeSqm: 26, amenities: ["wifi", "breakfast", "view"] },
//             { slug: "garden-suite", name: "Garden Suite", description: "Suite with private garden terrace.", priceUSD: 210, capacity: 3, bedType: "King + Sofa", sizeSqm: 52, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── AXUM ─────────────── */
//     {
//         slug: "sabean-international", name: "Sabean International Hotel", amharic: "ሳበያን ሆቴል",
//         destinationSlug: "axum", category: "city-hotel",
//         tagline: "Comfort beside the stelae",
//         description: "The best full-service hotel in Axum, a short walk from the Northern Stelae Field. Reliable, clean, with the widest breakfast selection in town.",
//         image: U("1551882547-ff40c63fe5fa"),
//         lat: 14.1200, lng: 38.7250, starRating: 4, rating: 4.4, reviewCount: 220, priceFromUSD: 95,
//         amenities: ["wifi", "restaurant", "bar", "gym", "breakfast", "parking", "airport-transfer"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["10 min walk to Northern Stelae", "Largest breakfast in Axum", "Pool", "Free airport shuttle"],
//         tags: ["historic"],
//         rooms: [
//             { slug: "standard-twin", name: "Standard Twin", description: "Two twin beds, quiet side.", priceUSD: 95, capacity: 2, bedType: "2 Twins", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
//             { slug: "executive-king", name: "Executive King", description: "King bed, higher floor, city view.", priceUSD: 145, capacity: 2, bedType: "King", sizeSqm: 32, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── DANAKIL ─────────────── */
//     {
//         slug: "planet-hotel-mekele", name: "Planet Hotel Mekele", amharic: "ፕላኔት ሆቴል መቐለ",
//         destinationSlug: "danakil-depression", category: "city-hotel",
//         tagline: "The Danakil launchpad",
//         description: "The cleanest, most reliable hotel in Mekele — the city where every Danakil expedition begins. Gear storage, early breakfast, and expedition coordination.",
//         image: U("1571896349842-33c89424de2d"),
//         lat: 13.4967, lng: 39.4750, starRating: 4, rating: 4.5, reviewCount: 340, priceFromUSD: 85,
//         amenities: ["wifi", "restaurant", "bar", "breakfast", "parking", "airport-transfer", "laundry"],
//         checkIn: "14:00", checkOut: "10:00", bookable: true,
//         highlights: ["Danakil expedition coordination", "Gear storage lockers", "Early breakfast (5am)", "Mekele airport transfer"],
//         tags: ["safari"],
//         rooms: [
//             { slug: "expedition-twin", name: "Expedition Twin", description: "Twin beds, gear storage, 4am wake-up call.", priceUSD: 85, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["wifi", "breakfast"] },
//             { slug: "comfort-king", name: "Comfort King", description: "King bed, quiet floor, post-expedition soak tub.", priceUSD: 130, capacity: 2, bedType: "King", sizeSqm: 30, amenities: ["wifi", "breakfast"] },
//         ],
//     },

//     /* ─────────────── LAKE TANA ─────────────── */
//     {
//         slug: "kuriftu-resort", name: "Kuriftu Resort & Spa", amharic: "ኩሪፍቱ ሪዞርት",
//         destinationSlug: "blue-nile-falls", category: "resort",
//         tagline: "Lake Tana's waterfront retreat",
//         description: "A lakeside resort with private beach, infinity pool, and a spa built on Lake Tana's edge. Best base for boat trips to Zege monasteries and Blue Nile Falls.",
//         image: U("1571003123894-1f0594d2b5d9"),
//         lat: 11.5900, lng: 37.3800, starRating: 5, rating: 4.8, reviewCount: 560, priceFromUSD: 240,
//         amenities: ["wifi", "pool", "spa", "restaurant", "bar", "breakfast", "airport-transfer", "parking", "view", "garden"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Private Lake Tana beach", "Infinity pool over the water", "Spa with lake views", "Boat dock for monastery trips"],
//         tags: ["lake-view", "honeymoon", "family"],
//         rooms: [
//             { slug: "lake-view-villa", name: "Lake View Villa", description: "Private villa with deck over Lake Tana.", priceUSD: 340, capacity: 2, bedType: "King", sizeSqm: 55, amenities: ["wifi", "breakfast", "view", "fireplace"] },
//             { slug: "garden-room", name: "Garden Room", description: "Garden-facing room, walk to pool.", priceUSD: 240, capacity: 2, bedType: "King", sizeSqm: 38, amenities: ["wifi", "breakfast"] },
//             { slug: "family-suite", name: "Family Suite", description: "Two-room suite with lake view.", priceUSD: 480, capacity: 4, bedType: "2 Kings", sizeSqm: 75, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── OMO VALLEY ─────────────── */
//     {
//         slug: "buska-lodge", name: "Buska Lodge", amharic: "ቡስካ ሎጅ",
//         destinationSlug: "omo-valley", category: "eco-lodge",
//         tagline: "Turmi's safari base",
//         description: "The most comfortable base for exploring the Hamer and Karo peoples. Traditional tukul-style rooms with modern bathrooms, and a nightly campfire.",
//         image: U("1520250497591-112f2f40a3f4"),
//         lat: 4.9667, lng: 36.4833, starRating: 3, rating: 4.3, reviewCount: 180, priceFromUSD: 95,
//         amenities: ["restaurant", "bar", "breakfast", "parking", "garden", "fireplace"],
//         checkIn: "14:00", checkOut: "10:00", bookable: true,
//         highlights: ["Tukul-style rooms", "Campfire dinners", "Turmi market access", "Community guides on site"],
//         tags: ["safari"],
//         rooms: [
//             { slug: "tukul-room", name: "Tukul Room", description: "Traditional tukul with private bathroom.", priceUSD: 95, capacity: 2, bedType: "Double", sizeSqm: 20, amenities: ["breakfast"] },
//             { slug: "tukul-suite", name: "Tukul Suite", description: "Larger tukul with sitting area.", priceUSD: 145, capacity: 3, bedType: "Double + Single", sizeSqm: 32, amenities: ["breakfast"] },
//         ],
//     },
//     {
//         slug: "haile-resort-arba-minch", name: "Haile Resort Arba Minch", amharic: "ሃይሌ ሪዞርት",
//         destinationSlug: "omo-valley", category: "resort",
//         tagline: "Overlooking Lake Chamo",
//         description: "A comfortable resort built by Olympic legend Haile Gebrselassie on the ridge above Arba Minch, with lake views and crocodile-spotting boat trips.",
//         image: U("1566073771259-6a8506099945"),
//         lat: 6.0333, lng: 37.5500, starRating: 4, rating: 4.5, reviewCount: 320, priceFromUSD: 110,
//         amenities: ["wifi", "pool", "restaurant", "bar", "breakfast", "view", "parking", "gym"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Lake Chamo views", "Crocodile-spotting boat trips", "Fresh tilapia dinners", "Olympic-sized pool"],
//         tags: ["lake-view", "family"],
//         rooms: [
//             { slug: "lake-view-double", name: "Lake View Double", description: "Balcony with Lake Chamo view.", priceUSD: 110, capacity: 2, bedType: "Double", sizeSqm: 28, amenities: ["wifi", "breakfast", "view"] },
//             { slug: "family-cottage", name: "Family Cottage", description: "Two-bedroom cottage.", priceUSD: 220, capacity: 4, bedType: "2 Doubles", sizeSqm: 58, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── HARAR ─────────────── */
//     {
//         slug: "rewaud-plaza", name: "Rewaud Plaza Hotel", amharic: "ረዋውድ ፕላዛ",
//         destinationSlug: "harar", category: "city-hotel",
//         tagline: "Inside the walled city",
//         description: "The most atmospheric place to stay in Harar — a restored merchant's house inside the Jugol walls, walking distance to every mosque and gate.",
//         image: U("1551882547-ff40c63fe5fa"),
//         lat: 9.3114, lng: 42.1187, starRating: 4, rating: 4.6, reviewCount: 240, priceFromUSD: 105,
//         amenities: ["wifi", "restaurant", "breakfast", "garden", "view", "concierge"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Inside the UNESCO walled city", "Rooftop with minaret views", "Traditional Harari breakfast", "5 min walk to Fallana Gate"],
//         tags: ["unesco-base", "historic"],
//         rooms: [
//             { slug: "jugol-double", name: "Jugol Double", description: "Double bed, courtyard view.", priceUSD: 105, capacity: 2, bedType: "Double", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
//             { slug: "rooftop-suite", name: "Rooftop Suite", description: "Private terrace overlooking the city.", priceUSD: 195, capacity: 2, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── GAMBELA ─────────────── */
//     {
//         slug: "gambela-riverside", name: "Gambela Riverside Lodge", amharic: "ጋምቤላ ወንዝ ሎጅ",
//         destinationSlug: "gambela", category: "eco-lodge",
//         tagline: "Overlooking the Baro",
//         description: "A small riverside lodge overlooking the Baro, the only quality accommodation for exploring Gambela National Park.",
//         image: U("1571003123894-1f0594d2b5d9"),
//         lat: 8.2500, lng: 34.5833, starRating: 3, rating: 4.2, reviewCount: 60, priceFromUSD: 80,
//         amenities: ["wifi", "restaurant", "bar", "breakfast", "garden", "view"],
//         checkIn: "14:00", checkOut: "10:00", bookable: true,
//         highlights: ["Baro River view", "Boat safari launch point", "Nuer cultural guides", "Fresh river fish"],
//         tags: ["safari"],
//         rooms: [
//             { slug: "river-view-twin", name: "River View Twin", description: "Twin beds, river view.", priceUSD: 80, capacity: 2, bedType: "2 Twins", sizeSqm: 22, amenities: ["wifi", "breakfast", "view"] },
//             { slug: "river-cabin", name: "River Cabin", description: "Private cabin with deck over the river.", priceUSD: 140, capacity: 2, bedType: "Queen", sizeSqm: 32, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── DIRE DAWA ─────────────── */
//     {
//         slug: "samrat-hotel", name: "Samrat Hotel", amharic: "ሳምራት ሆቴል",
//         destinationSlug: "dire-dawa", category: "city-hotel",
//         tagline: "Dire Dawa's dependable classic",
//         description: "The most established hotel in Dire Dawa, favored by business travelers and the gateway for Harar day trips.",
//         image: U("1551882547-ff40c63fe5fa"),
//         lat: 9.5933, lng: 41.8667, starRating: 4, rating: 4.3, reviewCount: 140, priceFromUSD: 85,
//         amenities: ["wifi", "restaurant", "bar", "gym", "parking", "breakfast", "airport-transfer"],
//         checkIn: "14:00", checkOut: "11:00", bookable: true,
//         highlights: ["Central Dire Dawa location", "Day trips to Harar", "Pool", "Airport transfer"],
//         tags: ["business"],
//         rooms: [
//             { slug: "standard-double", name: "Standard Double", description: "Double bed, work desk.", priceUSD: 85, capacity: 2, bedType: "Double", sizeSqm: 24, amenities: ["wifi", "breakfast"] },
//             { slug: "executive-suite", name: "Executive Suite", description: "Separate living area, city view.", priceUSD: 165, capacity: 3, bedType: "King", sizeSqm: 42, amenities: ["wifi", "breakfast", "view"] },
//         ],
//     },

//     /* ─────────────── BENISHANGUL ─────────────── */
//     {
//         slug: "assosa-guesthouse", name: "Assosa Guesthouse", amharic: "አሶሳ የእንግዳ ማረፊያ",
//         destinationSlug: "benishangul", category: "guesthouse",
//         tagline: "Simple, clean, local",
//         description: "The best option in Assosa for exploring the Blue Nile Gorge and Gumuz cultural sites. Simple rooms, local staff, family-style meals.",
//         image: U("1520250497591-112f2f40a3f4"),
//         lat: 10.0667, lng: 34.5333, starRating: 3, rating: 4.0, reviewCount: 25, priceFromUSD: 55,
//         amenities: ["wifi", "restaurant", "breakfast", "parking", "garden"],
//         checkIn: "13:00", checkOut: "10:00", bookable: true,
//         highlights: ["Local family staff", "Home-cooked meals", "Blue Nile Gorge access", "Gumuz cultural guide"],
//         tags: [],
//         rooms: [
//             { slug: "standard-room", name: "Standard Room", description: "Double bed, ensuite.", priceUSD: 55, capacity: 2, bedType: "Double", sizeSqm: 18, amenities: ["wifi", "breakfast"] },
//             { slug: "family-room", name: "Family Room", description: "Two double beds.", priceUSD: 90, capacity: 4, bedType: "2 Doubles", sizeSqm: 30, amenities: ["wifi", "breakfast"] },
//         ],
//     },

//     /* ─────────────── SOMALI ─────────────── */
//     {
//         slug: "ras-hotel-jijiga", name: "Ras Hotel Jijiga", amharic: "ራስ ሆቴል ጅጅጋ",
//         destinationSlug: "somali-region", category: "city-hotel",
//         tagline: "Gateway to the Ogaden",
//         description: "The most comfortable hotel in Jijiga, base for the camel markets and Awash National Park's eastern reaches.",
//         image: U("1566073771259-6a8506099945"),
//         lat: 9.3500, lng: 42.8000, starRating: 3, rating: 4.1, reviewCount: 70, priceFromUSD: 70,
//         amenities: ["wifi", "restaurant", "breakfast", "parking", "airport-transfer"],
//         checkIn: "14:00", checkOut: "10:00", bookable: true,
//         highlights: ["Camel market access", "Awash park trips", "Local guides", "Airport transfer"],
//         tags: [],
//         rooms: [
//             { slug: "standard-twin", name: "Standard Twin", description: "Two twin beds.", priceUSD: 70, capacity: 2, bedType: "2 Twins", sizeSqm: 20, amenities: ["wifi", "breakfast"] },
//             { slug: "suite", name: "Suite", description: "Suite with sitting area.", priceUSD: 130, capacity: 3, bedType: "King + Sofa", sizeSqm: 38, amenities: ["wifi", "breakfast"] },
//         ],
//     },
// ];

// /* ── Helpers ── */
// export const getHotelsByDestination = (slug: string) =>
//     hotels.filter((h) => h.destinationSlug === slug);

// export const findHotel = (slug: string) =>
//     hotels.find((h) => h.slug === slug);

// export const hotelCategoryLabel: Record<HotelCategory, string> = {
//     luxury: "Luxury", boutique: "Boutique", "eco-lodge": "Eco-lodge",
//     "city-hotel": "City hotel", resort: "Resort", guesthouse: "Guesthouse", camp: "Camp",
// };

// export const amenityLabel: Record<HotelAmenity, string> = {
//     wifi: "Wi-Fi", pool: "Pool", spa: "Spa", restaurant: "Restaurant", bar: "Bar",
//     gym: "Gym", "airport-transfer": "Airport transfer", concierge: "Concierge",
//     laundry: "Laundry", parking: "Parking", "pet-friendly": "Pet friendly",
//     "family-rooms": "Family rooms", breakfast: "Breakfast", "room-service": "Room service",
//     view: "View", fireplace: "Fireplace", garden: "Garden",
// };