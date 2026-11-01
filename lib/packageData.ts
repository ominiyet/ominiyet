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

  // Multi-day ranges like 1 - 2 Days, 1 - 3 Days, 1 - 10 Days are NEVER 1-day tours
  const hasRange = /\d+\s*-\s*\d+/i.test(`${cat} ${catLabel} ${days} ${badge}`);
  if (hasRange) {
    return false;
  }

  // Explicit 1-day category / label / badge
  if (
    cat === "1-day" ||
    cat === "1-day-tours" ||
    cat === "1-day-tour" ||
    cat === "1day" ||
    cat === "1day-tours" ||
    cat === "1 day" ||
    cat === "1 day tour" ||
    cat === "1 day tours" ||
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

  if (/^1\s*day(\s*tours?)?$/i.test(cat)) return true;
  if (/^1\s*day(\s*tours?)?$/i.test(catLabel)) return true;
  if (/^1\s*day/i.test(days) && !/nights?/i.test(days)) return true;
  if (days.includes("1 day") && !days.includes("night")) return true;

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
    id: "b5b42a44-f7f8-4e5e-ad8a-ae6200215b03",
    slug: "mirissa-whale-watching-ocean-adventure",
    title: "Mirissa Whale Watching & Ocean Adventure",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV/ Yot",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/e8faf7d6-6079-41f1-891b-42f48803b4e4.png",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "Experience world-famous whale watching in Mirissa with scenic ocean adventures and luxury private transport.",
    overview: "Experience world-famous whale watching in Mirissa with scenic ocean adventures and luxury private transport.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/mirissa-whale-watching-ocean-adventure",
    route: "Mirissa",
    badge: { text: "Featured Tour", color: "orange" },
  },
  {
    id: "4fe6b7fe-1bec-4fb3-bae7-223f676f15fa",
    slug: "the-golden-triangle-of-ceylon",
    title: "The Golden Triangle of Ceylon",
    category: "1-4-day-tours" as FilterCategory,
    categoryLabel: "1 - 4 day tours",
    days: "4 Days / 3 Nights",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/df29a2b5-eb43-4f2f-9f20-740043a462df.png",
    meta: "4 Days / 3 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "Explore the ancient cultural triangle including Sigiriya, Polonnaruwa, and Kandy with dedicated private chauffeur guide.",
    overview: "Explore the ancient cultural triangle including Sigiriya, Polonnaruwa, and Kandy with dedicated private chauffeur guide.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/the-golden-triangle-of-ceylon",
    route: "Airport → Sigiriya → Polonnaruwa → Kandy → Colombo / Airport",
    badge: { text: "Most Popular", color: "orange" },
  },
  {
    id: "f50ec29c-a353-474b-aa20-54bde9c80485",
    slug: "ceylon-unveiled-elephants-highlands-the-fort",
    title: "Ceylon Unveiled — Elephants, Highlands & the Fort",
    category: "1-4-day-tours" as FilterCategory,
    categoryLabel: "1 - 4 day tours",
    days: "4 Days / 3 Nights",
    pax: "1 to up Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/db5e8268-4a56-4d5d-8940-671cbcce2164.png",
    meta: "4 Days / 3 Nights",
    inclusions: [
      "Dedicated English-speaking Private Tour Guide / Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "An unforgettable journey connecting Kandy, Ella misty highlands, Udawalawe national park and the historic Galle Fort.",
    overview: "An unforgettable journey connecting Kandy, Ella misty highlands, Udawalawe national park and the historic Galle Fort.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/ceylon-unveiled-elephants-highlands-the-fort",
    route: "Airport → Kandy → Ella → Udawalawe → Galle → Airport",
    badge: { text: "Best Seller", color: "orange" },
  },
  {
    id: "29ab8953-b27c-49f2-9a19-648081ad2f90",
    slug: "ceylon-whispers-cultural-heritage-misty-hills-coastal-dreams",
    title: "Ceylon Whispers: Cultural Heritage, Misty Hills & Coastal Dreams",
    category: "1-7-day-tours" as FilterCategory,
    categoryLabel: "1 - 7 day tours",
    days: "7 DAYS / 6 NIGHTS",
    pax: "1 to up Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/11ed5404-2f20-43d3-b8d9-fa9ec7bd3964.jfif",
    meta: "7 Days / 6 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "A panoramic Sri Lankan circuit through Sigiriya, Kandy, Nuwara Eliya, Ella, Yala safari, and coastal beaches.",
    overview: "A panoramic Sri Lankan circuit through Sigiriya, Kandy, Nuwara Eliya, Ella, Yala safari, and coastal beaches.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/ceylon-whispers-cultural-heritage-misty-hills-coastal-dreams",
    route: "Airport → Sigiriya → Kandy → Nuwara Eliya/Nanu Oya → Ella → Yala → Mirissa → Galle → Airport",
    badge: { text: "9 Destinations • 1 Epic Journey", color: "orange" },
  },
  {
    id: "6cb30194-29bf-4d6f-9985-72947a3546f3",
    slug: "the-green-horizon-tour-cultural-heritage-highland-wilderness",
    title: "The Green Horizon Tour: Cultural Heritage & Highland Wilderness",
    category: "1-7-day-tours" as FilterCategory,
    categoryLabel: "1 - 7 day tours",
    days: "6 Nights / 7 Days",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/b175b825-31dc-4a45-b02c-2f1c2e8c4cf7.jfif",
    meta: "7 Days / 6 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "Immerse in lush highland tea country, scenic Belihuloya wilderness, and cultural landmarks across Sri Lanka.",
    overview: "Immerse in lush highland tea country, scenic Belihuloya wilderness, and cultural landmarks across Sri Lanka.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/the-green-horizon-tour-cultural-heritage-highland-wilderness",
    route: "Airport ➔ Sigiriya ➔ Kandy ➔ Nuwara Eliya ➔ Belihuloya ➔ Colombo ➔ Airport",
    badge: { text: "Highland Wilderness", color: "teal" },
  },
  {
    id: "8ae5b8bf-a187-4425-b2bb-39f76e9190ce",
    slug: "sri-lanka-grand-island-discovery-tour",
    title: "Sri Lanka Grand Island Discovery Tour",
    category: "1-9-days-tours" as FilterCategory,
    categoryLabel: "1 - 9 days tours",
    days: "9 Days / 8 Nights",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/5804f5de-594e-4667-b326-e060007db64f.png",
    meta: "9 Days / 8 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "Grand expedition covering cultural triangle, misty hills, wild leopards, and coastal heritage in ultimate comfort.",
    overview: "Grand expedition covering cultural triangle, misty hills, wild leopards, and coastal heritage in ultimate comfort.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/sri-lanka-grand-island-discovery-tour",
    route: "Airport / Hotel Pickup → Sigiriya → Kandy → Nuwara Eliya → Ella → Yala → Galle → Colombo → Airport",
    badge: { text: "Grand Island Discovery", color: "purple" },
  },
  {
    id: "90fc5e07-df01-41d9-8c8f-c49e707f9e24",
    slug: "culture-nature-adventure-tour",
    title: "Culture, Nature & Adventure Tour",
    category: "1-10-days-tour" as FilterCategory,
    categoryLabel: "1 - 10 Days tour",
    days: "10 Days / 09 Nights",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/6c64d4f5-ebfb-4647-8697-07b5a9d27c54.png",
    meta: "10 Days / 9 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "10 days connecting East Coast beaches, central cultural cities, misty peaks, and Southern wildlife safaris.",
    overview: "10 days connecting East Coast beaches, central cultural cities, misty peaks, and Southern wildlife safaris.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/culture-nature-adventure-tour",
    route: "Airport → Sigiriya → Trincomalee → Kandy → Nuwara Eliya → Ella → Yala Safari → Galle → Bentota → Airport",
    badge: { text: "Adventure Circuit", color: "blue" },
  },
  {
    id: "eb01c703-3390-4a3b-9dee-69c57e823e22",
    slug: "the-complete-ceylon-odyssey-heritage-highlands-wild-waves",
    title: "The Complete Ceylon Odyssey : Heritage, Highlands, Wild & Waves",
    category: "1-12-day-tours" as FilterCategory,
    categoryLabel: "1 - 12 day tours",
    days: "12 Days / 11 Nights",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/efd55f53-b7bf-4d51-a501-91ee767afd2b.jfif",
    meta: "12 Days / 11 Nights",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
      "Complimentary Chilled Bottled Water & Refreshing Towels",
      "Flexible Stops for Photography, Scenic Views & Refreshments",
      "All Parking Fees & Driver Accommodation Covered"
    ],
    description: "The complete 12-day luxury expedition covering every essential Sri Lankan destination from coast to highland peak.",
    overview: "The complete 12-day luxury expedition covering every essential Sri Lankan destination from coast to highland peak.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/the-complete-ceylon-odyssey-heritage-highlands-wild-waves",
    route: "Negombo • Sigiriya • Kandy • Nuwara Eliya • Ella • Yala • Mirissa • Galle",
    badge: { text: "100% Essential Sri Lanka", color: "orange" },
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
  const tryFetchCats = async (baseUrl: string) => {
    try {
      const res = await fetch(`${baseUrl}/api/v1/public/tour-categories`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const rawCats: TourCategoryItem[] = json.data.map((c: RawCategoryDto) => ({
            id: c.id,
            slug: c.slug || c.id,
            name: c.name,
            description: c.description,
            displayOrder: c.displayOrder,
          }));

          // Ensure 1-day tours category from database is included if backend public filter excluded it
          const hasOneDay = rawCats.some((c) => isOneDayCategory(c));
          if (!hasOneDay) {
            rawCats.push({
              id: "1-day-tours",
              slug: "1-day-tours",
              name: "1 day tours",
              displayOrder: 2,
            });
          }

          const sortedCats = sortCategoriesAscending(rawCats);
          return [
            { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
            ...sortedCats,
          ];
        }
      }
    } catch {
      return null;
    }
    return null;
  };

  // 1. Try configured API base
  const primaryCats = await tryFetchCats(API_BASE);
  if (primaryCats && primaryCats.length > 1) {
    return primaryCats;
  }

  // 2. Fallback to production API if local API is unreachable or returned empty
  if (API_BASE !== "https://api.ominiyet.com") {
    const liveCats = await tryFetchCats("https://api.ominiyet.com");
    if (liveCats && liveCats.length > 1) {
      return liveCats;
    }
  }

  return [
    { id: "all", slug: "all", name: "All Packages", displayOrder: 0 },
    { id: "1-day-tours", slug: "1-day-tours", name: "1 day tours", displayOrder: 1 },
    { id: "1-2day-tours", slug: "1-2day-tours", name: "1 - 2 day tours", displayOrder: 2 },
    { id: "1-3day-tours", slug: "1-3day-tours", name: "1 - 3 day tours", displayOrder: 3 },
    { id: "1-4-day-tours", slug: "1-4-day-tours", name: "1 - 4 day tours", displayOrder: 4 },
    { id: "1-5-day-tours", slug: "1-5-day-tours", name: "1 - 5 day tours", displayOrder: 5 },
    { id: "1-6-day-tours", slug: "1-6-day-tours", name: "1 - 6 day tours", displayOrder: 6 },
    { id: "1-7-day-tours", slug: "1-7-day-tours", name: "1 - 7 day tours", displayOrder: 7 },
    { id: "1-8-day-tours", slug: "1-8-day-tours", name: "1 - 8 day tours", displayOrder: 8 },
    { id: "1-9-days-tours", slug: "1-9-days-tours", name: "1 - 9 days tours", displayOrder: 9 },
    { id: "1-10-days-tour", slug: "1-10-days-tour", name: "1 - 10 Days tour", displayOrder: 10 },
    { id: "1-12-day-tours", slug: "1-12-day-tours", name: "1 - 12 day tours", displayOrder: 11 },
  ];
}

