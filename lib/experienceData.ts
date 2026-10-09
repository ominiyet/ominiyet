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

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "wildlife",
    slug: "wildlife",
    icon: "🦁",
    title: "Wildlife Safari",
    description: "Leopards, elephants, and sloth bears in Yala, Udawalawe, and Minneriya national parks.",
    badge: "8 safari packages available",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=600&q=80",
    link: "/activities?category=wildlife",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    details: "Sri Lanka has the world's highest leopard density in Yala National Park and the legendary annual elephant gathering in Minneriya. Guided dawn and sunset safaris in custom 4x4 open-top jeeps with seasoned naturalist trackers ensure unforgettable wildlife sightings.",
  },
  {
    id: "train",
    slug: "train",
    icon: "🚂",
    title: "Scenic Train Journeys",
    description: "The Kandy to Ella railway — voted one of the world's most beautiful train rides.",
    badge: "Included in 6 packages",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=600&q=80",
    link: "/activities?category=train",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
    details: "Glide past mist-swirled tea plantations, eucalyptus forests, and roaring mountain waterfalls on the iconic blue diesel train crossing the Nine Arches Demodara bridge.",
  },
  {
    id: "whales",
    slug: "whales",
    icon: "🐋",
    title: "Whale Watching",
    description: "Blue whales and spinner dolphins off Mirissa and Trincomalee coasts.",
    badge: "Best: Nov – Apr",
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80",
    link: "/activities?category=whales",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=1F8q2gGzB9o",
    details: "Encounter the largest creature to ever exist on Earth — the oceanic Blue Whale — along with sperm whales and acrobatic spinner dolphin pods in the warm waters off Mirissa and Weligama.",
  },
  {
    id: "culture",
    slug: "culture",
    icon: "🏛️",
    title: "Cultural Heritage Tours",
    description: "Eight UNESCO World Heritage Sites including Sigiriya, Polonnaruwa, and the Sacred City of Kandy.",
    badge: "8 UNESCO sites on island",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=600&q=80",
    link: "/activities?category=culture",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    details: "Ascend the 5th-century rock citadel of Sigiriya, admire 2,000-year-old Buddhist cave murals in Dambulla, and witness holy evening pujas at the Temple of the Sacred Tooth Relic.",
  },
  {
    id: "surfing",
    slug: "surfing",
    icon: "🏄",
    title: "Surfing & Water Sports",
    description: "Arugam Bay ranks among Asia's best surf spots — plus kite surfing, diving, and snorkelling.",
    badge: "Best surf: May – Sep",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&q=80",
    link: "/activities?category=surfing",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=1rYqGkW_Gqg",
    details: "From gentle learner beach breaks at Weligama to world-class right-hand point breaks at Arugam Bay and reef dives in Pigeon Island.",
  },
  {
    id: "tea",
    slug: "tea",
    icon: "🍵",
    title: "Tea Plantation Walks",
    description: "Walk through emerald tea fields, visit factory tours, and savour Ceylon tea straight from the source.",
    badge: "Available year-round",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80",
    link: "/activities?category=tea",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=p4vA4Y0C-Jg",
    details: "Discover how two leaves and a bud are withered, rolled, fermented, and fired into world-famous Ceylon single-estate black, green, and silver tip white teas.",
  },
  {
    id: "beach",
    slug: "beach",
    icon: "🏖️",
    title: "Beach & Island Escapes",
    description: "From Unawatuna to Nilaveli — Sri Lanka has 1,600 km of coastline with something for everyone.",
    badge: "12 beaches in our packages",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
    link: "/activities?category=beach",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=V3sD1XlV7wQ",
    details: "Golden sands fringed by coconut groves, secluded snorkeling lagoons with sea turtles, and vibrant sunset beach clubs along the southern and eastern shores.",
  },
  {
    id: "food",
    slug: "food",
    icon: "🍛",
    title: "Food & Cooking Tours",
    description: "Spice garden visits, street food walks in Colombo, and hands-on cooking classes with local families.",
    badge: "4 culinary experiences",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    link: "/activities?category=food",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=b4wHwS-50z4",
    details: "Clay-pot curries simmered with freshly grated coconut milk, fiery kottu roti chops, sweet hopper pancakes, and Ceylon cinnamon harvests in private heritage gardens.",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActiveExperiences(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/experiences`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_EXPERIENCES;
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
    return DEFAULT_EXPERIENCES;
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}
