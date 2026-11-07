"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Trophy,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import {
  ReviewItem,
  DEFAULT_GOOGLE_REVIEWS,
  REVIEW_STATS,
  OMINIYET_GOOGLE_MAPS_URL,
  OMINIYET_GOOGLE_REVIEW_URL,
} from "@/lib/reviewData";

function GoogleColorIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function TravellerReviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_GOOGLE_REVIEWS);
  const [rating, setRating] = useState<number>(4.7);
  const [totalReviews, setTotalReviews] = useState<number>(3);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(2);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Touch swipe support
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Fetch updated reviews from /api/reviews
  useEffect(() => {
    let isMounted = true;
    async function loadReviews() {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const json = await res.json();
          if (isMounted && json.success && Array.isArray(json.data) && json.data.length > 0) {
            setReviews(json.data);
            if (typeof json.rating === "number") setRating(json.rating);
            if (typeof json.totalReviews === "number") setTotalReviews(json.totalReviews);
          }
        }
      } catch (err) {
        console.warn("Could not fetch live Google reviews, using verified reviews:", err);
      }
    }
    loadReviews();
    return () => {
      isMounted = false;
    };
  }, []);

  // Compute responsive visibleCount
  useEffect(() => {
    function updateVisibleCount() {
      if (window.innerWidth < 768) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1180) {
        setVisibleCount(2);
      } else {
        // If 3 or fewer reviews, show 2 per slide so users can interact and slide smoothly!
        setVisibleCount(reviews.length <= 3 ? 2 : 3);
      }
    }
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [reviews.length]);

  // Extended array to guarantee infinite, smooth sliding without blank spaces
  const displayList =
    reviews.length > 0 ? [...reviews, ...reviews, ...reviews] : [];

  const maxSlides = reviews.length;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxSlides - 1 : prev - 1));
  }, [maxSlides]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxSlides - 1 ? 0 : prev + 1));
  }, [maxSlides]);

  // Auto-play timer (slides every 6 seconds, pauses on hover)
  useEffect(() => {
    if (isPaused || maxSlides <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, maxSlides, handleNext]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const delta = touchStartX.current - touchEndX.current;
    if (delta > 50) {
      handleNext();
    } else if (delta < -50) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="w-full font-sans">
      {/* Top Stats Banner */}
      <div className="w-full bg-gradient-to-r from-[#146b62] via-[#1A7A6E] to-[#0f2c4a] text-white py-10 sm:py-12 border-y border-white/10 shadow-inner">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {REVIEW_STATS.map((s, idx) => (
              <div key={idx} className={`${idx > 0 ? "pt-4 sm:pt-0" : ""}`}>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-none">
                  {idx === 2 ? `${rating} ★` : s.number}
                </span>
                <span className="block text-xs sm:text-[13px] text-white/80 font-medium mt-2">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Reviews Container */}
      <div
        className="w-full bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 border-b border-stone-200/80"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200/80 shadow-2xs mb-3">
                <GoogleColorIcon className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold text-[#1A7A6E] uppercase tracking-wider">
                  Verified Google Reviews
                </span>
                <span className="text-stone-300">•</span>
                <span className="text-[11px] font-extrabold text-[#1A1A2E] flex items-center gap-1">
                  <span>{rating}</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                  <span className="text-stone-400 font-medium">({totalReviews} reviews)</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-[#1A1A2E] tracking-tight">
                What Our Guests Say
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1.5 max-w-2xl">
                Real feedback from travelers who explored Sri Lanka with our private chauffeur guides and booked with Ominiyet Tours in Unawatuna.
              </p>
            </div>

            {/* Header Right Actions & Navigation Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={OMINIYET_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white hover:bg-stone-50 border border-stone-200/90 text-xs sm:text-sm font-bold text-[#1A1A2E] shadow-2xs hover:shadow-md transition-all group"
              >
                <GoogleColorIcon className="w-4 h-4" />
                <span>Read on Google</span>
                <ExternalLink className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF6500] transition-colors" />
              </a>

              {/* Prev / Next Slider Arrows (Always Available) */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#1A7A6E] hover:text-white border border-stone-200/90 text-[#1A1A2E] flex items-center justify-center transition-all shadow-xs hover:shadow-md active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full bg-white hover:bg-[#1A7A6E] hover:text-white border border-stone-200/90 text-[#1A1A2E] flex items-center justify-center transition-all shadow-xs hover:shadow-md active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Slider Viewport */}
          <div
            className="relative overflow-hidden py-2 -mx-3 px-3"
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
              {displayList.map((r, idx) => (
                <div
                  key={`${r.id}-${idx}`}
                  className="shrink-0 px-3 box-border"
                  style={{ width: `${100 / visibleCount}%` }}
                >
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-1 relative min-h-[320px]">
                    <div>
                      {/* Top Row: User Avatar, Name, and Google Badge */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          {r.avatarUrl ? (
                            <img
                              src={r.avatarUrl}
                              alt={r.name}
                              className="w-12 h-12 rounded-full object-cover shadow-sm border border-stone-100"
                            />
                          ) : (
                            <div
                              className={`w-12 h-12 rounded-full ${r.avatarBg} text-white font-extrabold text-sm flex items-center justify-center shadow-sm select-none shrink-0`}
                            >
                              {r.initial}
                            </div>
                          )}

                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E] leading-snug group-hover:text-[#1A7A6E] transition-colors">
                              {r.name}
                            </h3>
                            <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                              <span>{r.flag}</span>
                              <span>{r.country}</span>
                            </p>
                          </div>
                        </div>

                        {/* Google Icon Badge */}
                        <div className="flex items-center gap-1 shrink-0 bg-stone-50 border border-stone-200/70 rounded-full px-2.5 py-1">
                          <GoogleColorIcon className="w-3.5 h-3.5" />
                          <span className="text-[11px] font-bold text-stone-600">Google Review</span>
                        </div>
                      </div>

                      {/* 5 Stars + Verified Review Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(r.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>

                        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200/60">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Verified Review</span>
                        </span>
                      </div>

                      {/* Review Quote */}
                      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic mb-6 whitespace-pre-line">
                        &ldquo;{r.quote}&rdquo;
                      </p>
                    </div>

                    {/* Bottom Package Tag & Google Link */}
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1A7A6E] group-hover:text-[#FF6500] transition-colors truncate">
                          {r.packageName}
                        </p>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          Google Review &bull; {r.date}
                        </p>
                      </div>

                      <a
                        href={r.googleMapsUrl || OMINIYET_GOOGLE_REVIEW_URL}
                        target="_blank"
                        rel="noreferrer"
                        title="View review on Google Maps"
                        className="p-2 rounded-full text-stone-400 hover:text-[#4285F4] hover:bg-blue-50 transition-colors shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Pagination Dots */}
          {maxSlides > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
              {Array.from({ length: maxSlides }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to review slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex % maxSlides === idx
                      ? "w-8 bg-[#1A7A6E]"
                      : "w-2.5 bg-stone-300 hover:bg-stone-400"
                  }`}
                />
              ))}
            </div>
          )}

          {/* Bottom Trust & Accreditation Badges */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-8 text-xs sm:text-[13px] font-semibold text-stone-700">
              <a
                href={OMINIYET_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-[#4285F4] transition-colors"
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-2xs border border-stone-200 flex items-center justify-center">
                  <GoogleColorIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Google <strong className="text-[#1A1A2E]">{rating}</strong> /5 &bull; ({totalReviews} reviews)
                </span>
              </a>

              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                  🦉
                </span>
                <span>
                  TripAdvisor <strong className="text-[#1A1A2E]">5.0</strong> /5 &bull; 140+ reviews
                </span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Verified Guests</span>
              </div>

              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>
                  Travel + Leisure <strong className="text-[#FF6500]">Recommended</strong>
                </span>
              </div>
            </div>

            {/* Write a Review Button */}
            <a
              href={OMINIYET_GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A7A6E] hover:bg-[#146b62] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all shrink-0 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Write a Google Review</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
