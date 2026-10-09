export type FilterCategory = "all" | "cultural" | "beach" | "wildlife" | "honeymoon" | "adventure";

export interface PackageItem {
  id: string;
  slug: string;
  badge: { text: string; color: "amber" | "teal" | "blue" | "orange" };
  category: FilterCategory;
  image: string;
  meta: string;
  title: string;
  inclusions: string[];
  description: string;
  price: string;
  pricePer: string;
  link: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  itineraryDetails?: string;
}

export function getYouTubeVideoId(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

export const DEFAULT_PACKAGES: PackageItem[] = [
  {
    id: "cultural-triangle",
    slug: "cultural-triangle",
    badge: { text: "★ Bestseller", color: "amber" },
    category: "cultural",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=800&q=80",
    meta: "📅 7D / 6N · 👥 2–12 Pax · 🚗 Private",
    title: "Cultural Triangle & Hill Country Explorer",
    inclusions: ["🏨 Hotel", "🍳 Breakfast", "🧭 Guide", "🎟️ Entrances"],
    description:
      "Sigiriya Rock, Dambulla Cave Temple, Kandy Temple of the Tooth, scenic train to Ella — the quintessential Sri Lanka journey.",
    price: "$680",
    pricePer: "/ person",
    link: "/packages/cultural-triangle",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    itineraryDetails: "Day 1: Airport VIP reception & Sigiriya transfer\nDay 2: Morning Sigiriya Rock ascent & Minneriya safari\nDay 3: Dambulla Cave Temple & Kandy Sacred City\nDay 4: Temple of the Tooth & Kandy to Ella Scenic Train\nDay 5: Little Adam's Peak & Nine Arches Bridge\nDay 6: Yala Safari & Galle Fort sunset\nDay 7: Colombo luxury drop-off",
  },
  {
    id: "southern-coast",
    slug: "southern-coast",
    badge: { text: "Popular", color: "teal" },
    category: "beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    meta: "📅 5D / 4N · 👥 2–8 Pax · 🐋 Whale Watch",
    title: "Southern Coast & Whale Safari",
    inclusions: ["🏨 Hotel", "🍳 Breakfast", "🚗 Vehicle", "🐋 Whale"],
    description:
      "Galle Fort, Unawatuna, Mirissa whale watching, and Yala National Park — a perfect south-coast loop.",
    price: "$495",
    pricePer: "/ person",
    link: "/packages/southern-coast",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=1F8q2gGzB9o",
    itineraryDetails: "Day 1: Arrival & transfer to Ominiyet Villa / Galle Fort\nDay 2: Morning Mirissa luxury yacht whale watching & Coconut Tree Hill\nDay 3: Weligama surf session & turtle hatchery visit\nDay 4: Dawn Yala National park leopard tracking\nDay 5: Galle Ramparts shopping & airport departure",
  },
  {
    id: "honeymoon-escape",
    slug: "honeymoon-escape",
    badge: { text: "Honeymoon", color: "teal" },
    category: "honeymoon",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    meta: "📅 6D / 5N · 👥 Couples Only · 💆 Spa Incl.",
    title: "Romantic Sri Lanka Honeymoon",
    inclusions: ["🏨 Boutique", "🕯️ Candle Dinner", "💆 Spa", "🚗 Luxury"],
    description:
      "Beach villas, couple's spa rituals, sunset boat rides, and private beach dinners — crafted for two.",
    price: "$820",
    pricePer: "/ couple",
    link: "/packages/honeymoon",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=V3sD1XlV7wQ",
    itineraryDetails: "Day 1: Champagne welcome at Ominiyet Villa\nDay 2: Private couple's Ayurvedic herbal massage & secluded beach picnic\nDay 3: Sunset private catamaran cruise with fresh lobster dinner\nDay 4: Scenic Ella tea valley helicopter or private train transfer\nDay 5: Candlelit dinner by the ocean with live acoustic violinist\nDay 6: Breakfast in bed & chauffeur transfer",
  },
  {
    id: "yala-safari",
    slug: "yala-safari",
    badge: { text: "Wildlife", color: "blue" },
    category: "wildlife",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800&q=80",
    meta: "📅 4D / 3N · 👥 2–6 Pax · 🦁 Safari Incl.",
    title: "Yala & Udawalawe Wildlife Safari",
    inclusions: ["🏕️ Safari Lodge", "🍽️ Full Board", "🚙 Jeep", "🐘 Elephant"],
    description:
      "Yala's leopards, Udawalawe's elephant herds, and Bundala's flamingos — three parks in four days.",
    price: "$420",
    pricePer: "/ person",
    link: "/packages/wildlife-safari",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    itineraryDetails: "Day 1: Udawalawe Elephant Transit Home & evening reservoir drive\nDay 2: Full day deep Yala Block 1 & 2 leopard and sloth bear tracking\nDay 3: Bundala wetland bird sanctuary & flamingo lagoons\nDay 4: Morning wildlife safari & return transfer",
  },
  {
    id: "grand-tour",
    slug: "grand-tour",
    badge: { text: "Grand Tour", color: "amber" },
    category: "cultural",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=800&q=80",
    meta: "📅 10D / 9N · 👥 2–10 Pax · ⭐ Premium",
    title: "Complete Sri Lanka Grand Tour",
    inclusions: ["🏨 Hotel", "🍽️ Half Board", "✈️ Transfers", "🧭 Guide"],
    description:
      "North to south, ancient to modern — Anuradhapura, Sigiriya, Kandy, Ella, Yala, and Galle in one epic loop.",
    price: "$1,150",
    pricePer: "/ person",
    link: "/packages/grand-tour",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
    itineraryDetails: "Comprehensive 10-day loop covering the UNESCO golden triangle, central mist mountains, wild southern savannahs, and colonial ocean forts.",
  },
  {
    id: "jaffna-discovery",
    slug: "jaffna-discovery",
    badge: { text: "New 2026", color: "blue" },
    category: "adventure",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    meta: "📅 3D / 2N · 👥 2–8 Pax · 🏛️ Heritage",
    title: "Jaffna & North Sri Lanka Discovery",
    inclusions: ["🏨 Boutique", "🍳 Breakfast", "🚗 Vehicle", "🏛️ Temples"],
    description:
      "Singled out by Travel + Leisure 2026 — Jaffna's unique Tamil culture, ancient temples, and untouched coastline.",
    price: "$310",
    pricePer: "/ person",
    link: "/packages/jaffna-discovery",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=5VjWl-p4Yc4",
    itineraryDetails: "Explore Nallur Kandaswamy Kovil, Jaffna Dutch Fort, Delft Island wild horses, Casuarina Beach, and authentic northern crab curry feasts.",
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export async function fetchActivePackages(): Promise<PackageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (!res.ok) return DEFAULT_PACKAGES;
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((p: any) => {
        let cat: FilterCategory = "cultural";
        const cLower = (p.category || "").toLowerCase();
        if (["cultural", "beach", "wildlife", "honeymoon", "adventure"].includes(cLower)) {
          cat = cLower as FilterCategory;
        }

        const inclusionsList = (p.inclusions || "")
          .split(/[,·]+/)
          .map((s: string) => s.trim())
          .filter(Boolean);

        return {
          id: p.id,
          slug: p.slug || p.id,
          badge: {
            text: p.badgeText || "Recommended",
            color: "teal" as const,
          },
          category: cat,
          image: p.imageUrl,
          meta: p.meta || "Private Itinerary",
          title: p.title,
          inclusions: inclusionsList.length > 0 ? inclusionsList : ["Hotel", "Breakfast", "Guide", "Private AC"],
          description: p.description || "",
          price: p.price,
          pricePer: p.pricePer || "/ person",
          link: `/packages/${p.slug || p.id}`,
          galleryImages: p.galleryImages,
          youtubeVideoUrl: p.youtubeVideoUrl,
          itineraryDetails: p.itineraryDetails,
        };
      });
    }
    return DEFAULT_PACKAGES;
  } catch {
    return DEFAULT_PACKAGES;
  }
}