export async function fetchActivePackages(): Promise<PackageItem[]> {
  const tryFetchPkgs = async (baseUrl: string) => {
    try {
      // Parallel fetch for standard packages and dedicated one-day packages
      const [mainRes, oneDayRes] = await Promise.all([
        fetch(`${baseUrl}/api/v1/public/packages`, { cache: "no-store" }),
        fetch(`${baseUrl}/api/v1/public/packages/one-day`, { cache: "no-store" }).catch(() => null),
      ]);

      const pkgs: PackageItem[] = [];
      const seenIds = new Set<string>();

      if (mainRes.ok) {
        const json = await mainRes.json();
        if (json.success && Array.isArray(json.data)) {
          for (const raw of json.data) {
            const mapped = mapPackageDto(raw);
            if (!seenIds.has(mapped.id)) {
              seenIds.add(mapped.id);
              pkgs.push(mapped);
            }
          }
        }
      }

      if (oneDayRes && oneDayRes.ok) {
        const oneDayJson = await oneDayRes.json();
        if (oneDayJson.success && Array.isArray(oneDayJson.data)) {
          for (const raw of oneDayJson.data) {
            const mapped = mapPackageDto(raw);
            if (!seenIds.has(mapped.id)) {
              seenIds.add(mapped.id);
              pkgs.push(mapped);
            }
          }
        }
      }

      if (pkgs.length > 0) {
        return sortPackagesAscending(pkgs);
      }
    } catch {
      return null;
    }
    return null;
  };

  // 1. Try configured API base
  const primaryPkgs = await tryFetchPkgs(API_BASE);
  if (primaryPkgs && primaryPkgs.length > 0) {
    return primaryPkgs;
  }

  // 2. Fallback to production API if local API is unreachable or returned empty
  if (API_BASE !== "https://api.ominiyet.com") {
    const livePkgs = await tryFetchPkgs("https://api.ominiyet.com");
    if (livePkgs && livePkgs.length > 0) {
      return livePkgs;
    }
  }

  return sortPackagesAscending(DEFAULT_PACKAGES);
}

