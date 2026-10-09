export interface EventItem {
  id: string;
  slug: string;
  date: string;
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

export const DEFAULT_EVENTS: EventItem[] = [
  {
    id: "kandy-esala-perahera",
    slug: "kandy-esala-perahera",
    badge: "Upcoming",
    date: "July — August 2026",
    icon: "🕯️",
    title: "Kandy Esala Perahera",
    description:
      "The grandest pageant in Asia — elephants adorned in golden regalia, fire dancers, and sacred tooth relic processions through Kandy's streets for 10 nights.",
    location: "Kandy · 10 Nights",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=q6EwqWpWcRk",
    details: "Visitor Etiquette: Wear modest white clothing covering shoulders and knees. Pre-booking reserved grandstand balcony seats along Dalada Veediya is strongly advised as hundreds of thousands gather nightly.",
  },
  {
    id: "poya-day",
    slug: "poya-day",
    date: "Every Poya Full Moon",
    icon: "🌕",
    title: "Poya Day Celebrations",
    description:
      "Monthly full moon day is a national holiday. Temples across the island light up with offerings, white-clad devotees, and incense. A deeply spiritual experience for visitors.",
    location: "Island-wide · Monthly",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    details: "Visitor Etiquette: Alcohol sales and meat butchering are strictly prohibited by law on Poya days. Foreigners are warmly welcomed into Buddhist temples across Sri Lanka to witness lotus offerings and meditation ceremonies.",
  },
  {
    id: "arugam-bay-surf",
    slug: "arugam-bay-surf",
    date: "March 2026",
    icon: "🌊",
    title: "Arugam Bay Surf Classic",
    description:
      "Top surfers from 30+ countries descend on Sri Lanka's east coast for the annual surf competition at one of Asia's premier breaks.",
    location: "Arugam Bay",
    imageUrl: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=1rYqGkW_Gqg",
    details: "East Coast Season: Consistent right-hand point break barrels with swell heights up to 6-8 feet. Lively beachfront festival vibes, live music, and seafood barbecues every night.",
  },
  {
    id: "sinhala-tamil-new-year",
    slug: "sinhala-tamil-new-year",
    date: "April 2026",
    icon: "🎆",
    title: "Sinhala & Tamil New Year",
    description:
      "The island's biggest cultural holiday — traditional games, oil lamps, kiribath (milk rice), and joyful street festivities marking the astronomical new year.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=b4wHwS-50z4",
    details: "Cultural Highlights: Known locally as 'Aluth Avurudda', celebrated by both Sinhalese and Tamil communities based on auspicious astrological timings. Expect firecrackers, traditional sweetmeats (kavum, kokis), and traditional folk games.",
  },
  {
    id: "minneriya-elephant-gathering",
    slug: "minneriya-elephant-gathering",
    date: "August 2026",
    icon: "🐘",
    title: "Minneriya Elephant Gathering",
    description:
      "The largest wild elephant gathering on Earth — 300+ elephants converge at Minneriya tank. A natural spectacle that rivals the Serengeti migration.",
    location: "Minneriya · Aug - Sep",
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    details: "Wildlife Wonder: As dry season recedes the water level of King Mahasen's ancient 3rd-century reservoir, lush green sweet grass sprouts, drawing elephant herds from across Matale, Polonnaruwa, and Trincomalee.",
  },
  {
    id: "duruthu-perahera",
    slug: "duruthu-perahera",
    date: "January 2026",
    icon: "🎭",
    title: "Duruthu Perahera",
    description:
      "Kelaniya Temple hosts a spectacular procession commemorating the Buddha's first visit to Sri Lanka — a deeply moving and photogenic event.",
    location: "Kelaniya",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=q6EwqWpWcRk",
    details: "Only 20 minutes from Colombo city center, Kelaniya Raja Maha Vihara comes alive with fire-twirlers, whip-crackers, and dozens of majestically caparisoned elephants carrying sacred relics under the full moon night sky.",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveEvents(): Promise<EventItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/events`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_EVENTS;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((evt: any) => ({
        id: evt.id,
        slug: evt.slug || evt.id,
        date: evt.dateText,
        badge: evt.badgeText,
        icon: evt.icon || "🎉",
        title: evt.title,
        description: evt.description,
        location: evt.location,
        imageUrl: evt.imageUrl,
        youtubeVideoUrl: evt.youtubeVideoUrl,
        details: evt.details,
      }));
    }
    return DEFAULT_EVENTS;
  } catch {
    return DEFAULT_EVENTS;
  }
}
