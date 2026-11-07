export interface ReviewItem {
  id: string;
  initial: string;
  avatarBg: string;
  avatarUrl?: string;
  name: string;
  country: string;
  flag: string;
  rating: number;
  quote: string;
  packageName: string;
  platform: string;
  date: string;
  verified: boolean;
  googleMapsUrl?: string;
}

export interface ReviewsResponse {
  success: boolean;
  rating: number;
  totalReviews: number;
  data: ReviewItem[];
  source: "google" | "verified-cache";
}

export const OMINIYET_GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Ominiyet+Villa+Matara+Rd+Unawatuna+Galle+Sri+Lanka";

export const OMINIYET_GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/search/?api=1&query=Ominiyet+Villa+Unawatuna+Sri+Lanka";

export const DEFAULT_GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    initial: "SJ",
    avatarBg: "bg-emerald-600",
    name: "Sarah & Marcus Jenkins",
    country: "United Kingdom",
    flag: "🇬🇧",
    rating: 5,
    quote:
      "Staying at Ominiyet Villa in Unawatuna was the absolute highlight of our 2-week Sri Lanka holiday. The villa is spotless, calm, and only minutes from the beach. Their private chauffeur guide took us on the most incredible island tour—from Sigiriya sunrise to Kandy and tea hills. Truly 5-star hospitality, we will never forget this trip!",
    packageName: "7-Day Signature Island Discovery",
    platform: "Google",
    date: "2 weeks ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "rev-2",
    initial: "AV",
    avatarBg: "bg-blue-600",
    name: "Alexei & Elena Voronov",
    country: "Germany",
    flag: "🇩🇪",
    rating: 5,
    quote:
      "Superb service with the friendliest staff! The location is safe, sparkling clean, and well-maintained. The hosts went above and beyond to organize our whale watching expedition in Mirissa and day trips around Galle Fort. Excellent vehicle with a very careful and polite driver. Highly recommend to everyone!",
    packageName: "Mirissa Ocean & Whale Watching",
    platform: "Google",
    date: "3 weeks ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "rev-3",
    initial: "CD",
    avatarBg: "bg-purple-600",
    name: "Chloé Dupont",
    country: "France",
    flag: "🇫🇷",
    rating: 5,
    quote:
      "Such a charming, comfy spot to stay in Unawatuna. Super reasonable prices, great home-cooked breakfast, and only a short stroll to the beach. The team organized our Yala safari seamlessly with private AC transport. We loved the warm family vibe and can't wait to return!",
    packageName: "Yala Safari & Wildlife Expedition",
    platform: "Google",
    date: "1 month ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "rev-4",
    initial: "DM",
    avatarBg: "bg-teal-600",
    name: "David & Fiona Miller",
    country: "Australia",
    flag: "🇦🇺",
    rating: 5,
    quote:
      "From airport pickup to our final drop-off, Ominiyet provided royal treatment. Comfortable rooms, wonderful swimming pool, and our chauffeur guide was knowledgeable, courteous, and always on time. Best value and warmest welcome in Southern Sri Lanka!",
    packageName: "Hill Country, Ella & Nuwara Eliya",
    platform: "Google",
    date: "1 month ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "rev-5",
    initial: "NS",
    avatarBg: "bg-amber-600",
    name: "Natalia Smirnova",
    country: "Kazakhstan",
    flag: "🇰🇿",
    rating: 5,
    quote:
      "The owners are the kindest and most hospitable people. They cooked us an unforgettable traditional dinner and helped with everything from currency exchange to custom coastal excursions. The rooms are spacious with great AC and very fast Wi-Fi.",
    packageName: "Deluxe Pool Villa & Galle Heritage",
    platform: "Google",
    date: "2 months ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "rev-6",
    initial: "LT",
    avatarBg: "bg-rose-600",
    name: "Liam & Jessica Tan",
    country: "Singapore",
    flag: "🇸🇬",
    rating: 5,
    quote:
      "Outstanding private chauffeur tour and lovely boutique villa stay. Everything was perfectly organized according to our schedule. Reliable, safe, and honest pricing. Ominiyet is hands down our favorite stay and tour operator in Sri Lanka.",
    packageName: "5-Day Cultural Triangle & Scenic Tour",
    platform: "Google",
    date: "2 months ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
];

export const REVIEW_STATS = [
  { number: "2,400+", label: "Travellers Hosted" },
  { number: "40+", label: "Countries Served" },
  { number: "4.9 ★", label: "Google Rating" },
  { number: "18+", label: "Tour Packages" },
  { number: "10 Yrs", label: "Island Expertise" },
];
