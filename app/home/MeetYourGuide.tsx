"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Camera,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  GalleryImageItem,
  fetchPaginatedGallery,
  CURATED_FALLBACK_GALLERY,
} from "@/lib/galleryData";

const INITIAL_FALLBACK_IMAGES: GalleryImageItem[] = [
  {
    id: "g-guide-1",
    imageUrl: "/guide-moment.jpg",
    title: "Authentic Village Hospitality & Clay-pot Feasts",
    category: "Local Encounters",
  },
  {
    id: "g-guide-2",
    imageUrl: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=85",
    title: "Sigiriya 5th-Century Sky Citadel at Dawn",
    category: "Ancient Wonders",
  },
  {
    id: "g-guide-3",
    imageUrl: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200&q=85",
    title: "Elephant Herds & Wild Frontiers at Minneriya",
    category: "Wildlife Safari",
  },
  {
    id: "g-guide-4",
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",
    title: "Misty Emerald Highlands of Ceylon Tea Country",
    category: "Scenic Highlands",
  },
  {
    id: "g-guide-5",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    title: "Sunset Strolls along Golden Southern Coastlines",
    category: "Tropical Shores",
  },
  {
    id: "g-guide-6",
    imageUrl: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&q=85",
    title: "Historic Galle Fort Lighthouse & Dutch Ramparts",
    category: "Colonial Heritage",
  },
];

