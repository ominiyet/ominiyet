export interface SpotItem {
  id: string;
  spotNumber: string;
  tag: string;
  title: string;
  sub: string;
  image: string;
  badge?: {
    text: string;
    color: "green" | "amber" | "orange" | "teal";
  };
  link: string;
  destinationId?: string;
  destinationSlug?: string;
  youtubeVideoUrl?: string;
  displayOrder?: number;
}

export function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export const DEFAULT_SPOTS: SpotItem[] = [];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveUnmissableSpots(): Promise<SpotItem[]> {
  try {
    const [spotsRes, destsRes] = await Promise.all([
      fetch(`${API_BASE}/api/v1/public/unmissable-spots`, { cache: "no-store" }).catch(() => null),
      fetch(`${API_BASE}/api/v1/public/destinations`, { cache: "no-store" }).catch(() => null),
    ]);

    const destBySlug = new Map<string, string>();
    const destByName = new Map<string, string>();

    if (destsRes && destsRes.ok) {
      const destsJson = await destsRes.json();
      if (destsJson.success && Array.isArray(destsJson.data)) {
        destsJson.data.forEach((dest: any) => {
          if (dest.slug) destBySlug.set(dest.slug.toLowerCase().trim(), dest.id);
          if (dest.name) destByName.set(dest.name.toLowerCase().trim(), dest.id);
        });
      }
    }

    if (spotsRes && spotsRes.ok) {
      const json = await spotsRes.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((d: any) => {
          const slugKey = (d.destinationSlug || "").toLowerCase().trim();
          const titleKey = (d.title || "").toLowerCase().trim();
          const matchedDestinationId =
            destBySlug.get(slugKey) ||
            destByName.get(titleKey) ||
            Array.from(destByName.entries()).find(
              ([name]) => titleKey.includes(name) || name.includes(titleKey)
            )?.[1];

          const targetSlugOrId =
            matchedDestinationId ||
            (d.destinationSlug && d.destinationSlug.trim() ? d.destinationSlug.trim() : null) ||
            d.id;

          const rawLink = (d.link || "").trim();
          const finalLink = rawLink.length > 0 ? rawLink : `/destinations/${targetSlugOrId}`;

          return {
            id: d.id,
            destinationId: matchedDestinationId,
            spotNumber: d.spotNumber || "01",
            tag: d.tag,
            title: d.title,
            sub: d.sub || "",
            image: d.imageUrl,
            badge: d.badgeText
              ? {
                  text: d.badgeText,
                  color: (d.badgeColor as any) || "amber",
                }
              : undefined,
            link: finalLink,
            destinationSlug: d.destinationSlug,
            youtubeVideoUrl: d.youtubeVideoUrl,
            displayOrder: d.displayOrder,
          };
        });
      }
    }
    return [];
  } catch {
    return [];
  }
}
