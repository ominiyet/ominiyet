export interface RoomItem {
  id: string;
  slug: string;
  title: string;
  subTitle?: string;
  sub?: string;
  roomType?: string;
  price: string;
  period: string;
  guests: string;
  maxAdults?: number;
  maxChildren?: number;
  size: string;
  bedConfiguration?: string;
  image: string;
  primaryImage?: string;
  galleryImages?: string;
  videoUrl?: string;
  features: string[];
  notAllowedThings?: string[];
  overview?: string;
  displayOrder?: number;
  active?: boolean;
}

export const DEFAULT_ROOMS: RoomItem[] = [
  {
    id: "oceanfront-master-suite",
    slug: "oceanfront-master-suite",
    title: "Oceanfront Master Suite",
    subTitle: "Private balcony with uninterrupted 180° Indian Ocean sunset views, king-size four-poster teak bed, and open-air rain shower.",
    sub: "Private balcony with uninterrupted 180° Indian Ocean sunset views, king-size four-poster teak bed, and open-air rain shower.",
    roomType: "Master Suite",
    price: "$180",
    period: "per night",
    guests: "2 Adults + 1 Child",
    maxAdults: 2,
    maxChildren: 1,
    size: "65 m²",
    bedConfiguration: "1 Artisan King-size Four-poster Teak Bed",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80\nhttps://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80\nhttps://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80\nhttps://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Direct Ocean Sunset View",
      "Private Balcony",
      "Open-air Rain Shower",
      "Artisan King Teak Bed",
      "Complimentary Ceylon Tea & Coffee Bar",
      "High-speed Fiber WiFi",
      "Individually Controlled Air Conditioning",
      "Daily Gourmet Breakfast Included",
      "Mini Bar & Wine Cooler",
      "Organic Botanical Toiletries",
    ],
    notAllowedThings: [
      "Smoking is strictly prohibited inside the suite",
      "Pets are not allowed on the property",
      "Loud music or parties are not permitted",
      "Quiet hours observed between 10:00 PM and 07:00 AM",
      "No outside unregistered visitors after 09:00 PM without notice",
    ],
    overview: "Perched on the upper floor facing the pristine shoreline of Unawatuna, the Oceanfront Master Suite is the crown jewel of Ominiyet Villa. Featuring panoramic floor-to-ceiling glass doors opening onto an expansive hardwood veranda, you can savor the golden tropical sunset over the Indian Ocean in complete seclusion. Handcrafted antique teak furnishings, an open-air bathroom with tropical foliage, and customized butler assistance make this the ultimate coastal retreat.",
    displayOrder: 1,
    active: true,
  },
  {
    id: "tropical-garden-pool-villa",
    slug: "tropical-garden-pool-villa",
    title: "Tropical Garden Pool Villa",
    subTitle: "Secluded sanctuary surrounded by blooming frangipani trees with direct step-out access to the swimming pool.",
    sub: "Secluded sanctuary surrounded by blooming frangipani trees with direct step-out access to the swimming pool.",
    roomType: "Pool Villa",
    price: "$150",
    period: "per night",
    guests: "2 Adults",
    maxAdults: 2,
    maxChildren: 0,
    size: "52 m²",
    bedConfiguration: "1 King-size Custom Teak Bed",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80\nhttps://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80\nhttps://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Direct Step-out Pool Access",
      "Private Shaded Veranda",
      "Outdoor Garden Daybed",
      "Designer En-suite Bathroom",
      "Organic Botanical Toiletries",
      "High-speed WiFi",
      "Silent Inverter Air Conditioning",
      "Complimentary Fresh Coconut Welcome",
      "Mini Bar & Espresso Maker",
    ],
    notAllowedThings: [
      "No Smoking indoors",
      "No diving into swimming pool after 09:00 PM",
      "No pets allowed on property grounds",
      "No commercial photo shoots without prior written approval",
      "Quiet hours from 10:00 PM to 07:00 AM",
    ],
    overview: "Immerse yourself in lush Sri Lankan flora. The Tropical Garden Pool Villa opens directly onto the azure pool waters, framed by fragrant frangipani blossoms and tropical palms. Enjoy your morning Ceylon coffee on the private terrace daybed as songbirds fill the air.",
    displayOrder: 2,
    active: true,
  },
  {
    id: "two-bedroom-family-pavilion",
    slug: "two-bedroom-family-pavilion",
    title: "Two-Bedroom Family Pavilion",
    subTitle: "Expansive interconnecting suites tailored for families or groups desiring privacy, generous shared lounge, and courtyard.",
    sub: "Expansive interconnecting suites tailored for families or groups desiring privacy, generous shared lounge, and courtyard.",
    roomType: "Family Pavilion",
    price: "$280",
    period: "per night",
    guests: "4 - 5 Guests",
    maxAdults: 4,
    maxChildren: 2,
    size: "110 m²",
    bedConfiguration: "1 Master King Bed + 2 Twin Teak Beds + Optional Baby Cot",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    primaryImage: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
    galleryImages: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80\nhttps://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80\nhttps://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80",
    videoUrl: "https://www.youtube.com/watch?v=0h5o4y_e6_8",
    features: [
      "Two Independent En-suite Bedrooms",
      "Spacious Private Living Lounge",
      "Baby Cot / Extra Bed Available on Request",
      "Dedicated Host & Butler Assistance",
      "Complimentary High-speed WiFi",
      "Individual AC in Both Bedrooms",
      "Complimentary Kids Welcome Amenities",
      "Family Dining Table & Wet Bar",
    ],
    notAllowedThings: [
      "Strictly No Smoking inside bedrooms and living pavilion",
      "No Pets allowed on property grounds",
      "No wild parties or external amplifiers",
      "Children must be accompanied by adults around the pool area",
      "Quiet hours starting at 10:00 PM",
    ],
    overview: "Designed specifically for discerning families and traveling groups, the Two-Bedroom Family Pavilion blends authentic tropical architecture with generous modern comfort. Two luxurious bedrooms with private en-suite baths flank a vaulted central living lounge overlooking the private courtyard.",
    displayOrder: 3,
    active: true,
  },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