export default function MeetYourGuide() {
  const [images, setImages] = useState<GalleryImageItem[]>(INITIAL_FALLBACK_IMAGES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Load dynamic gallery images from backend
  useEffect(() => {
    let isMounted = true;
    async function loadGalleryImages() {
      try {
        const response = await fetchPaginatedGallery(0, 12);
        if (isMounted && response && Array.isArray(response.items) && response.items.length > 0) {
          // Prepend our authentic guide moment photo if not already in the list
          const combined: GalleryImageItem[] = [
            {
              id: "g-guide-1",
              imageUrl: "/guide-moment.jpg",
              title: "Authentic Village Hospitality & Clay-pot Feasts",
              category: "Local Encounters",
            },
            ...response.items.filter((item) => item.imageUrl !== "/guide-moment.jpg"),
          ];
          setImages(combined);
        }
      } catch {
        // Fallback initialized in state
      }
    }
    loadGalleryImages();
    return () => {
      isMounted = false;
    };
  }, []);

  const total = images.length;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Autoplay slideshow with smooth loop
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, total, handleNext]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Stacked photo references
  const currentPhoto = images[currentIndex] || INITIAL_FALLBACK_IMAGES[0];
  const nextPhoto = images[(currentIndex + 1) % total] || INITIAL_FALLBACK_IMAGES[1];
  const backPhoto = images[(currentIndex + 2) % total] || INITIAL_FALLBACK_IMAGES[2];

  return (
    <section className="w-full bg-[#FCFBF8] py-16 sm:py-20 lg:py-24 font-sans border-t border-gray-100 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* ── Left Column: Story Content ── */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#1A7A6E]">
                A Quick Glance
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-[#1A1A2E] tracking-tight leading-[1.12] mb-6">
              Not just a driver.
              <br />
              A <span className="font-serif italic font-normal text-[#C58B38]">friend</span> for the journey.
            </h2>

            {/* Body Copy */}
            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-xl">
              <p>
                I&apos;ve spent over a decade showing this island to strangers who leave as friends.
                Every itinerary is planned around you — your pace, your curiosity, your comfort — not
                a fixed script.
              </p>
              <p>
                From sunrise at Sigiriya to quiet mornings with elephants at Minneriya, I&apos;m there
                for the moments that don&apos;t make it into guidebooks. Fluent English, a clean A/C
                vehicle, and a phone that&apos;s always on WhatsApp.
              </p>
            </div>

            {/* Social & Trust Badges */}
            <div className="flex items-center gap-4 text-[#1A1A2E] pt-5 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-gray-700 hover:text-[#FF6500] transition-colors"
              >
                <i className="fa-brands fa-facebook-f text-sm" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-gray-700 hover:text-[#FF6500] transition-colors"
              >
                <i className="fa-brands fa-instagram text-base" />
              </a>
              <a
                href="https://tripadvisor.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reviews"
                className="text-gray-700 hover:text-[#FF6500] transition-colors"
              >
                <Star className="w-4 h-4 stroke-[1.75]" />
              </a>
            </div>

            {/* Meet Your Guide Action */}
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#1A1A2E] border-b-2 border-[#1A1A2E] pb-0.5 hover:text-[#FF6500] hover:border-[#FF6500] transition-all group"
              >
                <span>Meet your guide</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1 font-bold">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* ── Right Column: Stacked Layered Photo Deck & Interactive Slider ── */}
          <div
            className="lg:col-span-5 flex flex-col items-center justify-center relative select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* The Photo Deck Container */}
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[370px] lg:w-[410px] lg:h-[390px] flex items-center justify-center">
              {/* ── Layer 1: Back Card (Tilted Left) ── */}
              <div
                className="absolute inset-2 sm:inset-4 rounded-3xl bg-white p-2 shadow-lg border border-gray-100 transform -rotate-7 -translate-x-6 translate-y-3 scale-95 transition-all duration-700 pointer-events-none opacity-50 overflow-hidden"
                style={{ zIndex: 10 }}
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-900">
                  <img
                    src={backPhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover filter brightness-95"
                  />
                </div>
              </div>

              {/* ── Layer 2: Middle Card (Tilted Right) ── */}
              <div
                className="absolute inset-1 sm:inset-2 rounded-3xl bg-white p-2 shadow-xl border border-gray-100 transform rotate-5 translate-x-5 -translate-y-2 scale-98 transition-all duration-700 pointer-events-none opacity-80 overflow-hidden"
                style={{ zIndex: 20 }}
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-900">
                  <img
                    src={nextPhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover filter brightness-95"
                  />
                </div>
              </div>

              {/* ── Layer 3: Active Front Card (With Animation & Controls) ── */}
              <div
                className="relative w-full h-full rounded-3xl bg-white p-2 sm:p-2.5 shadow-[0_22px_60px_rgba(0,0,0,0.18)] border border-gray-100/80 transform -rotate-1 hover:rotate-0 transition-transform duration-500 overflow-hidden group cursor-pointer"
                style={{ zIndex: 30 }}
                onClick={handleNext}
                title="Click to view next moment"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-stone-950">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentPhoto.id || currentPhoto.imageUrl}
                      src={currentPhoto.imageUrl}
                      alt={currentPhoto.title || "Sri Lanka Tour Moments"}
                      initial={{ opacity: 0.3, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3, scale: 0.95 }}
                      transition={{ duration: 0.55, ease: "easeInOut" }}
                      className="w-full h-full object-cover select-none"
                    />
                  </AnimatePresence>

                  {/* Gentle Gradient at bottom for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

                  {/* Top Location / Category Tag */}
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20">
                    <Sparkles className="w-3 h-3 text-[#FF6500]" />
                    <span>{currentPhoto.category || "Ominiyet Moments"}</span>
                  </div>

                  {/* Bottom Photo Title / Moment Caption */}
                  {currentPhoto.title && (
                    <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
                      <p className="text-xs sm:text-sm font-bold truncate drop-shadow-md">
                        {currentPhoto.title}
                      </p>
                    </div>
                  )}

                  {/* Hover Left / Right Arrow Buttons */}
                  <div
                    className="absolute inset-y-0 left-2 z-20 flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                  >
                    <button
                      type="button"
                      aria-label="Previous photo"
                      className="w-9 h-9 rounded-full bg-black/60 hover:bg-[#FF6500] text-white flex items-center justify-center backdrop-blur-xs transition-colors shadow-md"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </div>

                  <div
                    className="absolute inset-y-0 right-2 z-20 flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                  >
                    <button
                      type="button"
                      aria-label="Next photo"
                      className="w-9 h-9 rounded-full bg-black/60 hover:bg-[#FF6500] text-white flex items-center justify-center backdrop-blur-xs transition-colors shadow-md"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Slider Dots & Gallery Link */}
            <div className="flex items-center justify-between w-full max-w-[340px] mt-6 px-2">
              <div className="flex items-center gap-1.5">
                {images.slice(0, 6).map((img, idx) => (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Jump to photo ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex % 6 === idx
                        ? "w-6 bg-[#FF6500]"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              <Link
                href="/gallery"
                className="text-xs font-bold text-[#1A7A6E] hover:text-[#FF6500] transition-colors flex items-center gap-1"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>View Full Gallery</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
