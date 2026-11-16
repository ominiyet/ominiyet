"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Users,
  Car,
  Check,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  ArrowRight,
  Sparkles,
  MapPin,
  Hotel,
  Play,
  X,
  ShieldCheck,
} from "lucide-react";
import {
  PackageItem,
  fetchActivePackages,
  isOneDayTour,
  sortPackagesAscending,
  getYouTubeVideoId,
} from "@/lib/packageData";
import { motion, AnimatePresence } from "framer-motion";
import TourRouteMapModal from "@/components/common/TourRouteMapModal";

export default function TourPackagesSlider() {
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

  // Fetch active packages strictly from real database API
  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActivePackages();
        const multiDay = (data || []).filter((p) => !isOneDayTour(p));
        setPackages(sortPackagesAscending(multiDay.length > 0 ? multiDay : data || []));
      } catch (err) {
        console.error("Error loading packages for slider:", err);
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
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const videoId = selectedVideoPackage
    ? getYouTubeVideoId(selectedVideoPackage.youtubeVideoUrl)
    : null;

  if (!packages || packages.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-[#FCFBF8] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 sm:mb-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6500]" />
              <span>Curated Sri Lanka Journeys {currentYear}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              Signature Tour Packages
            </h2>
            {/* Subtitle hidden on mobile per user request */}
            <p className="hidden md:block text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed mx-auto md:mx-0">
              Explore Sri Lanka&apos;s untamed wonders with private luxury chauffeured journeys — from wild safari frontiers to ancient kingdoms and mist-veiled tea highlands.
            </p>
          </div>

          {/* Navigation Controls & View All (Desktop / Tablet) */}
          <div className="hidden md:flex items-center justify-end gap-4 self-end">
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Slider Arrow Buttons for Desktop */}
            {packages.length > visibleCount && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous tour package"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 shadow-xs hover:shadow transition-all flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next tour package"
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
          {packages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous tour package"
                className="md:hidden absolute left-1 sm:left-2 top-26 sm:top-30 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-[#1A1A2E] hover:text-[#FF6500] hover:border-[#FF6500] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer active:scale-90 transition-all"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next tour package"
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
              {packages.map((pkg, idx) => {
                const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(
                  `Hi Ominiyet Tours, I would like to book the "${pkg.title}" tour package.`
                )}`;

                const cardWidthPercent = 100 / visibleCount;
                const hasVideo = !!getYouTubeVideoId(pkg.youtubeVideoUrl);

                return (
                  <div
                    key={pkg.id || idx}
                    className="shrink-0 px-2 sm:px-3 box-border"
                    style={{ width: `${cardWidthPercent}%` }}
                  >
                    <div className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#D4DDE5] p-[5px] transition-all duration-300 flex flex-col justify-end h-[490px] sm:h-[510px]">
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
                            <Car className="w-12 h-12 opacity-40 text-stone-500" />
                          </div>
                        )}

                        {/* Ambient Gradient Overlays on hover for depth */}
                        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-black/30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </Link>

                      {/* Top Badges Overlay (Fades in on hover) */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20 pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
                        {/* Red Badge (Top-Left) with Sparkles */}
                        <span className="bg-gradient-to-r from-red-600 to-rose-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md tracking-wide flex items-center gap-1">
                          <Sparkles className="w-3 h-3 fill-white" />
                          <span>{pkg.badge?.text || "Recommended"}</span>
                        </span>

                        {/* Top-Right Badges: Video & Duration */}
                        <div className="flex items-center gap-1.5 pointer-events-auto">
                          {hasVideo && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setSelectedVideoPackage(pkg);
                              }}
                              className="w-7 h-7 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-md transition-transform hover:scale-110 cursor-pointer"
                              title="Watch tour video"
                              aria-label="Watch tour video"
                            >
                              <Play className="w-3 h-3 fill-current ml-0.5" />
                            </button>
                          )}

                          {pkg.days && (
                            <span className="bg-black/75 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1.5 pointer-events-none">
                              <Clock className="w-3.5 h-3.5 text-amber-300" />
                              <span>{pkg.days}</span>
                            </span>
                          )}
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
                                {pkg.price ? "Private Circuit From" : "All-Inclusive Circuit"}
                              </span>
                              {pkg.price ? (
                                <div className="flex items-baseline gap-1 mt-0.5">
                                  <span className="text-sm sm:text-base font-black text-[#1A7A6E] leading-none">
                                    {pkg.price}
                                  </span>
                                  {pkg.pricePer && (
                                    <span className="text-[10px] font-medium text-gray-500">
                                      / {pkg.pricePer}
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
                              href={whatsappUrl}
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
                );
              })}
            </div>
          </div>
        </div>

        {/* Button Under the Slider: Browse More Tour Packages */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1A7A6E] hover:bg-[#156359] active:scale-95 text-white text-sm sm:text-base font-bold shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            style={{ borderRadius: "9999px" }}
          >
            <span>Browse More Tour Packages</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Tour Package Video Modal */}
      <AnimatePresence>
        {selectedVideoPackage && (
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
              <div className="relative h-64 sm:h-72 w-full bg-black">
                {videoId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                    title={selectedVideoPackage.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={selectedVideoPackage.image}
                    alt={selectedVideoPackage.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedVideoPackage(null)}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1A7A6E]/10 text-[#1A7A6E]">
                    {selectedVideoPackage.categoryLabel || "Private Tour"}
                  </span>
                  <span className="text-xs text-gray-400">Curated by Ominiyet</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E]">
                  {selectedVideoPackage.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  {selectedVideoPackage.description || selectedVideoPackage.overview}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedVideoPackage(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <Link
                    href={`/packages/${selectedVideoPackage.slug || selectedVideoPackage.id}`}
                    className="px-6 py-2.5 rounded-xl bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Tour Details</span>
                    <ArrowRight className="w-4 h-4" />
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
