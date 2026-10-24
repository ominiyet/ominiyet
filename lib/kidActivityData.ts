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

export const DEFAULT_KID_ACTIVITIES: KidActivityItem[] = [];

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
    images.push("https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=1200&q=80");
  }
  return images;
}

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
      if (json.success && Array.isArray(json.data)) {
        return json.data.map(mapKidActivityEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveKidActivities: API unreachable.", err);
  }
  return [];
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
    console.warn(`fetchKidActivityBySlug: API error for slug '${slug}'.`, err);
  }
  return null;
}
