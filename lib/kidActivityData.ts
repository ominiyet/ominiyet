export interface KidActivityItem {
  id: string;
  slug: string;
  title: string;
  subTitle?: string;
  category?: string;
  ageGroup?: string;
  duration?: string;
  location?: string;
  badge?: string;
  image: string;
  primaryImage?: string;
  galleryImages?: string;
  videoUrl?: string;
  features: string[];
  safetyRules?: string[];
  overview?: string;
  displayOrder?: number;
  active?: boolean;
}

export const DEFAULT_KID_ACTIVITIES: KidActivityItem[] = [
  {
    id: "sea-turtle-hatchery-baby-release",
    slug: "sea-turtle-hatchery-baby-release",
    title: "Sea Turtle Hatchery & Baby Release",
    subTitle: "Witness baby olive ridley and green sea turtles as they are cared for and safely released into the warm Indian Ocean surf under moonlight.",
    category: "Wildlife & Nature",
    ageGroup: "All Ages",
    duration: "2 - 3 Hours",
    location: "Habaraduwa · 10 mins from Villa",
    badge: "Most Loved by Kids",
    image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80\nhttps://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80\nhttps://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Gentle hands-on interaction guided by marine biologists",
      "Release baby hatchlings into the ocean at dusk",
      "Interactive educational discovery station",
      "Complimentary turtle conservation souvenir badge",
      "Private air-conditioned roundtrip family transfer",
      "Child safety life jackets & sanitizing kits included",
    ],
    safetyRules: [
      "No camera flash allowed near hatching tanks",
      "Children must not lift turtles without biologist supervision",
      "Keep hands clean — alcohol hand-rub before touching sea life is prohibited",
      "Stay behind safety barriers along the tide wash",
    ],
    overview: "Located just minutes down the coast from Ominiyet Villa, the Habaraduwa Sea Turtle Sanctuary is an enchanting, educational paradise for young travelers. Children learn firsthand about nesting green and hawksbill sea turtles, hold newly-hatched baby turtles in their gentle palms, and experience the unforgettable thrill of placing baby turtles into the sand to watch their first ocean paddle under tropical sunset skies.",
    displayOrder: 1,
    active: true,
  },
  {
    id: "gentle-elephant-safari-day",
    slug: "gentle-elephant-safari-day",
    title: "Gentle Elephant & Safari Day",
    subTitle: "Guaranteed sightings of playful elephant calves in wide open grasslands, travelling in open-air jeeps equipped with kid safety belts.",
    category: "Safari & Adventure",
    ageGroup: "Ages 3+",
    duration: "Half Day (5 Hours)",
    location: "Udawalawe National Park",
    badge: "Top Family Safari",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=80\nhttps://images.unsplash.com/photo-1581852017103-68ac65504070?w=1200&q=80\nhttps://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Private custom 4x4 safari jeep with child safety harness",
      "Visit Elephant Transit Home (ETH) calf feeding session",
      "Junior ranger wildlife checklist booklet & binoculars",
      "Chilled tropical fruit juice & picnic snacks on board",
      "Experienced naturalist child-friendly guide",
      "Scenic countryside drive through coconut plantations",
    ],
    safetyRules: [
      "Children must stay seated while jeep is in motion",
      "Feeding wildlife directly from vehicles is strictly prohibited",
      "Quiet voices inside the park to avoid startling young calves",
      "No drone photography allowed within national park boundaries",
    ],
    overview: "Udawalawe National Park is renowned worldwide as Sri Lanka's friendliest park for children. Unlike dense rainforests, Udawalawe's open savannah plains make spotting herds of wild elephants, graceful spotted deer, and water buffalo effortless. Accompanied by our dedicated chauffeur and child safety equipped vehicle, your children will be spellbound observing playful calves splashing in natural waterholes.",
    displayOrder: 2,
    active: true,
  },
  {
    id: "calm-lagoon-snorkeling-coral-garden",
    slug: "calm-lagoon-snorkeling-coral-garden",
    title: "Calm Lagoon Snorkeling & Coral Garden",
    subTitle: "Protected natural reef bay with zero undertow. Kids can spot clownfish, parrotfish, and gentle sea stars in chest-deep crystal water.",
    category: "Beach & Ocean Fun",
    ageGroup: "Ages 5+",
    duration: "3 Hours",
    location: "Jungle Beach, Unawatuna",
    badge: "100% Safe Waters",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80\nhttps://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80\nhttps://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Junior snorkeling masks, fins, and ultra-buoyant safety vests",
      "1-on-1 certified PADI water instructor supervision",
      "Chest-deep calm coral lagoon with zero currents",
      "Waterproof underwater photos sent directly to your phone",
      "Fresh coconut water and tropical fruit platter on the beach",
      "Complimentary villa tuk-tuk transfer to Jungle Beach",
    ],
    safetyRules: [
      "Life vests are mandatory for all children under 12",
      "Never stand on live coral reefs or touch marine animals",
      "Children must remain within the buoy-marked safe swimming perimeter",
      "Sun protection (reef-safe sunscreen and rash guards) recommended",
    ],
    overview: "Tucked behind the historic Rumassala headland, Jungle Beach is sheltered from open ocean waves by a massive natural reef crescent. The calm, turquoise water feels like a shallow warm swimming pool, making it the supreme spot in southern Sri Lanka for kids to experience their very first snorkeling adventure.",
    displayOrder: 3,
    active: true,
  },
  {
    id: "scenic-highland-blue-train-ride",
    slug: "scenic-highland-blue-train-ride",
    title: "Scenic Highland Blue Train Ride",
    subTitle: "A magical storybook journey over misty stone bridges and rolling emerald hills that feels just like the Hogwarts Express.",
    category: "Culture & Day Trips",
    ageGroup: "All Ages",
    duration: "Full Day",
    location: "Nanu Oya to Ella",
    badge: "Iconic Experience",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=80\nhttps://images.unsplash.com/photo-1588598198321-9735fd52455b?w=1200&q=80\nhttps://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Reserved 1st Class Observation Saloon window seats",
      "Cross the legendary Nine Arches Demodara viaduct bridge",
      "Chauffeur meets the family at destination station with luggage",
      "Complimentary highland tea, warm snacks, and treats on board",
      "Photo opportunities at mountain tunnels and tea plantations",
    ],
    safetyRules: [
      "Leaning out of open train doorways is strictly prohibited for kids",
      "Children must remain in their designated carriage row",
      "Keep hands and heads inside when passing through stone tunnels",
      "Wear warm comfortable layers as highland weather is cool",
    ],
    overview: "Hailed as one of the world's most romantic and exhilarating railway voyages, the blue train journey through Sri Lanka's central highlands is pure fairytale wonder for children. Wind around cloud-draped peaks, plunge into emerald tea valleys, and cross dizzying arched stone viaducts while waving at smiling village schoolchildren.",
    displayOrder: 4,
    active: true,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

