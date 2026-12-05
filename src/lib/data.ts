// src/lib/data.ts
import simien from "@/assets/simien.jpg";
import lalibela from "@/assets/lalibela.jpg";
import danakil from "@/assets/danakil.jpg";
import timkat from "@/assets/timkat.jpg";
import meskel from "@/assets/meskel.jpg";
import omo from "@/assets/omo.jpg";
import bluenile from "@/assets/bluenile.jpg";
import axum from "@/assets/axum.jpg";
import gondar from "@/assets/gondar.jpg";
import coffee from "@/assets/coffee.jpg";

import { attractions } from "@/lib/attractions";

export const images = { simien, lalibela, danakil, timkat, meskel, omo, bluenile, axum, gondar, coffee };

export type Category = "Historical" | "Religious" | "Nature" | "Adventure" | "Cultural";

export interface Destination {
  slug: string;
  name: string;
  amharic: string;
  region: string;
  category: Category;
  type: "region" | "city";
  tagline: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
  bestTime: string;
  altitude: string;
  highlights: string[];
  nearby: string[];
  rating: number;
  reviews: number;
  unesco?: boolean;
}

export const destinations: Destination[] = [
  {
    slug: "lalibela", name: "Lalibela", amharic: "ላሊበላ", region: "Amhara", category: "Religious", type: "city",
    tagline: "Eleven churches carved downward from living rock",
    description: "Commissioned by King Gebre Mesqel Lalibela in the 12th century as a 'New Jerusalem', these monolithic churches remain an active place of pilgrimage. Bete Giyorgis, cut in the shape of a cross, is among the most extraordinary structures ever made by human hands.",
    image: lalibela, lat: 12.03, lng: 39.04, bestTime: "October – March", altitude: "2,500 m",
    highlights: ["Bete Giyorgis (Church of St. George)", "Bete Medhane Alem — largest monolithic church", "Dawn liturgy with white-robed pilgrims", "Asheten Maryam monastery hike", "Yemrehanna Kristos cave church"],
    nearby: ["Na'akuto La'ab monastery", "Ben Abeba restaurant", "Mount Abuna Yosef"], rating: 4.97, reviews: 1284, unesco: true,
  },
  {
    slug: "simien-mountains", name: "Simien Mountains", amharic: "ሰሜን ተራሮች", region: "Amhara", category: "Nature", type: "region",
    tagline: "The roof of Africa, guarded by geladas",
    description: "A dramatic plateau of jagged peaks and 1,500 m escarpments, home to the endemic gelada, Walia ibex and Ethiopian wolf. Ras Dashen, Ethiopia's highest peak at 4,550 m, crowns the park.",
    image: simien, lat: 13.18, lng: 38.07, bestTime: "September – November", altitude: "3,200 – 4,550 m",
    highlights: ["Gelada herds at Sankaber", "Ras Dashen summit trek", "Imet Gogo viewpoint", "Jinbar waterfall", "Limalimo Lodge stay"],
    nearby: ["Debark town", "Gondar (100 km)", "Chennek camp"], rating: 4.95, reviews: 862, unesco: true,
  },
  {
    slug: "danakil-depression", name: "Danakil Depression", amharic: "ዳናኪል", region: "Afar", category: "Adventure", type: "region",
    tagline: "The hottest place on Earth, painted in sulfur",
    description: "120 m below sea level, the Danakil is an alien world of acid pools, salt flats worked by Afar camel caravans, and Erta Ale — one of the world's few persistent lava lakes.",
    image: danakil, lat: 14.24, lng: 40.3, bestTime: "November – February", altitude: "−125 m",
    highlights: ["Dallol hydrothermal field", "Erta Ale lava lake by night", "Lake Asale salt caravans", "Lake Karum", "Hamed Ela Afar village"],
    nearby: ["Mekele (base city)", "Berhale", "Abala"], rating: 4.9, reviews: 541,
  },
  {
    slug: "gondar", name: "Gondar", amharic: "ጎንደር", region: "Amhara", category: "Historical", type: "city",
    tagline: "The Camelot of Africa",
    description: "Capital of the Ethiopian empire from 1636, Gondar's Royal Enclosure of Fasil Ghebbi holds castles, banquet halls and baths — the stage for the country's most joyful Timkat celebration.",
    image: gondar, lat: 12.6, lng: 37.47, bestTime: "October – January", altitude: "2,133 m",
    highlights: ["Fasil Ghebbi royal enclosure", "Debre Berhan Selassie angel ceiling", "Fasilides' Bath at Timkat", "Kuskuam palace", "Old Gondar markets"],
    nearby: ["Simien Mountains", "Lake Tana", "Wolleka village"], rating: 4.88, reviews: 733, unesco: true,
  },
  {
    slug: "axum", name: "Axum", amharic: "አክሱም", region: "Tigray", category: "Historical", type: "city",
    tagline: "Seat of an ancient empire and the Ark of the Covenant",
    description: "Axum ruled trade between Rome and India two millennia ago. Its towering granite stelae, royal tombs and the Church of Our Lady Mary of Zion — believed to hold the Ark — make it one of Africa's most sacred cities.",
    image: axum, lat: 14.12, lng: 38.72, bestTime: "October – March", altitude: "2,131 m",
    highlights: ["Northern Stelae Field", "Church of St. Mary of Zion", "Queen of Sheba's palace ruins", "Ezana inscription stone", "Hidar Tsion festival (Nov 30)"],
    nearby: ["Yeha temple", "Debre Damo monastery", "Adwa"], rating: 4.86, reviews: 492, unesco: true,
  },
  {
    slug: "omo-valley", name: "Omo Valley", amharic: "ኦሞ ሸለቆ", region: "South Ethiopia", category: "Cultural", type: "region",
    tagline: "Living cultures along an ancient river",
    description: "The Lower Omo is home to the Hamer, Mursi, Karo and Dassanech peoples. Travel here is slow, respectful and guided by local communities — markets, bull-jumping ceremonies and riverside villages.",
    image: omo, lat: 5.4, lng: 36.2, bestTime: "June – September, December – February", altitude: "400 – 1,200 m",
    highlights: ["Turmi Monday market", "Hamer bull-jumping (by invitation)", "Karo village on the Omo bend", "Mago National Park", "Jinka museum"],
    nearby: ["Arba Minch", "Konso cultural landscape", "Lake Chamo"], rating: 4.84, reviews: 398, unesco: true,
  },
  {
    slug: "blue-nile-falls", name: "Lake Tana & Blue Nile Falls", amharic: "ጣና ሐይቅ", region: "Amhara", category: "Nature", type: "region",
    tagline: "Island monasteries and the source of the Blue Nile",
    description: "Ethiopia's largest lake shelters 14th-century island monasteries filled with painted manuscripts. Downstream, the Blue Nile plunges 45 m at Tis Abay — 'smoking water'.",
    image: bluenile, lat: 11.6, lng: 37.39, bestTime: "August – December", altitude: "1,788 m",
    highlights: ["Ura Kidane Mehret monastery", "Tis Abay falls", "Boat to Zege Peninsula", "Bahir Dar lakeside promenade", "Hippos at the Nile outlet"],
    nearby: ["Bahir Dar", "Gondar", "Kuriftu Resort"], rating: 4.8, reviews: 655,
  },
  {
    slug: "addis-ababa", name: "Addis Ababa", amharic: "አዲስ አበባ", region: "Addis Ababa", category: "Cultural", type: "city",
    tagline: "The diplomatic capital of Africa",
    description: "Home of the African Union, Lucy (Dinknesh) and the world's finest coffee culture. Addis is your gateway — elegant hotels, jazz clubs, Merkato market and Entoto's eucalyptus hills.",
    image: coffee, lat: 9.03, lng: 38.74, bestTime: "All year", altitude: "2,355 m",
    highlights: ["National Museum — Lucy", "Unity Park & the Palace", "Entoto Park", "Merkato, Africa's largest open market", "Traditional coffee ceremony"],
    nearby: ["Bole International Airport", "Debre Libanos", "Wenchi crater lake"], rating: 4.75, reviews: 1890,
  },
  {
    slug: "harar", name: "Harar Jugol", amharic: "ሐረር", region: "Harari", category: "Cultural", type: "city",
    tagline: "The fourth holiest city of Islam, walled and ancient",
    description: "A UNESCO-listed walled city of 82 mosques, 102 shrines and 5 gates. Hyenas are fed by hand at dusk beyond the walls; the old town's alleyways hold centuries of trade, coffee and poetry. Arthur Rimbaud lived here.",
    image: coffee, lat: 9.3117, lng: 42.1181, bestTime: "October – March", altitude: "1,885 m",
    highlights: ["Jugol walled city (UNESCO)", "Hyena feeding at Fallana Gate", "Rimbaud House", "Arthur Rimbaud Cultural Centre", "Harari coffee ceremony", "Emir Abdullahi's tomb"],
    nearby: ["Dire Dawa", "Harar Brewery", "Konso (further south)"], rating: 4.82, reviews: 412, unesco: true,
  },
  {
    slug: "gambela", name: "Gambela National Park", amharic: "ጋምቤላ", region: "Gambela", category: "Nature", type: "region",
    tagline: "Ethiopia's riverine wilderness — Nile lechwe and Nuer culture",
    description: "A vast wetland park where the Baro and Akobo rivers braid across savannah. Home to Nile lechwe, white-eared kob and the Nuer and Anuak peoples. Ethiopia's least-visited park — the definition of off the beaten path.",
    image: omo, lat: 8.25, lng: 34.58, bestTime: "November – March", altitude: "450 – 600 m",
    highlights: ["Nile lechwe herds", "Baro River boat safari", "Nuer village visits", "Birding (400+ species)", "Anuak fishing villages"],
    nearby: ["Gambela town", "Baro River", "Akobo (South Sudan border)"], rating: 4.71, reviews: 87,
  },
  {
    slug: "benishangul", name: "Benishangul-Gumuz", amharic: "ቤንሻንጉል ጉሙዝ", region: "Benishangul-Gumuz", category: "Adventure", type: "region",
    tagline: "The Blue Nile gorge and Ethiopia's wild west",
    description: "A frontier region of granite outcrops, the Blue Nile's deepest gorge and the recently-reopened Grand Ethiopian Renaissance Dam viewpoint. Rare wildlife, remote Gumuz villages and extraordinary river scenery.",
    image: bluenile, lat: 10.5, lng: 34.85, bestTime: "November – February", altitude: "580 – 2,700 m",
    highlights: ["Blue Nile Gorge overlook", "GERD visitor centre (opening 2027)", "Gumuz cultural encounters", "Benishangul hills trekking", "Blue Nile rafting (expert only)"],
    nearby: ["Assosa", "Blue Nile Falls (downstream)", "Addis Ababa (road)"], rating: 4.65, reviews: 54,
  },
  {
    slug: "dire-dawa", name: "Dire Dawa", amharic: "ድሬ ዳዋ", region: "Dire Dawa", category: "Cultural", type: "city",
    tagline: "Where the railway meets the desert",
    description: "Ethiopia's second city, born in 1902 when the French-built Addis–Djibouti railway chose this spot. A blend of Harari, Oromo, Somali and French colonial influences; famous for its market, its heat and its proximity to Harar.",
    image: coffee, lat: 9.6, lng: 41.8667, bestTime: "October – March", altitude: "1,260 m",
    highlights: ["Keat Bare market", "Old railway station", "Kefira district", "Camel market (Sunday)", "Day trip to Harar"],
    nearby: ["Harar (54 km)", "Awash National Park", "Dengego hills"], rating: 4.6, reviews: 198,
  },
  {
    slug: "somali-region", name: "Somali Region — Jijiga & Awash", amharic: "ሶማሌ", region: "Somali", category: "Adventure", type: "region",
    tagline: "Desert plains, camel markets and Awash wildlife",
    description: "Ethiopia's vast eastern lowlands. Jijiga is the gateway to camel markets and Ogaden landscapes; southward, Awash National Park shelters the endemic beisa oryx and Soemmerring's gazelle beneath Fantale's volcanic cone.",
    image: danakil, lat: 9.35, lng: 42.8, bestTime: "November – February", altitude: "400 – 1,600 m",
    highlights: ["Jijiga camel market", "Awash National Park", "Fantale volcano", "Awash Falls", "Beisa oryx and Soemmerring's gazelle"],
    nearby: ["Harar (207 km)", "Dire Dawa", "Awash town"], rating: 4.58, reviews: 63,
  },
];