export const DEFAULT_ONE_DAY_PACKAGES: PackageItem[] = [
  {
    id: "b5b42a44-f7f8-4e5e-ad8a-ae6200215b03",
    slug: "mirissa-whale-watching-ocean-adventure",
    title: "Mirissa Whale Watching & Ocean Adventure",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 to up Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://pub-93110209c7254229a076cb2cd538c96c.r2.dev/tours/cover/e8faf7d6-6079-41f1-891b-42f48803b4e4.png",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
    ],
    description: "Discover the magic of the Indian Ocean with an unforgettable whale-watching experience in Mirissa, Sri Lanka. Cruise across sparkling blue waters and witness magnificent whales in their natural habitat.",
    overview: "Discover the magic of the Indian Ocean with an unforgettable whale-watching experience in Mirissa, Sri Lanka. Cruise across sparkling blue waters and witness magnificent whales in their natural habitat.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/mirissa-whale-watching-ocean-adventure",
    route: "Mirissa",
    badge: { text: "Whale Watching Experience", color: "amber" },
  },
  {
    id: "one-day-galle-fort-southern-heritage",
    slug: "galle-fort-southern-heritage-day-tour",
    title: "Galle Fort & Southern Coastline Heritage Day Tour",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=80",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
    ],
    description: "Explore the UNESCO-listed 17th-century Galle Dutch Fort, witness traditional stilt fishermen, visit sea turtle conservation centers, and enjoy a scenic mangrove boat safari on Madu River.",
    overview: "Explore the UNESCO-listed 17th-century Galle Dutch Fort, witness traditional stilt fishermen, visit sea turtle conservation centers, and enjoy a scenic mangrove boat safari on Madu River.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/mirissa-whale-watching-ocean-adventure",
    route: "Unawatuna • Galle Fort • Turtle Hatchery • Madu River",
    badge: { text: "UNESCO Heritage", color: "orange" },
  },
  {
    id: "one-day-sigiriya-dambulla-excursion",
    slug: "sigiriya-rock-dambulla-cave-day-excursion",
    title: "Sigiriya Lion Rock & Dambulla Cave Day Excursion",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
    ],
    description: "Conquer the world-famous 5th-century Sigiriya Lion Rock citadel rising dramatically above the forest canopy, followed by the golden cave temples of Dambulla filled with ancient Buddhist frescoes.",
    overview: "Conquer the world-famous 5th-century Sigiriya Lion Rock citadel rising dramatically above the forest canopy, followed by the golden cave temples of Dambulla filled with ancient Buddhist frescoes.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/the-golden-triangle-of-ceylon",
    route: "Hotel Pickup • Sigiriya Rock • Dambulla Cave Temple",
    badge: { text: "Ancient Wonder", color: "teal" },
  },
  {
    id: "one-day-udawalawe-wild-elephant-safari",
    slug: "udawalawe-wild-elephant-safari-day-tour",
    title: "Udawalawe Wild Elephant Safari Day Tour",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private Luxury Chauffeur + 4x4 Safari Jeep",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=80",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
    ],
    description: "Witness wild elephant herds roaming freely across Udawalawe National Park on an exclusive open-top 4x4 jeep safari, and observe orphaned calves being fed at the Elephant Transit Home.",
    overview: "Witness wild elephant herds roaming freely across Udawalawe National Park on an exclusive open-top 4x4 jeep safari, and observe orphaned calves being fed at the Elephant Transit Home.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/ceylon-unveiled-elephants-highlands-the-fort",
    route: "Hotel Pickup • Udawalawe National Park • Elephant Transit Home",
    badge: { text: "Wildlife Safari", color: "purple" },
  },
  {
    id: "one-day-kandy-heritage-tea-country",
    slug: "kandy-royal-heritage-tea-country-day-tour",
    title: "Kandy Royal Heritage & Scenic Tea Country Day Tour",
    category: "1-day-tours" as FilterCategory,
    categoryLabel: "1 day tours",
    days: "One day tour",
    pax: "1 – 8 Travelers (Private)",
    vehicleType: "Private A/C Luxury Van / Chauffeur SUV",
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    meta: "One day tour",
    inclusions: [
      "Dedicated English-speaking Private Chauffeur Guide",
      "VIP Air-Conditioned Vehicle with Fuel & Tolls Included",
    ],
    description: "Ascend to the royal hillside capital of Kandy to visit the sacred Temple of the Tooth Relic, stroll the lush Royal Botanical Gardens of Peradeniya, and tour a working Ceylon tea estate.",
    overview: "Ascend to the royal hillside capital of Kandy to visit the sacred Temple of the Tooth Relic, stroll the lush Royal Botanical Gardens of Peradeniya, and tour a working Ceylon tea estate.",
    price: "",
    pricePer: "Bespoke Custom Quote",
    link: "/packages/the-golden-triangle-of-ceylon",
    route: "Hotel Pickup • Temple of the Tooth • Peradeniya Gardens • Tea Factory",
    badge: { text: "Cultural Capital", color: "blue" },
  },
];