function mapKidActivityEntity(a: any): KidActivityItem {
  let features: string[] = [];
  if (a.features) {
    features = a.features
      .split("\n")
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  let safetyRules: string[] = [];
  const rawRules = a.safetyRules || a.notAllowedThings;
  if (rawRules) {
    safetyRules = rawRules
      .split("\n")
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  return {
    id: a.id,
    slug: a.slug || a.id,
    title: a.title,
    subTitle: a.subTitle,
    category: a.category || "Family Adventure",
    ageGroup: a.ageGroup || "All Ages",
    duration: a.duration || "2 - 4 Hours",
    location: a.location || "Southern Coast",
    badge: a.badge || "Family Favorite",
    image: a.primaryImage || a.image || "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80",
    primaryImage: a.primaryImage || a.image,
    galleryImages: a.galleryImages,
    videoUrl: a.videoUrl,
    features: features.length > 0 ? features : ["Child Safety Life Vests", "Family Transfer", "Certified Guide"],
    safetyRules,
    overview: a.overview || a.subTitle,
    displayOrder: a.displayOrder ?? 1,
    active: a.active ?? true,
  };
}

export async function fetchActiveKidActivities(): Promise<KidActivityItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/for-kids`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map(mapKidActivityEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveKidActivities: API unreachable, falling back to defaults.", err);
  }
  return DEFAULT_KID_ACTIVITIES;
}

export async function fetchKidActivityBySlug(slug: string): Promise<KidActivityItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/for-kids/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapKidActivityEntity(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchKidActivityBySlug: API unreachable for slug '${slug}', checking defaults.`, err);
  }
  const found = DEFAULT_KID_ACTIVITIES.find((a) => a.slug === slug || a.id === slug);
  return found || null;
}
