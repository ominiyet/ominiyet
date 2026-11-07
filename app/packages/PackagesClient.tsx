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

export default function PackagesClient() {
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
      try {
        setLoading(true);
        const [activeCats, allPkgs] = await Promise.all([
          fetchTourCategories(),
          fetchActivePackages(),
        ]);

        const filteredCats = (activeCats || []).filter((c) => !isOneDayCategory(c));
        const sortedCats = sortCategoriesAscending(filteredCats);

        const filteredPkgs = (allPkgs || []).filter((p) => !isOneDayTour(p));
        const sortedPkgs = sortPackagesAscending(filteredPkgs);

        setCategories(sortedCats);
        setPackagesList(sortedPkgs);
      } catch (err) {
        console.error("Error loading packages data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const normalizeStr = (s?: string) =>
    (s || "").toLowerCase().replace(/[\s\-_]+/g, "").replace(/tours?/g, "").replace(/days?/g, "").trim();

  const filteredPackages =
    selectedCategory === "all"
      ? packagesList
      : packagesList.filter((pkg) => {
          const cat = categories.find((c) => c.slug === selectedCategory);
          if (!cat) return true;

          const catNameNorm = normalizeStr(cat.name);
          const catSlugNorm = normalizeStr(cat.slug);
          const pkgLabelNorm = normalizeStr(pkg.categoryLabel);
          const pkgCatNorm = normalizeStr(pkg.category);

          const daysMatch = (pkg.days || "").match(/(\d+)\s*days?/i);
          const pkgDaysNum = daysMatch ? parseInt(daysMatch[1], 10) : null;

          const rangeMatch = (cat.name || "").match(/(\d+)\s*-\s*(\d+)\s*days?/i);
          if (rangeMatch && pkgDaysNum !== null) {
            const minDays = parseInt(rangeMatch[1], 10);
            const maxDays = parseInt(rangeMatch[2], 10);
            if (pkgDaysNum >= minDays && pkgDaysNum <= maxDays) {
              return true;
            }
          }

          const singleDayMatch = (cat.name || "").match(/^(\d+)\s*days?/i);
          if (singleDayMatch && pkgDaysNum !== null) {
            const exactDays = parseInt(singleDayMatch[1], 10);
            if (pkgDaysNum === exactDays) {
              return true;
            }
          }

          return (
            (pkgLabelNorm && (pkgLabelNorm === catNameNorm || pkgLabelNorm === catSlugNorm)) ||
            (pkgCatNorm && (pkgCatNorm === catNameNorm || pkgCatNorm === catSlugNorm)) ||
            pkg.category === selectedCategory ||
            pkg.categoryLabel === cat.name
          );
        });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-28 pt-20 sm:pt-24 lg:pt-28">
      {/* ── Top Hero / Directory Header ── */}
      <section className="relative w-full bg-gradient-to-b from-[#FAF8F5] to-[#FDFBF7] border-b border-[#E2DDD5]/70 pt-8 sm:pt-12 pb-10 sm:pb-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A7A6E]/10 border border-[#1A7A6E]/20 text-[#1A7A6E] text-xs font-bold uppercase tracking-widest shadow-2xs">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Sri Lanka Journeys</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1A1A2E] tracking-tight">
            Tailor-Made Tour Packages
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#5C6B7A] leading-relaxed">
            Handpicked multi-day circuits, private chauffeur experiences, and iconic scenic routes across the island. Every itinerary can be customized to match your travel pace and preferences.
          </p>

          {/* Quick Value Pillars */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-3 text-xs sm:text-sm font-semibold text-[#1A1A2E]">
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#E2DDD5] shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#1A7A6E]" />
              100% Private Chauffeur
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#E2DDD5] shadow-2xs">
              <Sparkles className="w-4 h-4 text-[#FF6500]" />
              Tailor-Made Itineraries
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#E2DDD5] shadow-2xs">
              <Car className="w-4 h-4 text-[#1A7A6E]" />
              Luxury Air-Conditioned Fleet
            </span>
          </div>
        </div>
      </section>

      {/* ── Category Filter Tabs ── */}
      <section className="sticky top-16 sm:top-20 z-30 bg-[#FDFBF7]/95 backdrop-blur-md py-4 border-b border-[#E2DDD5]/80 shadow-2xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center">
            {categories.length > 5 && (
              <button
                type="button"
                onClick={() => scrollTabs("left")}
                aria-label="Scroll left"
                className="hidden sm:flex absolute -left-3 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-[#E2DDD5] items-center justify-center text-gray-700 hover:text-[#1A7A6E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <div
              ref={scrollContainerRef}
              className="flex items-center gap-2 overflow-x-auto scrollbar-none no-scrollbar py-1 w-full px-1"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#1A7A6E] text-white shadow-sm shadow-[#1A7A6E]/30"
                    : "bg-white text-[#5C6B7A] border border-[#E2DDD5] hover:border-[#1A7A6E] hover:text-[#1A7A6E]"
                }`}
              >
                All Packages ({packagesList.length})
              </button>

              {categories.map((cat) => {
                const count = packagesList.filter((pkg) => {
                  const catNameNorm = normalizeStr(cat.name);
                  const catSlugNorm = normalizeStr(cat.slug);
                  const pkgLabelNorm = normalizeStr(pkg.categoryLabel);
                  const pkgCatNorm = normalizeStr(pkg.category);

                  const daysMatch = (pkg.days || "").match(/(\d+)\s*days?/i);
                  const pkgDaysNum = daysMatch ? parseInt(daysMatch[1], 10) : null;

                  const rangeMatch = (cat.name || "").match(/(\d+)\s*-\s*(\d+)\s*days?/i);
                  if (rangeMatch && pkgDaysNum !== null) {
                    const minDays = parseInt(rangeMatch[1], 10);
                    const maxDays = parseInt(rangeMatch[2], 10);
                    if (pkgDaysNum >= minDays && pkgDaysNum <= maxDays) return true;
                  }

                  const singleDayMatch = (cat.name || "").match(/^(\d+)\s*days?/i);
                  if (singleDayMatch && pkgDaysNum !== null) {
                    const exactDays = parseInt(singleDayMatch[1], 10);
                    if (pkgDaysNum === exactDays) return true;
                  }

                  return (
                    (pkgLabelNorm && (pkgLabelNorm === catNameNorm || pkgLabelNorm === catSlugNorm)) ||
                    (pkgCatNorm && (pkgCatNorm === catNameNorm || pkgCatNorm === catSlugNorm)) ||
                    pkg.category === cat.slug ||
                    pkg.categoryLabel === cat.name
                  );
                }).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat.slug
                        ? "bg-[#1A7A6E] text-white shadow-sm shadow-[#1A7A6E]/30"
                        : "bg-white text-[#5C6B7A] border border-[#E2DDD5] hover:border-[#1A7A6E] hover:text-[#1A7A6E]"
                    }`}
                  >
                    {cat.name} {count > 0 ? `(${count})` : ""}
                  </button>
                );
              })}
            </div>

            {categories.length > 5 && (
              <button
                type="button"
                onClick={() => scrollTabs("right")}
                aria-label="Scroll right"
                className="hidden sm:flex absolute -right-3 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-[#E2DDD5] items-center justify-center text-gray-700 hover:text-[#1A7A6E] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Main Tour Packages Grid ── */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-28 space-y-4">
            <Loader2 className="w-10 h-10 animate-spin text-[#1A7A6E]" />
            <p className="text-sm font-semibold text-[#5C6B7A]">Loading signature tour packages...</p>
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#E2DDD5] p-8 max-w-lg mx-auto shadow-xs">
            <div className="w-14 h-14 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center mx-auto mb-4 text-[#1A7A6E]">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#1A1A2E] mb-1">No tour packages found</h3>
            <p className="text-xs sm:text-sm text-[#5C6B7A] mb-5">
              We couldn&apos;t find any packages under this category. Contact our travel concierge to build a custom journey.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className="px-5 py-2.5 rounded-full bg-[#1A7A6E] text-white font-bold text-xs hover:bg-[#156359] transition-all cursor-pointer"
            >
              View All Packages
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => {
              const youtubeId = getYouTubeVideoId(pkg.youtubeVideoUrl);
              const whatsappMessage = encodeURIComponent(
                `Hi Ominiyet Tours, I am interested in booking the "${pkg.title}" package (${pkg.days}). Please share availability and rates.`
              );
              const whatsappUrl = `https://wa.me/94706459413?text=${whatsappMessage}`;

              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#E2DDD5] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Card Media Header */}
                    <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-gray-100">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {pkg.categoryLabel && (
                            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#1A7A6E] text-white shadow-xs">
                              {pkg.categoryLabel}
                            </span>
                          )}
                          {pkg.badge && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FF6500] text-white shadow-xs">
                              {pkg.badge.text}
                            </span>
                          )}
                        </div>

                        {/* Interactive Buttons (Video & Map) */}
                        <div className="flex items-center gap-1.5 pointer-events-auto">
                          {youtubeId && (
                            <button
                              type="button"
                              onClick={() => setSelectedVideoPackage(pkg)}
                              title="Watch 4K Tour Video"
                              className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#FF6500] text-gray-800 hover:text-white backdrop-blur-md flex items-center justify-center transition-all shadow-md active:scale-90 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedMapPackage(pkg)}
                            title="View Tour Route Map"
                            className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#1A7A6E] text-gray-800 hover:text-white backdrop-blur-md flex items-center justify-center transition-all shadow-md active:scale-90 cursor-pointer"
                          >
                            <Compass className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Bottom Image Overlay: Title & Days */}
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        {pkg.days && (
                          <div className="flex items-center gap-1 text-[11px] font-semibold text-amber-300 mb-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{pkg.days}</span>
                          </div>
                        )}
                        <h2 className="text-lg sm:text-xl font-bold leading-snug line-clamp-2">
                          <Link
                            href={`/packages/${pkg.slug || pkg.id}`}
                            className="hover:text-amber-200 transition-colors"
                          >
                            {pkg.title}
                          </Link>
                        </h2>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 space-y-4">
                      {/* Tour Route Path */}
                      {pkg.route && (
                        <div className="bg-[#FAF8F5] p-2.5 rounded-xl border border-[#EFECE6] flex items-center gap-2 text-xs text-[#5C6B7A]">
                          <MapPin className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                          <span className="truncate font-medium">{pkg.route}</span>
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-3">
                        {pkg.description}
                      </p>

                      {/* Inclusions List */}
                      {pkg.inclusions && pkg.inclusions.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A7A6E] block">
                            Key Inclusions:
                          </span>
                          <div className="space-y-1">
                            {pkg.inclusions.slice(0, 3).map((inc, i) => (
                              <div
                                key={i}
                                className="flex items-start gap-1.5 text-xs text-[#1A1A2E]"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{inc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Key Attributes Strip */}
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-[11px] text-[#5C6B7A]">
                        <div className="flex items-center gap-1.5 truncate">
                          <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                          <span className="truncate">
                            {pkg.pax?.replace("Travelers", "Pax")?.replace("(Private)", "")?.trim() || "Private"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                          <span className="truncate">
                            {pkg.vehicleType?.split("/")[0]?.replace("Private", "")?.trim() || "Luxury A/C"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 truncate">
                          <Hotel className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                          <span className="truncate">
                            {pkg.hotels?.replace("Hotels", "")?.trim() || "Starred"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Pricing & Action Buttons */}
                  <div className="p-5 sm:p-6 pt-0 border-t border-stone-100 mt-2">
                    <div className="flex items-center justify-between pt-3 mb-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">
                          From
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl sm:text-2xl font-black text-[#FF6500]">
                            {pkg.price || "Custom Quote"}
                          </span>
                          {pkg.pricePer && (
                            <span className="text-[11px] text-[#5C6B7A] font-medium">
                              /{pkg.pricePer}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 block">
                          Flexible Booking
                        </span>
                        <span className="text-[9px] text-gray-400 mt-0.5 block">
                          Free Date Changes
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/packages/${pkg.slug || pkg.id}`}
                        className="py-2.5 px-3 rounded-xl border border-[#E2DDD5] hover:border-[#1A7A6E] hover:bg-stone-50 text-center text-xs font-bold text-[#1A1A2E] flex items-center justify-center gap-1 transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#1A7A6E]" />
                        <span>Details</span>
                      </Link>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-[#1A7A6E] hover:bg-[#156359] text-white text-center text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-all active:scale-95"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Inquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 4K YouTube Video Modal */}
      <AnimatePresence>
        {selectedVideoPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedVideoPackage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-white/20 rounded-2xl sm:rounded-3xl overflow-hidden max-w-4xl w-full aspect-video shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedVideoPackage(null)}
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <iframe
                src={`https://www.youtube.com/embed/${getYouTubeVideoId(selectedVideoPackage.youtubeVideoUrl)}?autoplay=1&rel=0`}
                title={`${selectedVideoPackage.title} Preview`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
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
