export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: "cultural" | "hills" | "south" | "wildlife" | "east" | string;
  regionLabel?: string;
  tag?: string;
  sub?: string;
  badge?: {
    text: string;
    icon: string;
  };
  imageUrl: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  isLarge?: boolean;
  overview?: string;
  bestMonths?: string;
  recommendedDuration?: string;
  distanceFromVilla?: string;
  ticketInfo?: string;
  dressCode?: string;
  packingTips?: string;
  highlights?: string;
  villaExperience?: string;
  locationName?: string;
  latitude?: number;
  longitude?: number;
  displayOrder?: number;
}

export function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export const DEFAULT_DESTINATIONS: DestinationItem[] = [
  {
    id: "sigiriya",
    slug: "sigiriya",
    name: "Sigiriya Lion Rock & Cultural Triangle",
    region: "cultural",
    regionLabel: "Cultural Triangle",
    tag: "UNESCO World Heritage",
    sub: "Ancient 5th Century Sky Fortress & Water Gardens",
    badge: { text: "Must Visit", icon: "👑" },
    imageUrl:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Rising dramatically 200 meters above the central plains, Sigiriya (Lion Rock) is an architectural wonder of the ancient world. Built by King Kashyapa in the 5th century, the citadel features world-renowned frescoes, mirror wall poetry, advanced hydraulic water gardens, and the colossal lion paw entrance portal.",
    bestMonths: "Year-round (Best: December to April, July to September)",
    recommendedDuration: "1 to 2 Days",
    distanceFromVilla: "185 km (approx. 4.5 hrs via private highway transfer)",
    ticketInfo: "USD 36 per adult (includes archaeological museum & rock fortress)",
    dressCode: "Comfortable, breathable cottons. Modest clothing covering shoulders and knees when visiting adjacent Buddhist temples.",
    packingTips: "Hat, high-SPF sunscreen, sturdy climbing shoes, water bottle, and binoculars for bird watching.",
    highlights:
      "Mirror Wall graffiti, 5th-century Heavenly Maidens frescoes, Lion Gate staircase, panoramic summit ruins, and nearby Pidurangala sunset rock.",
    villaExperience:
      "Ominiyet Tours provides seamless early-morning private chauffeur day tours from Colombo, Galle, or coastal hotels to reach Sigiriya before the mid-day heat.",
    locationName: "Sigiriya, Central Province, Sri Lanka",
    latitude: 7.957,
    longitude: 80.7603,
    displayOrder: 1,
  },
  {
    id: "kandy",
    slug: "kandy",
    name: "Kandy Sacred City & Hill Country",
    region: "hills",
    regionLabel: "Hill Country",
    tag: "UNESCO Cultural Capital",
    sub: "Home of the Sacred Relic of the Tooth of Buddha",
    badge: { text: "Cultural Heart", icon: "🌸" },
    imageUrl:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Nestled amidst mist-clad mountains and lush tea valleys, Kandy was the last royal kingdom of Sri Lanka. Encircling a tranquil lake, the city houses the venerated Temple of the Tooth Relic (Sri Dalada Maligawa), the world-class Royal Botanical Gardens of Peradeniya, and vibrant traditional Kandyan dance theaters.",
    bestMonths: "December to April and July to August (Esala Perahera festival season)",
    recommendedDuration: "1 to 2 Days",
    distanceFromVilla: "160 km (approx. 3.5 hrs via private chauffeur vehicle)",
    ticketInfo: "LKR 2,000 (~USD 7) for Temple of the Tooth Relic; LKR 3,000 for Botanical Gardens.",
    dressCode: "Strict modest dress for the temple: white or light clothing covering shoulders, arms, and below the knees. Shoes must be removed at the portal.",
    packingTips: "Light sweater for cool mountain evenings, umbrella, and camera for lake-view photography.",
    highlights:
      "Temple of the Tooth daily ceremonies, Royal Botanical Gardens at Peradeniya, scenic Kandy Lake promenade, tea plantation factory tours, and cultural drum performances.",
    villaExperience:
      "Custom day trips and overnight highland journeys with English-speaking private chauffeurs, including scenic mountain tea stops and spice garden explorations.",
    locationName: "Kandy, Central Province, Sri Lanka",
    latitude: 7.2906,
    longitude: 80.6337,
    displayOrder: 2,
  },
  {
    id: "ella",
    slug: "ella",
    name: "Ella Mountain Haven & Nine Arches Bridge",
    region: "hills",
    regionLabel: "Highland Valley",
    tag: "Scenic Hiking & Waterfalls",
    sub: "World-Famous Blue Train Journey & Misty Peaks",
    badge: { text: "Top Scenic Spot", icon: "🚂" },
    imageUrl:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Ella is Sri Lanka's premier highland mountain village, renowned globally for the iconic Nine Arches Demodara Bridge, dramatic Ella Rock viewpoints, cascading Ravana Falls, and rolling emerald tea plantations. The scenic train ride between Kandy and Ella is celebrated as one of the most picturesque rail journeys on Earth.",
    bestMonths: "January to May and July to September",
    recommendedDuration: "2 to 3 Days",
    distanceFromVilla: "175 km (approx. 3.5 hrs via southern highway & Wellawaya route)",
    ticketInfo: "Free access to Nine Arches Bridge and Little Adam's Peak; Ravana Pool Club / Zip-line separate.",
    dressCode: "Hiking attire, fleece for chilly highland nights, sturdy trail running shoes.",
    packingTips: "Rain jacket, power bank, hiking socks, and insect repellent.",
    highlights:
      "Watching the blue train cross the Nine Arches Viaduct, sunrise at Little Adam's Peak, Flying Ravana Mega Zipline, tea factory tastings, and Ravana Falls.",
    villaExperience:
      "Private driver transfers that coordinate your scenic train ticket boarding at Nanu Oya / Kandy while our chauffeur guides transport your luggage safely to Ella station.",
    locationName: "Ella, Uva Province, Sri Lanka",
    latitude: 6.8667,
    longitude: 81.0466,
    displayOrder: 3,
  },
  {
    id: "galle",
    slug: "galle",
    name: "Galle Dutch Fort & Southern Coastal Hub",
    region: "south",
    regionLabel: "Southern Coast",
    tag: "UNESCO Living Colonial Citadel",
    sub: "Cobblestone Alleys, Ramparts & Turquoise Ocean",
    badge: { text: "Local Heritage", icon: "⚓" },
    imageUrl:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Built by the Portuguese in 1588 and fortified by the Dutch in the 17th century, Galle Fort is Asia's best-preserved European sea fortress. Today, its historic cobblestone ramparts hum with boutique cafes, jewelers, museums, art galleries, and panoramic Indian Ocean sunset vistas.",
    bestMonths: "November to April (Warm, sunny, dry coastal season)",
    recommendedDuration: "Half Day to Full Day",
    distanceFromVilla: "5 km (approx. 10 mins from Ominiyet Villa in Unawatuna)",
    ticketInfo: "Free public access to Galle Fort walls, streets, and ramparts; small entry for Maritime Museum.",
    dressCode: "Relaxed resort wear, comfortable walking shoes for cobblestones, sunglasses, sun hat.",
    packingTips: "Camera for colonial architectural shots and sunset at the Flag Rock bastion.",
    highlights:
      "Galle Lighthouse, Dutch Reformed Church, rampart sunset strolls, gemstone shopping, and nearby Unawatuna palm-fringed bays.",
    villaExperience:
      "Located just minutes from Ominiyet Villa, we provide complimentary trip guidance, bicycle rentals, and direct chauffeur drop-offs to the fort ramparts.",
    locationName: "Galle Fort, Southern Province, Sri Lanka",
    latitude: 6.0535,
    longitude: 80.221,
    displayOrder: 4,
  },
  {
    id: "yala",
    slug: "yala",
    name: "Yala National Park Safari",
    region: "wildlife",
    regionLabel: "Wildlife Sanctuary",
    tag: "World's Highest Leopard Density",
    sub: "Big Four Safari: Leopards, Elephants, Sloth Bears & Crocodiles",
    badge: { text: "Top Wildlife", icon: "🐆" },
    imageUrl:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Spanning nearly 1,000 square kilometers along the southern coast, Yala National Park boasts the highest density of leopards in the world (Panthera pardus kotiya). Visitors explore lagoons, scrub jungles, and ocean dunes in custom 4x4 open-top safari jeeps, encountering wild elephants, sloth bears, spotted deer, and over 215 bird species.",
    bestMonths: "February to July (Animals congregate around waterholes as water levels recede)",
    recommendedDuration: "1 Day (Morning 6:00 AM or Afternoon 2:30 PM game drive)",
    distanceFromVilla: "125 km (approx. 2.5 hrs via Southern Highway extension)",
    ticketInfo: "USD 35 per adult park entrance fee + private 4x4 safari jeep hire (~USD 45-60 per jeep).",
    dressCode: "Neutral tones (khaki, olive, beige, brown). Avoid bright neon colors or perfumes that disturb wildlife.",
    packingTips: "Telephoto zoom camera lens (70-300mm+), dust scarf or bandana, binoculars, and sunglasses.",
    highlights:
      "Sri Lankan leopard sightings, herds of wild Asian elephants, sloth bear encounters, Palatupana coastal dunes, and diverse migratory bird sanctuaries.",
    villaExperience:
      "Private VIP air-conditioned chauffeur pickup from Ominiyet Villa / southern hotels with pre-booked luxury 4x4 safari jeeps and experienced wildlife trackers.",
    locationName: "Yala National Park, Southern & Uva Provinces, Sri Lanka",
    latitude: 6.3686,
    longitude: 81.4727,
    displayOrder: 5,
  },
  {
    id: "colombo",
    slug: "colombo",
    name: "Colombo Metropolitan & Bandaranaike Airport (CMB)",
    region: "cultural",
    regionLabel: "Western Capital",
    tag: "Commercial Hub & Gateway",
    sub: "Modern Skyline, Colonial Architecture & Airport Hub",
    badge: { text: "Gateway City", icon: "🏙️" },
    imageUrl:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1400&q=80",
    overview:
      "Colombo is Sri Lanka's vibrant oceanfront commercial capital, seamlessly blending colonial Portuguese, Dutch, and British landmarks with high-rise rooftop dining, lotus-shaped towers, and the bustling bazaar alleys of Pettah. Bandaranaike International Airport (CMB) at Katunayake serves as the international gateway for all travelers.",
    bestMonths: "Year-round (November to April is driest and sunniest)",
    recommendedDuration: "1 Day (Arrival or Departure day)",
    distanceFromVilla: "125 km (approx. 1 hr 45 mins via Southern Expressway)",
    ticketInfo: "Free public access; small entry for National Museum and Colombo Lotus Tower (~USD 20).",
    dressCode: "Smart casual for dining and rooftop lounges; modest attire for Gangaramaya Buddhist Temple.",
    packingTips: "Light umbrella, mobile payment or rupees for street food, sunglasses.",
    highlights:
      "Gangaramaya Buddhist Temple on Beira Lake, Galle Face Green seaside promenade, Colombo Lotus Tower observation deck, Pettah floating market, and Red Mosque (Jami Ul-Alfar).",
    villaExperience:
      "24/7 dedicated private airport chauffeur transfers connecting Bandaranaike Airport (CMB) directly to Ominiyet Villa and southern resort destinations via the expressway.",
    locationName: "Colombo, Western Province, Sri Lanka",
    latitude: 6.9271,
    longitude: 79.8612,
    displayOrder: 6,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveDestinations(): Promise<DestinationItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/destinations`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((d: any) => ({
          id: d.id,
          slug: d.slug || d.id,
          name: d.name,
          region: d.region,
          regionLabel: d.regionLabel || d.region,
          tag: d.tag,
          sub: d.sub,
          badge: d.badgeText ? { text: d.badgeText, icon: d.badgeIcon || "★" } : undefined,
          imageUrl: d.imageUrl,
          galleryImages: d.galleryImages,
          youtubeVideoUrl: d.youtubeVideoUrl,
          isLarge: !!d.isLarge,
          overview: d.overview,
          bestMonths: d.bestMonths,
          recommendedDuration: d.recommendedDuration,
          distanceFromVilla: d.distanceFromVilla,
          ticketInfo: d.ticketInfo,
          dressCode: d.dressCode,
          packingTips: d.packingTips,
          highlights: d.highlights,
          villaExperience: d.villaExperience,
          locationName: d.locationName,
          latitude: d.latitude,
          longitude: d.longitude,
          displayOrder: d.displayOrder,
        }));
      }
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_DESTINATIONS;
}

export async function fetchDestinationById(idOrSlug: string): Promise<DestinationItem | null> {
  const normalized = (idOrSlug || "").toLowerCase().trim();
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/destinations/${idOrSlug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        return {
          id: d.id,
          slug: d.slug || d.id,
          name: d.name,
          region: d.region,
          regionLabel: d.regionLabel || d.region,
          tag: d.tag,
          sub: d.sub,
          badge: d.badgeText ? { text: d.badgeText, icon: d.badgeIcon || "★" } : undefined,
          imageUrl: d.imageUrl,
          galleryImages: d.galleryImages,
          youtubeVideoUrl: d.youtubeVideoUrl,
          isLarge: !!d.isLarge,
          overview: d.overview,
          bestMonths: d.bestMonths,
          recommendedDuration: d.recommendedDuration,
          distanceFromVilla: d.distanceFromVilla,
          ticketInfo: d.ticketInfo,
          dressCode: d.dressCode,
          packingTips: d.packingTips,
          highlights: d.highlights,
          villaExperience: d.villaExperience,
          locationName: d.locationName,
          latitude: d.latitude,
          longitude: d.longitude,
          displayOrder: d.displayOrder,
        };
      }
    }
  } catch {
    // fallback
  }

  // Fallback to DEFAULT_DESTINATIONS
  const found = DEFAULT_DESTINATIONS.find(
    (d) =>
      d.slug.toLowerCase() === normalized ||
      d.id.toLowerCase() === normalized ||
      d.name.toLowerCase().includes(normalized)
  );

  return found || null;
}

export const fetchDestinationBySlug = fetchDestinationById;