function mapRoomEntity(r: any): RoomItem {
  let features: string[] = [];
  if (r.features) {
    features = r.features
      .split("\n")
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  let notAllowedThings: string[] = [];
  if (r.notAllowedThings) {
    notAllowedThings = r.notAllowedThings
      .split("\n")
      .map((s: string) => s.trim())
      .filter(Boolean);
  }

  return {
    id: r.id,
    slug: r.slug || r.id,
    title: r.title,
    subTitle: r.subTitle,
    sub: r.subTitle,
    roomType: r.roomType || "Suite",
    price: r.price || "$150",
    period: r.period || "per night",
    guests: r.guests || "2 Adults",
    maxAdults: r.maxAdults ?? 2,
    maxChildren: r.maxChildren ?? 0,
    size: r.size || "50 m²",
    bedConfiguration: r.bedConfiguration || "1 King Bed",
    image: r.primaryImage || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    primaryImage: r.primaryImage,
    galleryImages: r.galleryImages,
    videoUrl: r.videoUrl,
    features: features.length > 0 ? features : ["High-speed WiFi", "Air Conditioning", "En-suite Bathroom"],
    notAllowedThings,
    overview: r.overview,
    displayOrder: r.displayOrder ?? 1,
    active: r.active ?? true,
  };
}

export async function fetchActiveRooms(): Promise<RoomItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/rooms`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map(mapRoomEntity);
      }
    }
  } catch (err) {
    console.warn("fetchActiveRooms: API unreachable, falling back to defaults.", err);
  }
  return DEFAULT_ROOMS;
}

export async function fetchRoomBySlug(slug: string): Promise<RoomItem | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/rooms/${slug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapRoomEntity(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchRoomBySlug: API unreachable for slug '${slug}', looking in defaults.`, err);
  }
  const found = DEFAULT_ROOMS.find((r) => r.slug === slug || r.id === slug);
  return found || null;
}
