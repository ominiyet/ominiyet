"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Users,
  Star,
  Check,
  Play,
  X,
  Flame,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  ExperienceItem,
  fetchActiveExperiences,
  getYouTubeVideoId,
} from "@/lib/experienceData";
import { motion, AnimatePresence } from "framer-motion";

interface ActivityCardData {
  id: string;
  slug: string;
  title: string;
  categoryLabel: string;
  location: string;
  duration: string;
  groupSize: string;
  image: string;
  description: string;
  inclusions: string[];
  bestSeason: string;
  rating: number;
  reviewCount: number;
  popular?: boolean;
  youtubeVideoUrl?: string;
  details?: string;
  rawItem: ExperienceItem;
}

const DEFAULT_ACTIVITY_PRESETS: Record<string, Partial<ActivityCardData>> = {
  "wildlife-safari": {
    categoryLabel: "Wildlife Safari",
    location: "Yala, Udawalawe & Minneriya",
    duration: "Full Day / 6 Hours",
    groupSize: "Private 4x4 Safari Jeep",
    bestSeason: "Year-Round (Best Feb – Jul)",
    inclusions: [
      "Dedicated 4x4 Safari Jeep & Chauffeur",
      "National Park Entrance Permits & Taxes",
      "English-Speaking Naturalist Tracker",
    ],
    rating: 4.9,
    reviewCount: 248,
    popular: true,
  },
  "scenic-train-journeys": {
    categoryLabel: "Scenic Trains",
    location: "Kandy to Ella Mountain Railway",
    duration: "4 – 6 Hours",
    groupSize: "Private / Reserved Seats",
    bestSeason: "Year-Round",
    inclusions: [
      "1st / 2nd Class Scenic Reserved Seats",
      "Chauffeur Station Transfers & Assistance",
      "Luggage Transfer Direct to Hotel",
    ],
    rating: 4.9,
    reviewCount: 312,
    popular: true,
  },
  "whale-watching": {
    categoryLabel: "Whale Watching",
    location: "Mirissa & Trincomalee",
    duration: "Half Day (Early Morning)",
    groupSize: "Certified Boat Charter",
    bestSeason: "Nov – Apr (South Coast)",
    inclusions: [
      "Certified Sea-Going Vessel & Captain",
      "Coast Guard Approved Safety Lifejackets",
      "Complimentary Morning Fruit & Tea",
    ],
    rating: 4.8,
    reviewCount: 194,
    popular: false,
  },
  "cultural-heritage-tours": {
    categoryLabel: "Culture & Heritage",
    location: "Sigiriya, Dambulla & Kandy",
    duration: "Full Day / Flexible",
    groupSize: "Private Chauffeur Tour",
    bestSeason: "Year-Round",
    inclusions: [
      "Licensed Tour Guide & Historian",
      "Sacred Temple & Rock Fortress Access",
      "Chilled Bottled Water & Wet Towels",
    ],
    rating: 5.0,
    reviewCount: 420,
    popular: true,
  },
  "surfing-water-sports": {
    categoryLabel: "Surfing & Ocean",
    location: "Weligama, Midigama & Arugam Bay",
    duration: "2 – 4 Hours",
    groupSize: "Private / Small Group",
    bestSeason: "Nov – Apr (South) / May – Sep (East)",
    inclusions: [
      "Surfboard Rental & Safety Leash",
      "Certified ISA Surf Instructor",
      "Beachside Locker & Fresh Towels",
    ],
    rating: 4.9,
    reviewCount: 165,
    popular: false,
  },
  "tea-plantation-walks": {
    categoryLabel: "Hill Country",
    location: "Nuwara Eliya & Ella",
    duration: "Half Day / 3 Hours",
    groupSize: "Private Walking Tour",
    bestSeason: "Year-Round",
    inclusions: [
      "Heritage Tea Factory Guided Walk",
      "Pure Ceylon Tea Tasting Session",
      "Scenic Hillside Photography Stops",
    ],
    rating: 4.8,
    reviewCount: 188,
    popular: false,
  },
  "beach-island-escapes": {
    categoryLabel: "Beach & Coast",
    location: "Mirissa, Bentota & Unawatuna",
    duration: "Full Day",
    groupSize: "Private AC Vehicle",
    bestSeason: "Nov – Apr (South & West Coast)",
    inclusions: [
      "Dedicated Private Chauffeur",
      "Snorkeling Masks & Coral Reef Access",
      "Fresh King Coconut Welcome Drink",
    ],
    rating: 4.9,
    reviewCount: 275,
    popular: true,
  },
  "food-cooking-tours": {
    categoryLabel: "Culinary & Dining",
    location: "Galle Fort & Village Kitchens",
    duration: "3 – 4 Hours",
    groupSize: "Private / Small Group",
    bestSeason: "Year-Round",
    inclusions: [
      "Fresh Spice & Fish Market Tour",
      "Clay-Pot Cooking Masterclass",
      "Multi-Course Traditional Lunch Feast",
    ],
    rating: 5.0,
    reviewCount: 152,
    popular: false,
  },
};

