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

export const DEFAULT_VEHICLES: VehicleItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export function parseGalleryImages(galleryImages?: string, mainImage?: string): string[] {
  const images: string[] = [];
  if (mainImage) {
    const cleaned = mainImage.trim().replace(/^\[\s*["']?/, "").replace(/["']?\s*\]$/, "").replace(/^["']|["']$/g, "").trim();
    if (cleaned && !images.includes(cleaned)) images.push(cleaned);
  }
  if (galleryImages) {
    try {
      const parsed = JSON.parse(galleryImages);
      if (Array.isArray(parsed)) {
        parsed.forEach((img) => {
          const s = String(img).trim().replace(/^["']|["']$/g, "");
          if (s && !images.includes(s)) images.push(s);
        });
      }
    } catch {}
    const items = galleryImages
      .split(/[,\n;]/)
      .map((s) => s.trim().replace(/^\[\s*["']?/, "").replace(/["']?\s*\]$/, "").replace(/^["']|["']$/g, "").trim())
      .filter((s) => s.length > 5);
    items.forEach((url) => {
      if (url && !images.includes(url)) images.push(url);
    });
  }
  if (images.length === 0) {
    images.push("https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80");
  }
  return images;
}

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
      if (json.success && Array.isArray(json.data)) {
        return json.data.map(mapVehicleEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveVehicles: API unreachable.", err);
  }
  return [];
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
    console.warn(`fetchVehicleBySlug: API error for slug '${slug}'.`, err);
  }
  return null;
}