export interface ItineraryDay { day: number; title: string; location: string; detail: string; stay: string }
export interface Tour {
  slug: string; name: string; summary: string; image: string; days: number; priceUSD: number;
  difficulty: "Easy" | "Moderate" | "Challenging"; type: string; groupMax: number; rating: number; reviews: number;
  stops: string[]; itinerary: ItineraryDay[]; inclusions: string[]; exclusions: string[]; departures: string[]; badge?: string;
}

export const tours: Tour[] = [
  {
    slug: "historic-north-circuit", name: "The Historic North Circuit", badge: "Signature",
    summary: "Axum, Lalibela, Gondar and Lake Tana — three thousand years of empire in twelve unhurried days, with private flights between the highlands.",
    image: lalibela, days: 12, priceUSD: 6850, difficulty: "Easy", type: "Cultural & Heritage", groupMax: 8, rating: 4.98, reviews: 214,
    stops: ["addis-ababa", "axum", "lalibela", "gondar", "blue-nile-falls"],
    itinerary: [
      { day: 1, title: "Arrival in the New Flower", location: "Addis Ababa", detail: "VIP meet at Bole, private transfer, evening coffee ceremony and welcome dinner at a traditional cultural restaurant.", stay: "Sheraton Addis — Royal Suite" },
      { day: 2, title: "Lucy and the Lion City", location: "Addis Ababa", detail: "National Museum, Unity Park, Holy Trinity Cathedral and sunset at Entoto.", stay: "Sheraton Addis" },
      { day: 3, title: "Fly to Axum", location: "Axum", detail: "Morning flight north. Stelae fields, royal tombs and St. Mary of Zion.", stay: "Sabean International" },
      { day: 4, title: "Yeha & Debre Damo", location: "Axum", detail: "Pre-Axumite temple of Yeha and the cliff-top monastery reached by rope.", stay: "Sabean International" },
      { day: 5, title: "Into the New Jerusalem", location: "Lalibela", detail: "Flight to Lalibela; afternoon in the northern church cluster.", stay: "Maribela Hotel" },
      { day: 6, title: "Bete Giyorgis at dawn", location: "Lalibela", detail: "Private dawn liturgy, southern cluster and dinner at Ben Abeba.", stay: "Maribela Hotel" },
      { day: 7, title: "Asheten Maryam by mule", location: "Lalibela", detail: "Morning ride to the 3,150 m monastery; afternoon at leisure.", stay: "Maribela Hotel" },
      { day: 8, title: "Royal Gondar", location: "Gondar", detail: "Fly to Gondar. Fasil Ghebbi castles and Debre Berhan Selassie.", stay: "Goha Hotel" },
      { day: 9, title: "Gelada day in the Simien", location: "Simien Mountains", detail: "Drive to Sankaber; walk among gelada herds at the escarpment edge.", stay: "Limalimo Lodge" },
      { day: 10, title: "Bahir Dar by the lake", location: "Lake Tana", detail: "Drive to Bahir Dar along the lakeshore.", stay: "Kuriftu Resort & Spa" },
      { day: 11, title: "Monasteries & Tis Abay", location: "Lake Tana", detail: "Private boat to Zege monasteries; afternoon at Blue Nile Falls.", stay: "Kuriftu Resort & Spa" },
      { day: 12, title: "Farewell", location: "Addis Ababa", detail: "Flight to Addis, farewell lunch and departure assistance.", stay: "—" },
    ],
    inclusions: ["All domestic flights (Ethiopian Airlines)", "Private 4×4 with driver", "Expert English-speaking historian guide", "All entrance fees & church donations", "Luxury accommodation, full board", "Airport VIP fast-track"],
    exclusions: ["International flights", "Ethiopian e-visa (USD 82)", "Travel insurance", "Gratuities"],
    departures: ["2027-01-15", "2027-02-10", "2027-03-05", "2027-10-12", "2027-11-08"],
  },
  {
    slug: "timkat-gondar-festival", name: "Timkat in Gondar", badge: "Festival",
    summary: "Witness Ethiopian Epiphany at Fasilides' Bath — the tabot processions, the night vigil and the joyful plunge — with reserved viewing access.",
    image: timkat, days: 7, priceUSD: 4200, difficulty: "Easy", type: "Festival", groupMax: 10, rating: 4.96, reviews: 128,
    stops: ["addis-ababa", "gondar", "simien-mountains", "blue-nile-falls"],
    itinerary: [
      { day: 1, title: "Arrive Addis", location: "Addis Ababa", detail: "Welcome dinner and festival briefing.", stay: "Hyatt Regency" },
      { day: 2, title: "Fly to Gondar", location: "Gondar", detail: "Castle tour and preparation of the tabots.", stay: "Goha Hotel" },
      { day: 3, title: "Ketera — Timkat Eve", location: "Gondar", detail: "Procession of the tabots to Fasilides' Bath; all-night vigil.", stay: "Goha Hotel" },
      { day: 4, title: "Timkat Day", location: "Gondar", detail: "Blessing of the waters and celebration from reserved seating.", stay: "Goha Hotel" },
      { day: 5, title: "Simien escape", location: "Simien Mountains", detail: "Geladas and escarpment walks.", stay: "Limalimo Lodge" },
      { day: 6, title: "Lake Tana", location: "Bahir Dar", detail: "Island monasteries by private boat.", stay: "Kuriftu Resort" },
      { day: 7, title: "Departure", location: "Addis Ababa", detail: "Return flight and departure.", stay: "—" },
    ],
    inclusions: ["Reserved Timkat viewing", "Domestic flights", "Private guide", "Luxury lodges, full board"],
    exclusions: ["International flights", "Visa", "Insurance"],
    departures: ["2027-01-16"],
  },
  {
    slug: "danakil-fire-and-salt", name: "Danakil: Fire & Salt Expedition",
    summary: "Camp beneath the stars at Erta Ale's crater rim and walk the neon terraces of Dallol with an expedition-grade support team.",
    image: danakil, days: 5, priceUSD: 3450, difficulty: "Challenging", type: "Adventure", groupMax: 6, rating: 4.91, reviews: 96,
    stops: ["addis-ababa", "danakil-depression"],
    itinerary: [
      { day: 1, title: "Fly to Mekele", location: "Mekele", detail: "Briefing and gear check.", stay: "Planet Hotel" },
      { day: 2, title: "Descend to Hamed Ela", location: "Danakil", detail: "Salt caravans at Lake Asale at sunset.", stay: "Expedition camp" },
      { day: 3, title: "Dallol", location: "Danakil", detail: "Sulfur springs at dawn, Lake Karum.", stay: "Expedition camp" },
      { day: 4, title: "Erta Ale", location: "Danakil", detail: "Night trek to the lava lake rim.", stay: "Crater-rim camp" },
      { day: 5, title: "Return", location: "Addis Ababa", detail: "Return to Mekele and fly to Addis.", stay: "—" },
    ],
    inclusions: ["Afar police escort & permits", "4×4 convoy", "Camp chef", "Mekele flights"],
    exclusions: ["Visa", "Insurance", "Personal gear"],
    departures: ["2026-12-14", "2027-01-08", "2027-02-02"],
  },
  {
    slug: "simien-summit-trek", name: "Simien & Ras Dashen Summit",
    summary: "An eight-day high-altitude traverse to Ethiopia's highest peak, with scouts, mules and lodge-grade camps.",
    image: simien, days: 8, priceUSD: 3980, difficulty: "Challenging", type: "Trekking", groupMax: 8, rating: 4.93, reviews: 77,
    stops: ["gondar", "simien-mountains"],
    itinerary: [
      { day: 1, title: "Gondar", location: "Gondar", detail: "Arrival and castle tour.", stay: "Goha Hotel" },
      { day: 2, title: "Sankaber", location: "Simien", detail: "Trek begins along the escarpment.", stay: "Camp" },
      { day: 3, title: "Geech", location: "Simien", detail: "Jinbar falls and gelada meadows.", stay: "Camp" },
      { day: 4, title: "Imet Gogo", location: "Simien", detail: "Iconic viewpoint walk.", stay: "Camp" },
      { day: 5, title: "Chennek", location: "Simien", detail: "Walia ibex territory.", stay: "Camp" },
      { day: 6, title: "Ambiko", location: "Simien", detail: "Descent to the base of Ras Dashen.", stay: "Camp" },
      { day: 7, title: "Summit day", location: "Ras Dashen", detail: "4,550 m summit and return.", stay: "Camp" },
      { day: 8, title: "Return", location: "Gondar", detail: "Drive back and farewell.", stay: "—" },
    ],
    inclusions: ["Park fees & scouts", "Mules and cook", "Camping gear"],
    exclusions: ["Flights", "Visa", "Insurance"],
    departures: ["2027-10-05", "2027-11-02"],
  },
  {
    slug: "omo-cultures-journey", name: "Omo Valley Cultures Journey",
    summary: "Ten days through Konso, Turmi and Jinka with community-led visits, markets and riverside camps.",
    image: omo, days: 10, priceUSD: 5200, difficulty: "Moderate", type: "Cultural", groupMax: 8, rating: 4.87, reviews: 103,
    stops: ["addis-ababa", "omo-valley"],
    itinerary: [
      { day: 1, title: "Arba Minch", location: "Arba Minch", detail: "Fly south; Lake Chamo crocodiles.", stay: "Haile Resort" },
      { day: 2, title: "Konso", location: "Konso", detail: "Terraced villages and waka statues.", stay: "Kanta Lodge" },
      { day: 3, title: "Turmi", location: "Omo Valley", detail: "Hamer villages.", stay: "Buska Lodge" },
      { day: 4, title: "Turmi market", location: "Omo Valley", detail: "Monday market.", stay: "Buska Lodge" },
      { day: 5, title: "Karo", location: "Omo Valley", detail: "Korcho village on the river bend.", stay: "Lalo Camp" },
      { day: 6, title: "Dassanech", location: "Omorate", detail: "Cross the Omo by dugout.", stay: "Buska Lodge" },
      { day: 7, title: "Jinka", location: "Jinka", detail: "South Omo museum.", stay: "Eco Omo Lodge" },
      { day: 8, title: "Mago", location: "Mago NP", detail: "Mursi community visit.", stay: "Eco Omo Lodge" },
      { day: 9, title: "Arba Minch", location: "Arba Minch", detail: "Return drive.", stay: "Haile Resort" },
      { day: 10, title: "Fly home", location: "Addis Ababa", detail: "Departure.", stay: "—" },
    ],
    inclusions: ["Community fees", "Local guides", "4×4", "Lodges"],
    exclusions: ["Visa", "Insurance", "Photography fees"],
    departures: ["2027-01-20", "2027-07-10", "2027-12-01"],
  },
  {
    slug: "meskel-addis-weekend", name: "Meskel in Addis Ababa", badge: "Festival",
    summary: "Four days in the capital for the Demera bonfire at Meskel Square, private cultural dinners and Entoto at dawn.",
    image: meskel, days: 4, priceUSD: 2150, difficulty: "Easy", type: "Festival", groupMax: 12, rating: 4.89, reviews: 61,
    stops: ["addis-ababa"],
    itinerary: [
      { day: 1, title: "Arrival", location: "Addis Ababa", detail: "Welcome and coffee ceremony.", stay: "Hyatt Regency" },
      { day: 2, title: "Demera", location: "Meskel Square", detail: "The great bonfire from VIP stands.", stay: "Hyatt Regency" },
      { day: 3, title: "Meskel Day", location: "Addis Ababa", detail: "Family celebrations and Merkato.", stay: "Hyatt Regency" },
      { day: 4, title: "Departure", location: "Addis Ababa", detail: "Entoto sunrise and departure.", stay: "—" },
    ],
    inclusions: ["VIP stand access", "Private guide", "5-star hotel"],
    exclusions: ["Flights", "Visa"],
    departures: ["2027-09-25"],
  },
];

