"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  Users,
  Car,
  Check,
  MapPin,
  Hotel,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Compass,
  Loader2,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import {
  fetchActivePackages,
  fetchTourCategories,
  PackageItem,
  TourCategoryItem,
  ASSUMED_CATEGORIES,
} from "@/lib/packageData";
import { motion, AnimatePresence } from "framer-motion";

export default function PackagesPage() {
  const [packagesList, setPackagesList] = useState<PackageItem[]>([]);
  const [categories, setCategories] = useState<TourCategoryItem[]>(ASSUMED_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedPackage, setExpandedPackage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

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
          fetchActivePackages(false),
        ]);
        if (cats && cats.length > 0) {
          setCategories(cats);
        }
        setPackagesList(pkgs || []);
      } catch (err) {
        console.error("Error loading tour packages data:", err);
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

  // Intelligent category matcher (matches exact slug, name, or semantic synonyms)
  const matchesCategory = (pkg: PackageItem, catSlug: string) => {
    if (catSlug === "all") return true;
    const currentCat = categories.find((c) => c.slug === catSlug);
    const catName = (currentCat?.name || "").toLowerCase().trim();
    const targetSlug = catSlug.toLowerCase().trim();

    const pCat = (pkg.category || "").toLowerCase().trim();
    const pCatLabel = (pkg.categoryLabel || "").toLowerCase().trim();

    if (pCat === targetSlug || pCatLabel === catName) return true;
    if (pCat && targetSlug.includes(pCat)) return true;
    if (targetSlug && pCat.includes(targetSlug)) return true;

    // Synonyms / Aliases
    if (targetSlug.includes("cultural") || catName.includes("cultural")) {
      return pCat.includes("cultur") || pCatLabel.includes("cultur");
    }
    if (targetSlug.includes("wildlife") || catName.includes("wildlife") || targetSlug.includes("safari")) {
      return pCat.includes("wild") || pCat.includes("safari");
    }
    if (targetSlug.includes("beach") || catName.includes("beach") || targetSlug.includes("coast")) {
      return pCat.includes("beach") || pCat.includes("coast");
    }
    if (targetSlug.includes("day-excursion") || catName.includes("day excursion")) {
      return pCat.includes("day") || pkg.title.toLowerCase().includes("day trip") || pkg.title.toLowerCase().includes("excursion");
    }
    if (targetSlug.includes("multi-day") || catName.includes("multi-day")) {
      return pCat.includes("multi") || pCat.includes("grand") || (pkg.days && !pkg.days.toLowerCase().includes("1 day"));
    }
    if (targetSlug.includes("highland") || catName.includes("highland") || targetSlug.includes("scenic")) {
      return pCat.includes("highland") || pCat.includes("hill") || pkg.title.toLowerCase().includes("hill");
    }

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

      {/* ── Category Pill Filter Navigation ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="relative flex items-center">
          {/* Left Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            aria-label="Slide categories left"
            className="absolute left-1 sm:left-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable Tabs */}
          <div
            ref={scrollContainerRef}
            className="w-full bg-white rounded-2xl md:rounded-full p-1.5 sm:p-2 shadow-xs border border-gray-200/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth px-11 sm:px-12"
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

          {/* Right Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("right")}
            aria-label="Slide categories right"
            className="absolute right-1 sm:right-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Package List / Content ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 space-y-10 sm:space-y-12">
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
            <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">No data available</h3>
            <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-6">
              There are currently no tour packages available in this category. Contact our travel concierge directly on WhatsApp to design a custom tour tailored to your schedule.
            </p>
            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20plan%20a%20custom%20tour%20package."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp (+94 70 645 9413)</span>
            </a>
          </div>
        ) : (
          filteredPackages.map((pkg) => {
            const isExpanded = expandedPackage === pkg.id;
            const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(
              `Hi Ominiyet Villa, I would like to book the "${pkg.title}" tour package.`
            )}`;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-white rounded-3xl border border-[#D4DDE5] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Header / Summary Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8">
                  {/* Image Section (5 cols) */}
                  <div className="lg:col-span-5 relative h-60 sm:h-72 lg:h-auto min-h-[220px] sm:min-h-[280px] rounded-2xl overflow-hidden shadow-inner bg-stone-900 group">
                    <img
                      src={pkg.image || "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80"}
                      alt={pkg.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Badge */}
                    {pkg.badge && (
                      <div className="absolute top-4 left-4 bg-[#FF6500] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                        {pkg.badge.text}
                      </div>
                    )}

                    {/* Days badge */}
                    {pkg.days && (
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                        {pkg.days}
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      {pkg.categoryLabel && (
                        <span className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider block">
                          {pkg.categoryLabel}
                        </span>
                      )}
                      <h3 className="text-lg sm:text-2xl font-bold leading-tight mt-1">
                        {pkg.title}
                      </h3>
                    </div>
                  </div>

                  {/* Content Section (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      {/* Meta bar */}
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#5C6B7A] pb-3 sm:pb-4 mb-4 border-b border-[#D4DDE5]">
                        {pkg.pax && (
                          <div className="flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#1A7A6E]" />
                            <span className="font-semibold text-[#1A1A2E]">{pkg.pax}</span>
                          </div>
                        )}
                        {pkg.vehicleType && (
                          <div className="flex items-center gap-1.5">
                            <Car className="w-4 h-4 text-[#FF6500]" />
                            <span>{pkg.vehicleType}</span>
                          </div>
                        )}
                        {pkg.hotels && (
                          <div className="flex items-center gap-1.5">
                            <Hotel className="w-4 h-4 text-[#1A7A6E]" />
                            <span className="truncate max-w-[200px]">{pkg.hotels}</span>
                          </div>
                        )}
                      </div>

                      {/* Route */}
                      {pkg.route && (
                        <div className="mb-4 bg-[#F7F3ED] rounded-xl p-3 border border-[#D4DDE5]/80 flex items-start gap-2 text-xs">
                          <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#1A1A2E]">Route: </strong>
                            <span className="text-[#5C6B7A] font-medium">{pkg.route}</span>
                          </div>
                        </div>
                      )}

                      {pkg.overview && (
                        <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4">
                          {pkg.overview}
                        </p>
                      )}

                      {/* Inclusions grid */}
                      {pkg.inclusions && pkg.inclusions.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                          {pkg.inclusions.slice(0, 4).map((inc, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                              <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="truncate">{inc}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Row - 100% Tailored Private Circuit, View Day-by-Day Plan, and Book Package (WhatsApp) */}
                    <div className="pt-4 border-t border-[#D4DDE5] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E] shrink-0">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#1A1A2E] block">
                            100% Tailored Private Circuit
                          </span>
                          <span className="text-[11px] text-[#5C6B7A] block">
                            Chauffeur guide & private luxury vehicle
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => setExpandedPackage(isExpanded ? null : pkg.id)}
                          className="w-full sm:w-auto px-4 py-2.5 rounded-full border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-xs font-bold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                          style={{ borderRadius: "9999px" }}
                        >
                          <span>View Day-by-Day Plan</span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#FF6500]/25 transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
                          style={{ borderRadius: "9999px" }}
                        >
                          <span>Book Package</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day-by-Day Accordion Plan */}
                <AnimatePresence>
                  {isExpanded && pkg.itinerary && pkg.itinerary.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden bg-[#FAF8F5] border-t border-[#D4DDE5]"
                    >
                      <div className="p-5 sm:p-8 max-w-4xl mx-auto">
                        <h4 className="text-sm sm:text-base font-bold text-[#1A1A2E] mb-6 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#FF6500]" />
                          <span>Day-by-Day Itinerary ({pkg.days || `${pkg.itinerary.length} Days`})</span>
                        </h4>

                        <div className="space-y-4 relative before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-0.5 before:bg-[#D4DDE5]">
                          {pkg.itinerary.map((item, idx) => (
                            <div key={idx} className="relative pl-9 sm:pl-10">
                              {/* Dot marker */}
                              <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#1A7A6E] border-2 border-white shadow-xs flex items-center justify-center text-[8px] font-bold text-white">
                                {item.day || idx + 1}
                              </div>

                              <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-[#D4DDE5] shadow-xs">
                                <h5 className="font-bold text-xs sm:text-sm text-[#1A1A2E] mb-1">
                                  Day {item.day || idx + 1}: {item.title}
                                </h5>
                                <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed">
                                  {item.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* WhatsApp Inquiry banner inside itinerary */}
                        <div className="mt-6 pt-4 border-t border-[#D4DDE5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-xl border border-[#D4DDE5]">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-[#FF6500] shrink-0" />
                            <span className="text-xs text-[#1A1A2E] font-medium">
                              Need itinerary modifications? All stops can be customized to your flight times.
                            </span>
                          </div>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow-xs transition-colors"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Book Tour on WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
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
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20request%20a%20custom%20tour%20package."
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
    </div>
  );
}
