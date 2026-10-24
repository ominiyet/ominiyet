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

export function getYouTubeEmbedUrl(url?: string): string | null {
  const videoId = getYouTubeVideoId(url);
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0` : null;
}

export const DEFAULT_PACKAGES: PackageItem[] = [];

export interface TourCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  displayOrder?: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export function cleanInclusionItem(text: string): string {
  if (!text) return "";
  let cleaned = text.trim();
  // Strip leading/trailing JSON bracket/quote artifacts e.g. ["item" or "]
  cleaned = cleaned.replace(/^\[\s*["']?/, "").replace(/["']?\s*\]$/, "");
  cleaned = cleaned.replace(/^["']/, "").replace(/["']$/, "");
  return cleaned.trim();
}

export function parseInclusions(raw?: string): string[] {
  if (!raw) return [];
  let result: string[] = [];

  // Try JSON parse first
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      result = parsed.map((item) => cleanInclusionItem(String(item))).filter(Boolean);
      if (result.length > 0) return result;
    }
  } catch {
    // Continue with string parsing
  }

  // Handle newline or comma separated
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) {
    result = lines.map(cleanInclusionItem).filter(Boolean);
  } else if (lines.length === 1) {
    if (lines[0].includes(",")) {
      result = lines[0].split(",").map(cleanInclusionItem).filter(Boolean);
    } else {
      result = [cleanInclusionItem(lines[0])].filter(Boolean);
    }
  }

  return result;
}

export function parseGalleryImages(galleryImages?: string, mainImage?: string): string[] {
  const images: string[] = [];
  if (mainImage && mainImage.trim()) {
    images.push(mainImage.trim());
  }

  if (galleryImages) {
    // Try JSON array first
    try {
      const parsed = JSON.parse(galleryImages);
      if (Array.isArray(parsed)) {
        parsed.forEach((img) => {
          const s = String(img).trim();
          if (s && !images.includes(s)) images.push(s);
        });
      }
    } catch {
      // Split by comma or newline
      const items = galleryImages.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
      items.forEach((url) => {
        if (url && !images.includes(url)) images.push(url);
      });
    }
  }

  if (images.length === 0) {
    images.push("https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80");
  }

  return images;
}

export interface RawPackageDto {
  id: string;
  slug?: string;
  title: string;
  category?: string;
  categoryLabel?: string;
  badgeText?: string;
  badgeColor?: string;
  days?: string;
  pax?: string;
  vehicleType?: string;
  price?: string | number;
  pricePer?: string;
  imageUrl?: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  route?: string;
  overview?: string;
  inclusions?: string;
  itinerary?: string | { day: number; title: string; desc: string }[];
  hotels?: string;
  locationName?: string;
  latitude?: number;
  longitude?: number;
  displayOrder?: number;
}

interface RawCategoryDto {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  displayOrder?: number;
}

export function mapPackageDto(p: RawPackageDto): PackageItem {
  const inclusions = parseInclusions(p.inclusions);

  let itinerary: { day: number; title: string; desc: string }[] | undefined = undefined;
  if (p.itinerary) {
    if (Array.isArray(p.itinerary)) {
      itinerary = p.itinerary;
    } else if (typeof p.itinerary === "string") {
      try {
        itinerary = JSON.parse(p.itinerary);
      } catch {
        itinerary = undefined;
      }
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
    meta: p.days || "Full Day",
    days: p.days || "Full Day",
    pax: p.pax || "1 – 8 Travelers (Private)",
    vehicleType: p.vehicleType || "VIP Air-Conditioned Vehicle",
    title: p.title || "Tour Package",
    inclusions:
      inclusions.length > 0
        ? inclusions
        : [
            "Dedicated English-speaking Private Chauffeur Guide",
            "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
            "Complimentary Chilled Bottled Water & Refreshing Towels",
            "Flexible Stops for Photography",
          ],
    description: p.overview || "",
    overview: p.overview || "",
    price: p.price ? (p.price.toString().startsWith("$") ? p.price.toString() : `$${p.price}`) : "",
    pricePer: p.pricePer || "",
    link: `/packages/${p.slug || p.id}`,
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
}

export async function fetchTourCategories(): Promise<TourCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/tour-categories`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return [
          { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
          ...json.data.map((c: RawCategoryDto) => ({
            id: c.id,
            slug: c.slug || c.id,
            name: c.name,
            description: c.description,
            displayOrder: c.displayOrder,
          })),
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

export async function fetchActivePackages(): Promise<PackageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data.map((p: RawPackageDto) => mapPackageDto(p));
      }
    }
  } catch (err) {
    console.warn("fetchActivePackages: API unreachable.", err);
  }
  return [];
}

export async function fetchPackageById(idOrSlug: string): Promise<PackageItem | null> {
  if (!idOrSlug) return null;

  // 1. Try single item endpoint
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages/${idOrSlug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapPackageDto(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchPackageById (${idOrSlug}) API call failed:`, err);
  }

  // 2. Fallback to active packages search
  try {
    const all = await fetchActivePackages();
    const found = all.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (found) return found;
  } catch (err) {
    console.warn("fetchPackageById fallback error:", err);
  }

  return null;
}
