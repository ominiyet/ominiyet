export type FilterCategory = "all" | "cultural" | "beach" | "wildlife" | "honeymoon" | "adventure";

export interface PackageItem {
  id: string;
  slug: string;
  badge?: { text: string; color: "amber" | "teal" | "purple" | "blue" | "orange" };
  category: FilterCategory;
  categoryLabel?: string;
  image: string;
  meta: string;
  days: string;
  pax?: string;
  vehicleType?: string;
  title: string;
  inclusions: string[];
  description: string;
  overview?: string;
  price: string;
  pricePer: string;
  link: string;
  route?: string;
  hotels?: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  itineraryDetails?: string;
  itinerary?: { day: number; title: string; desc: string }[];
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

export const DEFAULT_PACKAGES: PackageItem[] = [
  {
    id: "cultural-triangle-heritage",
    slug: "cultural-triangle-heritage",
    badge: { text: "Most Popular", color: "amber" },
    category: "cultural",
    categoryLabel: "Cultural & Heritage",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    meta: "7 Days / 6 Nights",
    days: "7 Days / 6 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    title: "7 Days Cultural Triangle & Royal Heritage",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Airport Reception & Transfers",
      "Handpicked 4-Star & 5-Star Accommodations with Daily Breakfast",
      "All Fuel, Highway Tolls & Chauffeur Boarding",
      "Complimentary Bottled Mineral Water & Cold Towels",
    ],
    description: "Immerse yourself in 2,500 years of royal Sinhalese history. From climbing the iconic 5th-century Sigiriya Lion Rock fortress and exploring golden Dambulla Cave Temples to visiting the revered Sacred Tooth Relic in Kandy.",
    overview: "Immerse yourself in 2,500 years of royal Sinhalese history. From climbing the iconic 5th-century Sigiriya Lion Rock fortress and exploring golden Dambulla Cave Temples to visiting the revered Sacred Tooth Relic in Kandy.",
    price: "$680",
    pricePer: "per person",
    link: "/packages#cultural-triangle-heritage",
    route: "Airport → Sigiriya → Dambulla → Kandy → Nuwara Eliya → Colombo",
    hotels: "Water Garden Sigiriya / Jetwing Kandy / Grand Hotel Nuwara Eliya",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    itinerary: [
      { day: 1, title: "Airport Welcome to Sigiriya", desc: "Warm VIP arrival reception at Bandaranaike International Airport (CMB). Scenic countryside transfer to your boutique lodge." },
      { day: 2, title: "Sigiriya Lion Fortress & Village Life", desc: "Early morning ascent of Sigiriya Rock Fortress before crowds. Afternoon traditional bullock cart ride and catamaran lake cruise." },
      { day: 3, title: "Dambulla Caves & Spice Gardens of Matale", desc: "Marvel at ancient Buddhist mural frescoes and 150+ Buddha statues in Dambulla Cave Temple." },
      { day: 4, title: "Sacred Tooth Relic & Royal Botanical Gardens", desc: "Morning visit to Sri Dalada Maligawa (Temple of the Sacred Tooth). Afternoon stroll in Peradeniya Royal Botanical Gardens." },
      { day: 5, title: "Scenic Train Ride to Nuwara Eliya", desc: "Board the famous blue highland train through misty emerald tea plantations to 'Little England'." },
      { day: 6, title: "Ceylon Tea Factory & Gregory Lake", desc: "Handpick fresh tea leaves with local pluckers and enjoy master tea tasting. Leisure afternoon rowing on Lake Gregory." },
      { day: 7, title: "Scenic Return & Airport Farewell", desc: "Scenic descent past waterfalls with souvenir shopping before seamless drop-off for departure flight." },
    ],
    displayOrder: 1,
  },
  {
    id: "southern-coast-beaches-galle",
    slug: "southern-coast-beaches-galle",
    badge: { text: "Sun & Ocean", color: "teal" },
    category: "beach",
    categoryLabel: "Beach & Coast",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
    meta: "5 Days / 4 Nights",
    days: "5 Days / 4 Nights",
    pax: "2 – 6 Pax (Private)",
    vehicleType: "Private A/C Sedan or VIP Chauffeur Van",
    title: "5 Days Southern Coast & Galle Colonial Charms",
    inclusions: [
      "Private A/C Vehicle & Dedicated English-speaking Chauffeur",
      "4 Nights Beachfront Boutique Hotel Accommodations",
      "Daily International Gourmet Breakfast",
      "Madu River Mangrove Boat Safari Experience",
      "Mirissa Whale Watching Cruise Tickets",
    ],
    description: "Unwind along golden Indian Ocean palm-fringed coastlines. Discover 17th-century cobblestone Dutch bastions in UNESCO Galle Fort, snorkel turquoise waters in Unawatuna, and embark on thrilling sunrise blue whale watching expeditions in Mirissa.",
    overview: "Unwind along golden Indian Ocean palm-fringed coastlines. Discover 17th-century cobblestone Dutch bastions in UNESCO Galle Fort, snorkel turquoise waters in Unawatuna, and embark on thrilling sunrise blue whale watching expeditions in Mirissa.",
    price: "$490",
    pricePer: "per person",
    link: "/packages#southern-coast-beaches-galle",
    route: "Airport → Bentota → Galle Fort → Unawatuna → Mirissa → Airport",
    hotels: "Ominiyet Villa Unawatuna / Fort Bazaar Galle / Triple O Six Mirissa",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    displayOrder: 2,
  },
  {
    id: "wildlife-safari-big-four",
    slug: "wildlife-safari-big-four",
    badge: { text: "Wild Encounter", color: "orange" },
    category: "wildlife",
    categoryLabel: "Wildlife Safaris",
    image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=1200&q=80",
    meta: "6 Days / 5 Nights",
    days: "6 Days / 5 Nights",
    pax: "2 – 6 Pax (Private)",
    vehicleType: "Luxury 4x4 Safari Jeep & Chauffeur Van",
    title: "6 Days Wild Sri Lanka: Leopards, Elephants & Whales",
    inclusions: [
      "Private 4x4 Safari Jeeps with Expert Wildlife Trackers",
      "All Wildlife Park Permits & Conservation Entry Fees",
      "Luxury Glamping / Boutique Safari Lodge Stays",
      "All Meals During Safari Days",
      "Private Chauffeur & Transfers",
    ],
    description: "The quintessential adventure for wildlife enthusiasts. Witness herds of wild Asian elephants in Udawalawe, track elusive Sri Lankan leopards in Yala's scrub jungles, and spot the planet's largest mammals in Mirissa.",
    overview: "The quintessential adventure for wildlife enthusiasts. Witness herds of wild Asian elephants in Udawalawe, track elusive Sri Lankan leopards in Yala's scrub jungles, and spot the planet's largest mammals in Mirissa.",
    price: "$750",
    pricePer: "per person",
    link: "/packages#wildlife-safari-big-four",
    route: "Airport → Udawalawe → Yala National Park → Mirissa → Airport",
    hotels: "Cinnamon Wild Yala / Kulu Safari Camps / Grand Udawalawe",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    displayOrder: 3,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export interface TourCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  icon?: string;
  displayOrder?: number;
}

export const ASSUMED_CATEGORIES: TourCategoryItem[] = [
  { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
];

export async function fetchTourCategories(): Promise<TourCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/tour-categories`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const sortedCats = [...json.data].sort(
          (a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99)
        );
        const apiCats: TourCategoryItem[] = sortedCats.map((c: any) => ({
          id: c.id,
          slug: c.slug || c.id,
          name: c.name,
          description: c.description,
          icon: c.icon,
          displayOrder: c.displayOrder ?? 99,
        }));

        return [
          { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
          ...apiCats,
        ];
      }
    }
  } catch (err) {
    console.warn("fetchTourCategories: API unreachable.", err);
  }
  return [
    { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
  ];
}

export async function fetchActivePackages(fallbackToDefault: boolean = false): Promise<PackageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        if (json.data.length === 0) {
          return fallbackToDefault ? DEFAULT_PACKAGES : [];
        }
        return json.data.map((p: any) => {
          let inclusions: string[] = [];
          if (p.inclusions) {
            inclusions = p.inclusions
              .split("\n")
              .map((s: string) => s.trim())
              .filter(Boolean);
            if (inclusions.length === 1 && inclusions[0].includes(",")) {
              inclusions = inclusions[0].split(",").map((s: string) => s.trim()).filter(Boolean);
            }
          }

          let itinerary: { day: number; title: string; desc: string }[] | undefined = undefined;
          if (p.itinerary) {
            try {
              itinerary = JSON.parse(p.itinerary);
            } catch {
              itinerary = undefined;
            }
          }

          const badgeColor =
            p.badgeColor === "teal" || p.badgeColor === "purple" || p.badgeColor === "blue" || p.badgeColor === "orange"
              ? p.badgeColor
              : "amber";

          return {
            id: p.id,
            slug: p.slug || p.id,
            badge: p.badgeText ? { text: p.badgeText, color: badgeColor } : undefined,
            category: (p.category || "cultural") as FilterCategory,
            categoryLabel: p.categoryLabel || p.category?.toUpperCase(),
            image: p.imageUrl || "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
            meta: p.days || "7 Days / 6 Nights",
            days: p.days || "7 Days / 6 Nights",
            pax: p.pax || "2 – 8 Pax (Private)",
            vehicleType: p.vehicleType || "Private A/C Luxury Van / Chauffeur SUV",
            title: p.title,
            inclusions: inclusions.length > 0 ? inclusions : ["Private Luxury Vehicle & English-speaking Chauffeur", "Boutique Accommodations with Breakfast", "All Highway Tolls & Fuel"],
            description: p.overview || "",
            overview: p.overview || "",
            price: p.price ? `$${p.price}` : "",
            pricePer: p.pricePer || "",
            link: `/packages#${p.slug || p.id}`,
            route: p.route,
            hotels: p.hotels,
            galleryImages: p.galleryImages,
            youtubeVideoUrl: p.youtubeVideoUrl,
            itinerary: itinerary,
            locationName: p.locationName,
            latitude: p.latitude,
            longitude: p.longitude,
            displayOrder: p.displayOrder,
          };
        });
      }
    }
  } catch (err) {
    console.warn("fetchActivePackages: API unreachable.", err);
  }
  return fallbackToDefault ? DEFAULT_PACKAGES : [];
}