const INITIAL_FALLBACK_EXPERIENCES: ExperienceItem[] = [
  {
    id: "wildlife-safari",
    slug: "wildlife-safari",
    icon: "🦁",
    title: "Wildlife Safari",
    description: "Leopards, elephants, and sloth bears in Yala, Udawalawe, and Minneriya national parks.",
    badge: "8 safari packages available",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1000&q=80",
    link: "/activities?category=wildlife",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=u3O7F1eM7cM",
    details: "Sri Lanka ranks among the greatest wildlife hotspots in Asia. Yala boasts the highest leopard density in the world, while Udawalawe and Minneriya offer guaranteed encounters with wild elephants.",
  },
  {
    id: "scenic-train-journeys",
    slug: "scenic-train-journeys",
    icon: "🚂",
    title: "Scenic Train Journeys",
    description: "The Kandy to Ella railway — voted one of the world's most beautiful train rides through mist-covered tea gardens.",
    badge: "Included in 6 packages",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1000&q=80",
    link: "/activities?category=train",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=gT8Z0yP9e7k",
    details: "The legendary blue train winding through mountains, crossing the Nine Arch Bridge, and gliding past waterfall cascades.",
  },
  {
    id: "whale-watching",
    slug: "whale-watching",
    icon: "🐋",
    title: "Whale Watching",
    description: "Witness majestic Blue Whales and playful spinner dolphins along Mirissa and Trincomalee coastal sanctuaries.",
    badge: "Best: Nov – Apr",
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1000&q=80",
    link: "/activities?category=whales",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=T3sOqR2f54A",
    details: "Departing early morning from Mirissa harbor with experienced captains adhering to international marine mammal protection guidelines.",
  },
  {
    id: "cultural-heritage-tours",
    slug: "cultural-heritage-tours",
    icon: "🏛️",
    title: "Cultural Heritage Tours",
    description: "Eight UNESCO World Heritage Sites including Sigiriya Rock Fortress, Polonnaruwa, and the Temple of the Sacred Tooth.",
    badge: "8 UNESCO sites on island",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
    link: "/activities?category=culture",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=kYJvE22gU9s",
    details: "Explore over 2,500 years of recorded history, ancient irrigation marvels, and monumental stupas with our expert licensed historians.",
  },
  {
    id: "surfing-water-sports",
    slug: "surfing-water-sports",
    icon: "🏄",
    title: "Surfing & Water Sports",
    description: "Consistent point breaks for beginners to pros in Weligama, Midigama, and world-famous Arugam Bay.",
    badge: "Best surf: May – Sep",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1000&q=80",
    link: "/activities?category=surfing",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=7X8iX3lHq7o",
    details: "Warm tropical ocean waters year-round with professional certified instructors and tailored surfboard rentals.",
  },
  {
    id: "tea-plantation-walks",
    slug: "tea-plantation-walks",
    icon: "🍵",
    title: "Tea Plantation Walks",
    description: "Stroll through emerald hills in Nuwara Eliya and Ella, discovering century-old orthodox tea-making secrets.",
    badge: "Available year-round",
    image: "https://images.unsplash.com/photo-1566296517004-222edd957986?w=1000&q=80",
    link: "/activities?category=trekking",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=3u_sH4bUq7M",
    details: "Walk alongside friendly tea pluckers, tour colonial tea factories, and sample single-estate pure Ceylon black, green, and silver tip teas.",
  },
  {
    id: "beach-island-escapes",
    slug: "beach-island-escapes",
    icon: "🏖️",
    title: "Beach & Island Escapes",
    description: "Golden palm-fringed sands, sunset beach lounges, and serene secluded bays from Bentota to Tangalle.",
    badge: "12 beaches in our packages",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
    link: "/activities?category=surfing",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=5VjWl-p4Yc4",
    details: "Unwind on tropical coastlines with safe swimming bays, fresh seafood shacks, and vibrant coral snorkeling reefs.",
  },
  {
    id: "food-cooking-tours",
    slug: "food-cooking-tours",
    icon: "🍛",
    title: "Food & Cooking Tours",
    description: "Experience aromatic spice markets, fresh seafood auctions, and traditional clay-pot curry cooking classes.",
    badge: "4 culinary experiences",
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=1000&q=80",
    link: "/activities?category=wellness",
    youtubeVideoUrl: "https://www.youtube.com/watch?v=8K2s3uN9p1A",
    details: "Learn authentic Sri Lankan spice balances from village home cooks and savor fiery coconut sambols, fragrant curries, and warm hoppers.",
  },
];

