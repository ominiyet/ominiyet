"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import {
  VehicleItem,
  fetchActiveVehicles,
  parseGalleryImages,
} from "@/lib/vehicleData";
import { motion, AnimatePresence } from "framer-motion";

export default function ChauffeurVehicles() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Touch / Swipe refs
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive visible count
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

  // Load all vehicles from database
  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchActiveVehicles();
        setVehicles(data || []);
      } catch (err) {
        console.warn("Failed to load dynamic vehicles from API:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Collect all images from all vehicles without duplicates
  const images = vehicles
    .flatMap((v) => parseGalleryImages(v.galleryImages, v.image || v.imageUrl))
    .filter((url, idx, arr) => arr.indexOf(url) === idx && Boolean(url));

  const maxIndex = Math.max(0, images.length - visibleCount);
  const effectiveIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  // Touch handlers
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

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : images.length - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : 0));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, images.length]);

  if (!loading && images.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans border-t border-stone-200/70">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: ONLY "Our Fleet" and NO description */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#1A1A2E] tracking-tight">
              Our Fleet
            </h2>
          </div>

          {/* Navigation Controls */}
          {images.length > visibleCount && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fleet image"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 shadow-xs hover:shadow transition-all flex items-center justify-center cursor-pointer active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fleet image"
                className="w-10 h-10 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] hover:bg-orange-50/50 shadow-xs hover:shadow transition-all flex items-center justify-center cursor-pointer active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Image Slider Viewport */}
        <div
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out -mx-2.5 sm:-mx-3"
            style={{
              transform: `translateX(-${effectiveIndex * (100 / visibleCount)}%)`,
            }}
          >
            {images.map((imgUrl, idx) => (
              <div
                key={`${imgUrl}-${idx}`}
                className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2.5 sm:px-3"
              >
                <div
                  onClick={() => setLightboxIndex(idx)}
                  className="relative h-72 sm:h-80 md:h-88 lg:h-96 w-full rounded-3xl overflow-hidden bg-stone-100 border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <img
                    src={imgUrl}
                    alt={`Ominiyet private chauffeur vehicle ${idx + 1} - Sri Lanka luxury fleet`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Subtle hover overlay with zoom icon - NO text */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm text-[#1A1A2E] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5 text-[#FF6500]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {maxIndex > 0 && (
          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  effectiveIndex === dotIdx
                    ? "w-7 bg-[#FF6500]"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}

        {/* Full-Screen Image Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20 cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) =>
                      prev !== null && prev > 0 ? prev - 1 : images.length - 1
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Next Button */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) =>
                      prev !== null && prev < images.length - 1 ? prev + 1 : 0
                    );
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-20 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}

              {/* Lightbox Image */}
              <motion.div
                key={lightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center"
              >
                <img
                  src={images[lightboxIndex]}
                  alt={`Ominiyet private chauffeur vehicle ${lightboxIndex + 1} Sri Lanka`}
                  className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl select-none"
                />
              </motion.div>

              {/* Image Counter Indicator */}
              {images.length > 1 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-semibold backdrop-blur-sm">
                  {lightboxIndex + 1} / {images.length}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