export async function fetchOneDayPackages(): Promise<PackageItem[]> {
  const tryFetch = async (baseUrl: string): Promise<PackageItem[] | null> => {
    try {
      const res = await fetch(`${baseUrl}/api/v1/public/packages/one-day`, { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          return json.data.map(mapPackageDto);
        }
      }
    } catch {
      return null;
    }
    return null;
  };

  // 1. Try configured local / env API
  const primary = await tryFetch(API_BASE);

  // 2. Try live production API if local failed
  const live = !primary && API_BASE !== "https://api.ominiyet.com" ? await tryFetch("https://api.ominiyet.com") : null;

  const dbPkgs = primary || live || [];

  // Merge with fallback curated 1-day tours so we always have a full attractive slider
  const merged: PackageItem[] = [...dbPkgs];
  const seenSlugsOrIds = new Set(merged.map((p) => p.slug || p.id));

  for (const def of DEFAULT_ONE_DAY_PACKAGES) {
    if (!seenSlugsOrIds.has(def.slug) && !seenSlugsOrIds.has(def.id)) {
      merged.push(def);
      seenSlugsOrIds.add(def.slug);
    }
  }

  return merged;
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

  // 3. Fallback to 1-day tours from database
  try {
    const dayTours = await fetchOneDayTours();
    const foundDay = dayTours.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (foundDay) return foundDay;
  } catch (err) {
    // ignore
  }

  return null;
}