export interface EventItem {
  slug: string; name: string; amharic: string; date: string; dateLabel: string; location: string;
  destination: string; image: string; description: string; tour?: string; kind: string;
}

export const events: EventItem[] = [
  { slug: "genna", name: "Genna — Ethiopian Christmas", amharic: "ገና", date: "2027-01-07", dateLabel: "7 January", location: "Lalibela", destination: "lalibela", image: lalibela, kind: "Religious", description: "Thousands of pilgrims gather in Lalibela for an all-night chant by priests on the rim of Bete Maryam — one of Christendom's most moving sights." },
  { slug: "timkat", name: "Timkat — Epiphany", amharic: "ጥምቀት", date: "2027-01-19", dateLabel: "19–20 January", location: "Gondar & Addis Ababa", destination: "gondar", image: timkat, tour: "timkat-gondar-festival", kind: "UNESCO Heritage", description: "Tabots wrapped in brocade are carried to water under jewel-coloured umbrellas. In Gondar, the faithful leap into Fasilides' Bath." },
  { slug: "adwa", name: "Adwa Victory Day", amharic: "የዓድዋ ድል", date: "2027-03-02", dateLabel: "2 March", location: "Adwa & Addis Ababa", destination: "axum", image: axum, kind: "National", description: "Commemorating the 1896 victory that kept Ethiopia free from colonisation — a source of pride across Africa." },
  { slug: "ashenda", name: "Ashenda — Girls' Festival", amharic: "አሸንዳ", date: "2027-08-22", dateLabel: "22–24 August", location: "Mekele & Lalibela", destination: "lalibela", image: lalibela, kind: "Cultural", description: "Young women in embroidered dresses sing and dance through the streets wearing skirts of ashenda grass." },
  { slug: "enkutatash", name: "Enkutatash — New Year", amharic: "እንቁጣጣሽ", date: "2027-09-11", dateLabel: "11 September", location: "Nationwide", destination: "addis-ababa", image: coffee, kind: "National", description: "The Ethiopian New Year arrives as the rains end and yellow adey abeba daisies cover the highlands." },
  { slug: "meskel", name: "Meskel — Finding of the True Cross", amharic: "መስቀል", date: "2027-09-27", dateLabel: "27 September", location: "Meskel Square, Addis Ababa", destination: "addis-ababa", image: meskel, tour: "meskel-addis-weekend", kind: "UNESCO Heritage", description: "On the eve of Meskel, a towering Demera is set alight before hundreds of thousands holding candles." },
  { slug: "irreechaa", name: "Irreechaa — Oromo Thanksgiving", amharic: "ኢሬቻ", date: "2027-10-03", dateLabel: "Early October", location: "Bishoftu, Lake Hora", destination: "addis-ababa", image: bluenile, kind: "Cultural", description: "Millions gather at Lake Hora carrying fresh grass and flowers to give thanks for the end of the rainy season." },
  { slug: "fichee", name: "Fichee-Chambalaalla", amharic: "ፊቼ ጫምባላላ", date: "2027-04-15", dateLabel: "Spring (Sidama calendar)", location: "Hawassa", destination: "omo-valley", image: omo, kind: "UNESCO Heritage", description: "The Sidama New Year, a UNESCO-listed celebration of reconciliation, porridge feasts and dancing." },
];

