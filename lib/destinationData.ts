export interface DestinationItem {
  id: string;
  slug: string;
  name: string;
  region: string;
  regionLabel: string;
  tag: string;
  sub: string;
  badge?: { text: string; icon: string };
  imageUrl: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  isLarge?: boolean;

  // Foreigner Travel Guidance
  overview?: string;
  bestMonths?: string;
  recommendedDuration?: string;
  distanceFromVilla?: string;
  ticketInfo?: string;
  dressCode?: string;
  packingTips?: string;
  highlights?: string;
  villaExperience?: string;

  // Geolocation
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
    id: "42ecc805-748f-4bb9-a810-3a064cf71c7a",
    slug: "sigiriya",
    name: "Sigiriya",
    region: "cultural",
    regionLabel: "Cultural Triangle",
    tag: "UNESCO Heritage · Cultural Triangle",
    sub: "5th century rock fortress rising 200m above the jungle",
    badge: { text: "#1 in 2026", icon: "★" },
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    overview: "Rising dramatically 200 meters from central Sri Lanka's emerald forests, Sigiriya (Lion Rock) is a 5th-century masterpiece of royal megalithic architecture.",
    bestMonths: "December – April",
    recommendedDuration: "Half Day (3–4 Hours)",
    distanceFromVilla: "185 km",
  },
  {
    id: "6402a761-352e-4ba2-86b4-d031b9ae8163",
    slug: "ella",
    name: "Ella",
    region: "hills",
    regionLabel: "Hill Country",
    tag: "Hill Country · Trains",
    sub: "Nine Arches Bridge & tea-scented mountain air",
    badge: { text: "Trending", icon: "⚡" },
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1000&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
    overview: "Nestled in the central highlands, Ella is a serene mountain enclave celebrated for the Nine Arch Viaduct Bridge, misty Little Adam's Peak, and rolling tea estates.",
    bestMonths: "January – May",
    recommendedDuration: "Full Day / Overnight",
    distanceFromVilla: "170 km",
  },
  {
    id: "b647c8a3-20a3-4a09-bf33-10970fe6ca00",
    slug: "kandy",
    name: "Kandy",
    region: "cultural",
    regionLabel: "Culture · Heritage",
    tag: "Culture · Heritage",
    sub: "Temple of the Sacred Tooth Relic",
    badge: { text: "UNESCO", icon: "🏛️" },
    imageUrl: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1000&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    overview: "The last royal capital of ancient kings, nestled around a picturesque mountain lake. Home to the revered Dalada Maligawa (Temple of the Sacred Tooth Relic).",
    bestMonths: "December – April",
    recommendedDuration: "Full Day",
    distanceFromVilla: "145 km",
  },
];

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
