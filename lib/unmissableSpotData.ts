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

export const DEFAULT_SPOTS: SpotItem[] = [
  {
    id: "sigiriya",
    spotNumber: "01",
    tag: "Most Instagrammed 2026",
    title: "Sigiriya Rock",
    sub: "Climb the ancient palace in the sky at sunrise — the view over the jungle is unreal.",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    badge: { text: "UNESCO", color: "green" },
    link: "/destinations/sigiriya",
    destinationSlug: "sigiriya",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
  },
  {
    id: "ella",
    spotNumber: "02",
    tag: "Best Train Journey on Earth",
    title: "Ella & Hill Country",
    sub: "Tea estates, waterfalls, and the legendary Nine Arches bridge at golden hour.",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=800&q=80",
    badge: { text: "Trending", color: "amber" },
    link: "/destinations/ella",
    destinationSlug: "ella",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
  },
  {
    id: "yala",
    spotNumber: "03",
    tag: "Best Wildlife Destination",
    title: "Yala National Park",
    sub: "Leopards draped over rocks, elephants at the waterhole, wild buffaloes at dusk.",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    badge: { text: "Top Safari", color: "orange" },
    link: "/destinations/yala",
    destinationSlug: "yala",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
  },
  {
    id: "galle",
    spotNumber: "04",
    tag: "Best Colonial Heritage",
    title: "Galle Fort",
    sub: "Walk the Dutch ramparts at sunset, boutique cafés, and the Indian Ocean sprawling below.",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    badge: { text: "UNESCO", color: "green" },
    link: "/destinations/galle",
    destinationSlug: "galle",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=sO-oI3J3c-k",
  },
  {
    id: "mirissa",
    spotNumber: "05",
    tag: "Best Ocean Experience",
    title: "Mirissa",
    sub: "Spot the world's largest animal — blue whales — just hours from shore.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    badge: { text: "Whale Season", color: "teal" },
    link: "/destinations/mirissa",
    destinationSlug: "mirissa",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=T3sOqR2f54A",
  },
  {
    id: "jaffna",
    spotNumber: "06",
    tag: "2026 Breakout Destination",
    title: "Jaffna North",
    sub: "Tamil culture, ancient Hindu temples, and a coastline barely touched by tourists.",
    image: "https://images.unsplash.com/photo-1620619767323-b95a89183081?w=800&q=80",
    badge: { text: "New 2026", color: "amber" },
    link: "/destinations",
    destinationSlug: "jaffna",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=fXpW9p1q-wI",
  },
  {
    id: "nuwara-eliya",
    spotNumber: "07",
    tag: "Little England of Ceylon",
    title: "Nuwara Eliya",
    sub: "Cascading waterfalls, colonial tea bungalows, and misty mountain trails.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    badge: { text: "Scenic", color: "amber" },
    link: "/destinations/nuwara-eliya",
    destinationSlug: "nuwara-eliya",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=3u_sH4bUq7M",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export async function fetchActiveUnmissableSpots(): Promise<SpotItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/unmissable-spots`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_SPOTS;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((d: any) => ({
        id: d.id,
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
        link: d.destinationSlug
          ? `/destinations/${d.destinationSlug}`
          : d.link || `/destinations`,
        destinationSlug: d.destinationSlug,
        youtubeVideoUrl: d.youtubeVideoUrl,
        displayOrder: d.displayOrder,
      }));
    }
    return DEFAULT_SPOTS;
  } catch {
    return DEFAULT_SPOTS;
  }
}
