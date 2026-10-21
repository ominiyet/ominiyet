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

export const DEFAULT_EVENTS: EventItem[] = [
  {
    id: "duruthu-poya-2026",
    slug: "duruthu-perahera",
    title: "Duruthu Perahera & Full Moon Poya",
    date: "January 3, 2026",
    eventDate: "2026-01-03",
    category: "POYA",
    badge: "Heritage & Full Moon",
    icon: "🌕",
    description:
      "Kelaniya Temple sacred annual procession with traditional drummers, fire acrobats, and caparisoned tusker elephants.",
    location: "Kelaniya Temple, Colombo",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    details:
      "Visitor Etiquette: Alcohol sales and meat butchering are strictly prohibited across Sri Lanka by law on all Poya days. Foreign tourists are warmly welcomed into temples. Please wear white clothing covering shoulders and knees, and remove footwear and headwear before entering sacred temple courtyards.",
  },
  {
    id: "navam-poya-2026",
    slug: "navam-poya",
    title: "Navam Full Moon Poya & Perahera",
    date: "February 2, 2026",
    eventDate: "2026-02-02",
    category: "POYA",
    badge: "Full Moon Perahera",
    icon: "🌕",
    description:
      "Gangaramaya Temple illuminates Colombo with one of the most vibrant cultural and sacred pageants on the island.",
    location: "Gangaramaya Temple, Colombo",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    details:
      "Visitor Experience: Colombo's premier evening temple procession. Prime viewing seats around Beira Lake can be arranged by our concierge. Dress in respectful light attire covering shoulders and knees.",
  },
  {
    id: "independence-day-2026",
    slug: "independence-day",
    title: "National Independence Day",
    date: "February 4, 2026",
    eventDate: "2026-02-04",
    category: "HOLIDAY",
    badge: "National Holiday",
    icon: "🇱🇰",
    description:
      "National celebrations, parades, and cultural ceremonies commemorating independence across the island.",
    location: "Colombo & Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    details:
      "Visitor Guidance: Galle Face Green hosts morning military parades, cultural dances, and flyovers. Local transport runs on holiday timetables.",
  },
  {
    id: "medin-poya-2026",
    slug: "medin-poya",
    title: "Medin Full Moon Poya",
    date: "March 3, 2026",
    eventDate: "2026-03-03",
    category: "POYA",
    badge: "Sacred Full Moon",
    icon: "🌕",
    description:
      "Commemorating the Buddha's visit to his father's palace. Serene Buddhist observances at temples across the island.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    details:
      "Visitor Etiquette: Full moon observances with tranquil evening oil lamp lighting. Wear white clothing when visiting Buddhist shrines.",
  },
  {
    id: "arugam-bay-surf-2026",
    slug: "arugam-bay-surf-classic",
    title: "Arugam Bay Surf Season & Classic",
    date: "March 15 – 25, 2026",
    eventDate: "2026-03-15",
    endDate: "2026-03-25",
    category: "SURFING",
    badge: "World-Class Surf",
    icon: "🏄",
    description:
      "Opening of Sri Lanka's world-renowned east coast point break surfing season, hosting global surfers and sunset beach parties.",
    location: "Arugam Bay, East Coast",
    imageUrl: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80",
    details:
      "Visitor Experience: World-class right-hand point breaks, beachfront cafes, and lively surf lodges. Private chauffeur transfers from Ominiyet Villa can be arranged.",
  },
  {
    id: "new-year-2026",
    slug: "sinhala-tamil-new-year",
    title: "Sinhala & Tamil New Year (Aluth Avurudda)",
    date: "April 13 – 14, 2026",
    eventDate: "2026-04-13",
    endDate: "2026-04-14",
    category: "FESTIVAL",
    badge: "Major National Festival",
    icon: "🎆",
    description:
      "The island's grandest cultural festival — boiling milk pots, festive fireworks, traditional folk games, and sweet treats.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=8K2s3uN9p1A",
    details:
      "Visitor Guidance: Most shops and businesses observe festive holiday hours. Guests at Ominiyet Villa receive complimentary celebratory sweetmeats (kavum, kokis) and auspicious milk rice (kiribath).",
  },
  {
    id: "vesak-festival-2026",
    slug: "vesak-festival",
    title: "Vesak Festival of Lanterns & Lights",
    date: "May 1 – 2, 2026",
    eventDate: "2026-05-01",
    endDate: "2026-05-02",
    category: "FESTIVAL",
    badge: "Festival of Lights",
    icon: "🏮",
    description:
      "The most luminous celebration in Sri Lanka. Streets and waterways glow with intricate illuminated paper lanterns and free food stalls.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    details:
      "Visitor Experience: Stroll through glowing streets of giant illustrated pandols (thorana) and handmade lanterns. Free community food and refreshment stalls (dansal) welcome tourists with open arms.",
  },
  {
    id: "poson-poya-2026",
    slug: "poson-poya",
    title: "Poson Full Moon Poya",
    date: "May 31, 2026",
    eventDate: "2026-05-31",
    category: "POYA",
    badge: "Mihintale Pilgrimage",
    icon: "🌕",
    description:
      "Commemorates the historic introduction of Buddhism to Sri Lanka. Devotees climb the illuminated sanctuary of Mihintale.",
    location: "Mihintale & Anuradhapura",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    details:
      "Visitor Etiquette: Mihintale rock staircase is illuminated with thousands of lanterns. Alcohol and meat restrictions apply island-wide on Poya.",
  },
  {
    id: "esala-poya-2026",
    slug: "esala-poya",
    title: "Esala Full Moon Poya",
    date: "June 29, 2026",
    eventDate: "2026-06-29",
    category: "POYA",
    badge: "Sacred Full Moon",
    icon: "🌕",
    description:
      "Marks the first sermon of the Buddha. Temples across the southern coast hold special pirith chanting ceremonies.",
    location: "Island-wide",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    details:
      "Visitor Guidance: Sacred full moon holiday with serene temple visits and traditional blessings.",
  },
  {
    id: "kandy-esala-perahera-2026",
    slug: "kandy-esala-perahera",
    title: "Kandy Esala Perahera",
    date: "July 28 – August 7, 2026",
    eventDate: "2026-07-28",
    endDate: "2026-08-07",
    category: "CULTURE",
    badge: "Grand Asian Pageant",
    icon: "🕯️",
    description:
      "Asia's most spectacular pageant — adorned tusker elephants, hundreds of traditional drummers, and whip crackers parading for 10 nights.",
    location: "Temple of the Sacred Tooth, Kandy",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    details:
      "Visitor Experience: The crowning cultural spectacle of Sri Lanka. Book balcony or grandstand viewing seats well in advance through our concierge. Dress respectfully in white covering shoulders and knees.",
  },
  {
    id: "minneriya-gathering-2026",
    slug: "minneriya-elephant-gathering",
    title: "Minneriya Wild Elephant Gathering",
    date: "August 10 – 25, 2026",
    eventDate: "2026-08-10",
    endDate: "2026-08-25",
    category: "WILDLIFE",
    badge: "Peak Wildlife Migration",
    icon: "🐘",
    description:
      "Up to 300+ wild elephants congregate around the shores of Minneriya reservoir, creating an awe-inspiring wildlife experience.",
    location: "Minneriya National Park",
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    details:
      "Visitor Guidance: Ranked by Lonely Planet as one of the world's greatest wildlife spectacles. Afternoon private safari jeep tours are recommended.",
  },
  {
    id: "deepavali-2026",
    slug: "deepavali",
    title: "Deepavali (Festival of Lights)",
    date: "November 8, 2026",
    eventDate: "2026-11-08",
    category: "FESTIVAL",
    badge: "Festival of Lights",
    icon: "🪔",
    description:
      "The Hindu festival of lights, celebrating the triumph of good over evil with clay oil lamps, rangoli floor art, and sweets.",
    location: "Island-wide & Hindu Temples",
    imageUrl: "https://images.unsplash.com/photo-1514897575457-c4db467cf78e?w=800&q=80",
    details:
      "Visitor Experience: Hindu kovils across Colombo and the southern coast glow with clay diyas and colorful floral kolams. Traditional sweets are gifted to visitors.",
  },
  {
    id: "christmas-2026",
    slug: "christmas",
    title: "Christmas Day & Coastal Festivities",
    date: "December 25, 2026",
    eventDate: "2026-12-25",
    category: "HOLIDAY",
    badge: "Public Holiday",
    icon: "🎄",
    description:
      "Warm tropical festive celebrations, midnight choral services in historic colonial churches, and oceanfront dining.",
    location: "Island-wide & Southern Coast",
    imageUrl: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    details:
      "Visitor Experience: Enjoy Christmas on the sun-soaked beach or inside historic Galle Fort churches followed by festive seafood dinners at Ominiyet Villa.",
  },
];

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
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map(mapEventEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveEvents: API unreachable, falling back to defaults.", err);
  }
  return DEFAULT_EVENTS;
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
    console.warn(`fetchEventBySlug: API unreachable for slug '${slug}', checking defaults.`, err);
  }
  const found = DEFAULT_EVENTS.find((e) => e.slug === slug || e.id === slug);
  return found || null;
}
