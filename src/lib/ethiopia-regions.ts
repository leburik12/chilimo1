// src/lib/ethiopia-regions.ts
export interface EthiopiaRegion {
    slug: string;
    name: string;
    amharic: string;
    description: string;
    image: string;
    destinationCount?: number;
}

export const ethiopiaRegions: EthiopiaRegion[] = [
    { slug: "addis-ababa", name: "Addis Ababa", amharic: "አዲስ አበባ", description: "The diplomatic capital of Africa — gateway, coffee, jazz, museums.", image: "addis-ababa" },
    { slug: "amhara", name: "Amhara", amharic: "አማራ", description: "Lalibela, Gondar, Lake Tana, Simien Mountains — the historic heart.", image: "lalibela" },
    { slug: "tigray", name: "Tigray", amharic: "ትግራይ", description: "Axum, Debre Damo, Gheralta rock churches — ancient empire country.", image: "axum" },
    { slug: "afar", name: "Afar", amharic: "አፋር", description: "Danakil, Erta Ale, salt caravans — the hottest place on Earth.", image: "danakil" },
    { slug: "south-ethiopia", name: "South Ethiopia", amharic: "ደቡብ ኢትዮጵያ", description: "Omo Valley, Konso, Rift Valley lakes — living cultures and wildlife.", image: "omo" },
    { slug: "harari", name: "Harari", amharic: "ሐረሪ", description: "Harar Jugol — the fourth holiest city of Islam, hyenas and coffee.", image: "harar" },
    { slug: "dire-dawa", name: "Dire Dawa", amharic: "ድሬ ዳዋ", description: "Railway city, markets and desert-edge culture.", image: "dire-dawa" },
    { slug: "gambela", name: "Gambela", amharic: "ጋምቤላ", description: "Riverine wilderness, Nile lechwe, Nuer and Anuak cultures.", image: "gambela" },
    { slug: "benishangul-gumuz", name: "Benishangul-Gumuz", amharic: "ቤንሻንጉል ጉሙዝ", description: "Blue Nile gorge, GERD, Gumuz villages — Ethiopia's wild west.", image: "benishangul" },
    { slug: "somali", name: "Somali", amharic: "ሶማሌ", description: "Camel markets, Awash wildlife, Jijiga plains.", image: "somali-region" },
];

