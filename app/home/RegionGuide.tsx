"use client";

import { useState, useEffect } from "react";
import {
  Landmark,
  Trees,
  Palmtree,
  Compass,
  Waves,
  Castle,
  Building2,
  Clock,
  Ticket,
  Sun,
  Navigation,
  ExternalLink,
  X,
  MapPin,
  ChevronRight,
  Info,
  Sparkles,
} from "lucide-react";
import { sriLankaDistricts, sriLankaViewBox } from "./sriLankaDistricts";

// Types
export interface DestinationItem {
  name: string;
  category: string;
  image: string;
  hours: string;
  fee: string;
  duration: string;
  bestTime: string;
  dressCode?: string;
  description: string;
  highlights: string[];
  lat: number;
  lng: number;
}

export interface RegionInfo {
  id: string;
  name: string;
  province: string;
  subtitle: string;
  days: string;
  icon: typeof Landmark;
  associatedDistrictIds: string[];
  pinPoint: { x: number; y: number; label: string };
  overview: string;
  tags: string[];
  destinations: DestinationItem[];
}

const regionsData: RegionInfo[] = [
  {
    id: "colombo",
    name: "Colombo & West Coast",
    province: "Western Province",
    subtitle: "Temples, colonial fort & coastal vibrance",
    days: "1–2 Days",
    icon: Building2,
    associatedDistrictIds: ["colombo", "gampaha", "kalutara"],
    pinPoint: { x: 75, y: 590, label: "Colombo" },
    overview:
      "Sri Lanka's oceanfront metropolis — blending bustling spice bazaars, sacred Buddhist lake temples, colonial clocktowers, and modern luxury dining along the Indian Ocean promenade.",
    tags: ["Historic Temples", "Street Food", "Oceanfront", "Shopping"],
    destinations: [
      {
        name: "Gangaramaya Temple & Seema Malaka",
        category: "Sacred Buddhist Temple",
        image:
          "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&q=80",
        hours: "6:00 AM – 8:00 PM Daily",
        fee: "Foreigners: LKR 1,000 (~$3) · Locals: Free",
        duration: "1.5 – 2 Hours",
        bestTime: "Morning (8:00–10:00 AM) or sunset golden hour",
        dressCode:
          "Modest attire covering shoulders and knees; shoes must be removed before entering.",
        description:
          "Colombo's most celebrated Buddhist temple complex. Admire exquisite brass statues, ancient relic chambers, and the iconic Seema Malaka water pavilion designed by master architect Geoffrey Bawa floating on serene Beira Lake.",
        highlights: [
          "Seema Malaka Lake Pavilion (Geoffrey Bawa architecture)",
          "Sacred Relic Chamber & Bodhi Tree",
          "Eclectic museum collection of historic artifacts & vintage cars",
        ],
        lat: 6.9168,
        lng: 79.8558,
      },
      {
        name: "Kelaniya Raja Maha Vihara",
        category: "Ancient Historical Vihara",
        image:
          "https://images.unsplash.com/photo-1620619767323-b95a89183081?w=1000&q=80",
        hours: "5:30 AM – 9:00 PM Daily",
        fee: "Free Entry (Donations welcomed)",
        duration: "1.5 – 2 Hours",
        bestTime: "Early morning or during 6:00 PM evening Puja",
        dressCode:
          "White or modest attire; respectful silence inside shrine rooms.",
        description:
          "One of the holiest shrines in Sri Lanka, revered as the sacred location visited by Lord Buddha during his third journey to the island in 500 BC. Famed worldwide for Solias Mendis' breath-taking narrative wall murals.",
        highlights: [
          "Magnificent 20th-century murals by artist Solias Mendis",
          "Gem-studded throne (Cūḷodara and Mahodara legends)",
          "Annual Kelaniya Duruthu Perahera cultural procession (January)",
        ],
        lat: 6.9535,
        lng: 79.9198,
      },
      {
        name: "Dehiwala National Zoological Gardens",
        category: "Wildlife & Botanical Park",
        image:
          "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=1000&q=80",
        hours: "8:30 AM – 6:00 PM Daily",
        fee: "Foreigners: LKR 3,500 (~$11) · Children: LKR 1,750",
        duration: "2.5 – 3 Hours",
        bestTime: "9:00 AM – 11:30 AM before midday heat",
        dressCode: "Comfortable walking shoes, hat, and sunscreen recommended.",
        description:
          "Spanning 30 lush acres since 1936, Dehiwala Zoo houses over 3,000 animals including native Sri Lankan leopards, Asian elephants, sloth bears, vibrant butterfly gardens, and an expansive walk-through aviary.",
        highlights: [
          "Sri Lankan Leopard & Sloth Bear conservation enclosures",
          "Vibrant butterfly garden with endemic Ceylon birdwing species",
          "Aquarium & reptile house featuring giant saltwater crocs",
        ],
        lat: 6.8572,
        lng: 79.8732,
      },
      {
        name: "Galle Face Green & Colombo Port City",
        category: "Oceanfront Promenade",
        image:
          "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1000&q=80",
        hours: "Open 24/7 (Food stalls lively from 4:30 PM to midnight)",
        fee: "Free Public Access",
        duration: "1.5 – 2 Hours",
        bestTime: "Sunset 5:15 PM – 7:00 PM",
        description:
          "A mile-long coastal strip along the Indian Ocean where locals and travelers gather for kite flying, refreshing sea breezes, and mouthwatering street food like crispy Isso Vadai (prawn cakes) and fiery seafood Kottu Roti.",
        highlights: [
          "Breathtaking Indian Ocean sunset vantage point",
          "Authentic Sri Lankan street food stalls (Nana's grill & Isso Vadai)",
          "Panoramic views of Colombo's colonial landmarks and futuristic Port City",
        ],
        lat: 6.9248,
        lng: 79.8437,
      },
      {
        name: "Jami Ul-Alfar (The Red Mosque)",
        category: "Architectural Landmark",
        image:
          "https://images.unsplash.com/photo-1590076212450-48e028b17b6d?w=1000&q=80",
        hours: "Open daily outside prayer times (9:30 AM – 11:30 AM, 2:00 PM – 3:30 PM)",
        fee: "Free Entry",
        duration: "45 Minutes",
        bestTime: "Late morning (10:00 AM)",
        dressCode:
          "Strict modest dress; robes provided for visitors at the entrance.",
        description:
          "Commissioned in 1908 in the bustling commercial heart of Pettah, this candy-striped Indo-Saracenic masterpiece was historically used by sailors approaching Colombo port as an unmistakable harbor beacon.",
        highlights: [
          "Remarkable red-and-white pomegranate brick patterns",
          "Centuries-old clock tower and hand-carved minarets",
          "Steps away from Pettah's vibrant jewelry and spice markets",
        ],
        lat: 6.9388,
        lng: 79.8517,
      },
    ],
  },
  {
    id: "cultural-triangle",
    name: "Cultural Triangle",
    province: "Central / North Central",
    subtitle: "Ancient capitals, Sigiriya rock & royal caves",
    days: "2–3 Days",
    icon: Landmark,
    associatedDistrictIds: ["matale", "anuradhapura", "polonnaruwa"],
    pinPoint: { x: 200, y: 340, label: "Cultural Triangle" },
    overview:
      "The cradle of ancient Sinhalese civilization. Explore monumental rock fortresses rising from green jungles, 2,000-year-old Buddhist stupas, and cave monasteries adorned with timeless royal frescoes.",
    tags: ["UNESCO World Heritage", "Ancient Ruins", "Archaeology", "Jungle Views"],
    destinations: [
      {
        name: "Sigiriya Lion Rock Fortress",
        category: "UNESCO World Heritage Site",
        image:
          "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
        hours: "6:30 AM – 5:30 PM (Last entry at 5:00 PM)",
        fee: "Foreigners: $30 / LKR 9,600 · Children: $15",
        duration: "3 – 3.5 Hours",
        bestTime: "Early Morning (6:30 AM) to beat crowds & tropical heat",
        dressCode: "Comfortable hiking shoes, light breathable clothes, water bottle.",
        description:
          "King Kashyapa’s 5th-century palace complex perched dramatically atop a 200-meter sheer granite rock. Marvel at landscaped symmetrical water gardens, the ancient Mirror Wall covered in poetic graffiti, and world-famous Maidens of Sigiriya frescoes.",
        highlights: [
          "Colossal carved stone Lion Paws gateway",
          "5th-century celestial maiden frescoes painted in natural pigments",
          "Breathtaking 360-degree panorama of the Central plains from the summit",
        ],
        lat: 7.957,
        lng: 80.7603,
      },
      {
        name: "Dambulla Royal Cave Temple",
        category: "UNESCO Cave Monastery",
        image:
          "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1000&q=80",
        hours: "7:00 AM – 7:00 PM Daily",
        fee: "Foreigners: LKR 2,000 (~$6.50)",
        duration: "2 Hours",
        bestTime: "Early morning or late afternoon",
        dressCode: "Shoulders and knees covered; footwear deposited at entrance counter.",
        description:
          "The largest, best-preserved cave-temple complex in Sri Lanka. Five dramatic caverns cut into a massive rock outcrop, housing 153 Buddha statues and over 2,100 square meters of vivid Buddhist ceiling murals dating back over 22 centuries.",
        highlights: [
          "Cavern of the Great Kings (Maharaja Viharaya) with drip-line water spring",
          "Colossal 14-meter reclining Buddha statue carved from solid rock",
          "Golden Temple statue and scenic staircase with troops of toque macaques",
        ],
        lat: 7.8566,
        lng: 80.6482,
      },
      {
        name: "Pidurangala Rock Sunrise Hike",
        category: "Adventure & Hiking Lookout",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1000&q=80",
        hours: "5:00 AM – 6:00 PM Daily",
        fee: "LKR 1,000 (~$3) at the temple gate",
        duration: "2 Hours round-trip",
        bestTime: "Dawn sunrise (start climb at 5:15 AM)",
        dressCode:
          "Temple dress required at the base temple (sarongs available); sturdy shoes for the final boulder scramble.",
        description:
          "The ultimate sunrise hiking experience in Sri Lanka. Climb through ancient forest paths and a reclining Buddha temple to reach a giant flat granite summit that looks straight across at the iconic silhouette of Sigiriya Rock Fortress.",
        highlights: [
          "Unrivaled photo angle overlooking Sigiriya Lion Rock",
          "Spectacular 360-degree dawn over mist-covered jungle canopy",
          "Peaceful, less commercialized alternative to Sigiriya summit climb",
        ],
        lat: 7.9658,
        lng: 80.7644,
      },
    ],
  },
  {
    id: "hill-country",
    name: "Hill Country & Ella",
    province: "Central & Uva Provinces",
    subtitle: "Misty tea estates, scenic blue train & waterfalls",
    days: "2–3 Days",
    icon: Trees,
    associatedDistrictIds: ["kandy", "nuwara-eliya", "badulla"],
    pinPoint: { x: 215, y: 520, label: "Hill Country" },
    overview:
      "Emerald mountains carpeted in world-renowned Ceylon tea estates, tumbling waterfalls, dramatic hiking ridgelines, and the world's most scenic colonial railway journeys.",
    tags: ["Tea Plantations", "Scenic Trains", "Hiking Trails", "Cool Climate"],
    destinations: [
      {
        name: "Temple of the Sacred Tooth Relic (Kandy)",
        category: "UNESCO Sacred Site",
        image:
          "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?w=1000&q=80",
        hours: "5:30 AM – 8:00 PM Daily (Pujas: 5:30 AM, 9:30 AM, 6:30 PM)",
        fee: "Foreigners: LKR 2,000 (~$6.50)",
        duration: "2 Hours",
        bestTime: "During the traditional drum and horn Puja ceremonies",
        dressCode: "White or light clothing covering shoulders and knees; barefoot inside.",
        description:
          "Located in the royal palace complex of the former Kingdom of Kandy, this revered golden-roofed sanctuary enshrines the sacred tooth relic of Lord Buddha, the spiritual palladium of Sri Lankan kings for millennia.",
        highlights: [
          "Golden Canopy Shrine Chamber housing the sacred casket",
          "Traditional Kandyan drummers & temple dancers during Pujas",
          "Audience Hall with hand-carved teak pillars of Kandyan craftsmanship",
        ],
        lat: 7.2936,
        lng: 80.6413,
      },
      {
        name: "Nine Arch Bridge (Demodara / Ella)",
        category: "Colonial Architectural Landmark",
        image:
          "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1000&q=80",
        hours: "Open 24/7 (Train crossings: ~9:20 AM, 11:30 AM, 3:30 PM, 5:30 PM)",
        fee: "Free Public Access",
        duration: "1.5 – 2 Hours",
        bestTime: "Morning 9:00 AM when the blue express train crosses",
        dressCode: "Sturdy walking shoes for the jungle footpath.",
        description:
          "Also known as the 'Bridge in the Sky', this awe-inspiring 91-meter viaduct was completed in 1921 purely of stone, brick, and cement without a single piece of structural steel. It gracefully spans a dense emerald jungle gorge.",
        highlights: [
          "Watch the vibrant blue Ceylon train cross above tea valleys",
          "Scenic viewpoint cafes nestled in the surrounding forest slopes",
          "Easy connection to Little Adam's Peak hiking trail",
        ],
        lat: 6.8768,
        lng: 81.0608,
      },
      {
        name: "Peradeniya Royal Botanical Gardens",
        category: "Historic Botanical Garden",
        image:
          "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1000&q=80",
        hours: "7:30 AM – 6:00 PM Daily",
        fee: "Foreigners: LKR 3,000 (~$9.50) · Children: LKR 1,500",
        duration: "2.5 – 3 Hours",
        bestTime: "Morning (8:30–11:00 AM)",
        dressCode: "Comfortable walking shoes; bring an umbrella for brief mountain showers.",
        description:
          "Dating back to 1371 as a royal pleasure garden near the Mahaweli River, this 147-acre sanctuary showcases over 4,000 documented plant species, including towering Cook's pines, a giant Javan fig tree, and an orchid pavilion.",
        highlights: [
          "Famous Avenue of Royal Palms and Cannonball Fruit Tree planted by King George",
          "National Orchid House with hundreds of rare tropical blooms",
          "Giant Javan Fig Tree spanning an umbrella canopy of 2,400 sq meters",
        ],
        lat: 7.2718,
        lng: 80.5954,
      },
    ],
  },
  {
    id: "south-coast",
    name: "South Coast & Galle",
    province: "Southern Province",
    subtitle: "Historic ramparts, blue whales & surf breaks",
    days: "2–4 Days",
    icon: Palmtree,
    associatedDistrictIds: ["galle", "matara"],
    pinPoint: { x: 125, y: 720, label: "South Coast" },
    overview:
      "The jewel of the Indian Ocean — where 400-year-old Dutch colonial cobblestone ramparts meet world-class surf breaks, nesting sea turtle sanctuaries, and blue whale watching safaris.",
    tags: ["Galle Fort", "Surfing", "Whale Watching", "Coastal Dining"],
    destinations: [
      {
        name: "Galle Dutch Fort & Lighthouse",
        category: "UNESCO Coastal Fortress",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
        hours: "Open 24/7 (Boutiques & cafes open 10:00 AM – 9:00 PM)",
        fee: "Free Public Access",
        duration: "3 – 4 Hours",
        bestTime: "Late afternoon for rampart walks and sunset at Flag Rock",
        description:
          "First fortified by the Portuguese in 1588 and extensively rebuilt by the Dutch East India Company in the 17th century. Stroll past whitewashed colonial villas, artisan boutiques, jewelers, and the iconic white Galle Lighthouse.",
        highlights: [
          "Sunset promenade along Flag Rock and Sun Bastion ramparts",
          "1939 Galle Lighthouse framed by towering palm trees",
          "Dutch Reformed Church and Old Dutch Hospital oceanfront dining precinct",
        ],
        lat: 6.027,
        lng: 80.2173,
      },
      {
        name: "Mirissa Blue Whale Watching Safari",
        category: "Marine Wildlife Expedition",
        image:
          "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000&q=80",
        hours: "Safaris depart daily at 6:30 AM (Nov – Apr is peak season)",
        fee: "Approx. $45 – $65 per person on licensed catamarans",
        duration: "3.5 – 5 Hours",
        bestTime: "November through April for calm seas & high sighting rates",
        description:
          "Mirissa waters sit alongside a deep continental shelf trench, creating one of the planet's greatest natural feeding grounds for Blue Whales — the largest creatures ever to inhabit the earth — alongside sperm whales and spinner dolphins.",
        highlights: [
          "High encounter rate with majestic 30-meter Blue Whales",
          "Playful pods of hundreds of Spinner Dolphins swimming alongside the bow",
          "Coconut Tree Hill panoramic photo spot overlooking Mirissa Bay",
        ],
        lat: 5.9482,
        lng: 80.4578,
      },
      {
        name: "Unawatuna Beach & Jungle Beach",
        category: "Tropical Beach & Snorkeling",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
        hours: "Open daily (Beach clubs open until late)",
        fee: "Free Public Access",
        duration: "Half Day to Full Day",
        bestTime: "Morning for snorkeling; evenings for seaside candlelit dinners",
        description:
          "A crescent-shaped bay protected by an offshore coral reef, making it one of Sri Lanka's safest and most pleasant beaches for ocean swimming, paddleboarding, snorkeling, and fresh seafood barbecue on the sand.",
        highlights: [
          "Gentle ocean conditions ideal for swimming and family beach days",
          "Hidden Jungle Beach trek surrounded by lush coastal rainforest",
          "Japanese Peace Pagoda with panoramic vistas across Galle harbor",
        ],
        lat: 6.0104,
        lng: 80.2486,
      },
    ],
  },
  {
    id: "safari-country",
    name: "Safari Country (Yala & Udawalawe)",
    province: "Southern & Uva Provinces",
    subtitle: "Planet's highest leopard density & wild elephant herds",
    days: "2–3 Days",
    icon: Compass,
    associatedDistrictIds: ["hambantota", "moneragala"],
    pinPoint: { x: 275, y: 680, label: "Safari Country" },
    overview:
      "Raw untamed African-style wilderness on an Asian island. Track wild Ceylon leopards stalking coastal scrub jungles, encounter 400-strong elephant herds, and witness sloth bears grazing on seasonal palu berries.",
    tags: ["Leopard Safaris", "Elephant Herds", "Bird Watching", "Wilderness"],
    destinations: [
      {
        name: "Yala National Park (Block 1 Safari)",
        category: "Wildlife National Park",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1000&q=80",
        hours: "Morning Safari: 6:00 AM – 10:00 AM · Afternoon: 2:30 PM – 6:00 PM",
        fee: "Park permit + Private 4x4 Safari Jeep: ~$65 – $90 / vehicle",
        duration: "4 Hours (Half Day) or 8 Hours (Full Day)",
        bestTime: "Dawn (6:00 AM) or late afternoon (4:00 PM) for leopard movement",
        dressCode: "Neutral khakis, safari hat, zoom lens, binoculars.",
        description:
          "Yala is globally renowned for hosting the highest density of wild leopards on earth. Its diverse ecosystem combines moist monsoon forests, freshwater lagoons, open plains, and rocky sea crags facing the roaring Indian Ocean.",
        highlights: [
          "Highest chance of spotting the elusive Sri Lankan Leopard (Panthera pardus kotiya)",
          "Wild elephant herds drinking at waterholes alongside mugger crocodiles",
          "Over 215 bird species including crested serpent eagles and painted storks",
        ],
        lat: 6.3683,
        lng: 81.5273,
      },
      {
        name: "Udawalawe Elephant Transit Home & Park",
        category: "Elephant Conservation Reserve",
        image:
          "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1000&q=80",
        hours: "Feeding Times: 9:00 AM, 12:00 PM, 3:00 PM, 6:00 PM Daily",
        fee: "Transit Home: LKR 1,000 · Safari Jeep: ~$45 – $60",
        duration: "3 – 4 Hours",
        bestTime: "Catch the 12:00 PM or 3:00 PM milk feeding session",
        description:
          "A world-class rehabilitation facility supported by the Born Free Foundation, where orphaned baby elephants are nurtured before being reintroduced back into the wild plains of Udawalawe National Park.",
        highlights: [
          "Watch dozens of rescued baby elephants enthusiastically fed warm milk",
          "Guaranteed wild elephant sightings on the open grassland reservoir shores",
          "Zero human contact policy ensuring wild instincts remain intact",
        ],
        lat: 6.4442,
        lng: 80.8872,
      },
    ],
  },
  {
    id: "east-coast",
    name: "East Coast & Trincomalee",
    province: "Eastern Province",
    subtitle: "Pristine white sand, surf point breaks & coral islands",
    days: "2–3 Days",
    icon: Waves,
    associatedDistrictIds: ["trincomalee", "batticaloa", "ampara"],
    pinPoint: { x: 310, y: 350, label: "East Coast" },
    overview:
      "When the southwest monsoon brings rain to Galle, the East Coast basks in glorious tropical sunshine from May to September. Experience untouched white beaches, world-renowned surf at Arugam Bay, and marine coral sanctuaries.",
    tags: ["Pigeon Island", "Arugam Bay Surf", "Hindu Temples", "Whale Spotting"],
    destinations: [
      {
        name: "Koneswaram Kovil & Swami Rock (Lovers Leap)",
        category: "Sacred Hindu Cliff Temple",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1000&q=80",
        hours: "6:00 AM – 1:00 PM, 4:00 PM – 7:00 PM Daily",
        fee: "Free Entry",
        duration: "1.5 – 2 Hours",
        bestTime: "Morning or sunset for cool breezes and spectacular sea views",
        dressCode: "Modest attire; male visitors remove shirts as Hindu custom.",
        description:
          "Revered as the 'Kailash of the South', this ancient temple dedicated to Lord Shiva perches dramatically atop a sheer 400-foot maritime cliff known as Swami Rock overlooking the turquoise Trincomalee natural harbor.",
        highlights: [
          "Colossal gilded statue of seated Lord Shiva gazing over the bay",
          "Historic 'Lovers Leap' precipice with sweeping ocean views",
          "Seasonal blue whale and dolphin spotting directly from the cliff edge",
        ],
        lat: 8.5835,
        lng: 81.2407,
      },
      {
        name: "Pigeon Island Marine National Park",
        category: "Coral Reef Sanctuary",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1000&q=80",
        hours: "8:00 AM – 5:00 PM (May to October is peak dry season)",
        fee: "Boat transfer + Park entry: ~$30 – $40 per person",
        duration: "3 – 4 Hours",
        bestTime: "Morning 8:30 AM when underwater visibility exceeds 20 meters",
        dressCode: "Swimwear, reef-safe sunscreen, waterproof phone pouch.",
        description:
          "One of only two marine national parks in Sri Lanka, boasting pristine shallow coral gardens teeming with over 300 reef fish species, friendly sea turtles, and docile juvenile blacktip reef sharks.",
        highlights: [
          "Swim alongside harmless Blacktip Reef Sharks in 2-meter clear water",
          "Encounter Hawksbill and Green Sea Turtles feeding on sea grass",
          "Powder-white coral beach surrounded by crystal turquoise lagoon",
        ],
        lat: 8.7188,
        lng: 81.2057,
      },
    ],
  },
  {
    id: "jaffna-north",
    name: "Jaffna & The Northern Peninsula",
    province: "Northern Province",
    subtitle: "Dravidian kovils, Dutch star fort & island ferry adventures",
    days: "2 Days",
    icon: Castle,
    associatedDistrictIds: ["jaffna", "kilinochchi", "mannar", "mullaitivu", "vavuniya"],
    pinPoint: { x: 145, y: 95, label: "Jaffna & North" },
    overview:
      "A culturally distinct world steeped in vibrant Hindu traditions, towering golden kovil gopurams, quiet Palmyra palm landscapes, wild horses of Delft Island, and mouthwatering northern crab curries.",
    tags: ["Tamil Heritage", "Dravidian Architecture", "Delft Island", "Northern Food"],
    destinations: [
      {
        name: "Nallur Kandaswamy Kovil",
        category: "Grand Dravidian Hindu Temple",
        image:
          "https://images.unsplash.com/photo-1590076212450-48e028b17b6d?w=1000&q=80",
        hours: "4:30 AM – 7:00 PM Daily (Grand Pujas at 5:00 AM & 5:00 PM)",
        fee: "Free Entry",
        duration: "1.5 Hours",
        bestTime: "During the auspicious evening Pooja at 5:00 PM",
        dressCode:
          "Traditional temple dress; men enter bare-chested; footwear removed.",
        description:
          "Originally founded in 948 AD, Nallur Kandaswamy Kovil is the spiritual heart of the Sri Lankan Tamil community. The temple features golden entrance towers (gopurams), brass oil lamps, and sacred ponds.",
        highlights: [
          "Soaring 9-tier golden Gopuram tower with intricate stone sculptures",
          "Mesmerizing spiritual atmosphere with rhythmic Nadaswaram horn music",
          "Famous annual 25-day Nallur Festival featuring giant chariot processions",
        ],
        lat: 9.6744,
        lng: 80.0294,
      },
      {
        name: "Jaffna Dutch Fort & Public Library",
        category: "Colonial Star Fortress & Cultural Landmark",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
        hours: "8:00 AM – 6:00 PM Daily",
        fee: "Free Public Access",
        duration: "2 Hours",
        bestTime: "4:30 PM for sunset over the Jaffna lagoon",
        description:
          "Originally built by the Portuguese in 1618 and transformed into a star fortress by the Dutch in 1680 out of local coral limestone. Enjoy breezy rampart strolls overlooking the lagoon and visit the nearby historic Jaffna Library.",
        highlights: [
          "Well-preserved colonial pentagonal ramparts and moat",
          "Breathtaking sunset views across Jaffna lagoon and causeways",
          "Majestic Indo-Saracenic architecture of the nearby Jaffna Public Library",
        ],
        lat: 9.6582,
        lng: 80.0094,
      },
    ],
  },
];

