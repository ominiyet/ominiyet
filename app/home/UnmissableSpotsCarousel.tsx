"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import {
  SpotItem,
  DEFAULT_SPOTS,
  fetchActiveUnmissableSpots,
  getYouTubeVideoId,
} from "@/lib/unmissableSpotData";
import { motion } from "framer-motion";

export default function UnmissableSpotsCarousel() {
  const [spots, setSpots] = useState<SpotItem[]>(DEFAULT_SPOTS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);

  // Fetch active spots from API with fallback
  useEffect(() => {
    async function load() {
      const data = await fetchActiveUnmissableSpots();
      if (data && data.length > 0) {
        setSpots(data);
      }
    }
    load();
  }, []);

  // Update visible items count on window resize
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 640) {
        setVisibleCount(1.2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2.5);
      } else if (window.innerWidth < 1280) {
        setVisibleCount(3.5);
      } else {
        setVisibleCount(4);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, spots.length - Math.floor(visibleCount));

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Automatic Carousel Change Every 3.5s
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(interval);
  }, [nextSlide, isHovered]);

  if (!spots || spots.length === 0) {
    return (
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No data available</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              2026 Most Beautiful
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              This Year&apos;s Unmissable Spots
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Hand-picked by our local guides as the destinations taking 2026 by storm.
            </p>
          </div>

          {/* Carousel Arrow Controls */}
          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous spot"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next spot"
              className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Slider Track */}
        <div className="relative w-full overflow-hidden">
          <div
            className="flex gap-4 sm:gap-5 transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {spots.map((spot) => {
              const hasVideo = !!getYouTubeVideoId(spot.youtubeVideoUrl);
              const destinationHref = spot.destinationId
                ? `/destinations/${spot.destinationId}`
                : spot.link || `/destinations/${spot.id}`;

              return (
                <motion.div
                  key={spot.id || spot.spotNumber}
                  className="shrink-0"
                  style={{
                    width: `calc(${100 / visibleCount}% - ${((visibleCount - 1) * 20) / visibleCount}px)`,
                  }}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                >
                  <Link
                    href={destinationHref}
                    className="group relative h-[380px] sm:h-[420px] rounded-2xl overflow-hidden block shadow-sm hover:shadow-xl transition-all duration-300 bg-slate-900"
                  >
                    {/* Background Image (R2 / Cloud) */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{ backgroundImage: `url(${spot.image})` }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity group-hover:from-black/95" />

                    {/* Large Number Watermark at Top-Left */}
                    <span className="absolute top-3.5 left-4 text-4xl sm:text-5xl font-black text-white/30 tracking-tighter select-none z-10 leading-none">
                      {spot.spotNumber}
                    </span>

                    {/* Top-Right Badges */}
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5">
                      {spot.badge && (
                        <span
                          className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md backdrop-blur-xs text-white ${
                            spot.badge.color === "green"
                              ? "bg-[#1A7A6E]"
                              : spot.badge.color === "teal"
                              ? "bg-[#0d9488]"
                              : spot.badge.color === "orange"
                              ? "bg-[#ea580c]"
                              : "bg-[#FF6500]"
                          }`}
                        >
                          {spot.badge.text}
                        </span>
                      )}

                      {hasVideo && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold text-white bg-red-600/90 backdrop-blur-xs shadow-md">
                          <Play className="w-2.5 h-2.5 fill-white" />
                          <span>4K Tour</span>
                        </span>
                      )}
                    </div>

                    {/* Bottom Text Content */}
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10">
                      <span className="block text-[10px] sm:text-[11px] font-bold text-[#FF6500] uppercase tracking-wider mb-1">
                        {spot.tag}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug group-hover:text-[#FF6500] transition-colors">
                        {spot.title}
                      </h3>
                      <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                        {spot.sub}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Carousel Progress Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-6 sm:mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i
                  ? "w-8 bg-[#FF6500]"
                  : "w-2 bg-gray-200 hover:bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
