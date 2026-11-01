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
} from "lucide-react";
import {
  PackageItem,
  fetchActivePackages,
  isOneDayTour,
  sortPackagesAscending,
} from "@/lib/packageData";
import { motion } from "framer-motion";

export default function TourPackagesSlider() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(3);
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
        const nonOneDay = (data || []).filter((p) => !isOneDayTour(p));
        setPackages(sortPackagesAscending(nonOneDay));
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
          {/* Mobile Side Move Arrows (Left & Right sides of the card) */}
          {packages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous tour package"
                className="md:hidden absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-[#1A1A2E] hover:text-[#FF6500] hover:border-[#FF6500] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer active:scale-90 transition-all"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next tour package"
                className="md:hidden absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 text-[#1A1A2E] hover:text-[#FF6500] hover:border-[#FF6500] shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer active:scale-90 transition-all"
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

                return (
                  <div
                    key={pkg.id || idx}
                    className="shrink-0 px-2 sm:px-3 box-border"
                    style={{ width: `${cardWidthPercent}%` }}
                  >
                    <div className="bg-white rounded-3xl border border-[#DCE4EC] hover:border-[#1A7A6E]/40 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden group">
                      {/* Top Image Section */}
                      <Link
                        href={`/packages/${pkg.slug || pkg.id}`}
                        className="relative w-full h-52 sm:h-60 bg-stone-950 overflow-hidden flex items-center justify-center cursor-pointer block border-b border-stone-800"
                      >
                        {/* Ambient soft glow fill */}
                        {pkg.image && (
                          <img
                            src={pkg.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none"
                          />
                        )}

                        {/* Main Full Image */}
                        {pkg.image ? (
                          <img
                            src={pkg.image}
                            alt={pkg.title}
                            className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain p-2 group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                        ) : (
                          <div className="relative z-10 flex flex-col items-center justify-center text-gray-400">
                            <Car className="w-12 h-12 mb-1 text-gray-500" />
                            <span className="text-[11px] font-semibold">Ominiyet Tour</span>
                          </div>
                        )}

                        {/* Top and bottom gradient overlays */}
                        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                        {/* Badge (Top-Left) */}
                        {pkg.badge && (
                          <div className="absolute top-3 left-3 z-20 pointer-events-none">
                            <span className="bg-gradient-to-r from-[#FF6500] to-[#FF8500] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md tracking-wide">
                              {pkg.badge.text}
                            </span>
                          </div>
                        )}

                        {/* Duration Badge (Top-Right) */}
                        {pkg.days && (
                          <div className="absolute top-3 right-3 z-20 pointer-events-none">
                            <span className="bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-amber-300" />
                              <span>{pkg.days}</span>
                            </span>
                          </div>
                        )}

                        {/* Category overlay label (Bottom-Left on image) */}
                        {pkg.categoryLabel && (
                          <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                            <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider drop-shadow-md bg-stone-900/85 backdrop-blur-xs px-2.5 py-0.5 rounded border border-amber-300/30">
                              {pkg.categoryLabel}
                            </span>
                          </div>
                        )}
                      </Link>

                      {/* Card Body */}
                      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3 sm:gap-4">
                        <div className="space-y-2.5">
                          {/* Title */}
                          <Link href={`/packages/${pkg.slug || pkg.id}`} className="block group/title">
                            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A2E] group-hover/title:text-[#1A7A6E] transition-colors leading-snug line-clamp-2">
                              {pkg.title}
                            </h3>
                          </Link>

                          {/* Quick Specs (Pax, Vehicle) - Modern chips layout */}
                          {(pkg.pax || pkg.vehicleType) && (
                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              {pkg.pax && (
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF7F5] border border-[#D1ECE7] text-[11px] font-semibold text-[#136157]">
                                  <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                                  <span className="truncate max-w-[130px] sm:max-w-[160px]">{pkg.pax}</span>
                                </div>
                              )}
                              {pkg.vehicleType && (
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFF4EC] border border-[#FFE0CC] text-[11px] font-medium text-[#9A3412]">
                                  <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                                  <span className="truncate max-w-[140px] sm:max-w-[170px]">{pkg.vehicleType}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Card Footer (Luxury Inset Box & Action Buttons) */}
                        <div className="pt-1 space-y-3 mt-auto">
                          {/* Inset Box: 100% Private Circuit & Price */}
                          <div className="rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] p-2.5 sm:p-3 flex items-center justify-between gap-2.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-[#1A7A6E]/12 flex items-center justify-center text-[#1A7A6E] shrink-0">
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              </div>
                              <div className="min-w-0">
                                <span className="text-[11px] font-bold text-[#1A1A2E] block truncate leading-tight">
                                  100% Private Circuit
                                </span>
                                <span className="text-[10px] text-gray-500 block truncate leading-tight">
                                  Chauffeur guide &amp; vehicle
                                </span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              {pkg.price ? (
                                <div>
                                  <span className="text-sm sm:text-base font-black text-[#FF6500] leading-none block">
                                    {pkg.price}
                                  </span>
                                  {pkg.pricePer && (
                                    <span className="text-[10px] font-medium text-gray-500 block leading-tight mt-0.5">
                                      / {pkg.pricePer}
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <span className="inline-block text-[11px] font-bold text-[#1A7A6E] bg-teal-50 border border-teal-200/70 px-2 py-0.5 rounded-full">
                                  Custom Quote
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Two Action Buttons */}
                          <div className="grid grid-cols-2 gap-2 pt-0.5">
                            <Link
                              href={`/packages/${pkg.slug || pkg.id}`}
                              className="w-full py-2.5 px-3 rounded-full bg-[#1A7A6E] hover:bg-[#146358] active:scale-95 text-white text-xs font-bold transition-all shadow-sm shadow-[#1A7A6E]/20 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                              style={{ borderRadius: "9999px" }}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View Details</span>
                            </Link>

                            <a
                              href={whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full py-2.5 px-3 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white text-xs font-bold shadow-sm shadow-[#FF6500]/25 transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                              style={{ borderRadius: "9999px" }}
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

        {/* Dots Pagination Indicator */}
        {packages.length > visibleCount && (
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentIndex === dotIdx
                    ? "w-7 h-2 bg-[#FF6500]"
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}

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
    </section>
  );
}
