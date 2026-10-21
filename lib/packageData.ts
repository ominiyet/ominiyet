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

export const DEFAULT_PACKAGES: PackageItem[] = [];

export interface TourCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  displayOrder?: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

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
          ...json.data.map((c: any) => ({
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

export async function fetchActivePackages(fallbackToDefault: boolean = false): Promise<PackageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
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
  return [];
}
