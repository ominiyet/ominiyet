"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Users,
  Car,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  MapPin,
  Hotel,
  Play,
  X,
  ShieldCheck,
  Compass,
  Sparkles,
} from "lucide-react";
import {
  PackageItem,
  fetchOneDayPackages,
  getYouTubeVideoId,
} from "@/lib/packageData";
import { motion, AnimatePresence } from "framer-motion";
import TourRouteMapModal from "@/components/common/TourRouteMapModal";

export default function OneDayToursSlider() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [selectedVideoPackage, setSelectedVideoPackage] = useState<PackageItem | null>(null);
  const [selectedMapPackage, setSelectedMapPackage] = useState<PackageItem | null>(null);
  const currentYear = new Date().getFullYear();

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

  // Fetch active 1-day packages strictly from real database API
  useEffect(() => {
    async function load() {
      try {
        const data = await fetchOneDayPackages();
        setPackages(data || []);
      } catch (err) {
        console.error("Error loading 1-day tours from database:", err);
        setPackages([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const maxIndex = Math.max(0, packages.length - visibleCount);

  // Keep currentIndex bounded if visibleCount changes
  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, Math.max(0, packages.length - visibleCount)));
  }, [visibleCount, packages.length]);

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
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  if (loading) {
    return (
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 animate-pulse rounded-md" />
              <div className="h-8 w-64 bg-gray-200 animate-pulse rounded-md" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-3xl h-[460px] animate-pulse border border-gray-100 shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // If no 1-day packages currently in database, do not render static filler
  if (!packages || packages.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              {currentYear} Exclusive Day Excursions
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              One Day Tours & Excursions
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Hand-picked single-day Sri Lankan journeys featuring private chauffeur transport, flexible scenic stops, and complete door-to-door comfort.
            </p>
          </div>

          {/* Carousel Arrow Controls */}
          {packages.length > visibleCount && (
            <div className="flex items-center gap-2 self-start sm:self-end">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous 1-day tour"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next 1-day tour"
                className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Mobile Floating Arrow Buttons */}
          {packages.length > visibleCount && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="sm:hidden absolute left-1 top-28 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 text-stone-900 shadow-lg border border-stone-200/80 flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
                aria-label="Previous tour"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="sm:hidden absolute right-1 top-28 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 text-stone-900 shadow-lg border border-stone-200/80 flex items-center justify-center active:scale-90 transition-transform cursor-pointer"
                aria-label="Next tour"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Slider track viewport */}
          <div className="overflow-hidden -mx-2 sm:-mx-3 px-2 sm:px-3 py-2">
            <motion.div
              className={`flex ${packages.length < visibleCount ? "justify-start" : ""}`}
              animate={{
                x: packages.length > visibleCount ? `-${currentIndex * (100 / visibleCount)}%` : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 30,
              }}
            >
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  style={{
                    flex: packages.length >= visibleCount ? `0 0 ${100 / visibleCount}%` : undefined,
                    width: packages.length < visibleCount ? "100%" : undefined,
                    maxWidth: packages.length < visibleCount ? "420px" : undefined,
                  }}
                  className="px-2.5 sm:px-3.5 box-border shrink-0"
                >
                  <div className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D4DDE5] p-[5px] transition-all duration-300 flex flex-col justify-end h-[480px] sm:h-[510px]">
                    {/* Full Card Background Image (5px padding from all 4 sides) */}
                    <Link
                      href={`/packages/${pkg.slug || pkg.id}`}
                      className="absolute inset-[5px] z-0 block overflow-hidden rounded-[14px] sm:rounded-[20px] bg-[#0E131F]"
                      tabIndex={-1}
                      aria-label={pkg.title}
                    >
                      {/* Cover Photo */}
                      {pkg.image ? (
                        <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-[#0E131F]">
                          {/* Ambient Blurred Backdrop: Fills any aspect ratio differences seamlessly */}
                          <img
                            src={pkg.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-40 pointer-events-none"
                          />
                          {/* Full Uncropped Foreground Image: 100% visible inside the card */}
                          <img
                            src={pkg.image}
                            alt={pkg.title}
                            className="relative z-10 w-full h-full object-contain object-center group-hover:scale-104 transition-transform duration-500 ease-out"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-stone-800 text-stone-400">
                          <Compass className="w-12 h-12 opacity-40" />
                        </div>
                      )}

                      {/* Ambient Gradient Overlays on hover for depth */}
                      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </Link>

                    {/* Top Badges Overlay (Fades in on hover) */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20 pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                      {/* Custom Badge or Featured */}
                      {pkg.badge?.text ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-linear-to-r from-red-600 to-rose-600 shadow-md">
                          <Sparkles className="w-3 h-3 fill-white" />
                          <span>{pkg.badge.text}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white bg-linear-to-r from-red-600 to-rose-600 shadow-md">
                          <Sparkles className="w-3 h-3 fill-white" />
                          <span>Recommended</span>
                        </span>
                      )}

                      <div className="flex items-center gap-1.5 pointer-events-auto">
                        {/* YouTube Video Preview Icon */}
                        {pkg.youtubeVideoUrl && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setSelectedVideoPackage(pkg);
                            }}
                            className="w-7 h-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-md transition-transform hover:scale-110 cursor-pointer"
                            title="Watch video preview"
                            aria-label="Watch video preview"
                          >
                            <Play className="w-3 h-3 fill-current ml-0.5" />
                          </button>
                        )}

                        {/* Duration Pill */}
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/75 backdrop-blur-xs text-white border border-white/20 shadow-sm shrink-0">
                          <Clock className="w-3 h-3 text-amber-400 shrink-0" />
                          <span>{pkg.days || "Full Day (8 - 10 Hours)"}</span>
                        </span>
                      </div>
                    </div>



                    {/* Hover State: White Details Panel (Slides up smoothly on hover, matches Image 4) */}
                    <div className="absolute inset-x-[5px] bottom-[5px] z-30 p-4 sm:p-5 bg-white rounded-t-2xl sm:rounded-t-3xl rounded-b-[14px] sm:rounded-b-[20px] border-t border-stone-100 transition-all duration-400 ease-out translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 flex flex-col gap-2.5 pointer-events-auto">
                      {/* Category Code (e.g. ET) on bottom-left of photo right above white panel */}
                      <div className="absolute bottom-full left-3 mb-2 z-20 pointer-events-none">
                        <span className="px-2 py-0.5 rounded text-[11px] font-black tracking-wider text-amber-300 bg-black/80 border border-amber-300/40 shadow-md">
                          {pkg.categoryLabel && pkg.categoryLabel.length <= 4
                            ? pkg.categoryLabel
                            : (pkg.categoryLabel || "ET").split(" ").map((w: string) => w[0]).join("")}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {/* Title */}
                        <Link href={`/packages/${pkg.slug || pkg.id}`} className="block group/title">
                          <h3 className="text-base sm:text-lg font-black text-[#1A1A2E] group-hover/title:text-[#1A7A6E] transition-colors leading-snug line-clamp-2">
                            {pkg.title}
                          </h3>
                        </Link>

                        {/* Interactive Route Map Trigger Link */}
                        <div className="pt-0.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setSelectedMapPackage(pkg);
                            }}
                            className="group/map inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A7A6E] hover:text-[#0F564E] transition-colors cursor-pointer w-fit"
                            title="View tour route on interactive map"
                          >
                            <span className="w-5 h-5 rounded-full bg-teal-50 border border-teal-200/80 flex items-center justify-center text-[#1A7A6E] group-hover/map:bg-[#1A7A6E] group-hover/map:text-white transition-all shadow-xs">
                              <MapPin className="w-3 h-3 transition-transform group-hover/map:scale-110" />
                            </span>
                            <span className="underline decoration-teal-300 decoration-1 underline-offset-3 group-hover/map:decoration-teal-600 font-medium">
                              Show route via map
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-teal-400 group-hover/map:translate-x-0.5 transition-transform" />
                          </button>
                        </div>

                        {/* 3-Column Luxury Specs Bar (Travelers, Transport, Circuit) */}
                        <div className="grid grid-cols-3 divide-x divide-gray-100 bg-[#FAF8F5] rounded-xl p-2 sm:p-2.5 border border-[#EFECE6] text-center shadow-xs">
                          <div className="px-1 flex flex-col items-center justify-center">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                              <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="truncate max-w-[70px] sm:max-w-[85px]">
                                {pkg.pax?.replace("Travelers", "Pax")?.replace("(Private)", "")?.trim() || "1 – 8 Pax"}
                              </span>
                            </div>
                            <span className="text-[10px] text-gray-500 font-medium mt-0.5">Travelers</span>
                          </div>

                          <div className="px-1 flex flex-col items-center justify-center">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                              <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                              <span className="truncate max-w-[70px] sm:max-w-[85px]">
                                {pkg.vehicleType?.split("/")[0]?.replace("Private", "")?.trim() || "A"}
                              </span>
                            </div>
                            <span className="text-[10px] text-gray-500 font-medium mt-0.5">Transport</span>
                          </div>

                          <div className="px-1 flex flex-col items-center justify-center">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="truncate max-w-[70px] sm:max-w-[85px]">Private Guide</span>
                            </div>
                            <span className="text-[10px] text-gray-500 font-medium mt-0.5">Circuit</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer: Price & Balanced Actions */}
                      <div className="pt-2 border-t border-gray-100/90 space-y-2 mt-auto">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 block leading-tight">
                              {pkg.price ? "Private Day Tour From" : "All-Inclusive Circuit"}
                            </span>
                            {pkg.price ? (
                              <div className="flex items-baseline gap-1 mt-0.5">
                                <span className="text-sm sm:text-base font-black text-[#1A7A6E] leading-none">
                                  {pkg.price}
                                </span>
                                {pkg.pricePer && (
                                  <span className="text-[10px] font-medium text-gray-500">
                                    {pkg.pricePer}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-xs sm:text-sm font-black text-[#1A7A6E] mt-0.5 block">
                                Bespoke Custom Quote
                              </span>
                            )}
                          </div>

                          <div className="inline-flex items-center gap-1 bg-white text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold shadow-2xs">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span>100% Private</span>
                          </div>
                        </div>

                        {/* Action Buttons: View Details & Book Now */}
                        <div className="grid grid-cols-2 gap-2 pt-0.5">
                          <Link
                            href={`/packages/${pkg.slug || pkg.id}`}
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold text-[#1A1A2E] bg-stone-100 hover:bg-stone-200 border border-stone-200/60 transition-all text-center cursor-pointer shadow-2xs"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#1A7A6E]" />
                            <span>View Details</span>
                          </Link>

                          <a
                            href={`https://wa.me/94706459413?text=${encodeURIComponent(
                              `Hello Ominiyet Tours, I would like to book or inquire about the "${pkg.title}" private 1-day tour.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold text-white bg-[#FF6500] hover:bg-[#E05500] active:scale-95 transition-all text-center cursor-pointer shadow-sm"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Book Now</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          {packages.length > visibleCount && (
            <div className="flex justify-center items-center gap-1.5 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === i
                      ? "w-7 bg-[#FF6500]"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* YouTube Video Preview Modal */}
      <AnimatePresence>
        {selectedVideoPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideoPackage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-white/20"
            >
              <div className="relative aspect-video bg-black">
                {getYouTubeVideoId(selectedVideoPackage.youtubeVideoUrl) ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${getYouTubeVideoId(
                      selectedVideoPackage.youtubeVideoUrl
                    )}?autoplay=1&rel=0`}
                    title={selectedVideoPackage.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-white p-6 text-center">
                    <p className="text-sm text-gray-300">Video preview cannot be embedded directly.</p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedVideoPackage(null)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                  aria-label="Close video"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-white space-y-3">
                <h3 className="text-xl font-extrabold text-[#1A1A2E]">
                  {selectedVideoPackage.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {selectedVideoPackage.description || selectedVideoPackage.overview}
                </p>
                <div className="pt-2 flex items-center justify-end">
                  <Link
                    href={`/packages/${selectedVideoPackage.slug || selectedVideoPackage.id}`}
                    onClick={() => setSelectedVideoPackage(null)}
                    className="px-5 py-2.5 rounded-full bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold transition-colors"
                  >
                    View Tour Details
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Tour Route Map Modal */}
      <TourRouteMapModal
        isOpen={!!selectedMapPackage}
        onClose={() => setSelectedMapPackage(null)}
        pkg={selectedMapPackage}
      />
    </section>
  );
}
