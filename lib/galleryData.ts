export interface GalleryImageItem {
  id: string;
  imageUrl: string;
  title?: string;
  category?: string;
  displayOrder?: number;
  aspectRatio?: "tall" | "wide" | "square" | "normal";
}

export interface GalleryPaginatedResponse {
  items: GalleryImageItem[];
  hasMore: boolean;
  totalElements: number;
  page: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export const CURATED_FALLBACK_GALLERY: GalleryImageItem[] = [
  {
    id: "fb-1",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    title: "Barefoot Golden Sunset at Unawatuna Bay",
    category: "Ocean & Coastline",
    aspectRatio: "tall",
  },
  {
    id: "fb-2",
    imageUrl: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=1200&q=85",
    title: "Golden Hour Mountain Crests & Cloud Sea",
    category: "Highlands & Mist",
    aspectRatio: "wide",
  },
  {
    id: "fb-3",
    imageUrl: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=1200&q=85",
    title: "Aerial Coastal Skyline & Ocean Horizon",
    category: "City & Coast",
    aspectRatio: "normal",
  },
  {
    id: "fb-4",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    title: "Misty Alpine Ridge Exploration",
    category: "Trekking & Trails",
    aspectRatio: "square",
  },
  {
    id: "fb-5",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=85",
    title: "Still Lake Reflections at Dawn",
    category: "Highlands & Mist",
    aspectRatio: "tall",
  },
  {
    id: "fb-6",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=85",
    title: "Wildflower Valley Path in Morning Mist",
    category: "Nature Sanctuary",
    aspectRatio: "normal",
  },
  {
    id: "fb-7",
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=85",
    title: "Wild Leopard of Yala National Sanctuary",
    category: "Wildlife & Safari",
    aspectRatio: "tall",
  },
  {
    id: "fb-8",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85",
    title: "Sunset Over Granite Mountains",
    category: "Highlands & Mist",
    aspectRatio: "wide",
  },
  {
    id: "fb-9",
    imageUrl: "https://images.unsplash.com/photo-1507034589631-9433cc6bc453?w=1200&q=85",
    title: "Hot Air Balloon Drifting Above Tropical Valleys",
    category: "Sky Safari",
    aspectRatio: "square",
  },
  {
    id: "fb-10",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&q=85",
    title: "Cascading Forest Waterfalls",
    category: "Waterfalls & Rivers",
    aspectRatio: "tall",
  },
  {
    id: "fb-11",
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",
    title: "Emerald Ceylon Tea Country Highlands",
    category: "Highlands & Mist",
    aspectRatio: "normal",
  },
  {
    id: "fb-12",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=85",
    title: "Sigiriya 5th-Century Sky Citadel",
    category: "Culture & Heritage",
    aspectRatio: "wide",
  },
  {
    id: "fb-13",
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=85",
    title: "Ominiyet Villa Oceanfront Sunset Sanctuary",
    category: "Villa Sanctuary",
    aspectRatio: "tall",
  },
  {
    id: "fb-14",
    imageUrl: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1200&q=85",
    title: "Nine Arches Bridge Morning Mist Railway",
    category: "Highlands & Mist",
    aspectRatio: "wide",
  },
  {
    id: "fb-15",
    imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=85",
    title: "Dutch Ramparts & Lighthouse, Galle Fort",
    category: "Colonial Heritage",
    aspectRatio: "tall",
  },
  {
    id: "fb-16",
    imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=85",
    title: "Tropical Pool & Frangipani Garden Pavilion",
    category: "Villa Sanctuary",
    aspectRatio: "square",
  },
];

export async function fetchPaginatedGallery(
  page: number = 0,
  size: number = 20
): Promise<GalleryPaginatedResponse> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/gallery?page=${page}&size=${size}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch gallery (status: ${res.status})`);
    }

    const json = await res.json();
    if (json.success && json.data) {
      const { items, hasMore, totalElements } = json.data;
      if (Array.isArray(items) && items.length > 0) {
        return {
          items: items.map((item: any, idx: number) => ({
            id: item.id || `photo-${page}-${idx}`,
            imageUrl: item.imageUrl,
            title: item.title,
            category: item.category || "Villa Sanctuary",
            displayOrder: item.displayOrder,
          })),
          hasMore: Boolean(hasMore),
          totalElements: totalElements || items.length,
          page,
        };
      }
    }

    // If database returned 0 items on page 0, fallback to curated high-resolution photography
    if (page === 0) {
      return {
        items: CURATED_FALLBACK_GALLERY,
        hasMore: false,
        totalElements: CURATED_FALLBACK_GALLERY.length,
        page: 0,
      };
    }

    return {
      items: [],
      hasMore: false,
      totalElements: 0,
      page,
    };
  } catch (err) {
    // Graceful offline/fresh fallback for page 0
    if (page === 0) {
      return {
        items: CURATED_FALLBACK_GALLERY,
        hasMore: false,
        totalElements: CURATED_FALLBACK_GALLERY.length,
        page: 0,
      };
    }
    return {
      items: [],
      hasMore: false,
      totalElements: 0,
      page,
    };
  }
}
