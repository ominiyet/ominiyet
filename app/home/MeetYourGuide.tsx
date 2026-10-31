"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Camera,
  Sparkles,
  Layers,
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

function sanitizeCategory(cat?: string): string {
  if (!cat) return "Tour Moments";
  const lower = cat.toLowerCase();
  if (lower.includes("villa") || lower.includes("hotel") || lower.includes("resort") || lower.includes("room")) {
    return "Tour Experience";
  }
  return cat;
}

function sanitizeTitle(title?: string): string {
  if (!title) return "Sri Lanka Tour Moments";
  return title.replace(/villa/gi, "Tour Haven");
}

export default function MeetYourGuide() {
  const [images, setImages] = useState<GalleryImageItem[]>(INITIAL_FALLBACK_IMAGES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState(false);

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

  // 3D Shuffle Trigger
  const triggerShuffle = useCallback(
    (dir: number = 1) => {
      if (total <= 1) return;
      setDirection(dir);
      setCurrentIndex((prev) => (dir > 0 ? (prev + 1) % total : (prev - 1 + total) % total));
    },
    [total]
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
        triggerShuffle(1); // Swipe left -> Next photo
      } else {
        triggerShuffle(-1); // Swipe right -> Previous photo
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Autoplay slideshow with 3D shuffle
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const interval = setInterval(() => {
      triggerShuffle(1);
    }, 4800);
    return () => clearInterval(interval);
  }, [isPaused, total, triggerShuffle]);

  // Compute layered stacked cards
  const frontPhoto = images[currentIndex] || INITIAL_FALLBACK_IMAGES[0];
  const middlePhoto = images[(currentIndex + 1) % total] || INITIAL_FALLBACK_IMAGES[1];
  const backPhoto = images[(currentIndex + 2) % total] || INITIAL_FALLBACK_IMAGES[2];

  // 3D Card Deck Variants
  const cardVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 55 : -55,
      y: dir > 0 ? -12 : 12,
      rotateZ: dir > 0 ? 7 : -7,
      rotateY: dir > 0 ? 14 : -14,
      scale: 0.94,
      opacity: 0.82,
      zIndex: 20,
    }),
    center: {
      x: 0,
      y: 0,
      rotateZ: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: 30,
      transition: {
        type: "spring",
        stiffness: 280,
        damping: 24,
        mass: 0.85,
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? 320 : -320,
      y: -28,
      rotateZ: dir > 0 ? 24 : -24,
      rotateY: dir > 0 ? 38 : -38,
      scale: 1.05,
      opacity: 0,
      zIndex: 40,
      transition: {
        duration: 0.44,
        ease: [0.32, 0.72, 0, 1],
      },
    }),
  };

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

          {/* ── Right Column: Stacked Layered 3D Shuffle Deck ── */}
          <div
            className="lg:col-span-5 flex flex-col items-center justify-center relative select-none w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Interactive 3D Perspective Stage */}
            <div
              className="relative w-[285px] h-[310px] sm:w-[370px] sm:h-[370px] lg:w-[410px] lg:h-[390px] flex items-center justify-center cursor-pointer"
              style={{ perspective: 1200, transformStyle: "preserve-3d" }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={() => triggerShuffle(1)}
              title="Click or swipe to 3D shuffle photos"
            >
              {/* ── Layer 1: Back Card (Tilted Left) ── */}
              <motion.div
                className="absolute inset-1 sm:inset-3 rounded-3xl bg-white p-2 sm:p-2.5 shadow-md border border-gray-100 overflow-hidden pointer-events-none"
                style={{
                  transform: "translateX(-20px) translateY(12px) rotateZ(-6deg) rotateY(-6deg) scale(0.88)",
                  zIndex: 10,
                  opacity: 0.6,
                }}
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-900">
                  <img
                    src={backPhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover filter brightness-95"
                  />
                </div>
              </motion.div>

              {/* ── Layer 2: Middle Card (Tilted Right) ── */}
              <motion.div
                className="absolute inset-0 sm:inset-1 rounded-3xl bg-white p-2 sm:p-2.5 shadow-lg border border-gray-100 overflow-hidden pointer-events-none"
                style={{
                  transform: "translateX(20px) translateY(-8px) rotateZ(5deg) rotateY(6deg) scale(0.94)",
                  zIndex: 20,
                  opacity: 0.85,
                }}
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-900">
                  <img
                    src={middlePhoto.imageUrl}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover filter brightness-95"
                  />
                </div>
              </motion.div>

              {/* ── Layer 3: Front Card (Interactive 3D Shuffle with AnimatePresence) ── */}
              <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.div
                  key={frontPhoto.id || frontPhoto.imageUrl}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 rounded-3xl bg-white p-2 sm:p-2.5 shadow-[0_22px_60px_rgba(0,0,0,0.18)] border border-gray-100/90 overflow-hidden group cursor-pointer"
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-stone-950">
                    <img
                      src={frontPhoto.imageUrl}
                      alt={sanitizeTitle(frontPhoto.title)}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />

                    {/* Gradient for text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 pointer-events-none" />

                    {/* Category Tag (Sanitized to never show Villa) */}
                    <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20 pointer-events-none">
                      <Sparkles className="w-3 h-3 text-[#FF6500]" />
                      <span>{sanitizeCategory(frontPhoto.category)}</span>
                    </div>

                    {/* Prominent 3D Shuffle Action Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerShuffle(1);
                      }}
                      className="absolute top-3 right-3 z-30 px-3 py-1 rounded-full bg-white/90 hover:bg-[#FF6500] hover:text-white text-[#1A1A2E] text-[11px] font-bold tracking-wide flex items-center gap-1.5 shadow-md backdrop-blur-md transition-all active:scale-95 cursor-pointer"
                      title="Click to 3D shuffle photos"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#FF6500] group-hover:text-white" />
                      <span>3D Shuffle</span>
                    </button>

                    {/* Title / Caption */}
                    {frontPhoto.title && (
                      <div className="absolute bottom-3 left-3 right-3 z-20 text-white pointer-events-none">
                        <p className="text-xs sm:text-sm font-bold truncate drop-shadow-md">
                          {sanitizeTitle(frontPhoto.title)}
                        </p>
                      </div>
                    )}

                    {/* Always-visible Navigation Arrows */}
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerShuffle(-1);
                      }}
                      className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-[#FF6500] hover:text-white text-[#1A1A2E] flex items-center justify-center backdrop-blur-md shadow-md transition-all active:scale-90 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerShuffle(1);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-[#FF6500] hover:text-white text-[#1A1A2E] flex items-center justify-center backdrop-blur-md shadow-md transition-all active:scale-90 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Dots & Gallery Link */}
            <div className="flex items-center justify-between w-full max-w-[340px] mt-6 px-2">
              <div className="flex items-center gap-1.5">
                {images.slice(0, 6).map((img, idx) => (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => {
                      if (currentIndex !== idx) {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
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