export const testimonials: Array<{
  id: string;
  name: string;
  from: string;
  text: string;
  trip: string;
}> = [
    {
      id: "t-harrington",
      name: "Lord & Lady Harrington",
      from: "London",
      text: "Watching Genna from the rim of Bete Maryam, with Chilimo's historian whispering the meaning of each chant — the most profound night of our travelling lives.",
      trip: "Historic North Circuit",
    },
    {
      id: "t-okafor",
      name: "Amara Okafor",
      from: "Lagos",
      text: "Flawless. Private flights, the Limalimo suite, and a team that anticipated everything before we asked.",
      trip: "Timkat in Gondar",
    },
    {
      id: "t-mori",
      name: "Kenji & Hana Mori",
      from: "Tokyo",
      text: "Erta Ale at night is beyond words. Expedition-grade safety with genuine warmth.",
      trip: "Danakil Expedition",
    },
  ];

export const findDestination = (slug: string) => destinations.find((d) => d.slug === slug);
export const findTour = (slug: string) => tours.find((t) => t.slug === slug);
export const ETB_PER_USD = 128;
export const formatPrice = (usd: number, currency: "USD" | "ETB" = "USD") =>
  currency === "USD" ? `$${usd.toLocaleString("en-US")}` : `ETB ${(usd * ETB_PER_USD).toLocaleString("en-US")}`;

/* ─── Attraction helpers ─── */
export const getDestinationAttractions = (slug: string) =>
  attractions.filter((a) => a.destinationSlug === slug);






