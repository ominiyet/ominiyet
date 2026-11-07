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
  "https://www.google.com/maps/search/?api=1&query=Ominiyet+Tours+Unawatuna+Sri+Lanka";

export const OMINIYET_GOOGLE_REVIEW_URL =
  "https://www.google.com/maps/search/?api=1&query=Ominiyet+Tours+Unawatuna+Sri+Lanka";

export const DEFAULT_GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: "google-rev-1",
    initial: "DS",
    avatarBg: "bg-purple-600",
    name: "Deomani Sinku",
    country: "Verified Traveler",
    flag: "🌍",
    rating: 5,
    quote:
      "We had a wonderful 6-day trip to Sri Lanka, and Soneth played a big part in making it such a great experience. We had planned our own itinerary, and Soneth did an excellent job of executing it smoothly.\n\nFrom transportation and hotel coordination to sightseeing and the little details along the way, everything was well managed. He was always helpful, punctual, and easy to communicate with, which made the whole trip very comfortable and stress-free.\n\nWe really enjoyed our time in Sri Lanka and are grateful to Soneth for taking care of everything so well. Would definitely recommend him to anyone planning a trip to Sri Lanka! 🇱🇰❤️",
    packageName: "6-Day Island Chauffeur Journey",
    platform: "Google",
    date: "1 week ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "google-rev-2",
    initial: "SD",
    avatarBg: "bg-blue-600",
    name: "Saurabh Dwivedi",
    country: "Verified Traveler",
    flag: "🌍",
    rating: 5,
    quote:
      "Great group. Soneth is best guide and person. Go for it. Highly recommended.",
    packageName: "Private Island Tour",
    platform: "Google",
    date: "2 days ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
  {
    id: "google-rev-3",
    initial: "KC",
    avatarBg: "bg-sky-600",
    name: "Kaveesh Chamidu",
    country: "Sri Lanka",
    flag: "🇱🇰",
    rating: 5,
    quote: "Best ❤️",
    packageName: "Ominiyet Tours Experience",
    platform: "Google",
    date: "1 month ago",
    verified: true,
    googleMapsUrl: OMINIYET_GOOGLE_REVIEW_URL,
  },
];

export const REVIEW_STATS = [
  { number: "2,400+", label: "Travellers Hosted" },
  { number: "40+", label: "Countries Served" },
  { number: "4.7 ★", label: "Google Rating" },
  { number: "18+", label: "Tour Packages" },
  { number: "10 Yrs", label: "Island Expertise" },
];
