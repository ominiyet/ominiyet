"use client";

import { use, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Calendar,
  Users,
  Car,
  Check,
  MapPin,
  Hotel,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Compass,
  Play,
  Image as ImageIcon,
  Maximize2,
  X,
  PhoneCall,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PackageItem,
  fetchPackageById,
  fetchActivePackages,
  parseGalleryImages,
  getYouTubeEmbedUrl,
} from "@/lib/packageData";
import TourInlineRouteMap from "@/components/common/TourInlineRouteMap";
import TourRouteMapModal from "@/components/common/TourRouteMapModal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function PackageDetailClient({ params }: PageProps) {
  const resolvedParams = use(params);
  const tourId = resolvedParams.id;

  const [tour, setTour] = useState<PackageItem | null>(null);
  const [allPackages, setAllPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Gallery & Media State
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [activeMediaTab, setActiveMediaTab] = useState<"photos" | "video">("photos");

  // Mobile Touch Swipe State
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Full interactive route map modal state
  const [isMapModalOpen, setIsMapModalOpen] = useState<boolean>(false);

  // Parse route waypoints for visual badge display
  const routeWaypoints = tour?.route
    ? tour.route
        .split(/(?:->|→|—|–|-|>|,)/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  useEffect(() => {
    async function loadTourData() {
      if (!tourId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [pkg, all] = await Promise.all([
          fetchPackageById(tourId),
          fetchActivePackages(),
        ]);
        setTour(pkg);
        setAllPackages(all || []);
      } catch (err) {
        console.error("Error loading tour package details:", err);
      } finally {
        setLoading(false);
      }
    }
    loadTourData();
  }, [tourId]);

  const galleryList = tour
    ? parseGalleryImages(tour.galleryImages, tour.image)
    : [];

  const nextSlide = useCallback(() => {
    if (galleryList.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % galleryList.length);
  }, [galleryList.length]);

  const prevSlide = useCallback(() => {
    if (galleryList.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + galleryList.length) % galleryList.length);
  }, [galleryList.length]);

  // Touch Swipe Handlers for mobile users
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Keyboard navigation for slider & lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "Escape") setIsLightboxOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center py-32 space-y-4 px-4">
        <div className="w-12 h-12 border-3 border-[#1A7A6E] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs sm:text-sm font-semibold text-[#1A1A2E]/70 tracking-wide text-center">
          Loading Island Tour Details...
        </p>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center py-24 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E]">
            <Compass className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">Tour Package Not Found</h1>
          <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
            The requested tour package could not be located or may have been updated. Browse our other signature island journeys.
          </p>
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#1A7A6E] hover:bg-[#156359] text-white text-xs sm:text-sm font-bold transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse All Tour Packages</span>
          </Link>
        </div>
      </div>
    );
  }

  const youtubeEmbedUrl = getYouTubeEmbedUrl(tour.youtubeVideoUrl);

  const whatsappMessage = encodeURIComponent(
    `Hi Ominiyet Tours, I would like to book or inquire about the "${tour.title}" tour package (Tour ID: ${tour.id}). Please share availability and customized rates.`
  );
  const whatsappUrl = `https://wa.me/94706459413?text=${whatsappMessage}`;

  const otherTours = allPackages
    .filter((p) => p.id !== tour.id && p.slug !== tour.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 sm:pb-24 lg:pb-20 pt-20 sm:pt-24 lg:pt-28">
      <div className="max-w-[1300px] mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#5C6B7A] pt-1">
          <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/packages" className="hover:text-[#1A7A6E] transition-colors">
            Tour Packages
          </Link>
          <span>/</span>
          <span className="text-[#1A1A2E] font-semibold truncate max-w-[220px] sm:max-w-none">
            {tour.title}
          </span>
        </nav>

        {/* ── Main Media Section (On Top) ── */}
        <section className="space-y-3 sm:space-y-4">
          {/* Media Mode Tabs (Photos / 4K Video) */}
          {youtubeEmbedUrl && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveMediaTab("photos")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeMediaTab === "photos"
                    ? "bg-[#1A1A2E] text-white shadow-xs"
                    : "bg-white text-[#5C6B7A] border border-[#E2DDD5] hover:bg-gray-50"
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Photos ({galleryList.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMediaTab("video")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeMediaTab === "video"
                    ? "bg-[#FF6500] text-white shadow-xs"
                    : "bg-white text-[#5C6B7A] border border-[#E2DDD5] hover:bg-gray-50"
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>4K Video</span>
              </button>
            </div>
          )}

          {activeMediaTab === "photos" ? (
            <div className="space-y-3 sm:space-y-4">
              {/* Main Image Slider Viewport - ALWAYS FULL UNRCOPPED IMAGE */}
              <div
                className="relative h-[250px] xs:h-[300px] sm:h-[420px] md:h-[480px] lg:h-[540px] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-md bg-stone-950 flex items-center justify-center group select-none border border-stone-800"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Ambient Soft Blurred Glow in background */}
                <img
                  src={galleryList[currentSlide] || tour.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110 pointer-events-none"
                />

                {/* Main Image: ALWAYS 100% VISIBLE (object-contain) */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide}
                    src={galleryList[currentSlide] || tour.image}
                    alt={`${tour.title} slide ${currentSlide + 1}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain cursor-pointer p-1 sm:p-2"
                    onClick={() => setIsLightboxOpen(true)}
                  />
                </AnimatePresence>

                {/* Top/Bottom Ambient Vignette */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-black/25 pointer-events-none" />

                {/* Prev Slide Arrow */}
                {galleryList.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevSlide();
                    }}
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white border border-white/20 flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-md"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
                  </button>
                )}

                {/* Next Slide Arrow */}
                {galleryList.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextSlide();
                    }}
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white border border-white/20 flex items-center justify-center transition-all active:scale-90 cursor-pointer shadow-md"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
                  </button>
                )}

                {/* Top-Right: Fullscreen button & Photo Counter */}
                <div className="absolute top-2.5 sm:top-4 right-3 sm:right-4 flex items-center gap-1.5 z-20 pointer-events-auto">
                  <span className="bg-black/70 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20">
                    {currentSlide + 1} / {galleryList.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label="Open fullscreen gallery"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black/90 backdrop-blur-md text-white border border-white/20 flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                  >
                    <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>

                {/* Bottom Center: Dots Indicator */}
                {galleryList.length > 1 && (
                  <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 pointer-events-auto">
                    {galleryList.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={`Go to photo ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          currentSlide === idx ? "w-4 bg-[#FF6500]" : "w-1.5 bg-white/50 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {galleryList.length > 1 && (
                <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1.5 scrollbar-none no-scrollbar">
                  {galleryList.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      className={`relative w-16 h-12 xs:w-20 xs:h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer bg-stone-950 ${
                        currentSlide === idx
                          ? "border-[#FF6500] scale-98 shadow-md shadow-[#FF6500]/25"
                          : "border-transparent opacity-60 hover:opacity-100 hover:border-gray-300"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* 4K YouTube Video Player */
            <div className="relative h-[250px] xs:h-[300px] sm:h-[420px] md:h-[480px] lg:h-[540px] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-black border border-[#E2DDD5]">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title={`${tour.title} Video Experience`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-white text-xs sm:text-sm">
                  <span>Video currently unavailable</span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* ── Page Header / Title, Badges & Price (Positioned Directly Below Slider) ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-[#E2DDD5]">
          <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {tour.categoryLabel && (
                <span className="text-[10px] sm:text-xs font-extrabold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#1A7A6E] text-white tracking-wide uppercase shadow-xs">
                  {tour.categoryLabel}
                </span>
              )}

              {tour.badge && (
                <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#FF6500] text-white shadow-xs">
                  {tour.badge.text}
                </span>
              )}

              {tour.days && (
                <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#1A1A2E] text-white shadow-xs flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-300" />
                  <span>{tour.days}</span>
                </span>
              )}

              <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>100% Private Tour</span>
              </span>
            </div>

            <h1 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-black text-[#1A1A2E] tracking-tight leading-tight">
              {tour.title} | Sri Lanka Tour Package from {tour.locationName || "Colombo & Airport"}
            </h1>
          </div>

          {/* Pricing Highlight & Desktop CTA */}
          <div className="hidden lg:flex flex-col items-end gap-3 shrink-0">
            {tour.price ? (
              <div className="text-right">
                <span className="text-xs text-[#5C6B7A] uppercase tracking-wider block font-semibold">
                  Starting Rate
                </span>
                <div className="flex items-baseline justify-end gap-1.5">
                  <span className="text-3xl font-black text-[#FF6500]">
                    {tour.price}
                  </span>
                  {tour.pricePer && (
                    <span className="text-xs font-semibold text-[#5C6B7A]">
                      / {tour.pricePer}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-emerald-700 font-medium block">
                  Private vehicle, fuel &amp; chauffeur included
                </span>
              </div>
            ) : (
              <div className="text-right">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A7A6E] block">
                  Tailor-Made Circuit
                </span>
                <span className="text-lg font-bold text-[#1A1A2E] block">
                  Custom Quote Available
                </span>
              </div>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-[#FF6500]/25 transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Book on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* ── Key Highlights Pill Strip ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
          {tour.days && (
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2DDD5] shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E] shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#5C6B7A] uppercase tracking-wider block">
                  Duration
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block truncate">
                  {tour.days}
                </span>
              </div>
            </div>
          )}

          {tour.pax && (
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2DDD5] shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#FF6500]/10 flex items-center justify-center text-[#FF6500] shrink-0">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#5C6B7A] uppercase tracking-wider block">
                  Group Size
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block truncate">
                  {tour.pax}
                </span>
              </div>
            </div>
          )}

          {tour.vehicleType && (
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2DDD5] shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-700 shrink-0">
                <Car className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#5C6B7A] uppercase tracking-wider block">
                  Transport
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block truncate">
                  {tour.vehicleType}
                </span>
              </div>
            </div>
          )}

          {tour.hotels ? (
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2DDD5] shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
                <Hotel className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#5C6B7A] uppercase tracking-wider block">
                  Stays
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block truncate">
                  {tour.hotels}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-[#E2DDD5] shadow-xs flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#5C6B7A] uppercase tracking-wider block">
                  Service
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A2E] block truncate">
                  100% Private Circuit
                </span>
              </div>
            </div>
          )}
        </div>

        {/* ── Main Layout: Content Grid (8 cols) & Sidebar (4 cols) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
          {/* LEFT CONTENT COLUMN (8 cols) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {/* Tour Route Waypoints */}
            {tour.route && (
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2DDD5] shadow-xs space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FF6500]/10 flex items-center justify-center text-[#FF6500] shrink-0">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E]">
                      Tour Route &amp; Travel Circuit
                    </h3>
                    <span className="text-[11px] sm:text-xs text-[#5C6B7A] block">
                      Curated scenic route with flexible photo stops
                    </span>
                  </div>
                </div>

                {routeWaypoints.length > 1 ? (
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1">
                    {routeWaypoints.map((stop, i) => (
                      <div key={i} className="flex items-center gap-1.5 sm:gap-2">
                        <span className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#F5F2EB] border border-[#E2DDD5] text-[11px] sm:text-xs font-bold text-[#1A1A2E]">
                          {stop}
                        </span>
                        {i < routeWaypoints.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-[#FF6500] shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-[#5C6B7A] bg-[#F5F2EB] p-3 rounded-xl border border-[#E2DDD5]">
                    {tour.route}
                  </p>
                )}
              </div>
            )}

            {/* Overview / Story Section */}
            {tour.description && (
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2DDD5] shadow-xs space-y-2.5 sm:space-y-3">
                <span className="text-[10px] sm:text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block">
                  Detailed Experience
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#1A1A2E]">
                  About This Journey
                </h3>
                <div className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed space-y-3 font-normal whitespace-pre-line">
                  {tour.description}
                </div>
              </div>
            )}

            {/* Inclusions & Highlights Checklist */}
            {tour.inclusions && tour.inclusions.length > 0 && (
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2DDD5] shadow-xs space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] sm:text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block">
                      Everything Included
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#1A1A2E]">
                      Tour Inclusions &amp; VIP Perks
                    </h3>
                  </div>
                  <span className="text-xs text-[#5C6B7A] font-semibold">
                    {tour.inclusions.length} Perks
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-1">
                  {tour.inclusions.map((inc, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDFBF7] border border-[#E2DDD5]/80"
                    >
                      <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E] shrink-0 mt-0.5">
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm text-[#1A1A2E] font-medium leading-snug">
                        {inc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comprehensive Day-by-Day Itinerary */}
            {tour.itinerary && tour.itinerary.length > 0 && (
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#E2DDD5] shadow-xs space-y-4 sm:space-y-5">
                <div>
                  <span className="text-[10px] sm:text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                    Day-by-Day Plan
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#1A1A2E] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#1A7A6E]" />
                    <span>Detailed Daily Itinerary</span>
                  </h3>
                  <p className="text-xs text-[#5C6B7A] mt-0.5">
                    Customizable to your flight timings and pace.
                  </p>
                </div>

                <div className="space-y-3 relative before:absolute before:top-3 before:bottom-3 before:left-3 before:w-0.5 before:bg-[#E2DDD5]">
                  {tour.itinerary.map((item, idx) => (
                    <div key={idx} className="relative pl-8 sm:pl-10">
                      {/* Day number badge */}
                      <div className="absolute left-1 top-2.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#1A7A6E] border-2 border-white shadow-xs flex items-center justify-center text-[9px] sm:text-[10px] font-bold text-white">
                        {item.day || idx + 1}
                      </div>

                      <div className="bg-[#FAF8F5] p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#E2DDD5]">
                        <h4 className="font-bold text-xs sm:text-sm text-[#1A1A2E] mb-1 flex items-center gap-1.5">
                          <span className="text-[#FF6500]">Day {item.day || idx + 1}:</span>
                          <span>{item.title}</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tour Package FAQs (On-Page SEO) */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E2DDD5] shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF6500]" />
                <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E]">
                  Frequently Asked Questions
                </h3>
              </div>
              <div className="space-y-3">
                <details className="group bg-[#FAF8F5] rounded-xl border border-[#E2DDD5] p-3.5 sm:p-4 [&_summary::-webkit-details-marker]:hidden cursor-pointer" open>
                  <summary className="flex items-center justify-between font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <span>What is included in this tour package?</span>
                    <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                    This tour includes a 100% private air-conditioned vehicle exclusively for your party, experienced English-speaking chauffeur guide, fuel, express highway tolls, and customizable photo/refreshment stops along the route.
                  </p>
                </details>

                <details className="group bg-[#FAF8F5] rounded-xl border border-[#E2DDD5] p-3.5 sm:p-4 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                  <summary className="flex items-center justify-between font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <span>Where does pickup and drop-off take place?</span>
                    <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                    Pickup is available anywhere in Sri Lanka: Bandaranaike International Airport (CMB), Colombo hotels, Ominiyet Villa in Unawatuna, or any coastal resort (Galle, Bentota, Mirissa, Weligama, Tangalle).
                  </p>
                </details>

                <details className="group bg-[#FAF8F5] rounded-xl border border-[#E2DDD5] p-3.5 sm:p-4 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                  <summary className="flex items-center justify-between font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <span>Can we customize the stops and travel schedule?</span>
                    <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                    Yes, absolutely! All our tours are 100% flexible. You can add stops (such as tea factories, waterfalls, temples, or spice gardens), extend your stay in specific towns, or adjust departure times to suit your flight timings.
                  </p>
                </details>

                <details className="group bg-[#FAF8F5] rounded-xl border border-[#E2DDD5] p-3.5 sm:p-4 [&_summary::-webkit-details-marker]:hidden cursor-pointer">
                  <summary className="flex items-center justify-between font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <span>How do I confirm the booking and what is the cancellation policy?</span>
                    <span className="text-[#FF6500] font-mono group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-xs sm:text-[13px] text-[#5C6B7A] mt-2 leading-relaxed">
                    You can reserve directly via WhatsApp or phone with our tour manager. We offer flexible cancellation and free date modifications up to 48 hours before your journey begins.
                  </p>
                </details>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR (4 cols) - Booking Concierge & Location Pinpoint */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E2DDD5] shadow-lg space-y-4 sm:space-y-5">
              <div>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#FF6500] uppercase tracking-widest block mb-0.5">
                  Private Concierge Booking
                </span>
                <h3 className="text-lg sm:text-xl font-black text-[#1A1A2E]">
                  Reserve Your Tour
                </h3>
                <p className="text-xs text-[#5C6B7A] mt-0.5 leading-relaxed">
                  Fast confirmation directly with our dedicated tour manager via WhatsApp or telephone.
                </p>
              </div>

              {tour.price && (
                <div className="bg-[#FAF8F5] p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#E2DDD5]">
                  <span className="text-[11px] sm:text-xs text-[#5C6B7A] block font-medium">Package Rate</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#FF6500]">
                      {tour.price}
                    </span>
                    {tour.pricePer && (
                      <span className="text-xs font-semibold text-[#5C6B7A]">
                        / {tour.pricePer}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-emerald-700 block mt-0.5 font-medium">
                    No hidden fees · Highway tolls &amp; fuel included
                  </span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5 sm:space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 sm:py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#25D366]/20 transition-all cursor-pointer"
                >
                  <i className="fa-brands fa-whatsapp text-lg" />
                  <span>Book on WhatsApp (+94 70 645 9413)</span>
                </a>

                <a
                  href="tel:+94706459413"
                  className="w-full py-2.5 sm:py-3 px-4 rounded-full border border-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-[#1A1A2E] font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Tour Concierge</span>
                </a>
              </div>

              {/* Trust Guarantees */}
              <div className="space-y-2.5 pt-3.5 border-t border-[#E2DDD5] text-xs text-[#5C6B7A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                  <span>100% Private vehicle exclusively for your group</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                  <span>Pickup from your hotel or airport anywhere in Sri Lanka</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                  <span>Flexible photography &amp; refreshment stops</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF6500] shrink-0" />
                  <span>English-speaking professional chauffeur guide</span>
                </div>
              </div>
            </div>

            {/* Interactive Sri Lanka Tour Route Map (Leaflet / OpenStreetMap matching packages directory) */}
            <TourInlineRouteMap
              pkg={tour}
              onOpenModal={() => setIsMapModalOpen(true)}
            />
          </div>
        </div>

        {/* ── Other Recommended Tours Section ── */}
        {otherTours.length > 0 && (
          <section className="pt-8 sm:pt-10 border-t border-[#E2DDD5] space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] sm:text-xs font-bold text-[#FF6500] uppercase tracking-wider block">
                  Explore More Journeys
                </span>
                <h3 className="text-lg sm:text-2xl font-black text-[#1A1A2E]">
                  Other Signature Tour Packages
                </h3>
              </div>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A7A6E] hover:underline"
              >
                <span>View All Tour Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {otherTours.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2DDD5] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <Link
                    href={`/packages/${pkg.id}`}
                    className="relative h-44 sm:h-48 bg-stone-950 overflow-hidden block flex items-center justify-center"
                  >
                    <img
                      src={pkg.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-md opacity-35 scale-110"
                    />
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    {pkg.days && (
                      <span className="absolute top-2.5 right-2.5 z-20 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-white/20">
                        {pkg.days}
                      </span>
                    )}
                    <div className="absolute bottom-2.5 left-3 right-3 z-20 text-white">
                      {pkg.categoryLabel && (
                        <span className="text-[10px] text-amber-300 font-semibold uppercase block">
                          {pkg.categoryLabel}
                        </span>
                      )}
                      <h4 className="text-xs sm:text-sm font-bold truncate">{pkg.title}</h4>
                    </div>
                  </Link>

                  <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                    <p className="text-xs text-[#5C6B7A] line-clamp-2 leading-relaxed">
                      {pkg.overview}
                    </p>

                    <div className="pt-2 border-t border-[#E2DDD5] flex items-center justify-between">
                      {pkg.price ? (
                        <span className="text-xs font-black text-[#FF6500]">{pkg.price}</span>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#1A7A6E]">Custom Quote</span>
                      )}

                      <Link
                        href={`/packages/${pkg.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1A7A6E] hover:bg-[#156359] text-white text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ── Mobile Floating Bottom Booking Action Bar ── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2DDD5] p-2.5 px-4 shadow-[0_-6px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B7A] block truncate">
            {tour.days || "Private Tour"}
          </span>
          <div className="flex items-baseline gap-1">
            {tour.price ? (
              <span className="text-base font-black text-[#FF6500] truncate">
                {tour.price}
              </span>
            ) : (
              <span className="text-xs font-bold text-[#1A7A6E]">
                Custom Quote
              </span>
            )}
            {tour.pricePer && (
              <span className="text-[10px] text-[#5C6B7A]">/ {tour.pricePer}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:+94706459413"
            aria-label="Call concierge"
            className="w-9 h-9 rounded-full border border-[#1A1A2E] text-[#1A1A2E] flex items-center justify-center hover:bg-[#1A1A2E] hover:text-white transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-full bg-[#25D366] active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Book Tour</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* ── Fullscreen Lightbox Modal ── */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Lightbox Header */}
            <div
              className="flex items-center justify-between text-white z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0 pr-3">
                <h4 className="text-xs sm:text-base font-bold drop-shadow-md truncate">
                  {tour.title}
                </h4>
                <span className="text-[11px] sm:text-xs text-white/70">
                  Photo {currentSlide + 1} of {galleryList.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label="Close fullscreen gallery"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Lightbox Center Image View */}
            <div
              className="relative flex-1 flex items-center justify-center my-2 sm:my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryList[currentSlide] || tour.image}
                alt={`${tour.title} fullscreen slide ${currentSlide + 1}`}
                className="max-h-full max-w-full object-contain rounded-xl sm:rounded-2xl shadow-2xl select-none"
              />

              {galleryList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous photo"
                    className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center cursor-pointer shadow-lg transition-transform active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next photo"
                    className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 flex items-center justify-center cursor-pointer shadow-lg transition-transform active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Bottom Thumbnails Row */}
            {galleryList.length > 1 && (
              <div
                className="flex items-center justify-center gap-1.5 sm:gap-2 overflow-x-auto py-1 sm:py-2 z-10"
                onClick={(e) => e.stopPropagation()}
              >
                {galleryList.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    className={`relative w-12 h-8 xs:w-16 xs:h-11 sm:w-20 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      currentSlide === idx
                        ? "border-[#FF6500] scale-105 shadow-md"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Tour Route Map Full Modal */}
      <TourRouteMapModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        pkg={tour}
      />
    </div>
  );
}