// import simien from "@/assets/simien.jpg";
// import lalibela from "@/assets/lalibela.jpg";
// import danakil from "@/assets/danakil.jpg";
// import timkat from "@/assets/timkat.jpg";
// import meskel from "@/assets/meskel.jpg";
// import omo from "@/assets/omo.jpg";
// import bluenile from "@/assets/bluenile.jpg";
// import axum from "@/assets/axum.jpg";
// import gondar from "@/assets/gondar.jpg";
// import coffee from "@/assets/coffee.jpg";

// export const images = { simien, lalibela, danakil, timkat, meskel, omo, bluenile, axum, gondar, coffee };

// export type Category = "Historical" | "Religious" | "Nature" | "Adventure" | "Cultural";

// export interface Destination {
//   slug: string;
//   name: string;
//   amharic: string;
//   region: string;
//   category: Category;
//   tagline: string;
//   description: string;
//   image: string;
//   lat: number;
//   lng: number;
//   bestTime: string;
//   altitude: string;
//   highlights: string[];
//   nearby: string[];
//   rating: number;
//   reviews: number;
//   unesco?: boolean;
// }

// export const destinations: Destination[] = [
//   {
//     slug: "lalibela", name: "Lalibela", amharic: "ላሊበላ", region: "Amhara", category: "Religious",
//     tagline: "Eleven churches carved downward from living rock",
//     description: "Commissioned by King Gebre Mesqel Lalibela in the 12th century as a 'New Jerusalem', these monolithic churches remain an active place of pilgrimage. Bete Giyorgis, cut in the shape of a cross, is among the most extraordinary structures ever made by human hands.",
//     image: lalibela, lat: 12.03, lng: 39.04, bestTime: "October – March", altitude: "2,500 m",
//     highlights: ["Bete Giyorgis (Church of St. George)", "Bete Medhane Alem — largest monolithic church", "Dawn liturgy with white-robed pilgrims", "Asheten Maryam monastery hike", "Yemrehanna Kristos cave church"],
//     nearby: ["Na'akuto La'ab monastery", "Ben Abeba restaurant", "Mount Abuna Yosef"], rating: 4.97, reviews: 1284, unesco: true,
//   },
//   {
//     slug: "simien-mountains", name: "Simien Mountains", amharic: "ሰሜን ተራሮች", region: "Amhara", category: "Nature",
//     tagline: "The roof of Africa, guarded by geladas",
//     description: "A dramatic plateau of jagged peaks and 1,500 m escarpments, home to the endemic gelada, Walia ibex and Ethiopian wolf. Ras Dashen, Ethiopia's highest peak at 4,550 m, crowns the park.",
//     image: simien, lat: 13.18, lng: 38.07, bestTime: "September – November", altitude: "3,200 – 4,550 m",
//     highlights: ["Gelada herds at Sankaber", "Ras Dashen summit trek", "Imet Gogo viewpoint", "Jinbar waterfall", "Limalimo Lodge stay"],
//     nearby: ["Debark town", "Gondar (100 km)", "Chennek camp"], rating: 4.95, reviews: 862, unesco: true,
//   },
//   {
//     slug: "danakil-depression", name: "Danakil Depression", amharic: "ዳናኪል", region: "Afar", category: "Adventure",
//     tagline: "The hottest place on Earth, painted in sulfur",
//     description: "120 m below sea level, the Danakil is an alien world of acid pools, salt flats worked by Afar camel caravans, and Erta Ale — one of the world's few persistent lava lakes.",
//     image: danakil, lat: 14.24, lng: 40.3, bestTime: "November – February", altitude: "−125 m",
//     highlights: ["Dallol hydrothermal field", "Erta Ale lava lake by night", "Lake Asale salt caravans", "Lake Karum", "Hamed Ela Afar village"],
//     nearby: ["Mekele (base city)", "Berhale", "Abala"], rating: 4.9, reviews: 541,
//   },
//   {
//     slug: "gondar", name: "Gondar", amharic: "ጎንደር", region: "Amhara", category: "Historical",
//     tagline: "The Camelot of Africa",
//     description: "Capital of the Ethiopian empire from 1636, Gondar's Royal Enclosure of Fasil Ghebbi holds castles, banquet halls and baths — the stage for the country's most joyful Timkat celebration.",
//     image: gondar, lat: 12.6, lng: 37.47, bestTime: "October – January", altitude: "2,133 m",
//     highlights: ["Fasil Ghebbi royal enclosure", "Debre Berhan Selassie angel ceiling", "Fasilides' Bath at Timkat", "Kuskuam palace", "Old Gondar markets"],
//     nearby: ["Simien Mountains", "Lake Tana", "Wolleka village"], rating: 4.88, reviews: 733, unesco: true,
//   },
//   {
//     slug: "axum", name: "Axum", amharic: "አክሱም", region: "Tigray", category: "Historical",
//     tagline: "Seat of an ancient empire and the Ark of the Covenant",
//     description: "Axum ruled trade between Rome and India two millennia ago. Its towering granite stelae, royal tombs and the Church of Our Lady Mary of Zion — believed to hold the Ark — make it one of Africa's most sacred cities.",
//     image: axum, lat: 14.12, lng: 38.72, bestTime: "October – March", altitude: "2,131 m",
//     highlights: ["Northern Stelae Field", "Church of St. Mary of Zion", "Queen of Sheba's palace ruins", "Ezana inscription stone", "Hidar Tsion festival (Nov 30)"],
//     nearby: ["Yeha temple", "Debre Damo monastery", "Adwa"], rating: 4.86, reviews: 492, unesco: true,
//   },
//   {
//     slug: "omo-valley", name: "Omo Valley", amharic: "ኦሞ ሸለቆ", region: "South Ethiopia", category: "Cultural",
//     tagline: "Living cultures along an ancient river",
//     description: "The Lower Omo is home to the Hamer, Mursi, Karo and Dassanech peoples. Travel here is slow, respectful and guided by local communities — markets, bull-jumping ceremonies and riverside villages.",
//     image: omo, lat: 5.4, lng: 36.2, bestTime: "June – September, December – February", altitude: "400 – 1,200 m",
//     highlights: ["Turmi Monday market", "Hamer bull-jumping (by invitation)", "Karo village on the Omo bend", "Mago National Park", "Jinka museum"],
//     nearby: ["Arba Minch", "Konso cultural landscape", "Lake Chamo"], rating: 4.84, reviews: 398, unesco: true,
//   },
//   {
//     slug: "blue-nile-falls", name: "Lake Tana & Blue Nile Falls", amharic: "ጣና ሐይቅ", region: "Amhara", category: "Nature",
//     tagline: "Island monasteries and the source of the Blue Nile",
//     description: "Ethiopia's largest lake shelters 14th-century island monasteries filled with painted manuscripts. Downstream, the Blue Nile plunges 45 m at Tis Abay — 'smoking water'.",
//     image: bluenile, lat: 11.6, lng: 37.39, bestTime: "August – December", altitude: "1,788 m",
//     highlights: ["Ura Kidane Mehret monastery", "Tis Abay falls", "Boat to Zege Peninsula", "Bahir Dar lakeside promenade", "Hippos at the Nile outlet"],
//     nearby: ["Bahir Dar", "Gondar", "Kuriftu Resort"], rating: 4.8, reviews: 655,
//   },
//   {
//     slug: "addis-ababa", name: "Addis Ababa", amharic: "አዲስ አበባ", region: "Addis Ababa", category: "Cultural",
//     tagline: "The diplomatic capital of Africa",
//     description: "Home of the African Union, Lucy (Dinknesh) and the world's finest coffee culture. Addis is your gateway — elegant hotels, jazz clubs, Merkato market and Entoto's eucalyptus hills.",
//     image: coffee, lat: 9.03, lng: 38.74, bestTime: "All year", altitude: "2,355 m",
//     highlights: ["National Museum — Lucy", "Unity Park & the Palace", "Entoto Park", "Merkato, Africa's largest open market", "Traditional coffee ceremony"],
//     nearby: ["Bole International Airport", "Debre Libanos", "Wenchi crater lake"], rating: 4.75, reviews: 1890,
//   },