const ICON_MAP: Record<string, React.ElementType> = {
  Building2: Building2,
  Landmark: Landmark,
  Trees: Trees,
  Palmtree: Palmtree,
  Compass: Compass,
  Waves: Waves,
  Castle: Castle,
  MapPin: MapPin,
};

export default function RegionGuide() {
  const [regions, setRegions] = useState<RegionInfo[]>(regionsData);
  const [selectedId, setSelectedId] = useState<string>("colombo");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeModalRegion, setActiveModalRegion] = useState<RegionInfo | null>(
    null
  );
  const [activeDestIndex, setActiveDestIndex] = useState<number>(0);
  const [showDirectionMap, setShowDirectionMap] = useState<boolean>(false);

  // Fetch dynamic region guides from Spring Boot API
  useEffect(() => {
    async function loadDynamicRegions() {
      try {
        const apiBase =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
        const res = await fetch(`${apiBase}/api/v1/public/region-guides`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: RegionInfo[] = json.data.map((item: any) => {
            const iconName = item.icon || "Landmark";
            const CardIcon = ICON_MAP[iconName] || Landmark;
            const dists =
              item.associatedDistrictList &&
              item.associatedDistrictList.length > 0
                ? item.associatedDistrictList
                : (item.associatedDistrictIds || "")
                    .split(",")
                    .map((s: string) => s.trim())
                    .filter(Boolean);
            const tagList =
              item.tagsList && item.tagsList.length > 0
                ? item.tagsList
                : (item.tags || "")
                    .split(",")
                    .map((s: string) => s.trim())
                    .filter(Boolean);

            let dests: DestinationItem[] = [];
            if (
              Array.isArray(item.destinations) &&
              item.destinations.length > 0
            ) {
              dests = item.destinations;
            } else if (item.destinationsJson) {
              try {
                dests = JSON.parse(item.destinationsJson);
              } catch {
                dests = [];
              }
            }

            return {
              id: item.slug || item.id,
              name: item.name,
              province: item.province,
              subtitle: item.subtitle,
              days: item.days,
              icon: CardIcon,
              associatedDistrictIds: dists,
              pinPoint: {
                x: item.pinX ?? 100,
                y: item.pinY ?? 400,
                label: item.pinLabel || item.name,
              },
              overview: item.overview || "",
              tags: tagList,
              destinations: dests,
            };
          });

          setRegions(mapped);
          if (mapped.length > 0) {
            setSelectedId(mapped[0].id);
          }
        }
      } catch (err) {
        console.warn(
          "Could not load dynamic region guides from API, using default fallback.",
          err
        );
      }
    }
    loadDynamicRegions();
  }, []);

  // Active region is either hovered or selected
  const activeRegionId = hoveredId || selectedId;
  const currentRegion =
    regions.find((r) => r.id === activeRegionId) || regions[0] || regionsData[0];

  // Helper to find which region a district belongs to
  const getRegionForDistrict = (districtId: string): RegionInfo | undefined => {
    return regions.find((r) => r.associatedDistrictIds.includes(districtId));
  };

  // Open modal
  const openRegionModal = (region: RegionInfo) => {
    setSelectedId(region.id);
    setActiveModalRegion(region);
    setActiveDestIndex(0);
    setShowDirectionMap(false);
  };

  // Close modal
  const closeModal = () => {
    setActiveModalRegion(null);
    setShowDirectionMap(false);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const currentDest =
    activeModalRegion?.destinations[activeDestIndex] ||
    activeModalRegion?.destinations[0];

  return (
    <section className="w-full bg-[#FAF8F5] py-14 sm:py-20 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
            REGION GUIDE &amp; INTERACTIVE MAP
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#1A1A2E] tracking-tight">
            Where to Go &amp; How Long
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-3xl">
            Sri Lanka is compact but incredibly diverse. Hover over any region on the left to highlight its area on the map, or click to explore top attractions and live Google Maps directions!
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Region Selector List with Hover Sync */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {regions.map((region) => {
              const isSelected = region.id === selectedId;
              const isHovered = region.id === hoveredId;
              const CardIcon = region.icon;

              return (
                <div
                  key={region.id}
                  onMouseEnter={() => setHoveredId(region.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => openRegionModal(region)}
                  className={`group rounded-xl p-3.5 sm:p-4 flex items-center justify-between transition-all duration-300 cursor-pointer select-none ${
                    isHovered || isSelected
                      ? "bg-white border-2 border-[#FF6500] shadow-lg ring-2 ring-[#FF6500]/20 translate-x-1.5"
                      : "bg-white border border-stone-200/80 hover:border-[#FF6500]/60 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isHovered || isSelected
                          ? "bg-[#FF6500] text-white shadow-md shadow-orange-500/30"
                          : "bg-stone-100 text-stone-600 group-hover:bg-[#FF6500]/15 group-hover:text-[#FF6500]"
                      }`}
                    >
                      <CardIcon className="w-5 h-5" />
                    </div>

                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-sm sm:text-[15px] font-bold leading-tight truncate transition-colors ${
                            isHovered || isSelected
                              ? "text-[#FF6500]"
                              : "text-[#1A1A2E] group-hover:text-[#FF6500]"
                          }`}
                        >
                          {region.name}
                        </h3>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5 truncate">
                        {region.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Action & Days Badge */}
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-colors ${
                        isHovered || isSelected
                          ? "text-[#FF6500] bg-orange-50 font-bold border border-[#FF6500]/20"
                          : "text-stone-500 bg-stone-50"
                      }`}
                    >
                      {region.days}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isHovered || isSelected
                          ? "bg-[#FF6500] text-white"
                          : "bg-stone-100 group-hover:bg-[#FF6500] group-hover:text-white text-stone-500"
                      }`}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Real Sri Lanka SVG Map with Live Highlighting */}
          <div className="lg:col-span-7 bg-[#1A1A2E] rounded-2xl sm:rounded-3xl p-5 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[560px] sm:min-h-[640px] border border-[#2b2b48] shadow-2xl">
            {/* Map Top Bar Instruction */}
            <div className="flex items-center justify-between z-10 mb-4 bg-[#111122]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 text-xs text-white/80">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500] animate-pulse" />
                <span>
                  <strong>Interactive Sri Lanka Map</strong> — Hover a region on left to highlight area
                </span>
              </span>
              <button
                type="button"
                onClick={() => openRegionModal(currentRegion)}
                className="font-bold text-[#FF6500] hover:underline flex items-center gap-1 shrink-0"
              >
                <span>View {currentRegion.name.split(" ")[0]} Places</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* REAL SRI LANKA MAP (Accurate 25 Administrative Districts) */}
            <div className="relative flex-1 w-full flex items-center justify-center min-h-[380px] sm:min-h-[440px] py-2">
              {/* Compass Rose */}
              <div className="absolute top-2 right-4 text-center select-none pointer-events-none opacity-40">
                <span className="text-[11px] font-bold text-white tracking-widest block">▲ N</span>
                <span className="text-[9px] text-white/70">SRI LANKA</span>
              </div>

              {/* Watermark Ocean Name */}
              <div className="absolute bottom-4 left-4 select-none pointer-events-none opacity-25">
                <span className="text-xs font-semibold text-white tracking-widest uppercase">
                  Indian Ocean
                </span>
              </div>

              {/* SVG Map of Sri Lanka */}
              <svg
                viewBox={sriLankaViewBox}
                className="w-full max-w-[340px] sm:max-w-[400px] h-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.5)] select-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Subtle Ocean contour glow */}
                  <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="6"
                      floodColor="#FF6500"
                      floodOpacity="0.6"
                    />
                  </filter>
                  <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="8"
                      floodColor="#FF6500"
                      floodOpacity="0.8"
                    />
                  </filter>
                </defs>

                {/* Render All 25 Districts */}
                {sriLankaDistricts.map((district) => {
                  const regionForThisDistrict = getRegionForDistrict(district.id);
                  const isHighlighted =
                    regionForThisDistrict &&
                    regionForThisDistrict.id === activeRegionId;

                  return (
                    <path
                      key={district.id}
                      d={district.path}
                      id={district.id}
                      className="transition-all duration-300 cursor-pointer"
                      style={{
                        fill: isHighlighted
                          ? "#FF6500"
                          : "#23263E",
                        stroke: isHighlighted
                          ? "#FFFFFF"
                          : "#3D4366",
                        strokeWidth: isHighlighted ? 2 : 1,
                        filter: isHighlighted ? "url(#glowEffect)" : "none",
                        opacity: isHighlighted ? 1 : 0.82,
                      }}
                      onMouseEnter={() => {
                        if (regionForThisDistrict) {
                          setHoveredId(regionForThisDistrict.id);
                        }
                      }}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        if (regionForThisDistrict) {
                          openRegionModal(regionForThisDistrict);
                        }
                      }}
                    >
                      <title>{`${district.name} District - Click to view attractions`}</title>
                    </path>
                  );
                })}

                {/* Interactive Pulse Pin for Currently Active / Hovered Region */}
                {currentRegion && (
                  <g
                    transform={`translate(${currentRegion.pinPoint.x}, ${currentRegion.pinPoint.y})`}
                    className="pointer-events-none transition-transform duration-500"
                  >
                    {/* Animated Pulse Ring */}
                    <circle
                      r="14"
                      fill="#FF6500"
                      opacity="0.35"
                      className="animate-ping"
                    />
                    {/* Inner glowing circle */}
                    <circle
                      r="7"
                      fill="#FF6500"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    {/* Label Pill */}
                    <rect
                      x="12"
                      y="-12"
                      width={currentRegion.pinPoint.label.length * 7.5 + 16}
                      height="24"
                      rx="12"
                      fill="#111122"
                      stroke="#FF6500"
                      strokeWidth="1.2"
                      filter="drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
                    />
                    <text
                      x="20"
                      y="4"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {currentRegion.pinPoint.label}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Quick Card Overview */}
            <div className="mt-4 bg-[#111122]/90 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-[#FF6500]" />
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {currentRegion.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-white/50 bg-white/10 px-2 py-0.5 rounded">
                      {currentRegion.province}
                    </span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed line-clamp-2 mt-1">
                    {currentRegion.overview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openRegionModal(currentRegion)}
                  className="shrink-0 bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-all shadow-md shadow-orange-500/25 active:scale-95 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore Places</span>
                </button>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/10">
                {currentRegion.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] sm:text-[11px] font-bold bg-[#FF6500]/15 text-[#FF6500] border border-[#FF6500]/30 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP MODAL WITH DESTINATION TABS & DIRECTIONS */}
      {activeModalRegion && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-stone-200 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#1A1A2E] text-white p-5 sm:p-6 flex items-start justify-between border-b border-white/10 shrink-0">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider">
                    {activeModalRegion.province}
                  </span>
                  <span className="text-white/40 text-xs">·</span>
                  <span className="text-xs text-white/70">
                    Recommended: {activeModalRegion.days}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {activeModalRegion.name}
                </h3>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors active:scale-95"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Destination Tabs Bar */}
            <div className="bg-stone-100 border-b border-stone-200 px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-thin">
              {activeModalRegion.destinations.map((dest, idx) => {
                const isActive = idx === activeDestIndex;
                return (
                  <button
                    key={dest.name}
                    type="button"
                    onClick={() => {
                      setActiveDestIndex(idx);
                      setShowDirectionMap(false);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-2 shrink-0 ${
                      isActive
                        ? "bg-[#FF6500] text-white shadow-md shadow-orange-500/25"
                        : "bg-white text-stone-700 hover:bg-white/90 border border-stone-200/80"
                    }`}
                  >
                    <MapPin
                      className={`w-3.5 h-3.5 ${
                        isActive ? "text-white" : "text-[#1A7A6E]"
                      }`}
                    />
                    <span>{dest.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Body: Active Destination Details */}
            {currentDest && (
              <div className="p-5 sm:p-7 overflow-y-auto flex-1">
                {/* Image Banner & Category */}
                <div className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden bg-slate-900 mb-6 shadow-md">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: `url(${currentDest.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block text-[11px] font-bold bg-[#1A7A6E] text-white px-2.5 py-0.5 rounded-md mb-1.5 shadow">
                      {currentDest.category}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                      {currentDest.name}
                    </h4>
                  </div>
                </div>

                {/* 4 Tourist Quick Facts */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {/* Hours */}
                  <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Opening Hours
                    </span>
                    <span className="text-xs font-semibold text-stone-800 mt-1">
                      {currentDest.hours}
                    </span>
                  </div>

                  {/* Fee */}
                  <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5" /> Entrance Fee
                    </span>
                    <span className="text-xs font-semibold text-stone-800 mt-1">
                      {currentDest.fee}
                    </span>
                  </div>

                  {/* Duration */}
                  <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Ideal Duration
                    </span>
                    <span className="text-xs font-semibold text-stone-800 mt-1">
                      {currentDest.duration}
                    </span>
                  </div>

                  {/* Best Time */}
                  <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5" /> Best Time
                    </span>
                    <span className="text-xs font-semibold text-stone-800 mt-1">
                      {currentDest.bestTime}
                    </span>
                  </div>
                </div>

                {/* Description & Dress Code */}
                <div className="mb-6">
                  <h5 className="text-sm font-bold text-[#1A1A2E] mb-2">
                    About this Attraction
                  </h5>
                  <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                    {currentDest.description}
                  </p>

                  {currentDest.dressCode && (
                    <div className="mt-3 bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                      <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Dress Code / Visitor Advice:</strong>{" "}
                        {currentDest.dressCode}
                      </span>
                    </div>
                  )}
                </div>

                {/* Highlights List */}
                <div className="mb-6">
                  <h5 className="text-sm font-bold text-[#1A1A2E] mb-2.5">
                    Key Highlights You Shouldn&apos;t Miss
                  </h5>
                  <ul className="space-y-2">
                    {currentDest.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-[13px] text-stone-700 flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6500] shrink-0 mt-2" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* DIRECTIONS & GOOGLE MAP SECTION */}
                <div className="pt-5 border-t border-stone-200">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h5 className="text-sm sm:text-base font-bold text-[#1A1A2E] flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-[#FF6500]" />
                        <span>Location &amp; Directions</span>
                      </h5>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Coordinates: {currentDest.lat.toFixed(4)}° N, {currentDest.lng.toFixed(4)}° E
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {/* Toggle Embedded Map */}
                      <button
                        type="button"
                        onClick={() => setShowDirectionMap(!showDirectionMap)}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-stone-300 hover:border-stone-400 text-stone-700 bg-white transition-colors"
                      >
                        {showDirectionMap ? "Hide Preview Map" : "Preview Map View"}
                      </button>

                      {/* Direct Google Maps Navigation Button */}
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${currentDest.lat},${currentDest.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-orange-500/25 active:scale-95"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Embedded Google Maps View (Free Embed, no API key needed) */}
                  {showDirectionMap && (
                    <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-stone-200 shadow-inner mt-3 animate-fadeIn">
                      <iframe
                        title={currentDest.name}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        scrolling="no"
                        marginHeight={0}
                        marginWidth={0}
                        src={`https://maps.google.com/maps?q=${currentDest.lat},${currentDest.lng}&z=15&output=embed`}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
