export interface RoomItem {
  id: string;
  slug: string;
  title: string;
  subTitle?: string;
  sub?: string;
  roomType?: string;
  price: string;
  period: string;
  guests: string;
  maxAdults?: number;
  maxChildren?: number;
  size: string;
  bedConfiguration?: string;
  image: string;
  primaryImage?: string;
  galleryImages?: string;
  videoUrl?: string;
  features: string[];
  notAllowedThings?: string[];
  overview?: string;
  displayOrder?: number;
  active?: boolean;
}

export const DEFAULT_ROOMS: RoomItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export function cleanImageUrl(url: string): string {
  if (!url) return "";
  let cleaned = url.trim();
  // Strip leading/trailing JSON bracket/quote artifacts e.g. ["item" or "]
  cleaned = cleaned.replace(/^\[\s*["']?/, "").replace(/["']?\s*\]$/, "");
  cleaned = cleaned.replace(/^["']/, "").replace(/["']$/, "").trim();
  return cleaned;
}

export function parseGalleryImages(galleryImages?: string, mainImage?: string): string[] {
  const images: string[] = [];

  if (mainImage) {
    const cleanedMain = cleanImageUrl(mainImage);
    if (cleanedMain && !images.includes(cleanedMain)) {
      images.push(cleanedMain);
    }
  }

  if (galleryImages) {
    // Try JSON array first
    try {
      const parsed = JSON.parse(galleryImages);
      if (Array.isArray(parsed)) {
        parsed.forEach((img) => {
          const s = cleanImageUrl(String(img));
          if (s && !images.includes(s)) images.push(s);
        });
      }
    } catch {
      // Continue with delimiter splitting
    }

    // Split by comma, newline, or semicolon
    const items = galleryImages
      .split(/[,\n;]/)
      .map((s) => cleanImageUrl(s))
      .filter((s) => s.length > 5);

    items.forEach((url) => {
      if (url && !images.includes(url)) {
        images.push(url);
      }
    });
  }

  if (images.length === 0) {
    images.push("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80");
  }

  return images;
}

function mapRoomEntity(r: any): RoomItem {
  let features: string[] = [];
  if (r.features) {
    features = r.features
      .split(/[\n,]/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  let notAllowedThings: string[] = [];
  if (r.notAllowedThings) {
    notAllowedThings = r.notAllowedThings
      .split(/[\n,]/)
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  return {
    id: r.id,
    slug: r.slug || r.id,
    title: r.title,
    subTitle: r.subTitle,
    sub: r.subTitle,
    roomType: r.roomType || "Suite",
    price: r.price || "$150",
    period: r.period || "per night",
    guests: r.guests || "2 Adults",
    maxAdults: r.maxAdults ?? 2,
    maxChildren: r.maxChildren ?? 0,
    size: r.size || "50 m²",
    bedConfiguration: r.bedConfiguration || "1 King Bed",
    image: r.primaryImage || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    primaryImage: r.primaryImage,
    galleryImages: r.galleryImages,
    videoUrl: r.videoUrl,
    features: features.length > 0 ? features : ["High-speed WiFi", "Air Conditioning", "En-suite Bathroom"],
    notAllowedThings,
    overview: r.overview,
    displayOrder: r.displayOrder ?? 1,
    active: r.active ?? true,
  };
}

export async function fetchActiveRooms(): Promise<RoomItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/rooms`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data.map(mapRoomEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveRooms: API unreachable.", err);
  }
  return [];
}

export async function fetchRoomBySlug(slug: string): Promise<RoomItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/rooms/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapRoomEntity(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchRoomBySlug: API error for slug '${slug}'.`, err);
  }
  return null;
}
