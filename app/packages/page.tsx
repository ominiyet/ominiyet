"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Users,
  Car,
  Check,
  Hotel,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  Sparkles,
  ArrowRight,
  Eye,
  Clock,
  MapPin,
  Play,
  X,
  ShieldCheck,
} from "lucide-react";
import {
  fetchActivePackages,
  fetchTourCategories,
  PackageItem,
  TourCategoryItem,
  isOneDayCategory,
  isOneDayTour,
  sortPackagesAscending,
  sortCategoriesAscending,
  getYouTubeVideoId,
} from "@/lib/packageData";
import { motion, AnimatePresence } from "framer-motion";
import TourRouteMapModal from "@/components/common/TourRouteMapModal";

export default function PackagesPage() {
  const [packagesList, setPackagesList] = useState<PackageItem[]>([]);
  const [categories, setCategories] = useState<TourCategoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedVideoPackage, setSelectedVideoPackage] = useState<PackageItem | null>(null);
  const [selectedMapPackage, setSelectedMapPackage] = useState<PackageItem | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 220;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [cats, pkgs] = await Promise.all([
          fetchTourCategories(),
          fetchActivePackages(),
        ]);
        const allCats = cats || [];
        const allPkgs = pkgs || [];

        // Dynamically add any category present on packages from the database if not already in category table
        const existingSlugs = new Set(allCats.map((c) => (c.slug || c.id || "").toLowerCase()));
        const dynamicCats: TourCategoryItem[] = [];
        allPkgs.forEach((p) => {
          const rawSlug = (p.category || "").trim().toLowerCase();
          const rawName = (p.categoryLabel || p.category || "").trim();
          if (rawSlug && rawSlug !== "all" && !existingSlugs.has(rawSlug)) {
            existingSlugs.add(rawSlug);
            dynamicCats.push({
              id: rawSlug,
              slug: rawSlug,
              name: rawName || rawSlug,
              displayOrder: 99,
            });
          }
        });

        const mergedCats = [...allCats, ...dynamicCats];
        setCategories(sortCategoriesAscending(mergedCats));
        setPackagesList(sortPackagesAscending(allPkgs));
      } catch (err) {
        console.error("Error loading tour packages data:", err);
        setCategories([]);
        setPackagesList([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat) {
        setSelectedCategory(cat);
      }
    }
  }, []);

  const normalize = (s?: string) =>
    (s || "").toLowerCase().replace(/[\s\-_]+/g, "").replace(/tours?/g, "").replace(/days?/g, "").trim();

  // Category matcher (matches category slug or name directly from database)
  const matchesCategory = (pkg: PackageItem, catSlug: string) => {
    if (catSlug === "all") return true;
    const currentCat = categories.find((c) => c.slug === catSlug || c.id === catSlug);
    const catName = (currentCat?.name || "").toLowerCase().trim();
    const targetSlug = catSlug.toLowerCase().trim();

    const pCat = (pkg.category || "").toLowerCase().trim();
    const pCatLabel = (pkg.categoryLabel || "").toLowerCase().trim();

    if (pCat === targetSlug || pCatLabel === targetSlug) return true;
    if (pCat === catName || pCatLabel === catName) return true;

    const normTarget = normalize(targetSlug) || normalize(catName);
    const normCat = normalize(pCat);
    const normLabel = normalize(pCatLabel);

    if (normTarget && (normCat === normTarget || normLabel === normTarget)) return true;

    if (pCat && targetSlug && (targetSlug.includes(pCat) || pCat.includes(targetSlug))) return true;

    return false;
  };

  const filteredPackages = packagesList.filter((pkg) => matchesCategory(pkg, selectedCategory));

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-24 pt-24 sm:pt-28">
      {/* ── Page Header ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center sm:text-left">
        <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-1">
          Exclusive Island Journeys
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-[#1A1A2E] tracking-tight">
          Sri Lanka Tour Packages
        </h1>
        <p className="text-xs sm:text-sm text-[#5C6B7A] mt-1 max-w-2xl">
          Private chauffeured tours tailored with boutique stays, luxury vehicles, and handpicked local experiences.
        </p>
      </div>

      {/* ── Category Pill Filter Navigation (Only displayed when categories exist in database) ── */}
      {categories.length > 1 && (
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="relative flex items-center">
            {categories.length > 5 && (
              <button
                type="button"
                onClick={() => scrollTabs("left")}
                aria-label="Slide categories left"
                className="absolute left-1 sm:left-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            {/* Scrollable Tabs */}
            <div
              ref={scrollContainerRef}
              className={`w-full bg-white rounded-2xl md:rounded-full p-1.5 sm:p-2 shadow-xs border border-gray-200/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth ${
                categories.length > 5 ? "px-11 sm:px-12" : "px-2 sm:px-3"
              }`}
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categories.map((tab) => (
                <button
                  key={tab.slug || tab.id}
                  onClick={() => setSelectedCategory(tab.slug || tab.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    selectedCategory === (tab.slug || tab.id)
                      ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70"
                  }`}
                  style={{ borderRadius: "9999px" }}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {categories.length > 5 && (
              <button
                type="button"
                onClick={() => scrollTabs("right")}
                aria-label="Slide categories right"
                className="absolute right-1 sm:right-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Package List / Content ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="w-9 h-9 text-[#1A7A6E] animate-spin mb-3" />
            <span className="text-sm font-medium text-gray-500">Loading tour packages...</span>
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#D4DDE5] p-8 max-w-xl mx-auto shadow-sm">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E]">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">No tour packages available</h3>
            <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-6">
              There are currently no tour packages available in this category. Contact our travel concierge directly on WhatsApp to design a custom tour tailored to your schedule.
            </p>
            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours,%20I%20would%20like%20to%20plan%20a%20custom%20tour%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp (+94 70 645 9413)</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => {
              const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(
                `Hi Ominiyet Tours, I would like to book the "${pkg.title}" tour package.`
              )}`;

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="bg-white rounded-3xl border border-stone-200/90 hover:border-[#1A7A6E]/50 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_36px_-6px_rgba(26,122,110,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full overflow-hidden group"
                >
                  {/* Top Image Section - Uncropped with ambient background fill */}
                  <Link
                    href={`/packages/${pkg.slug || pkg.id}`}
                    className="relative w-full h-56 sm:h-64 bg-stone-950 overflow-hidden flex items-center justify-center cursor-pointer block border-b border-stone-800"
                  >
                    {/* Ambient soft glow fill */}
                    <img
                      src={pkg.image || "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80"}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none"
                    />

                    {/* Main Full Image: always completely visible, uncropped */}
                    <img
                      src={pkg.image || "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80"}
                      alt={pkg.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80";
                      }}
                      className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain p-2 group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Top and bottom subtle gradient overlays for contrast */}
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                    {/* Top Badges Overlay (Red Badge on Left with Sparkles, Video/Duration on Right) */}
                    <div className="absolute top-3 left-3 z-20 pointer-events-none">
                      <span className="bg-gradient-to-r from-red-600 to-rose-600 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md tracking-wide flex items-center gap-1">
                        <Sparkles className="w-3 h-3 fill-white" />
                        <span>{pkg.badge?.text || "Recommended"}</span>
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                      {pkg.youtubeVideoUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setSelectedVideoPackage(pkg);
                          }}
                          aria-label={`Watch video preview for ${pkg.title}`}
                          className="bg-black/70 hover:bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/25 shadow-md flex items-center gap-1 cursor-pointer transition-colors backdrop-blur-md active:scale-95"
                        >
                          <Play className="w-3 h-3 fill-current text-white" />
                          <span>Tour Video</span>
                        </button>
                      )}

                      {pkg.days && (
                        <span className="bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1.5 pointer-events-none">
                          <Clock className="w-3.5 h-3.5 text-amber-300" />
                          <span>{pkg.days}</span>
                        </span>
                      )}
                    </div>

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
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3.5">
                    <div className="space-y-3">
                      {/* Title - Full text */}
                      <Link href={`/packages/${pkg.slug || pkg.id}`} className="block group/title">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A2E] group-hover/title:text-[#1A7A6E] transition-colors leading-snug">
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
                          className="group/map inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A7A6E] hover:text-[#0F564E] transition-colors cursor-pointer"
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

                      {/* 3-Column Luxury Specs Bar (Pax, Vehicle, Stay/Circuit) */}
                      <div className="grid grid-cols-3 divide-x divide-gray-100 bg-[#FAF8F5] rounded-xl p-2.5 border border-[#EFECE6] text-center shadow-xs">
                        <div className="px-1 flex flex-col items-center justify-center">
                          <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                            <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                            <span className="truncate max-w-[75px] sm:max-w-[90px]">
                              {pkg.pax?.replace("Travelers", "Pax")?.replace("(Private)", "")?.trim() || "Private"}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 font-medium mt-0.5">Travelers</span>
                        </div>

                        <div className="px-1 flex flex-col items-center justify-center">
                          <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                            <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                            <span className="truncate max-w-[75px] sm:max-w-[90px]">
                              {pkg.vehicleType?.split("/")[0]?.replace("Private", "")?.trim() || "Luxury A/C"}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 font-medium mt-0.5">Transport</span>
                        </div>

                        <div className="px-1 flex flex-col items-center justify-center">
                          <div className="flex items-center gap-1 text-[11px] font-bold text-[#1A1A2E]">
                            {pkg.hotels ? (
                              <>
                                <Hotel className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                                <span className="truncate max-w-[75px] sm:max-w-[90px]">{pkg.hotels.replace("Hotels", "").trim()}</span>
                              </>
                            ) : (
                              <>
                                <ShieldCheck className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                                <span className="truncate max-w-[75px] sm:max-w-[90px]">Private Guide</span>
                              </>
                            )}
                          </div>
                          <span className="text-[10px] text-gray-500 font-medium mt-0.5">{pkg.hotels ? "Lodging" : "Circuit"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer: Price & Balanced Actions */}
                    <div className="pt-2.5 border-t border-gray-100/90 space-y-3 mt-auto">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 block leading-tight">
                            {pkg.price ? "Private Circuit From" : "All-Inclusive Circuit"}
                          </span>
                          {pkg.price ? (
                            <div className="flex items-baseline gap-1 mt-0.5">
                              <span className="text-base sm:text-lg font-black text-[#FF6500] leading-none">
                                {pkg.price}
                              </span>
                              {pkg.pricePer && (
                                <span className="text-[10px] text-gray-500 font-medium">/ {pkg.pricePer}</span>
                              )}
                            </div>
                          ) : (
                            <span className="inline-block text-xs font-bold text-[#1A7A6E] mt-0.5">
                              Bespoke Custom Quote
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 text-[11px] font-semibold text-gray-600 bg-stone-50 px-2.5 py-1 rounded-full border border-stone-200/70">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#1A7A6E]" />
                          <span>100% Private</span>
                        </div>
                      </div>

                      {/* Two Harmonized Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-0.5">
                        <Link
                          href={`/packages/${pkg.slug || pkg.id}`}
                          className="w-full py-2.5 px-3 rounded-full bg-stone-100 hover:bg-stone-200/80 active:scale-95 text-[#1A1A2E] hover:text-[#1A7A6E] text-xs font-bold transition-all shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                          style={{ borderRadius: "9999px" }}
                        >
                          <Eye className="w-3.5 h-3.5 text-[#1A7A6E]" />
                          <span>View Details</span>
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#FF6500] to-[#E05300] hover:from-[#E05300] hover:to-[#C44600] active:scale-95 text-white text-xs font-bold shadow-sm shadow-[#FF6500]/25 transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                          style={{ borderRadius: "9999px" }}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Book Now</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Custom Package Planning Banner ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-gradient-to-r from-[#1A1A2E] to-[#252542] rounded-3xl p-6 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl relative z-10">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
              Free Bespoke Itinerary Consultation
            </span>
            <h3 className="text-xl sm:text-3xl font-black mb-3 leading-tight">
              Have specific dates or custom travel requirements?
            </h3>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed mb-6 font-light">
              Send us your flight arrival details and personal preferences (wildlife, culture, tea country, or beaches). Our team in Unawatuna crafts custom private itineraries tailored to your pace.
            </p>

            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours,%20I%20would%20like%20to%20request%20a%20custom%20tour%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#25D366]/30 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire on WhatsApp (+94 70 645 9413)</span>
            </a>
          </div>
        </div>
      </section>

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
              <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-stone-50">
                <div className="pr-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6500] block">
                    Tour Preview Video
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-[#1A1A2E] leading-tight">
                    {selectedVideoPackage.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideoPackage(null)}
                  className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close video"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-video bg-black">
                {getYouTubeVideoId(selectedVideoPackage.youtubeVideoUrl) ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${getYouTubeVideoId(
                      selectedVideoPackage.youtubeVideoUrl
                    )}?autoplay=1&rel=0`}
                    title={selectedVideoPackage.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                    <p className="text-sm text-gray-300 mb-3">Video preview cannot be embedded directly.</p>
                    <a
                      href={selectedVideoPackage.youtubeVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Watch on YouTube</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="p-4 bg-stone-50 flex items-center justify-between text-xs">
                <span className="text-gray-500">Private Tour by Ominiyet</span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/packages/${selectedVideoPackage.slug || selectedVideoPackage.id}`}
                    onClick={() => setSelectedVideoPackage(null)}
                    className="px-4 py-2 rounded-full bg-[#1A7A6E] hover:bg-[#146358] text-white font-bold transition-colors"
                  >
                    View Package Details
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
    </div>
  );
}