//   {
//     slug: "harar", name: "Harar Jugol", amharic: "ሐረር", region: "Harari", category: "Cultural",
//     tagline: "The fourth holiest city of Islam, walled and ancient",
//     description: "A UNESCO-listed walled city of 82 mosques, 102 shrines and 5 gates. Hyenas are fed by hand at dusk beyond the walls; the old town's alleyways hold centuries of trade, coffee and poetry. Arthur Rimbaud lived here.",
//     image: coffee, lat: 9.3117, lng: 42.1181, bestTime: "October – March", altitude: "1,885 m",
//     highlights: ["Jugol walled city (UNESCO)", "Hyena feeding at Fallana Gate", "Rimbaud House", "Arthur Rimbaud Cultural Centre", "Harari coffee ceremony", "Emir Abdullahi's tomb"],
//     nearby: ["Dire Dawa", "Harar Brewery", "Konso (further south)"], rating: 4.82, reviews: 412, unesco: true,
//   },
//   {
//     slug: "gambela", name: "Gambela National Park", amharic: "ጋምቤላ", region: "Gambela", category: "Nature",
//     tagline: "Ethiopia's riverine wilderness — Nile lechwe and Nuer culture",
//     description: "A vast wetland park where the Baro and Akobo rivers braid across savannah. Home to Nile lechwe, white-eared kob and the Nuer and Anuak peoples. Ethiopia's least-visited park — the definition of off the beaten path.",
//     image: omo, lat: 8.25, lng: 34.58, bestTime: "November – March", altitude: "450 – 600 m",
//     highlights: ["Nile lechwe herds", "Baro River boat safari", "Nuer village visits", "Birding (400+ species)", "Anuak fishing villages"],
//     nearby: ["Gambela town", "Baro River", "Akobo (South Sudan border)"], rating: 4.71, reviews: 87,
//   },
//   {
//     slug: "benishangul", name: "Benishangul-Gumuz", amharic: "ቤንሻንጉል ጉሙዝ", region: "Benishangul-Gumuz", category: "Adventure",
//     tagline: "The Blue Nile gorge and Ethiopia's wild west",
//     description: "A frontier region of granite outcrops, the Blue Nile's deepest gorge and the recently-reopened Grand Ethiopian Renaissance Dam viewpoint. Rare wildlife, remote Gumuz villages and extraordinary river scenery.",
//     image: bluenile, lat: 10.5, lng: 34.85, bestTime: "November – February", altitude: "580 – 2,700 m",
//     highlights: ["Blue Nile Gorge overlook", "GERD visitor centre (opening 2027)", "Gumuz cultural encounters", "Benishangul hills trekking", "Blue Nile rafting (expert only)"],
//     nearby: ["Assosa", "Blue Nile Falls (downstream)", "Addis Ababa (road)"], rating: 4.65, reviews: 54,
//   },
//   {
//     slug: "dire-dawa", name: "Dire Dawa", amharic: "ድሬ ዳዋ", region: "Dire Dawa", category: "Cultural",
//     tagline: "Where the railway meets the desert",
//     description: "Ethiopia's second city, born in 1902 when the French-built Addis–Djibouti railway chose this spot. A blend of Harari, Oromo, Somali and French colonial influences; famous for its market, its heat and its proximity to Harar.",
//     image: coffee, lat: 9.6, lng: 41.8667, bestTime: "October – March", altitude: "1,260 m",
//     highlights: ["Keat Bare market", "Old railway station", "Kefira district", "Camel market (Sunday)", "Day trip to Harar"],
//     nearby: ["Harar (54 km)", "Awash National Park", "Dengego hills"], rating: 4.6, reviews: 198,
//   },
//   {
//     slug: "somali-region", name: "Somali Region — Jijiga & Awash", amharic: "ሶማሌ", region: "Somali", category: "Adventure",
//     tagline: "Desert plains, camel markets and Awash wildlife",
//     description: "Ethiopia's vast eastern lowlands. Jijiga is the gateway to camel markets and Ogaden landscapes; southward, Awash National Park shelters the endemic beisa oryx and Soemmerring's gazelle beneath Fantale's volcanic cone.",
//     image: danakil, lat: 9.35, lng: 42.8, bestTime: "November – February", altitude: "400 – 1,600 m",
//     highlights: ["Jijiga camel market", "Awash National Park", "Fantale volcano", "Awash Falls", "Beisa oryx and Soemmerring's gazelle"],
//     nearby: ["Harar (207 km)", "Dire Dawa", "Awash town"], rating: 4.58, reviews: 63,
//   },
// ];

// export interface ItineraryDay { day: number; title: string; location: string; detail: string; stay: string }
// export interface Tour {
//   slug: string; name: string; summary: string; image: string; days: number; priceUSD: number;
//   difficulty: "Easy" | "Moderate" | "Challenging"; type: string; groupMax: number; rating: number; reviews: number;
//   stops: string[]; itinerary: ItineraryDay[]; inclusions: string[]; exclusions: string[]; departures: string[]; badge?: string;
// }