export default function ExperiencesSection() {
  const [items, setItems] = useState<ExperienceItem[]>(INITIAL_FALLBACK_EXPERIENCES);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveExperiences();
        if (data && data.length > 0) {
          setItems(data);
        }
      } catch (err) {
        console.error("Failed to load experiences from database:", err);
      }
    }
    load();
  }, []);

  const videoId = selectedExperience
    ? getYouTubeVideoId(selectedExperience.youtubeVideoUrl)
    : null;

  // Convert each ExperienceItem into full ActivityCardData matching /activities
  const activities: ActivityCardData[] = items.map((item) => {
    const preset = DEFAULT_ACTIVITY_PRESETS[item.slug] || {};
    return {
      id: item.slug || item.id,
      slug: item.slug,
      title: item.title,
      categoryLabel: preset.categoryLabel || item.title,
      location: preset.location || "Sri Lanka Island-Wide",
      duration: preset.duration || "Half Day / Flexible",
      groupSize: preset.groupSize || "Private / Small Group",
      image: item.image || "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1000&q=80",
      description: item.description,
      inclusions: preset.inclusions || [
        "Dedicated Private Local Guide",
        "Entrance Permits & Tolls",
        "Chilled Tropical Mineral Water",
      ],
      bestSeason: preset.bestSeason || "Year-Round",
      rating: preset.rating || 4.9,
      reviewCount: preset.reviewCount || 180,
      popular: preset.popular ?? true,
      youtubeVideoUrl: item.youtubeVideoUrl,
      details: item.details,
      rawItem: item,
    };
  });

  const displayedActivities = activities.slice(0, visibleCount);

  return (
    <section className="w-full bg-[#FAF9F5] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Activities
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              What Will You Do in Sri Lanka?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Ancient ruins, jungle safaris, surf breaks, whale watching — every traveller
              finds their perfect Sri Lanka.
            </p>
          </div>

          <Link
            href="/activities"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group self-start md:self-end"
          >
            <span>All Activities</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Activities Grid - initially 3 elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedActivities.map((act, index) => {
            const hasVideo = !!getYouTubeVideoId(act.youtubeVideoUrl);

            return (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden border border-[#D4DDE5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group text-left"
              >
                {/* Image Section */}
                <div className="relative h-60 w-full overflow-hidden bg-stone-900">
                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1A1A2E] text-xs font-bold px-3 py-1 rounded-full shadow">
                    {act.categoryLabel}
                  </div>

                  {/* Top-Right Badges: Video & Popular */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10">
                    {hasVideo && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedExperience(act.rawItem);
                        }}
                        className="bg-black/60 hover:bg-red-600 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow backdrop-blur-xs transition-colors cursor-pointer"
                      >
                        <Play className="w-2.5 h-2.5 fill-white" />
                        <span>Tour Video</span>
                      </button>
                    )}

                    {act.popular && (
                      <div className="bg-[#FF6500] text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                        <Flame className="w-3 h-3" />
                        <span>Popular</span>
                      </div>
                    )}
                  </div>

                  {/* Location & Title overlay on image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/80 text-[11px] font-medium">{act.location}</p>
                    <h3 className="text-lg font-bold text-white leading-tight mt-0.5 line-clamp-1">
                      {act.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta stats: Duration, Group Size, Rating */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C6B7A] pb-4 mb-4 border-b border-[#D4DDE5]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF6500]" />
                        <span>{act.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#1A7A6E]" />
                        <span>{act.groupSize}</span>
                      </div>
                      <div className="flex items-center gap-1 ml-auto">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-[#1A1A2E]">{act.rating}</span>
                        <span className="text-stone-400">({act.reviewCount})</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-5 line-clamp-2">
                      {act.description}
                    </p>

                    {/* What's included checklist */}
                    {act.inclusions && act.inclusions.length > 0 && (
                      <div className="bg-[#F7F3ED] rounded-xl p-3.5 mb-5 border border-[#D4DDE5]/80">
                        <span className="text-[11px] font-bold text-[#1A1A2E] uppercase tracking-wider block mb-2">
                          Included in this package:
                        </span>
                        <div className="space-y-1.5">
                          {act.inclusions.slice(0, 3).map((inc, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                              <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="truncate">{inc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-4 border-t border-[#D4DDE5] flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#5C6B7A] font-medium">
                      Best: {act.bestSeason}
                    </span>

                    <a
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(
                        `Hi Ominiyet Villa! I'd like to book the "${act.title}" activity. Please let me know availability.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-md shadow-[#FF6500]/20 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      style={{ borderRadius: "9999px" }}
                    >
                      <span>Book on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Show Less Button */}
        {activities.length > 3 && (
          <div className="mt-8 sm:mt-12 flex items-center justify-center gap-3">
            {visibleCount < activities.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount(activities.length)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer group"
                style={{ borderRadius: "9999px" }}
              >
                <span>View More Activities ({activities.length - visibleCount} more)</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer group"
                style={{ borderRadius: "9999px" }}
              >
                <span>Show Less</span>
                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tour Detail & Video Modal */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-8"
            >
              {/* Modal Image / YouTube Header */}
              <div className="relative h-64 sm:h-72 w-full bg-black">
                {videoId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={selectedExperience.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={selectedExperience.image}
                    alt={selectedExperience.title}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedExperience(null)}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedExperience.icon}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1A7A6E]/10 text-[#1A7A6E]">
                        {selectedExperience.badge}
                      </span>
                      <span className="text-xs text-gray-400">Curated by Ominiyet</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E] mt-0.5">
                      {selectedExperience.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  {selectedExperience.description}
                </p>

                {/* Tourist Guidance Box */}
                {selectedExperience.details && (
                  <div className="bg-[#FAF9F5] p-4 sm:p-5 rounded-2xl border border-gray-200/80 space-y-2">
                    <h4 className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#1A7A6E]" />
                      Tourist Guide &amp; Essential Tips
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {selectedExperience.details}
                    </p>
                  </div>
                )}

                {/* Highlights Pill */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Private AC Chauffeur
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-blue-50 text-blue-800 px-3 py-1 rounded-full border border-blue-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    English-Speaking Naturalist
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                    All Permits &amp; Tickets Included
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedExperience(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={`https://wa.me/94706459413?text=${encodeURIComponent(
                      `Hi Ominiyet Villa! I'd like to book the "${selectedExperience.title}" activity. Please let me know availability.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Book on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
