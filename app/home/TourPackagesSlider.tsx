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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF6500]" />
              <span>Curated Sri Lanka Journeys 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              Signature Tour Packages
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Explore Sri Lanka&apos;s untamed wonders with private luxury chauffeured journeys — from wild safari frontiers to ancient kingdoms and mist-veiled tea highlands.
            </p>
          </div>

          {/* Navigation Controls & View All */}
          <div className="flex items-center gap-4 self-start md:self-end">
            <Link
              href="/packages"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* Slider Arrow Buttons */}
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

        {/* Slider Viewport Container */}
        <div
          className="relative overflow-hidden -mx-2 px-2 py-2"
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
                `Hi Ominiyet Villa, I would like to book the "${pkg.title}" tour package.`
              )}`;

              const cardWidthPercent = 100 / visibleCount;

              return (
                <div
                  key={pkg.id || idx}
                  className="shrink-0 px-2 sm:px-3 box-border"
                  style={{ width: `${cardWidthPercent}%` }}
                >
                  <div className="bg-white rounded-3xl border border-[#D4DDE5] shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full overflow-hidden group">
                    {/* Top Image Section */}
                    <Link
                      href={`/packages/${pkg.slug || pkg.id}`}
                      className="relative w-full h-56 sm:h-64 bg-stone-950 overflow-hidden flex items-center justify-center cursor-pointer block border-b border-stone-800"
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
                      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                      {/* Badge (Top-Left) */}
                      {pkg.badge && (
                        <div className="absolute top-3 left-3 z-20 pointer-events-none">
                          <span className="bg-[#FF6500] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                            {pkg.badge.text}
                          </span>
                        </div>
                      )}

                      {/* Duration Badge (Top-Right) */}
                      {pkg.days && (
                        <div className="absolute top-3 right-3 z-20 pointer-events-none">
                          <span className="bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-300" />
                            <span>{pkg.days}</span>
                          </span>
                        </div>
                      )}

                      {/* Category overlay label (Bottom-Left on image) */}
                      {pkg.categoryLabel && (
                        <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                          <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider drop-shadow-md bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">
                            {pkg.categoryLabel}
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                      <div className="space-y-3">
                        {/* Title */}
                        <Link href={`/packages/${pkg.slug || pkg.id}`} className="block group/title">
                          <h3 className="text-lg sm:text-xl font-bold text-[#1A1A2E] group-hover/title:text-[#1A7A6E] transition-colors leading-snug line-clamp-2">
                            {pkg.title}
                          </h3>
                        </Link>

                        {/* Description snippet */}
                        {pkg.overview ? (
                          <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-2">
                            {pkg.overview}
                          </p>
                        ) : pkg.description ? (
                          <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-2">
                            {pkg.description}
                          </p>
                        ) : null}

                        {/* Quick Specs (Pax, Vehicle) */}
                        {(pkg.pax || pkg.vehicleType) && (
                          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C6B7A] py-1.5 border-y border-[#F0ECE3]">
                            {pkg.pax && (
                              <div className="flex items-center gap-1.5">
                                <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                                <span className="font-semibold text-[#1A1A2E] truncate max-w-[140px]">{pkg.pax}</span>
                              </div>
                            )}
                            {pkg.vehicleType && (
                              <div className="flex items-center gap-1.5">
                                <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                                <span className="truncate max-w-[150px]">{pkg.vehicleType}</span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Key Inclusions (up to 3 items) */}
                        {pkg.inclusions && pkg.inclusions.length > 0 && (
                          <div className="space-y-1.5 pt-0.5">
                            {pkg.inclusions.slice(0, 3).map((inc, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                                <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                                <span className="truncate">{inc}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer */}
                      <div className="pt-4 border-t border-[#EAE4D8] space-y-3 mt-auto">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E] shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <span className="text-[11px] font-bold text-[#1A1A2E] block leading-tight">
                                100% Private Circuit
                              </span>
                              <span className="text-[10px] text-[#5C6B7A] block leading-tight">
                                Chauffeur guide &amp; vehicle
                              </span>
                            </div>
                          </div>

                          {pkg.price ? (
                            <div className="text-right">
                              <span className="text-sm sm:text-base font-black text-[#FF6500]">{pkg.price}</span>
                              {pkg.pricePer && (
                                <span className="text-[10px] text-[#5C6B7A] block leading-tight">/ {pkg.pricePer}</span>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] font-bold text-[#1A7A6E] bg-[#1A7A6E]/10 px-2 py-0.5 rounded-full">
                              Custom Quote
                            </span>
                          )}
                        </div>

                        {/* Two Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <Link
                            href={`/packages/${pkg.slug || pkg.id}`}
                            className="w-full py-2.5 px-3 rounded-full bg-[#1A7A6E] hover:bg-[#156359] active:scale-95 text-white text-xs font-bold transition-all shadow-sm shadow-[#1A7A6E]/20 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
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