// export const tours: Tour[] = [
//   {
//     slug: "historic-north-circuit", name: "The Historic North Circuit", badge: "Signature",
//     summary: "Axum, Lalibela, Gondar and Lake Tana — three thousand years of empire in twelve unhurried days, with private flights between the highlands.",
//     image: lalibela, days: 12, priceUSD: 6850, difficulty: "Easy", type: "Cultural & Heritage", groupMax: 8, rating: 4.98, reviews: 214,
//     stops: ["addis-ababa", "axum", "lalibela", "gondar", "blue-nile-falls"],
//     itinerary: [
//       { day: 1, title: "Arrival in the New Flower", location: "Addis Ababa", detail: "VIP meet at Bole, private transfer, evening coffee ceremony and welcome dinner at a traditional cultural restaurant.", stay: "Sheraton Addis — Royal Suite" },
//       { day: 2, title: "Lucy and the Lion City", location: "Addis Ababa", detail: "National Museum, Unity Park, Holy Trinity Cathedral and sunset at Entoto.", stay: "Sheraton Addis" },
//       { day: 3, title: "Fly to Axum", location: "Axum", detail: "Morning flight north. Stelae fields, royal tombs and St. Mary of Zion.", stay: "Sabean International" },
//       { day: 4, title: "Yeha & Debre Damo", location: "Axum", detail: "Pre-Axumite temple of Yeha and the cliff-top monastery reached by rope.", stay: "Sabean International" },
//       { day: 5, title: "Into the New Jerusalem", location: "Lalibela", detail: "Flight to Lalibela; afternoon in the northern church cluster.", stay: "Maribela Hotel" },
//       { day: 6, title: "Bete Giyorgis at dawn", location: "Lalibela", detail: "Private dawn liturgy, southern cluster and dinner at Ben Abeba.", stay: "Maribela Hotel" },
//       { day: 7, title: "Asheten Maryam by mule", location: "Lalibela", detail: "Morning ride to the 3,150 m monastery; afternoon at leisure.", stay: "Maribela Hotel" },
//       { day: 8, title: "Royal Gondar", location: "Gondar", detail: "Fly to Gondar. Fasil Ghebbi castles and Debre Berhan Selassie.", stay: "Goha Hotel" },
//       { day: 9, title: "Gelada day in the Simien", location: "Simien Mountains", detail: "Drive to Sankaber; walk among gelada herds at the escarpment edge.", stay: "Limalimo Lodge" },
//       { day: 10, title: "Bahir Dar by the lake", location: "Lake Tana", detail: "Drive to Bahir Dar along the lakeshore.", stay: "Kuriftu Resort & Spa" },
//       { day: 11, title: "Monasteries & Tis Abay", location: "Lake Tana", detail: "Private boat to Zege monasteries; afternoon at Blue Nile Falls.", stay: "Kuriftu Resort & Spa" },
//       { day: 12, title: "Farewell", location: "Addis Ababa", detail: "Flight to Addis, farewell lunch and departure assistance.", stay: "—" },
//     ],
//     inclusions: ["All domestic flights (Ethiopian Airlines)", "Private 4×4 with driver", "Expert English-speaking historian guide", "All entrance fees & church donations", "Luxury accommodation, full board", "Airport VIP fast-track"],
//     exclusions: ["International flights", "Ethiopian e-visa (USD 82)", "Travel insurance", "Gratuities"],
//     departures: ["2027-01-15", "2027-02-10", "2027-03-05", "2027-10-12", "2027-11-08"],
//   },
//   {
//     slug: "timkat-gondar-festival", name: "Timkat in Gondar", badge: "Festival",
//     summary: "Witness Ethiopian Epiphany at Fasilides' Bath — the tabot processions, the night vigil and the joyful plunge — with reserved viewing access.",
//     image: timkat, days: 7, priceUSD: 4200, difficulty: "Easy", type: "Festival", groupMax: 10, rating: 4.96, reviews: 128,
//     stops: ["addis-ababa", "gondar", "simien-mountains", "blue-nile-falls"],
//     itinerary: [
//       { day: 1, title: "Arrive Addis", location: "Addis Ababa", detail: "Welcome dinner and festival briefing.", stay: "Hyatt Regency" },
//       { day: 2, title: "Fly to Gondar", location: "Gondar", detail: "Castle tour and preparation of the tabots.", stay: "Goha Hotel" },
//       { day: 3, title: "Ketera — Timkat Eve", location: "Gondar", detail: "Procession of the tabots to Fasilides' Bath; all-night vigil.", stay: "Goha Hotel" },
//       { day: 4, title: "Timkat Day", location: "Gondar", detail: "Blessing of the waters and celebration from reserved seating.", stay: "Goha Hotel" },
//       { day: 5, title: "Simien escape", location: "Simien Mountains", detail: "Geladas and escarpment walks.", stay: "Limalimo Lodge" },
//       { day: 6, title: "Lake Tana", location: "Bahir Dar", detail: "Island monasteries by private boat.", stay: "Kuriftu Resort" },
//       { day: 7, title: "Departure", location: "Addis Ababa", detail: "Return flight and departure.", stay: "—" },
//     ],
//     inclusions: ["Reserved Timkat viewing", "Domestic flights", "Private guide", "Luxury lodges, full board"],
//     exclusions: ["International flights", "Visa", "Insurance"],
//     departures: ["2027-01-16"],
//   },
//   {
//     slug: "danakil-fire-and-salt", name: "Danakil: Fire & Salt Expedition",
//     summary: "Camp beneath the stars at Erta Ale's crater rim and walk the neon terraces of Dallol with an expedition-grade support team.",
//     image: danakil, days: 5, priceUSD: 3450, difficulty: "Challenging", type: "Adventure", groupMax: 6, rating: 4.91, reviews: 96,
//     stops: ["addis-ababa", "danakil-depression"],
//     itinerary: [
//       { day: 1, title: "Fly to Mekele", location: "Mekele", detail: "Briefing and gear check.", stay: "Planet Hotel" },
//       { day: 2, title: "Descend to Hamed Ela", location: "Danakil", detail: "Salt caravans at Lake Asale at sunset.", stay: "Expedition camp" },
//       { day: 3, title: "Dallol", location: "Danakil", detail: "Sulfur springs at dawn, Lake Karum.", stay: "Expedition camp" },
//       { day: 4, title: "Erta Ale", location: "Danakil", detail: "Night trek to the lava lake rim.", stay: "Crater-rim camp" },
//       { day: 5, title: "Return", location: "Addis Ababa", detail: "Return to Mekele and fly to Addis.", stay: "—" },
//     ],
//     inclusions: ["Afar police escort & permits", "4×4 convoy", "Camp chef", "Mekele flights"],
//     exclusions: ["Visa", "Insurance", "Personal gear"],
//     departures: ["2026-12-14", "2027-01-08", "2027-02-02"],
//   },
//   {
//     slug: "simien-summit-trek", name: "Simien & Ras Dashen Summit",
//     summary: "An eight-day high-altitude traverse to Ethiopia's highest peak, with scouts, mules and lodge-grade camps.",
//     image: simien, days: 8, priceUSD: 3980, difficulty: "Challenging", type: "Trekking", groupMax: 8, rating: 4.93, reviews: 77,
//     stops: ["gondar", "simien-mountains"],
//     itinerary: [
//       { day: 1, title: "Gondar", location: "Gondar", detail: "Arrival and castle tour.", stay: "Goha Hotel" },
//       { day: 2, title: "Sankaber", location: "Simien", detail: "Trek begins along the escarpment.", stay: "Camp" },
//       { day: 3, title: "Geech", location: "Simien", detail: "Jinbar falls and gelada meadows.", stay: "Camp" },
//       { day: 4, title: "Imet Gogo", location: "Simien", detail: "Iconic viewpoint walk.", stay: "Camp" },
//       { day: 5, title: "Chennek", location: "Simien", detail: "Walia ibex territory.", stay: "Camp" },
//       { day: 6, title: "Ambiko", location: "Simien", detail: "Descent to the base of Ras Dashen.", stay: "Camp" },
//       { day: 7, title: "Summit day", location: "Ras Dashen", detail: "4,550 m summit and return.", stay: "Camp" },
//       { day: 8, title: "Return", location: "Gondar", detail: "Drive back and farewell.", stay: "—" },
//     ],
//     inclusions: ["Park fees & scouts", "Mules and cook", "Camping gear"],
//     exclusions: ["Flights", "Visa", "Insurance"],
//     departures: ["2027-10-05", "2027-11-02"],
//   },
//   {
//     slug: "omo-cultures-journey", name: "Omo Valley Cultures Journey",
//     summary: "Ten days through Konso, Turmi and Jinka with community-led visits, markets and riverside camps.",
//     image: omo, days: 10, priceUSD: 5200, difficulty: "Moderate", type: "Cultural", groupMax: 8, rating: 4.87, reviews: 103,
//     stops: ["addis-ababa", "omo-valley"],
//     itinerary: [
//       { day: 1, title: "Arba Minch", location: "Arba Minch", detail: "Fly south; Lake Chamo crocodiles.", stay: "Haile Resort" },
//       { day: 2, title: "Konso", location: "Konso", detail: "Terraced villages and waka statues.", stay: "Kanta Lodge" },
//       { day: 3, title: "Turmi", location: "Omo Valley", detail: "Hamer villages.", stay: "Buska Lodge" },
//       { day: 4, title: "Turmi market", location: "Omo Valley", detail: "Monday market.", stay: "Buska Lodge" },
//       { day: 5, title: "Karo", location: "Omo Valley", detail: "Korcho village on the river bend.", stay: "Lalo Camp" },
//       { day: 6, title: "Dassanech", location: "Omorate", detail: "Cross the Omo by dugout.", stay: "Buska Lodge" },
//       { day: 7, title: "Jinka", location: "Jinka", detail: "South Omo museum.", stay: "Eco Omo Lodge" },
//       { day: 8, title: "Mago", location: "Mago NP", detail: "Mursi community visit.", stay: "Eco Omo Lodge" },
//       { day: 9, title: "Arba Minch", location: "Arba Minch", detail: "Return drive.", stay: "Haile Resort" },
//       { day: 10, title: "Fly home", location: "Addis Ababa", detail: "Departure.", stay: "—" },
//     ],
//     inclusions: ["Community fees", "Local guides", "4×4", "Lodges"],
//     exclusions: ["Visa", "Insurance", "Photography fees"],
//     departures: ["2027-01-20", "2027-07-10", "2027-12-01"],
//   },
//   {
//     slug: "meskel-addis-weekend", name: "Meskel in Addis Ababa", badge: "Festival",
//     summary: "Four days in the capital for the Demera bonfire at Meskel Square, private cultural dinners and Entoto at dawn.",
//     image: meskel, days: 4, priceUSD: 2150, difficulty: "Easy", type: "Festival", groupMax: 12, rating: 4.89, reviews: 61,
//     stops: ["addis-ababa"],
//     itinerary: [
//       { day: 1, title: "Arrival", location: "Addis Ababa", detail: "Welcome and coffee ceremony.", stay: "Hyatt Regency" },
//       { day: 2, title: "Demera", location: "Meskel Square", detail: "The great bonfire from VIP stands.", stay: "Hyatt Regency" },
//       { day: 3, title: "Meskel Day", location: "Addis Ababa", detail: "Family celebrations and Merkato.", stay: "Hyatt Regency" },
//       { day: 4, title: "Departure", location: "Addis Ababa", detail: "Entoto sunrise and departure.", stay: "—" },
//     ],
//     inclusions: ["VIP stand access", "Private guide", "5-star hotel"],
//     exclusions: ["Flights", "Visa"],
//     departures: ["2027-09-25"],
//   },
// ];

