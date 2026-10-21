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

export const DEFAULT_DESTINATIONS: DestinationItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveDestinations(): Promise<DestinationItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/destinations`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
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
    return [];
  } catch {
    return [];
  }
}

export async function fetchDestinationById(idOrSlug: string): Promise<DestinationItem | null> {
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

  return null;
}

export const fetchDestinationBySlug = fetchDestinationById;
