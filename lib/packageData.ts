export type FilterCategory = "all" | "cultural" | "beach" | "wildlife" | "honeymoon" | "adventure";

export interface PackageItem {
  id: string;
  slug: string;
  badge?: { text: string; color: "amber" | "teal" | "purple" | "blue" | "orange" };
  category: FilterCategory;
  categoryLabel?: string;
  image: string;
  meta: string;
  days: string;
  pax?: string;
  vehicleType?: string;
  title: string;
  inclusions: string[];
  description: string;
  overview?: string;
  price: string;
  pricePer: string;
  link: string;
  route?: string;
  hotels?: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  itineraryDetails?: string;
  itinerary?: { day: number; title: string; desc: string }[];
  locationName?: string;
  latitude?: number;
  longitude?: number;
  displayOrder?: number;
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

export function formatCategoryBadge(categoryName?: string, categoryLabel?: string, days?: string): string {
  const raw = (categoryLabel || categoryName || "").trim();
  if (raw) {
    const rangeMatch = raw.match(/^(\d+)\s*-\s*(\d+)[\s-]*(?:days?|nights?)[\s-]*(?:tours?)?$/i);
    if (rangeMatch) {
      return `${rangeMatch[1]} - ${rangeMatch[2]} Days`;
    }
    const singleMatch = raw.match(/^(\d+)\s*days?(?:\s*tours?)?$/i);
    if (singleMatch) {
      const num = parseInt(singleMatch[1], 10);
      return num === 1 ? "1 Day" : `${num} Days`;
    }
    if (/^\d+\s*-\s*\d+\s*days?$/i.test(raw)) {
      return raw.replace(/days?/i, "Days");
    }
    return raw;
  }

  if (days) {
    const rangeMatch = days.match(/(\d+)\s*-\s*(\d+)[\s-]*(?:days?|nights?)/i);
    if (rangeMatch) {
      return `${rangeMatch[1]} - ${rangeMatch[2]} Days`;
    }
    const daysMatch = days.match(/(\d+)\s*days?/i);
    if (daysMatch) {
      const num = parseInt(daysMatch[1], 10);
      return num === 1 ? "1 Day" : `${num} Days`;
    }
  }

  return "Tour";
}

/**
 * Checks if a category corresponds to a 1-day category (which should not be loaded).
 */
export function isOneDayCategory(cat?: { slug?: string; name?: string } | null): boolean {
  if (!cat) return false;
  const slug = (cat.slug || "").toLowerCase().trim();
  const name = (cat.name || "").toLowerCase().trim();

  if (
    slug === "1-day" ||
    slug === "1-day-tours" ||
    slug === "1-day-tour" ||
    slug === "1day" ||
    slug === "1day-tours"
  ) {
    return true;
  }

  if (/^1\s*day(\s*tours?)?$/i.test(name)) {
    return true;
  }

  const badge = formatCategoryBadge(slug, name);
  if (badge.toLowerCase() === "1 day" || badge.toLowerCase() === "1 day tour") {
    return true;
  }

  return false;
}

/**
 * Checks if a package is a 1-day tour (which should not be loaded).
 */
export function isOneDayTour(pkg?: PackageItem | null): boolean {
  if (!pkg) return false;

  const cat = (pkg.category || "").toLowerCase().trim();
  const catLabel = (pkg.categoryLabel || "").toLowerCase().trim();
  const days = (pkg.days || "").toLowerCase().trim();
  const badge = formatCategoryBadge(pkg.category, pkg.categoryLabel, pkg.days).toLowerCase().trim();

  // Explicit 1-day category / label / badge
  if (
    cat === "1-day" ||
    cat === "1-day-tours" ||
    cat === "1-day-tour" ||
    cat === "1day" ||
    cat === "1day-tours" ||
    catLabel === "1 day" ||
    catLabel === "1 day tour" ||
    catLabel === "1 day tours" ||
    catLabel === "1-day" ||
    catLabel === "1-day-tours" ||
    badge === "1 day" ||
    badge === "1 day tour"
  ) {
    return true;
  }

  // If days string is literally 1 day and not a range like 1 - 2 Days
  const hasRange = /\d+\s*-\s*\d+/i.test(`${cat} ${catLabel} ${days} ${badge}`);
  if (!hasRange) {
    if (/^1\s*day(\s*tour)?$/i.test(catLabel)) return true;
    if (/^1\s*day/i.test(days) && !/nights?/i.test(days)) return true;
    if (days.includes("1 day") && !days.includes("night") && !hasRange) return true;
  }

  return false;
}

/**
 * Extracts numerical days for duration sorting (e.g. 1 - 2 Days -> 2, 1 - 7 Days -> 7, 1 - 12 Days -> 12).
 */
export function extractTourDays(pkg?: PackageItem | null): number {
  if (!pkg) return 999;

  const catText = `${pkg.categoryLabel || ""} ${pkg.category || ""}`;

  // 1. Check range in categoryLabel or category e.g. "1 - 7 day tours", "1-12-day-tours"
  const catRange = catText.match(/(\d+)\s*-\s*(\d+)[\s-]*(?:days?|nights?)/i);
  if (catRange) {
    return parseInt(catRange[2], 10);
  }

  // 2. Check range in formatted badge e.g. "1 - 7 Days"
  const badge = formatCategoryBadge(pkg.category, pkg.categoryLabel, pkg.days);
  const badgeRange = badge.match(/(\d+)\s*-\s*(\d+)\s*Days?/i);
  if (badgeRange) {
    return parseInt(badgeRange[2], 10);
  }

  // 3. Check days string e.g. "4 Days / 3 Nights", "12 Days / 11 Nights", "6 Nights / 7 Days"
  if (pkg.days) {
    const rangeInDays = pkg.days.match(/(\d+)\s*-\s*(\d+)[\s-]*(?:days?|nights?)/i);
    if (rangeInDays) {
      return parseInt(rangeInDays[2], 10);
    }
    const singleInDays = pkg.days.match(/(\d+)\s*days?/i);
    if (singleInDays) {
      return parseInt(singleInDays[1], 10);
    }
    const nightsMatch = pkg.days.match(/(\d+)\s*nights?/i);
    if (nightsMatch) {
      return parseInt(nightsMatch[1], 10) + 1;
    }
  }

  // 4. Check single day in category e.g. "10-days"
  const catSingle = catText.match(/(\d+)\s*day/i);
  if (catSingle) {
    return parseInt(catSingle[1], 10);
  }

  // 5. Special / theme tours (e.g. Wild Safari) return 0 to place them nicely at the start
  return 0;
}

/**
 * Extracts numerical days for category sorting (e.g. 1 - 2 day tours -> 2, 1 - 12 day tours -> 12).
 */
export function extractCategoryDays(cat?: { slug?: string; name?: string } | null): number {
  if (!cat) return 999;
  const text = `${cat.name || ""} ${cat.slug || ""}`;

  const rangeMatch = text.match(/(\d+)\s*-\s*(\d+)[\s-]*(?:days?|nights?)/i);
  if (rangeMatch) {
    return parseInt(rangeMatch[2], 10);
  }

  const singleMatch = text.match(/(\d+)\s*day/i);
  if (singleMatch) {
    return parseInt(singleMatch[1], 10);
  }

  return 0;
}

/**
 * Sorts tour packages ascending by duration days (1 - 2 Days, 1 - 3 Days, ..., 1 - 7 Days, ..., 1 - 12 Days).
 */
export function sortPackagesAscending(packages: PackageItem[]): PackageItem[] {
  return [...packages].sort((a, b) => {
    const daysA = extractTourDays(a);
    const daysB = extractTourDays(b);

    // Both have duration days > 0
    if (daysA > 0 && daysB > 0) {
      if (daysA !== daysB) return daysA - daysB;
      const orderA = a.displayOrder ?? 999;
      const orderB = b.displayOrder ?? 999;
      if (orderA !== orderB) return orderA - orderB;
      return a.title.localeCompare(b.title);
    }

    // Special / theme tours (days === 0, e.g. Wild Safari) stay before day ranges
    if (daysA === 0 && daysB > 0) return -1;
    if (daysB === 0 && daysA > 0) return 1;

    // Both are theme tours
    const orderA = a.displayOrder ?? 999;
    const orderB = b.displayOrder ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.localeCompare(b.title);
  });
}

/**
 * Sorts categories ascending by duration days (1 - 2 Days, 1 - 3 Days, ..., 1 - 7 Days, ..., 1 - 12 Days).
 */
export function sortCategoriesAscending(categories: TourCategoryItem[]): TourCategoryItem[] {
  return [...categories].sort((a, b) => {
    if (a.slug === "all") return -1;
    if (b.slug === "all") return 1;

    const daysA = extractCategoryDays(a);
    const daysB = extractCategoryDays(b);

    if (daysA > 0 && daysB > 0) {
      if (daysA !== daysB) return daysA - daysB;
      return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
    }

    if (daysA === 0 && daysB > 0) return -1;
    if (daysB === 0 && daysA > 0) return 1;

    return (a.displayOrder ?? 999) - (b.displayOrder ?? 999);
  });
}

export function parsePackageDuration(pkg?: PackageItem | null): { days: number; nights: number; label: string } {
  if (!pkg) {
    return { days: 2, nights: 1, label: "1 - 2 Days" };
  }

  const badge = formatCategoryBadge(pkg.category, pkg.categoryLabel, pkg.days);

  // 1. Try explicit nights from days string
  if (pkg.days) {
    const nightsMatch = pkg.days.match(/(\d+)\s*nights?/i);
    const daysMatch = pkg.days.match(/(\d+)\s*days?/i);
    if (nightsMatch && daysMatch) {
      return {
        days: parseInt(daysMatch[1], 10),
        nights: parseInt(nightsMatch[1], 10),
        label: badge,
      };
    }
    if (nightsMatch) {
      const n = parseInt(nightsMatch[1], 10);
      return { days: n + 1, nights: n, label: badge };
    }
  }

  // 2. Try range from category/days e.g. "1 - 4 day tours" or "1 - 4 Days"
  const text = `${pkg.category || ""} ${pkg.categoryLabel || ""} ${pkg.days || ""}`;
  const rangeMatch = text.match(/(\d+)\s*-\s*(\d+)\s*day/i);
  if (rangeMatch) {
    const upper = parseInt(rangeMatch[2], 10);
    const nights = Math.max(1, upper - 1);
    return { days: upper, nights, label: badge };
  }

  // 3. Try single day match e.g. "1 day tours", "4 days"
  const singleMatch = text.match(/(\d+)\s*day/i);
  if (singleMatch) {
    const d = parseInt(singleMatch[1], 10);
    const nights = d === 1 ? 1 : d - 1;
    return { days: d, nights, label: badge };
  }

  // 4. Try itinerary steps length
  if (pkg.itinerary && pkg.itinerary.length > 0) {
    const d = pkg.itinerary.length;
    return { days: d, nights: Math.max(1, d - 1), label: badge };
  }

  return { days: 2, nights: 1, label: badge || "1 - 2 Days" };
}

export function calculateAutoCheckOutDate(checkInDateStr: string, pkg?: PackageItem | null): string {
  if (!checkInDateStr) return "";
  const { nights } = parsePackageDuration(pkg);
  const [y, m, d] = checkInDateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + Math.max(1, nights));
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const DEFAULT_PACKAGES: PackageItem[] = [
  {
    id: "sigiriya-gateway-2d",
    slug: "sigiriya-dambulla-heritage-gateway",
    title: "Sigiriya Lion Rock & Cultural Heritage",
    category: "cultural",
    categoryLabel: "1 - 2 Days",
    days: "2 Days / 1 Night",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or VIP Van",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    meta: "2 Days / 1 Night",
    inclusions: ["Private A/C Vehicle with Chauffeur", "Sigiriya & Dambulla Sightseeing", "4-Star Hotel Stay with Breakfast", "All Highway & Parking Tolls"],
    description: "Explore the ancient 5th-century Sigiriya Sky Fortress and Dambulla Golden Rock Temple with private chauffeur.",
    overview: "Explore the ancient 5th-century Sigiriya Sky Fortress and Dambulla Golden Rock Temple with private chauffeur.",
    price: "$240",
    pricePer: "per person",
    link: "/packages/sigiriya-dambulla-heritage-gateway",
    route: "Bandaranaike Airport → Dambulla → Sigiriya → Negombo",
    badge: { text: "Popular", color: "orange" },
  },
  {
    id: "kandy-tea-3d",
    slug: "kandy-tea-country-scenic-highlands",
    title: "Kandy & Tea Country Scenic Highlands",
    category: "adventure",
    categoryLabel: "1 - 3 Days",
    days: "3 Days / 2 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private Luxury SUV or Van",
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    meta: "3 Days / 2 Nights",
    inclusions: ["Temple of the Sacred Tooth Relic", "Ceylon Tea Plantation & Factory", "Scenic Highland Chauffeur", "Boutique Hotel Stays"],
    description: "Experience misty hills, royal botanical gardens, tea factories, and panoramic mountain waterfalls.",
    overview: "Experience misty hills, royal botanical gardens, tea factories, and panoramic mountain waterfalls.",
    price: "$360",
    pricePer: "per person",
    link: "/packages/kandy-tea-country-scenic-highlands",
    route: "Colombo / Airport → Kandy → Nuwara Eliya → Colombo",
    badge: { text: "Scenic", color: "teal" },
  },
  {
    id: "cultural-wildlife-4d",
    slug: "cultural-triangle-wildlife-safari",
    title: "Cultural Triangle & Minneriya Wildlife Safari",
    category: "cultural",
    categoryLabel: "1 - 4 Days",
    days: "4 Days / 3 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private A/C Vehicle & 4x4 Jeep",
    image: "https://images.unsplash.com/photo-1578637387939-43c525550085?w=1200&q=80",
    meta: "4 Days / 3 Nights",
    inclusions: ["Sigiriya Lion Rock & Pidurangala", "Minneriya Wild Elephant Safari 4x4", "Kandy Temple & Cultural Dance", "Private Dedicated Guide"],
    description: "The classic Sri Lankan blend: ancient UNESCO world heritage wonders paired with wild elephant safari.",
    overview: "The classic Sri Lankan blend: ancient UNESCO world heritage wonders paired with wild elephant safari.",
    price: "$480",
    pricePer: "per person",
    link: "/packages/cultural-triangle-wildlife-safari",
    route: "Airport → Sigiriya → Minneriya → Kandy → Colombo",
    badge: { text: "Best Seller", color: "orange" },
  },
  {
    id: "south-coast-romance-4d",
    slug: "southern-coastline-galle-fort-romance",
    title: "Southern Coastline & Galle Fort Romance",
    category: "beach",
    categoryLabel: "1 - 4 Days",
    days: "4 Days / 3 Nights",
    pax: "2 – 4 Pax (Private)",
    vehicleType: "Private Luxury Sedan",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=80",
    meta: "4 Days / 3 Nights",
    inclusions: ["Bentota Oceanfront Stay", "Galle Dutch Fort Walking Tour", "Mirissa Whale Watching Cruise", "Madu River Mangrove Safari"],
    description: "Relax on golden sands, explore cobblestone UNESCO fort ramparts, and spot blue whales on the Indian Ocean.",
    overview: "Relax on golden sands, explore cobblestone UNESCO fort ramparts, and spot blue whales on the Indian Ocean.",
    price: "$510",
    pricePer: "per person",
    link: "/packages/southern-coastline-galle-fort-romance",
    route: "Airport → Bentota / Ominiyet Villa → Galle → Mirissa",
    badge: { text: "Trending", color: "blue" },
  },
  {
    id: "hill-country-ella-5d",
    slug: "hill-country-odyssey-ella-hikes",
    title: "Hill Country Odyssey & Ella Mountain Trails",
    category: "adventure",
    categoryLabel: "1 - 5 Days",
    days: "5 Days / 4 Nights",
    pax: "2 – 6 Pax (Private)",
    vehicleType: "Private A/C Minivan",
    image: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1200&q=80",
    meta: "5 Days / 4 Nights",
    inclusions: ["Nine Arch Bridge & Little Adam's Peak", "Kandy to Ella Scenic Train Tickets", "Tea Factory Guided Tour", "Private Chauffeur"],
    description: "Ride the world's most scenic blue train, hike misty mountain ridges, and visit historic tea estates.",
    overview: "Ride the world's most scenic blue train, hike misty mountain ridges, and visit historic tea estates.",
    price: "$620",
    pricePer: "per person",
    link: "/packages/hill-country-odyssey-ella-hikes",
    route: "Airport → Kandy → Nuwara Eliya → Ella → Bentota",
    badge: { text: "Adventure", color: "purple" },
  },
  {
    id: "classic-ceylon-6d",
    slug: "classic-ceylon-highlights-journey",
    title: "Classic Ceylon Highlights & Yala Safari",
    category: "wildlife",
    categoryLabel: "1 - 6 Days",
    days: "6 Days / 5 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private A/C Vehicle & Jeep",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1200&q=80",
    meta: "6 Days / 5 Nights",
    inclusions: ["Sigiriya Fortress & Dambulla Caves", "Temple of the Tooth & Botanical Gardens", "Yala Leopard Safari 4x4", "Galle Dutch Fort Sunset Walk"],
    description: "A comprehensive journey through ancient cities, tea highlands, wild leopard safaris, and colonial sea forts.",
    overview: "A comprehensive journey through ancient cities, tea highlands, wild leopard safaris, and colonial sea forts.",
    price: "$750",
    pricePer: "per person",
    link: "/packages/classic-ceylon-highlights-journey",
    route: "Airport → Sigiriya → Kandy → Nuwara Eliya → Yala → Galle → Airport",
    badge: { text: "Recommended", color: "orange" },
  },
  {
    id: "grand-island-7d",
    slug: "grand-island-wonders-ceylon",
    title: "Grand Island Wonders of Sri Lanka",
    category: "cultural",
    categoryLabel: "1 - 7 Days",
    days: "7 Days / 6 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private Dedicated VIP Chauffeur Vehicle",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
    meta: "7 Days / 6 Nights",
    inclusions: ["All UNESCO Cultural Triangle Sites", "Scenic Hill Country & Tea Processing", "Yala National Park Safari", "South Coast Beach & Fort Escapes"],
    description: "The ultimate 7-day Sri Lankan expedition tailored with handpicked hotels, private chauffeur, and VIP experiences.",
    overview: "The ultimate 7-day Sri Lankan expedition tailored with handpicked hotels, private chauffeur, and VIP experiences.",
    price: "$890",
    pricePer: "per person",
    link: "/packages/grand-island-wonders-ceylon",
    route: "Colombo → Sigiriya → Kandy → Ella → Yala → Mirissa → Galle → Airport",
    badge: { text: "Featured", color: "orange" },
  },
  {
    id: "complete-panorama-8d",
    slug: "complete-sri-lanka-panorama-explorer",
    title: "Complete Sri Lanka Panorama Explorer",
    category: "adventure",
    categoryLabel: "1 - 8 Days",
    days: "8 Days / 7 Nights",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private Dedicated VIP Vehicle",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80",
    meta: "8 Days / 7 Nights",
    inclusions: ["Anuradhapura & Polonnaruwa Ruins", "Sigiriya, Dambulla & Kandy", "Nuwara Eliya Tea Country", "Yala Safari & Mirissa Beaches"],
    description: "An immersive 8-day private circuit encompassing sacred kingdoms, misty highlands, wildlife reserves, and tropical coastlines.",
    overview: "An immersive 8-day private circuit encompassing sacred kingdoms, misty highlands, wildlife reserves, and tropical coastlines.",
    price: "$980",
    pricePer: "per person",
    link: "/packages/complete-sri-lanka-panorama-explorer",
    route: "Negombo → Anuradhapura → Sigiriya → Kandy → Ella → Yala → Galle → Airport",
    badge: { text: "Exclusive", color: "purple" },
  },
  {
    id: "wild-safari-expedition",
    slug: "yala-udawalawe-wild-safari-expedition",
    title: "Yala & Udawalawe Big Game Wild Safari",
    category: "wildlife",
    categoryLabel: "Wild Safari",
    days: "2 Days / 1 Night",
    pax: "2 – 6 Pax (Private)",
    vehicleType: "Private 4x4 Safari Jeep & Chauffeur",
    image: "https://images.unsplash.com/photo-1581852017103-68ac65503877?w=1200&q=80",
    meta: "2 Days / 1 Night",
    inclusions: ["Yala Leopard & Bear Tracking Safari", "Udawalawe Elephant Transit Home Visit", "Jungle Eco-Lodge Stay", "Expert Naturalist Guide"],
    description: "Track elusive Sri Lankan leopards, wild elephant herds, sloth bears, and endemic birds in top national parks.",
    overview: "Track elusive Sri Lankan leopards, wild elephant herds, sloth bears, and endemic birds in top national parks.",
    price: "$320",
    pricePer: "per person",
    link: "/packages/yala-udawalawe-wild-safari-expedition",
    route: "South Coast / Airport → Udawalawe → Yala National Park → Drop-off",
    badge: { text: "Wildlife", color: "teal" },
  },
];

export interface TourCategoryItem {
  id: string;
  slug: string;
  name: string;
  description?: string;
  displayOrder?: number;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";

export function cleanInclusionItem(text: string): string {
  if (!text) return "";
  let cleaned = text.trim();
  // Strip leading/trailing JSON bracket/quote artifacts e.g. ["item" or "]
  cleaned = cleaned.replace(/^\[\s*["']?/, "").replace(/["']?\s*\]$/, "");
  cleaned = cleaned.replace(/^["']/, "").replace(/["']$/, "");
  return cleaned.trim();
}

export function parseInclusions(raw?: string): string[] {
  if (!raw) return [];
  let result: string[] = [];

  // Try JSON parse first
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      result = parsed.map((item) => cleanInclusionItem(String(item))).filter(Boolean);
      if (result.length > 0) return result;
    }
  } catch {
    // Continue with string parsing
  }

  // Handle newline or comma separated
  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) {
    result = lines.map(cleanInclusionItem).filter(Boolean);
  } else if (lines.length === 1) {
    if (lines[0].includes(",")) {
      result = lines[0].split(",").map(cleanInclusionItem).filter(Boolean);
    } else {
      result = [cleanInclusionItem(lines[0])].filter(Boolean);
    }
  }

  return result;
}

export function parseGalleryImages(galleryImages?: string, mainImage?: string): string[] {
  const images: string[] = [];
  if (mainImage && mainImage.trim()) {
    images.push(mainImage.trim());
  }

  if (galleryImages) {
    // Try JSON array first
    try {
      const parsed = JSON.parse(galleryImages);
      if (Array.isArray(parsed)) {
        parsed.forEach((img) => {
          const s = String(img).trim();
          if (s && !images.includes(s)) images.push(s);
        });
      }
    } catch {
      // Split by comma or newline
      const items = galleryImages.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
      items.forEach((url) => {
        if (url && !images.includes(url)) images.push(url);
      });
    }
  }

  if (images.length === 0) {
    images.push("https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80");
  }

  return images;
}

export interface RawPackageDto {
  id: string;
  slug?: string;
  title: string;
  category?: string;
  categoryLabel?: string;
  badgeText?: string;
  badgeColor?: string;
  days?: string;
  pax?: string;
  vehicleType?: string;
  price?: string | number;
  pricePer?: string;
  imageUrl?: string;
  galleryImages?: string;
  youtubeVideoUrl?: string;
  route?: string;
  overview?: string;
  inclusions?: string;
  itinerary?: string | { day: number; title: string; desc: string }[];
  hotels?: string;
  locationName?: string;
  latitude?: number;
  longitude?: number;
  displayOrder?: number;
}

interface RawCategoryDto {
  id: string;
  slug?: string;
  name: string;
  description?: string;
  displayOrder?: number;
}

export function mapPackageDto(p: RawPackageDto): PackageItem {
  const inclusions = parseInclusions(p.inclusions);

  let itinerary: { day: number; title: string; desc: string }[] | undefined = undefined;
  if (p.itinerary) {
    if (Array.isArray(p.itinerary)) {
      itinerary = p.itinerary;
    } else if (typeof p.itinerary === "string") {
      try {
        itinerary = JSON.parse(p.itinerary);
      } catch {
        itinerary = undefined;
      }
    }
  }

  const badgeColor =
    p.badgeColor === "teal" || p.badgeColor === "purple" || p.badgeColor === "blue" || p.badgeColor === "orange"
      ? p.badgeColor
      : "amber";

  return {
    id: p.id,
    slug: p.slug || p.id,
    badge: p.badgeText ? { text: p.badgeText, color: badgeColor } : undefined,
    category: (p.category || "cultural") as FilterCategory,
    categoryLabel: p.categoryLabel || p.category?.toUpperCase(),
    image: p.imageUrl || "",
    meta: p.days || "",
    days: p.days || "",
    pax: p.pax || "",
    vehicleType: p.vehicleType || "",
    title: p.title || "",
    inclusions: inclusions,
    description: p.overview || "",
    overview: p.overview || "",
    price: p.price ? (p.price.toString().startsWith("$") ? p.price.toString() : `$${p.price}`) : "",
    pricePer: p.pricePer || "",
    link: `/packages/${p.slug || p.id}`,
    route: p.route,
    hotels: p.hotels,
    galleryImages: p.galleryImages,
    youtubeVideoUrl: p.youtubeVideoUrl,
    itinerary: itinerary,
    locationName: p.locationName,
    latitude: p.latitude,
    longitude: p.longitude,
    displayOrder: p.displayOrder,
  };
}

export async function fetchTourCategories(): Promise<TourCategoryItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/tour-categories`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const rawCats: TourCategoryItem[] = json.data
          .filter((c: RawCategoryDto) => !isOneDayCategory(c))
          .map((c: RawCategoryDto) => ({
            id: c.id,
            slug: c.slug || c.id,
            name: c.name,
            description: c.description,
            displayOrder: c.displayOrder,
          }));

        const sortedCats = sortCategoriesAscending(rawCats);
        return [
          { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
          ...sortedCats,
        ];
      }
    }
  } catch (err) {
    console.warn("fetchTourCategories: API unreachable.", err);
  }

  const fallbackCats: TourCategoryItem[] = [
    { id: "wild-safari", slug: "wild-safari", name: "Wild Safari", displayOrder: 1 },
    { id: "1-2-days", slug: "1-2-day-tours", name: "1 - 2 day tours", displayOrder: 2 },
    { id: "1-3-days", slug: "1-3-day-tours", name: "1 - 3 day tours", displayOrder: 3 },
    { id: "1-4-days", slug: "1-4-day-tours", name: "1 - 4 day tours", displayOrder: 4 },
    { id: "1-5-days", slug: "1-5-day-tours", name: "1 - 5 day tours", displayOrder: 5 },
    { id: "1-6-days", slug: "1-6-day-tours", name: "1 - 6 day tours", displayOrder: 6 },
    { id: "1-7-days", slug: "1-7-day-tours", name: "1 - 7 day tours", displayOrder: 7 },
    { id: "1-8-days", slug: "1-8-day-tours", name: "1 - 8 day tours", displayOrder: 8 },
  ];

  return [
    { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
    ...sortCategoriesAscending(fallbackCats),
  ];
}

export async function fetchActivePackages(): Promise<PackageItem[]> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const mapped = json.data.map((p: RawPackageDto) => mapPackageDto(p));
        const nonOneDay = mapped.filter((p: PackageItem) => !isOneDayTour(p));
        return sortPackagesAscending(nonOneDay);
      }
    }
  } catch (err) {
    console.warn("fetchActivePackages: API unreachable.", err);
  }
  const defaultNonOneDay = DEFAULT_PACKAGES.filter((p) => !isOneDayTour(p));
  return sortPackagesAscending(defaultNonOneDay);
}

export async function fetchPackageById(idOrSlug: string): Promise<PackageItem | null> {
  if (!idOrSlug) return null;

  // 1. Try single item endpoint
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages/${idOrSlug}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return mapPackageDto(json.data);
      }
    }
  } catch (err) {
    console.warn(`fetchPackageById (${idOrSlug}) API call failed:`, err);
  }

  // 2. Fallback to active packages search from database
  try {
    const all = await fetchActivePackages();
    const found = all.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (found) return found;
  } catch (err) {
    console.warn("fetchPackageById fallback error:", err);
  }

  // 3. Fallback to 1-day tours
  const oneDay = DEFAULT_ONE_DAY_TOURS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (oneDay) return oneDay;

  return null;
}

export const DEFAULT_ONE_DAY_TOURS: PackageItem[] = [
  {
    id: "sigiriya-dambulla-1d",
    slug: "sigiriya-dambulla-one-day-tour",
    title: "Sigiriya Rock Fortress & Dambulla Cave Temple",
    category: "cultural",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Private A/C Chauffeur Vehicle",
      "Sigiriya Lion Rock Fortress Visit",
      "Dambulla Royal Cave Monastery",
      "Lunch & Mineral Water",
    ],
    description: "Full day excursion to the UNESCO World Heritage Sigiriya Lion Rock Fortress and Dambulla Golden Cave Temple.",
    overview: "Climb the iconic 5th-century rock citadel and explore the ancient painted cave monastery with a dedicated private chauffeur.",
    price: "$95",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Dambulla Cave Temple → Sigiriya Lion Rock → Drop-off",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "galle-madu-river-1d",
    slug: "galle-fort-madu-river-one-day-tour",
    title: "Galle Dutch Fort, Madu River & Turtle Hatchery",
    category: "cultural",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Private Chauffeur Guide",
      "Madu River Mangrove Boat Safari",
      "Kosgoda Sea Turtle Conservation",
      "Galle Fort UNESCO Walking Tour",
    ],
    description: "Scenic southern coastal day tour featuring 400-year-old Dutch ramparts, mangrove boat safari, and turtle sanctuary.",
    overview: "Walk the historic UNESCO ramparts of Galle Fort, cruise the tranquil mangroves of Madu River, and visit sea turtles.",
    price: "$85",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Madu River Boat Safari → Sea Turtle Hatchery → Galle Dutch Fort → Drop-off",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "kandy-temple-tooth-1d",
    slug: "kandy-temple-tooth-botanical-gardens-1d",
    title: "Kandy Sacred Temple of the Tooth & Botanical Gardens",
    category: "cultural",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Temple of the Sacred Tooth Relic",
      "Peradeniya Royal Botanical Gardens",
      "Tea Plantation & Tasting",
      "Private Chauffeur",
    ],
    description: "Journey into the misty hill capital of Kandy to visit Sri Lanka's holiest Buddhist shrine and lush royal gardens.",
    overview: "Experience royal Kandy with visits to the Sacred Tooth Relic, Peradeniya Botanical Gardens, and scenic tea hills.",
    price: "$90",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Kadugannawa Pass → Temple of the Tooth → Peradeniya Gardens → Return",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "yala-safari-1d",
    slug: "yala-national-park-safari-1d",
    title: "Yala National Park Leopard Safari Day Tour",
    category: "wildlife",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 6 Pax (Private)",
    vehicleType: "Private Vehicle & 4x4 Jeep",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Private 4x4 Safari Jeep",
      "Yala Park Tracker & Driver",
      "Leopard & Elephant Tracking",
      "Highway Tolls & Pick-up",
    ],
    description: "Thrilling full day safari into Yala National Park, tracking wild leopards, elephants, and exotic birds.",
    overview: "Embark on an exhilarating private 4x4 jeep safari tracking leopards, sloth bears, wild elephants, and birds.",
    price: "$140",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Yala Park Entry → 4-Hour 4x4 Safari → Drop-off",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "mirissa-whale-1d",
    slug: "mirissa-whale-watching-galle-1d",
    title: "Mirissa Blue Whale Watching & Coconut Tree Hill",
    category: "wildlife",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Early Morning Whale Boat Cruise",
      "Dolphin & Whale Watching",
      "Coconut Tree Hill Photoshoot",
      "Private Chauffeur",
    ],
    description: "Cruise into the deep Indian Ocean off Mirissa to witness majestic blue whales and playful spinner dolphins.",
    overview: "Witness giant blue whales in their natural ocean habitat and visit the famous Coconut Tree Hill viewpoint.",
    price: "$110",
    pricePer: "per person",
    link: "/packages",
    route: "Early Pick-up → Mirissa Harbour Boat → Whale Safari → Coconut Tree Hill → Return",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "udawalawe-safari-1d",
    slug: "udawalawe-elephant-safari-1d",
    title: "Udawalawe Wild Elephant Safari & Transit Home",
    category: "wildlife",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 6 Pax (Private)",
    vehicleType: "Private Vehicle & 4x4 Jeep",
    image: "https://images.unsplash.com/photo-1581852017103-68ac6550407b?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Private 4x4 Safari Jeep",
      "Elephant Transit Home Feeding",
      "National Park Entrance Assistance",
      "Private Pick-up",
    ],
    description: "Get up close with massive herds of wild elephants and orphaned elephant calves feeding at the Transit Home.",
    overview: "The ultimate elephant safari in Sri Lanka with guaranteed sightings of wild herds roaming the open plains.",
    price: "$120",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Elephant Transit Home → Udawalawe Jeep Safari → Drop-off",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "nuwara-eliya-1d",
    slug: "nuwara-eliya-tea-country-waterfalls-1d",
    title: "Nuwara Eliya Tea Country & Ramboda Waterfalls",
    category: "adventure",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Ramboda Twin Waterfalls",
      "Ceylon Tea Factory & Tea Tasting",
      "Gregory Lake & Victoria Park",
      "Private Chauffeur",
    ],
    description: "Breathtaking highland day tour through misty tea estates, cascading waterfalls, and British colonial gardens.",
    overview: "Escape into the cool misty mountains of Little England with tea tastings, waterfall vistas, and scenic lake walks.",
    price: "$105",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Ramboda Falls → Damro Labookellie Tea Estate → Gregory Lake → Drop-off",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "kitulgala-rafting-1d",
    slug: "kitulgala-white-water-rafting-1d",
    title: "Kitulgala White Water Rafting & Jungle Canyoning",
    category: "adventure",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "2 – 8 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1507034589631-9433cc6bc453?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "Kelani River White Water Rafting",
      "Jungle Stream Canyoning & Sliding",
      "Safety Gear & Certified Instructor",
      "Buffet Lunch",
    ],
    description: "Action-packed adrenaline day tour rafting down Grade 3 & 4 rapids and sliding down natural jungle rock pools.",
    overview: "Conquer the foaming white water rapids of the Kelani River in Kitulgala with certified adventure river guides.",
    price: "$80",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Kitulgala Adventure Base → Rafting & Canyoning → Riverside Lunch → Return",
    badge: { text: "1 Day", color: "amber" },
  },
  {
    id: "sinharaja-trek-1d",
    slug: "sinharaja-rainforest-nature-trek-1d",
    title: "Sinharaja Rainforest Guided Trek & Waterfalls",
    category: "adventure",
    categoryLabel: "1 Day",
    days: "1 Day",
    pax: "1 – 6 Pax (Private)",
    vehicleType: "Private A/C Sedan or Van",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80",
    meta: "1 Day Tour",
    inclusions: [
      "UNESCO Rainforest Entry Pass",
      "Certified Wildlife Tracker Guide",
      "Jungle Waterfall Swim",
      "Private Chauffeur",
    ],
    description: "Guided nature expedition through Sri Lanka's last primary tropical rainforest, spotting endemic birds and wildlife.",
    overview: "Walk beneath ancient giant canopies in the UNESCO World Heritage Sinharaja Forest Reserve with expert naturalists.",
    price: "$95",
    pricePer: "per person",
    link: "/packages",
    route: "Pick-up → Kudawa Entrance → 4-Hour Forest Trek & Waterfalls → Return",
    badge: { text: "1 Day", color: "amber" },
  },
];

export async function fetchOneDayTours(): Promise<PackageItem[]> {
  try {
    // 1. Try public 1-day endpoint
    const res = await fetch(`${API_BASE}/api/v1/public/packages/one-day`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const mapped: PackageItem[] = json.data.map((p: RawPackageDto) => mapPackageDto(p));
        const apiIds = new Set(mapped.map((p: PackageItem) => p.id));
        const apiSlugs = new Set(mapped.map((p: PackageItem) => p.slug));
        const fallbacks = DEFAULT_ONE_DAY_TOURS.filter((d: PackageItem) => !apiIds.has(d.id) && !apiSlugs.has(d.slug));
        return [...mapped, ...fallbacks];
      }
    }
  } catch (err) {
    console.warn("fetchOneDayTours endpoint failed, falling back to all packages filter:", err);
  }

  // 2. Try fetching from general packages if any are 1-day
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const mapped: PackageItem[] = json.data.map((p: RawPackageDto) => mapPackageDto(p));
        const oneDayApi = mapped.filter((p: PackageItem) => isOneDayTour(p));
        if (oneDayApi.length > 0) {
          const apiIds = new Set(oneDayApi.map((p: PackageItem) => p.id));
          const apiSlugs = new Set(oneDayApi.map((p: PackageItem) => p.slug));
          const fallbacks = DEFAULT_ONE_DAY_TOURS.filter((d: PackageItem) => !apiIds.has(d.id) && !apiSlugs.has(d.slug));
          return [...oneDayApi, ...fallbacks];
        }
      }
    }
  } catch (err) {
    console.warn("fetchOneDayTours general API fallback:", err);
  }

  return DEFAULT_ONE_DAY_TOURS;
}


