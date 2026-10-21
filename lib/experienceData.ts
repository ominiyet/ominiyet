export interface ExperienceItem {
  id: string;
  slug: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  link: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  details?: string;
}

export function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveExperiences(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/experiences`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((e: any) => ({
        id: e.id,
        slug: e.slug || e.id,
        icon: e.icon || "✨",
        title: e.title,
        description: e.description,
        badge: e.badge || "Explore Experience",
        image: e.imageUrl,
        link: e.targetLink || `/activities?category=${e.slug || e.id}`,
        galleryImages: e.galleryImages,
        youtubeVideoUrl: e.youtubeVideoUrl,
        details: e.details,
      }));
    }
    return [];
  } catch {
    return [];
  }
}