export const travelTips = {
    intro:
        "Ethiopia is unlike anywhere else in Africa — an ancient Christian empire that was never colonised, an Islamic walled city, the birthplace of coffee, the hottest place on Earth and a highland plateau that shelters wolves found nowhere else. Whether you come for the rock-hewn churches of Lalibela, the geladas of the Simien, the lava lake of Erta Ale or the Timkat festival, preparation matters. Below is everything we tell our guests before they fly.",

    bestTime: [
        { season: "Bega · October – February", title: "The dry season (peak)", body: "Clear skies, warm days, cool highland nights. Best for Lalibela, Simien, Danakil, Omo, the historic north in general. Timkat (19–20 Jan) and Genna (7 Jan) fall in this window. Book early — this is peak season." },
        { season: "Belg · March – May", title: "The short rains", body: "Afternoon showers, green highlands, excellent photography. Fewer crowds, lower prices. Rift Valley lakes and Omo markets at their most photogenic. Some tracks become muddy in late April." },
        { season: "Kiremt · June – September", title: "The long rains", body: "Heavy rain in the highlands, lush landscapes, dramatic skies. Enkutatash (11 Sep) and Meskel (27 Sep) close the season. Danakil is inaccessible. Omo is at its best. Lower prices and fewer tourists." },
        { season: "Festival windows", title: "Book 6–9 months ahead", body: "Timkat (Jan), Genna (Jan 7), Meskel (Sep 27), Enkutatash (Sep 11), Fichee-Chambalaalla (Apr). These define the Ethiopian travel calendar. Our festival tours sell out earliest." },
    ],

    topRegions: [
        { name: "Amhara", body: "Lalibela's rock churches, Gondar's castles, the Simien Mountains and Lake Tana — Ethiopia's historic and natural heart, all within a few hours of each other by air." },
        { name: "Tigray", body: "Axum's stelae and the Gheralta cluster of rock-hewn churches, including Abuna Yemata Guh, reached by a hand-and-foot climb. Ancient, raw and rarely crowded." },
        { name: "Afar", body: "The Danakil Depression — 125 m below sea level, the Dallol sulfur springs and Erta Ale's lava lake. Expedition-grade. Not for the faint-hearted." },
        { name: "South Ethiopia", body: "The Omo Valley's Hamer, Mursi, Karo and Dassanech peoples; Konso's terraced villages; the Rift Valley lakes with flamingos, hippos and crocodiles." },
        { name: "Harari", body: "Harar Jugol, the 82-mosque walled city, hyena feeding at dusk and the best coffee in Ethiopia. Combine with Dire Dawa for a short eastern extension." },
        { name: "Gambela & Benishangul-Gumuz", body: "Ethiopia's true frontier. River safaris, Nile lechwe, Gumuz and Nuer cultures, the Blue Nile gorge and the new GERD viewpoint. Almost no tourists." },
        { name: "Addis Ababa", body: "The gateway — Lucy at the National Museum, Unity Park, Entoto, Merkato and the coffee ceremony that started it all. Add a day at the start of any trip." },
        { name: "Dire Dawa & Somali", body: "The railway city, Keat Bare market and Awash National Park's beisa oryx. A specialised eastern itinerary for repeat visitors." },
    ],

    howManyDays: [
        { days: "7–10 days", title: "The historic north", body: "Addis → Bahir Dar → Gondar → Simien → Axum → Lalibela → Addis. Two cities, two UNESCO sites and one mountain range. Our most-booked itinerary." },
        { days: "12–14 days", title: "North + Omo or Danakil", body: "Add either the Omo Valley (living cultures) or the Danakil Depression (lava and salt) to the north. Private flights make it possible without rushing." },
        { days: "21+ days", title: "The full Ethiopian circuit", body: "North, Simien trek, Danakil, Omo, Harar and the Rift Valley. A once-in-a-lifetime journey. Combine with a Kenya or Djibouti extension for a multi-country East Africa trip." },
    ],

    bestWay: [
        { mode: "By air (domestic)", body: "Ethiopian Airlines' domestic network is excellent and connects Addis to Bahir Dar, Gondar, Lalibela, Axum, Mekele, Jinka and Arba Minch. Private charters available. Saves days overland." },
        { mode: "By private 4×4", body: "The gold standard for the north, Omo and Danakil. Your driver and vehicle stay with you throughout. Roads have improved dramatically in the last decade." },
        { mode: "By road (self-drive)", body: "Possible in the north on sealed highways. Not recommended for first-time visitors, and strictly avoided in Danakil, Omo and the far east without local support." },
        { mode: "By organised tour", body: "The most reliable way to cover multiple regions, handle permits (Danakil, Omo, Simien), and combine flights, lodges and guides without logistics stress. This is what we do." },
        { mode: "No rail (worth knowing)", body: "Ethiopia has one modern line — the Addis–Djibouti railway — but no passenger network for tourists. Rail is not a realistic option; flights and 4×4 are." },
    ],

    itinerary10Day: [
        { day: 1, place: "Addis Ababa", body: "Arrive, VIP meet at Bole, National Museum (Lucy), Unity Park, coffee ceremony." },
        { day: 2, place: "Bahir Dar", body: "Fly north; Lake Tana island monasteries by private boat; afternoon at Blue Nile Falls." },
        { day: 3, place: "Gondar", body: "Drive to Gondar; Fasil Ghebbi castles and Debre Berhan Selassie." },
        { day: 4, place: "Simien Mountains", body: "Drive to Sankaber; gelada herds at the escarpment edge; Limalimo Lodge." },
        { day: 5, place: "Axum", body: "Fly to Axum; stelae fields, royal tombs, St. Mary of Zion." },
        { day: 6, place: "Lalibela", body: "Fly to Lalibela; afternoon in the northern church cluster." },
        { day: 7, place: "Lalibela", body: "Dawn liturgy at Bete Giyorgis; Asheten Maryam hike by mule." },
        { day: 8, place: "Lalibela", body: "Yemrehanna Kristos cave church; afternoon at leisure." },
        { day: 9, place: "Addis Ababa", body: "Fly to Addis; Merkato, Entoto, farewell dinner." },
        { day: 10, place: "Departure", body: "Transfer to Bole for international departure." },
    ],

    tips: [
        { title: "Currency", body: "The Ethiopian birr (ETB). Cash is essential outside Addis. ATMs in cities accept Visa/Mastercard but can be unreliable; bring USD/EUR cash to exchange at banks or your hotel. Cards work at top hotels and Ethiopian Airlines." },
        { title: "Language", body: "Amharic is the official language; English is widely spoken in tourism, hotels and by younger Ethiopians. Oromo, Tigrinya, Somali and 80+ other languages are regional. Learning 'selam' (hello) and 'ameseginalehu' (thank you) is warmly received." },
        { title: "Tipping", body: "Not included, expected in tourism. USD 10–20/day per guide, USD 5–10/day per driver, USD 1–2 per restaurant meal. In lodges, USD 5–10 per stay to the housekeeping team. Bring small USD notes." },
        { title: "Costs", body: "Mid-range travel: USD 150–250/day. Luxury with private flights: USD 400–800/day. Danakil and Omo expeditions cost more due to permits, escorts and camps. Meals at local restaurants are inexpensive (USD 5–10)." },
        { title: "Altitude", body: "Addis sits at 2,355 m; Lalibela 2,500 m; Simien 3,200–4,550 m. Expect mild altitude effects the first 48 hours. Drink water, avoid alcohol day one, and pace the first two days. We build acclimatisation days into every itinerary." },
        { title: "Food", body: "Injera (sourdough flatbread) with wat (stews), tibs (sautéed meat), kitfo (raw beef — exceptional quality), shiro (chickpea stew). Orthodox fasting (Wednesdays, Fridays, Lent) means superb vegan menus everywhere. Coffee ceremony is a national institution — accept every invitation." },
        { title: "Safety", body: "Ethiopia is generally safe for tourists on organised tours. Avoid border areas (Somali region near Somalia, parts of Benishangul-Gumuz) without local guidance. Check your government's current advisory before travel. Our team monitors conditions continuously." },
        { title: "Visas", body: "Ethiopian e-Visa available online (USD 82 for most nationalities, 30-day single entry). Apply 7+ days before travel. We arrange VIP fast-track through Bole immigration on arrival." },
        { title: "Health", body: "Yellow fever certificate required if arriving from an endemic country. Malaria prophylaxis recommended for Danakil, Omo and Gambela (not the highlands). Routine vaccines up to date. Travel insurance with medical evacuation is mandatory on our expeditions." },
        { title: "Connectivity", body: "4G in Addis and major cities; patchy elsewhere. Local SIM (Ethio Telecom, Safaricom) available at Bole. Wi-Fi in hotels and lodges. Starlink now in some remote lodges. Download offline maps before you fly." },
    ],

    faq: [
        { q: "Do I need a visa to travel to Ethiopia?", a: "Yes. Most nationalities can apply for an e-Visa online at evisa.gov.et (USD 82, 30-day single entry). Apply at least 7 days before travel. We arrange VIP fast-track through Bole immigration on arrival." },
        { q: "When is the best time to visit Ethiopia?", a: "October to February (Bega, dry season) is best for the historic north, Simien, Danakil and Omo. March to May (Belg, short rains) offers green landscapes and fewer crowds. June to September (Kiremt) is wet in the highlands but ideal for Omo and festivals." },
        { q: "Is Ethiopia safe for tourists?", a: "Yes for organised tours in tourist regions. Avoid border areas (Somali region near Somalia, parts of Benishangul-Gumuz) without local guidance. Our team monitors conditions continuously and adjusts itineraries if needed." },
        { q: "How do I handle altitude in the highlands?", a: "Addis is 2,355 m; Lalibela 2,500 m; Simien up to 4,550 m. Expect mild altitude effects (headache, fatigue) the first 48 hours. Drink water, avoid alcohol day one, and pace the first two days. We build acclimatisation days into every itinerary." },
        { q: "Is Ethiopia good for solo travellers?", a: "Yes. Our small-group departures and private tours both suit solo travellers. Single supplements apply on private tours; group tours are single-friendly. Women travellers report Ethiopia is welcoming but should dress conservatively in religious sites." },
        { q: "Can I combine Ethiopia with Kenya, Djibouti or Rwanda?", a: "Yes — Ethiopian Airlines hubs at Bole connect to Nairobi, Djibouti, Kigali, Zanzibar and 60+ African destinations. We arrange multi-country extensions on request." },
    ],
};