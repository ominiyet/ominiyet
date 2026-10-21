export interface EventItem {
  id: string;
  slug: string;
  date: string;
  eventDate?: string; // YYYY-MM-DD
  endDate?: string;   // YYYY-MM-DD
  category?: string;  // POYA, FESTIVAL, CULTURE, WILDLIFE, SURFING, HOLIDAY
  badge?: string;
  icon: string;
  title: string;
  description: string;
  location: string;
  imageUrl?: string;
  youtubeVideoUrl?: string;
  details?: string;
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

export const DEFAULT_EVENTS: EventItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

function mapEventEntity(evt: any): EventItem {
  return {
    id: evt.id,
    slug: evt.slug || evt.id,
    date: evt.dateText || evt.date,
    eventDate: evt.eventDate,
    endDate: evt.endDate,
    category: evt.category || "FESTIVAL",
    badge: evt.badgeText || evt.badge,
    icon: evt.icon || "🎉",
    title: evt.title,
    description: evt.description,
    location: evt.location,
    imageUrl: evt.imageUrl,
    youtubeVideoUrl: evt.youtubeVideoUrl,
    details: evt.details,
  };
}

export async function fetchActiveEvents(): Promise<EventItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/events`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        return json.data.map(mapEventEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveEvents: API unreachable.", err);
  }
  return [];
}

export async function fetchEventBySlug(slug: string): Promise<EventItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/events/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapEventEntity(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchEventBySlug: API error for slug '${slug}'.`, err);
  }
  return null;
}
