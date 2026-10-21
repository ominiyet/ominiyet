export interface VehicleItem {
  id: string;
  slug: string;
  category: string;
  name: string;
  model: string;
  image: string;
  imageUrl?: string;
  passengers: string;
  luggage: string;
  ratePerDay: number;
  badge?: string;
  description: string;
  specs?: string;
  features: string[];
  notAllowedThings?: string[];
  galleryImages?: string;
  videoUrl?: string;
  recommendedFor?: string;
  displayOrder?: number;
  active?: boolean;
}

export const DEFAULT_VEHICLES: VehicleItem[] = [
  {
    id: "sedan",
    slug: "sedan",
    category: "Sedan · Economy & Hybrid",
    name: "Toyota Prius / Honda Grace",
    model: "Late-model Hybrid Sedan",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80",
    imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80",
    passengers: "1 – 3 Passengers",
    luggage: "2 Large + 2 Small Bags",
    ratePerDay: 40,
    badge: "Most Popular for Couples",
    description:
      "Ultra-quiet, fuel-efficient hybrid sedan providing a silky-smooth ride along coastlines and highways. Features dual-zone climate control, plush seating, and onboard 4G Wi-Fi.",
    features: [
      "Dedicated Tourist Chauffeur",
      "Full Climate Control A/C",
      "Onboard High-Speed 4G Wi-Fi",
      "Comprehensive Passenger Insurance",
      "Highway Tolls & Fuel Included",
      "Bottled Mineral Water",
      "USB Quick-Charging Ports",
      "English-Speaking Chauffeur Guide",
    ],
    notAllowedThings: [
      "Smoking is strictly prohibited inside the vehicle",
      "Pets are not allowed in the passenger cabin",
      "Alcohol consumption while vehicle is in motion is prohibited by law",
      "No durian, jackfruit, or strong smelling foods inside the cabin",
      "Luggage exceeding maximum boot capacity cannot be accommodated",
    ],
    galleryImages:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80\nhttps://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80\nhttps://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    recommendedFor: "Solo travelers, couples, or small families exploring the south coast and cultural triangle.",
    displayOrder: 1,
    active: true,
  },
  {
    id: "suv",
    slug: "suv",
    category: "SUV · Premium Crossover",
    name: "Honda Vezel / Toyota Corolla Cross",
    model: "High-Clearance Premium SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80",
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80",
    passengers: "1 – 4 Passengers",
    luggage: "3 Large + 3 Small Bags",
    ratePerDay: 60,
    badge: "Ideal for Hill Country",
    description:
      "High road clearance and elevated seating for superior mountain panoramic visibility. Perfect for winding roads between Kandy, Nuwara Eliya, and Ella.",
    features: [
      "High Ground Clearance for Hills",
      "Elevated Panoramic Windows",
      "Powerful Hill-Assist Transmission",
      "Dedicated Licensed Chauffeur",
      "USB Quick-Charging Ports",
      "Fuel & All Highway Tolls Included",
      "Complimentary Chilled Waters",
      "All-weather Air Conditioning",
    ],
    notAllowedThings: [
      "Smoking is strictly prohibited inside the SUV",
      "No pets permitted in vehicle",
      "Consuming alcoholic beverages is prohibited",
      "No pungent or unsealed seafood/fruits allowed",
      "Maximum 4 adult passengers strictly enforced for safety",
    ],
    galleryImages:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80\nhttps://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=900&q=80\nhttps://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    recommendedFor: "Couples & small groups taking mountain routes and scenic highland passes.",
    displayOrder: 2,
    active: true,
  },
  {
    id: "van",
    slug: "van",
    category: "Van · Family & Group Travel",
    name: "Toyota HiAce / KDH High Roof",
    model: "Luxury High-Roof Passenger Van",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=80",
    imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=80",
    passengers: "5 – 9 Passengers",
    luggage: "8 Large Bags + Handbags",
    ratePerDay: 80,
    badge: "Family Favorite",
    description:
      "Generous headroom and legroom with individual reclining bucket seats. High-capacity luggage compartment and dual roof-mounted air conditioning vents for maximum comfort.",
    features: [
      "Individual Reclining Bucket Seats",
      "Dual Front & Rear Roof A/C",
      "Spacious Luggage Boot",
      "Microphone for Guided Commentary",
      "Driver Accommodation Covered",
      "Complimentary Chilled Waters",
      "High-speed Mobile Hotspot",
      "Luggage Loading & Handling Assistance",
    ],
    notAllowedThings: [
      "Smoking is strictly prohibited inside the passenger cabin",
      "No pets allowed on passenger seats",
      "No open alcohol containers allowed",
      "No strong-smelling food items (durian, dried fish)",
      "Do not exceed the designated passenger count per seatbelt",
    ],
    galleryImages:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=80\nhttps://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=900&q=80\nhttps://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=900&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    recommendedFor: "Extended families, groups of friends, or travelers carrying surfboards and luggage.",
    displayOrder: 3,
    active: true,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

function mapVehicleEntity(v: any): VehicleItem {
  let features: string[] = [];
  if (Array.isArray(v.featureList) && v.featureList.length > 0) {
    features = v.featureList;
  } else if (v.features) {
    features = v.features
      .split(/[\n,]/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  let notAllowedThings: string[] = [];
  if (Array.isArray(v.notAllowedList) && v.notAllowedList.length > 0) {
    notAllowedThings = v.notAllowedList;
  } else if (v.notAllowedThings) {
    notAllowedThings = v.notAllowedThings
      .split(/[\n,]/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  const primaryImage =
    v.imageUrl ||
    v.image ||
    "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80";

  return {
    id: v.id,
    slug: v.slug || v.id,
    category: v.category || "Sedan · Economy & Hybrid",
    name: v.name,
    model: v.model || "",
    image: primaryImage,
    imageUrl: primaryImage,
    passengers: v.passengers || "1 – 4 Pax",
    luggage: v.luggage || "Standard Luggage",
    ratePerDay: v.ratePerDay ?? 40,
    badge: v.badge,
    description: v.description || "",
    specs: v.specs,
    features:
      features.length > 0
        ? features
        : ["Dedicated Chauffeur", "Climate Control A/C", "High-speed Wi-Fi", "Passenger Insurance"],
    notAllowedThings,
    galleryImages: v.galleryImages,
    videoUrl: v.videoUrl,
    recommendedFor: v.recommendedFor || "Island journeys and scenic routes.",
    displayOrder: v.displayOrder ?? 1,
    active: v.active ?? v.isActive ?? true,
  };
}

export async function fetchActiveVehicles(): Promise<VehicleItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/vehicles`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map(mapVehicleEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveVehicles: API unreachable, falling back to defaults.", err);
  }
  return DEFAULT_VEHICLES;
}

export async function fetchVehicleBySlug(slug: string): Promise<VehicleItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/vehicles/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapVehicleEntity(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchVehicleBySlug: API unreachable for slug '${slug}', looking in defaults.`, err);
  }
  const found = DEFAULT_VEHICLES.find((v) => v.slug === slug || v.id === slug);
  return found || null;
}