export const DEFAULT_ONE_DAY_TOURS: PackageItem[] = [];

/**
 * Loads real database tour packages created under the "1 Day" category (slug "1-day-tours" or label "1 day tours" / "1 Day").
 * Zero dummy data is returned.
 */
export async function fetchOneDayTours(): Promise<PackageItem[]> {
  // 1. Try public 1-day dedicated endpoint
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages/one-day`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data.map((p: RawPackageDto) => mapPackageDto(p));
      }
    }
  } catch (err) {
    // ignore
  }

  // 2. Try category query param endpoint (?category=1-day-tours)
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages?category=1-day-tours`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const mapped: PackageItem[] = json.data.map((p: RawPackageDto) => mapPackageDto(p));
        const oneDayPkgs = mapped.filter((p: PackageItem) => isOneDayTour(p));
        if (oneDayPkgs.length > 0) {
          return oneDayPkgs;
        }
      }
    }
  } catch (err) {
    // ignore
  }

  // 3. Fallback to querying all active packages from database and filtering for "1 Day" category
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/packages`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        const mapped: PackageItem[] = json.data.map((p: RawPackageDto) => mapPackageDto(p));
        const oneDayPkgs = mapped.filter((p: PackageItem) => isOneDayTour(p));
        return oneDayPkgs;
      }
    }
  } catch (err) {
    console.warn("fetchOneDayTours database error:", err);
  }

  // Strictly real database data: return empty array if no 1-day tours found in DB
  return [];
}


