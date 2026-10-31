"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Camera,
} from "lucide-react";
import {
  GalleryImageItem,
  fetchPaginatedGallery,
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
  const [isShuffling, setIsShuffling] = useState(false);
  const [shuffleDir, setShuffleDir] = useState<"next" | "prev">("next");
  const [isPaused, setIsPaused] = useState(false);
  const shuffleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Swipe gesture trackers (without blocking tap clicks)
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  // Load dynamic gallery images from backend
  useEffect(() => {
    let isMounted = true;
    async function loadGalleryImages() {
      try {
        const response = await fetchPaginatedGallery(0, 15);
        if (isMounted && response && Array.isArray(response.items) && response.items.length > 0) {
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

  // 3D Shuffle Trigger with physical slot animation
  const triggerShuffle = useCallback(
    (dir: "next" | "prev" = "next") => {
      if (isShuffling || total <= 1) return;
      setIsShuffling(true);
      setShuffleDir(dir);

      if (shuffleTimerRef.current) {
        clearTimeout(shuffleTimerRef.current);
      }

      shuffleTimerRef.current = setTimeout(() => {
        setCurrentIndex((prev) =>
          dir === "next" ? (prev + 1) % total : (prev - 1 + total) % total
        );
        setIsShuffling(false);
      }, 550);
    },
    [isShuffling, total]
  );

  // Touch Swipe Handlers (Horizontal only to preserve native vertical scrolling)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX < 0) {
        triggerShuffle("next"); // Swipe left -> Next photo
      } else {
        triggerShuffle("prev"); // Swipe right -> Previous photo
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Autoplay slideshow with 3D shuffle
  useEffect(() => {
    if (isPaused || isShuffling || total <= 1) return;
    const interval = setInterval(() => {
      triggerShuffle("next");
    }, 4800);
    return () => clearInterval(interval);
  }, [isPaused, isShuffling, total, triggerShuffle]);

  useEffect(() => {
    return () => {
      if (shuffleTimerRef.current) clearTimeout(shuffleTimerRef.current);
    };
  }, []);

  // Compute 3 distinctly positioned stacked cards (all 100% opaque, no ghosting)
  const frontPhoto = images[currentIndex] || INITIAL_FALLBACK_IMAGES[0];
  const rightPhoto = images[(currentIndex + 1) % total] || INITIAL_FALLBACK_IMAGES[1];
  const leftPhoto = images[(currentIndex + 2) % total] || INITIAL_FALLBACK_IMAGES[2];

  return (
    <section className="w-full bg-[#FCFBF8] py-16 sm:py-20 lg:py-24 font-sans border-t border-gray-100 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* ── Left Column: Story Content (Fully Centered on Mobile, Left-Aligned on Desktop) ── */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left justify-center w-full">
            {/* Overline Badge */}
            <div className="w-full flex justify-center lg:justify-start mb-3">
              <span className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-[#1A7A6E]">
                A Quick Glance
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="w-full text-center lg:text-left text-3xl sm:text-4xl lg:text-[46px] font-black text-[#1A1A2E] tracking-tight leading-[1.12] mb-6">
              Not just a driver.
              <br />
              A <span className="font-serif italic font-normal text-[#C58B38]">friend</span> for the journey.
            </h2>

            {/* Body Copy */}
            <div className="w-full space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed font-normal max-w-xl text-center lg:text-left mx-auto lg:mx-0">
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
            <div className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-3.5 text-[#1A1A2E] pt-5 mb-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-[#FF6500] hover:text-white flex items-center justify-center transition-all shadow-xs"
              >
                <i className="fa-brands fa-facebook-f text-sm" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-[#FF6500] hover:text-white flex items-center justify-center transition-all shadow-xs"
              >
                <i className="fa-brands fa-instagram text-base" />
              </a>
              <div
                title="Rated 5 Stars by International Guests"
                className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-800 shadow-xs"
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>5.0 Verified Chauffeur</span>
              </div>
            </div>

            {/* Meet Your Guide Action */}
            <div className="w-full flex justify-center lg:justify-start pt-1">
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

          {/* ── Right Column: Stacked Layered 3D Shuffle Deck (Matching Mockup Image 2) ── */}
          <div
            className="lg:col-span-5 flex flex-col items-center justify-center relative select-none w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Interactive 3D Perspective Stage */}
            <div
              className="relative w-[285px] h-[310px] sm:w-[370px] sm:h-[370px] lg:w-[410px] lg:h-[390px] flex items-center justify-center cursor-pointer"
              style={{ perspective: 1200 }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={() => triggerShuffle("next")}
              title="Click or swipe to shuffle photos"
            >
              {/* ── Layer 1: Left Back Card (Tilted Left, 100% Solid & Opaque) ── */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-white p-2.5 sm:p-3 shadow-md border border-gray-100 overflow-hidden pointer-events-none"
                animate={
                  isShuffling
                    ? shuffleDir === "next"
                      ? {
                          x: [-24, 0, 24],
                          y: [8, 0, -6],
                          rotateZ: [-6.5, 0, 6],
                          scale: [0.92, 0.94, 0.95],
                          zIndex: [10, 15, 20],
                          transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                        }
                      : {
                          x: [-24, -280, -140, 0],
                          y: [8, -25, 0, 0],
                          rotateZ: [-6.5, -18, -6, 0],
                          scale: [0.92, 1.04, 0.98, 1],
                          zIndex: [10, 35, 35, 30],
                          transition: {
                            duration: 0.55,
                            times: [0, 0.45, 0.75, 1],
                            ease: [0.25, 1, 0.5, 1],
                          },
                        }
                    : {
                        x: -24,
                        y: 8,
                        rotateZ: -6.5,
                        scale: 0.92,
                        zIndex: 10,
                        transition: { duration: 0.3 },
                      }
                }
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src={leftPhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              </motion.div>

              {/* ── Layer 2: Right Back Card (Tilted Right, 100% Solid & Opaque) ── */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-white p-2.5 sm:p-3 shadow-lg border border-gray-100 overflow-hidden pointer-events-none"
                animate={
                  isShuffling
                    ? shuffleDir === "next"
                      ? {
                          x: [24, 12, 0],
                          y: [-6, -3, 0],
                          rotateZ: [6, 2, 0],
                          scale: [0.95, 0.98, 1],
                          zIndex: [20, 25, 30],
                          transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                        }
                      : {
                          x: [24, 0, -24],
                          y: [-6, 0, 8],
                          rotateZ: [6, 0, -6.5],
                          scale: [0.95, 0.93, 0.92],
                          zIndex: [20, 15, 10],
                          transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                        }
                    : {
                        x: 24,
                        y: -6,
                        rotateZ: 6,
                        scale: 0.95,
                        zIndex: 20,
                        transition: { duration: 0.3 },
                      }
                }
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src={rightPhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              </motion.div>

              {/* ── Layer 3: Front Primary Card (Straight, Solid & Fully Visible, Z-Index 30) ── */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-white p-2.5 sm:p-3 shadow-[0_22px_55px_rgba(0,0,0,0.18)] border border-gray-100 overflow-hidden cursor-pointer"
                animate={
                  isShuffling
                    ? shuffleDir === "next"
                      ? {
                          x: [0, 280, 140, -24],
                          y: [0, -25, 0, 8],
                          rotateZ: [0, 18, 6, -6.5],
                          scale: [1, 1.04, 0.96, 0.92],
                          zIndex: [30, 30, 10, 10],
                          transition: {
                            duration: 0.55,
                            times: [0, 0.45, 0.75, 1],
                            ease: [0.25, 1, 0.5, 1],
                          },
                        }
                      : {
                          x: [0, 12, 24],
                          y: [0, -3, -6],
                          rotateZ: [0, 3, 6],
                          scale: [1, 0.97, 0.95],
                          zIndex: [30, 25, 20],
                          transition: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                        }
                    : {
                        x: 0,
                        y: 0,
                        rotateZ: 0,
                        scale: 1,
                        zIndex: 30,
                        transition: { duration: 0.3 },
                      }
                }
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-100">
                  <img
                    src={frontPhoto.imageUrl}
                    alt={frontPhoto.title || "Tour Moment"}
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </div>
              </motion.div>
            </div>

            {/* Slider Dots & Gallery Link */}
            <div className="flex items-center justify-between w-full max-w-[360px] mt-6 px-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerShuffle("prev");
                  }}
                  className="w-7 h-7 rounded-full bg-stone-100 hover:bg-[#FF6500] hover:text-white text-gray-700 flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {images.slice(0, 6).map((img, idx) => (
                    <button
                      key={img.id || idx}
                      type="button"
                      onClick={() => {
                        if (!isShuffling && currentIndex !== idx) {
                          triggerShuffle(idx > currentIndex ? "next" : "prev");
                        }
                      }}
                      aria-label={`Jump to photo ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                        currentIndex % 6 === idx
                          ? "w-7 bg-[#FF6500]"
                          : "w-2.5 bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerShuffle("next");
                  }}
                  className="w-7 h-7 rounded-full bg-stone-100 hover:bg-[#FF6500] hover:text-white text-gray-700 flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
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
