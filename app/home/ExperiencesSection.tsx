"use client";

import { useEffect, useState, useRef, useCallback } from "react";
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
  ChevronLeft,
  ChevronRight,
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

const INITIAL_FALLBACK_EXPERIENCES: ExperienceItem[] = [];

export default function ExperiencesSection() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);

  // Touch / Drag swipe state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Compute responsive visibleCount
  useEffect(() => {
    function updateVisibleCount() {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    }
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveExperiences();
        setItems(data || []);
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

  const maxIndex = Math.max(0, activities.length - visibleCount);

  // Keep currentIndex bounded if visibleCount changes
  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, Math.max(0, activities.length - visibleCount)));
  }, [visibleCount, activities.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (!items || items.length === 0) {
    return (
      <section className="w-full bg-[#FAF9F5] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No activities currently listed</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#FAF9F5] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 sm:mb-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Activities
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              What Will You Do in Sri Lanka?
            </h2>
            {/* Subtitle hidden on mobile per user request */}
            <p className="hidden md:block text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed mx-auto md:mx-0">
              Ancient ruins, jungle safaris, surf breaks, whale watching — every traveller
              finds their perfect Sri Lanka.
            </p>
          </div>

          {/* Navigation Controls & View All (Desktop / Tablet) */}
          <div className="hidden md:flex items-center justify-end gap-4 self-end">
            <Link
              href="/activities"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group"
            >
              <span>All Activities</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Slider Arrow Buttons for Desktop */}
            {activities.length > visibleCount && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous activity"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 shadow-xs hover:shadow transition-all flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next activity"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 shadow-xs hover:shadow transition-all flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Slider Viewport Container with Mobile Side Move Arrows */}
        <div className="relative">
          {/* Mobile Side Move Arrows (Positioned top over the image, avoiding text overlap) */}
          {activities.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous activity"
                className="md:hidden absolute left-1 sm:left-2 top-26 sm:top-30 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-[#1A1A2E] hover:text-[#FF6500] hover:border-[#FF6500] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer active:scale-90 transition-all"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next activity"
                className="md:hidden absolute right-1 sm:right-2 top-26 sm:top-30 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-[#1A1A2E] hover:text-[#FF6500] hover:border-[#FF6500] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer active:scale-90 transition-all"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.5]" />
              </button>
            </>
          )}

          <div
            className="overflow-hidden -mx-2 px-2 py-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
              }}
            >
              {activities.map((act) => {
                const hasVideo = !!getYouTubeVideoId(act.youtubeVideoUrl);
                const cardWidthPercent = 100 / visibleCount;

                return (
                  <div
                    key={act.id}
                    className="shrink-0 px-2 sm:px-3 box-border"
                    style={{ width: `${cardWidthPercent}%` }}
                  >
                    <div className="bg-white rounded-3xl overflow-hidden border border-[#DCE4EC] hover:border-[#1A7A6E]/40 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group text-left">
                      {/* Image Section */}
                      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-stone-900 border-b border-stone-800">
                        <img
                          src={act.image}
                          alt={act.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                        {/* Category Badge (Top-Left) */}
                        <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-[#1A1A2E] text-xs font-bold px-3 py-1 rounded-full shadow">
                          {act.categoryLabel}
                        </div>

                        {/* Top-Right Badges: Video & Red Popular */}
                        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 z-10">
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
                            <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md tracking-wide">
                              <Flame className="w-3 h-3" />
                              <span>Popular</span>
                            </div>
                          )}
                        </div>

                        {/* Location & Title overlay on image (Full text, no truncation) */}
                        <div className="absolute bottom-4 left-4 right-4 z-10">
                          <p className="text-white/80 text-[11px] font-medium">{act.location}</p>
                          <h3 className="text-lg font-bold text-white leading-tight mt-0.5">
                            {act.title}
                          </h3>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          {/* Meta stats: Duration, Group Size, Rating */}
                          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C6B7A] pb-3 mb-3 border-b border-[#EAEFEF]">
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-50 border border-orange-100/80 text-[#9A3412] font-medium">
                              <Clock className="w-3.5 h-3.5 text-[#FF6500]" />
                              <span>{act.duration}</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-100/80 text-[#136157] font-semibold">
                              <Users className="w-3.5 h-3.5 text-[#1A7A6E]" />
                              <span>{act.groupSize}</span>
                            </div>
                            <div className="flex items-center gap-1 ml-auto">
                              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                              <span className="font-bold text-[#1A1A2E]">{act.rating}</span>
                              <span className="text-stone-400">({act.reviewCount})</span>
                            </div>
                          </div>

                          {/* Description (Full text, no ...) */}
                          <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4">
                            {act.description}
                          </p>

                          {/* What's included checklist */}
                          {act.inclusions && act.inclusions.length > 0 && (
                            <div className="bg-[#FAF8F5] rounded-2xl p-3 sm:p-3.5 mb-4 border border-[#EFECE6]">
                              <span className="text-[11px] font-bold text-[#1A1A2E] uppercase tracking-wider block mb-2">
                                Included in this package:
                              </span>
                              <div className="space-y-1.5">
                                {act.inclusions.slice(0, 3).map((inc, i) => (
                                  <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                                    <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                                    <span>{inc}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Card Bottom Actions */}
                        <div className="pt-3 border-t border-[#EAEFEF] flex items-center justify-between gap-3 mt-auto">
                          <span className="text-[11px] text-[#5C6B7A] font-medium">
                            Best: {act.bestSeason}
                          </span>

                          <a
                            href={`https://wa.me/94706459413?text=${encodeURIComponent(
                              `Hi Ominiyet Tours! I'd like to book the "${act.title}" activity. Please let me know availability.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-5 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white text-xs font-bold shadow-md shadow-[#FF6500]/20 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            style={{ borderRadius: "9999px" }}
                          >
                            <span>Book on WhatsApp</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Button Under the Slider: Browse More Activities */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1A7A6E] hover:bg-[#156359] active:scale-95 text-white text-sm sm:text-base font-bold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            style={{ borderRadius: "9999px" }}
          >
            <span>Browse More Activities</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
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
                      `Hi Ominiyet Tours! I'd like to book the "${selectedExperience.title}" activity. Please let me know availability.`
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