// export interface EventItem {
//   slug: string; name: string; amharic: string; date: string; dateLabel: string; location: string;
//   destination: string; image: string; description: string; tour?: string; kind: string;
// }

// export const events: EventItem[] = [
//   { slug: "genna", name: "Genna — Ethiopian Christmas", amharic: "ገና", date: "2027-01-07", dateLabel: "7 January", location: "Lalibela", destination: "lalibela", image: lalibela, kind: "Religious", description: "Thousands of pilgrims gather in Lalibela for an all-night chant by priests on the rim of Bete Maryam — one of Christendom's most moving sights." },
//   { slug: "timkat", name: "Timkat — Epiphany", amharic: "ጥምቀት", date: "2027-01-19", dateLabel: "19–20 January", location: "Gondar & Addis Ababa", destination: "gondar", image: timkat, tour: "timkat-gondar-festival", kind: "UNESCO Heritage", description: "Tabots wrapped in brocade are carried to water under jewel-coloured umbrellas. In Gondar, the faithful leap into Fasilides' Bath." },
//   { slug: "adwa", name: "Adwa Victory Day", amharic: "የዓድዋ ድል", date: "2027-03-02", dateLabel: "2 March", location: "Adwa & Addis Ababa", destination: "axum", image: axum, kind: "National", description: "Commemorating the 1896 victory that kept Ethiopia free from colonisation — a source of pride across Africa." },
//   { slug: "ashenda", name: "Ashenda — Girls' Festival", amharic: "አሸንዳ", date: "2027-08-22", dateLabel: "22–24 August", location: "Mekele & Lalibela", destination: "lalibela", image: lalibela, kind: "Cultural", description: "Young women in embroidered dresses sing and dance through the streets wearing skirts of ashenda grass." },
//   { slug: "enkutatash", name: "Enkutatash — New Year", amharic: "እንቁጣጣሽ", date: "2027-09-11", dateLabel: "11 September", location: "Nationwide", destination: "addis-ababa", image: coffee, kind: "National", description: "The Ethiopian New Year arrives as the rains end and yellow adey abeba daisies cover the highlands." },
//   { slug: "meskel", name: "Meskel — Finding of the True Cross", amharic: "መስቀል", date: "2027-09-27", dateLabel: "27 September", location: "Meskel Square, Addis Ababa", destination: "addis-ababa", image: meskel, tour: "meskel-addis-weekend", kind: "UNESCO Heritage", description: "On the eve of Meskel, a towering Demera is set alight before hundreds of thousands holding candles." },
//   { slug: "irreechaa", name: "Irreechaa — Oromo Thanksgiving", amharic: "ኢሬቻ", date: "2027-10-03", dateLabel: "Early October", location: "Bishoftu, Lake Hora", destination: "addis-ababa", image: bluenile, kind: "Cultural", description: "Millions gather at Lake Hora carrying fresh grass and flowers to give thanks for the end of the rainy season." },
//   { slug: "fichee", name: "Fichee-Chambalaalla", amharic: "ፊቼ ጫምባላላ", date: "2027-04-15", dateLabel: "Spring (Sidama calendar)", location: "Hawassa", destination: "omo-valley", image: omo, kind: "UNESCO Heritage", description: "The Sidama New Year, a UNESCO-listed celebration of reconciliation, porridge feasts and dancing." },
// ];

// export const testimonials = [
//   { name: "Lord Harrington", from: "London", text: "Watching Genna from the rim of Bete Maryam, with Chilimo's historian whispering the meaning of each chant — the most profound night of my travelling life.", trip: "Historic North Circuit" },
//   { name: "Amara Okafor", from: "Lagos", text: "Flawless. Private flights, the Limalimo suite, and a team that anticipated everything before we asked.", trip: "Timkat in Gondar" },
//   { name: "Kenji & Hana Mori", from: "Tokyo", text: "Erta Ale at night is beyond words. Expedition-grade safety with genuine warmth.", trip: "Danakil Expedition" },
// ];

// export const findDestination = (slug: string) => destinations.find((d) => d.slug === slug);
// export const findTour = (slug: string) => tours.find((t) => t.slug === slug);
// export const ETB_PER_USD = 128;
// export const formatPrice = (usd: number, currency: "USD" | "ETB" = "USD") =>
//   currency === "USD" ? `$${usd.toLocaleString("en-US")}` : `ETB ${(usd * ETB_PER_USD).toLocaleString("en-US")}`;
