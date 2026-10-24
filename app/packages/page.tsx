"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Users,
  Car,
  Check,
  MapPin,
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
} from "lucide-react";
import {
  fetchActivePackages,
  fetchTourCategories,
  PackageItem,
  TourCategoryItem,
} from "@/lib/packageData";
import { motion } from "framer-motion";

export default function PackagesPage() {
  const [packagesList, setPackagesList] = useState<PackageItem[]>([]);
  const [categories, setCategories] = useState<TourCategoryItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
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
          fetchActivePackages(),
        ]);
        setCategories(cats || []);
        setPackagesList(pkgs || []);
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPackages.map((pkg) => {
              const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(
                `Hi Ominiyet Villa, I would like to book the "${pkg.title}" tour package.`
              )}`;

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="bg-white rounded-3xl border border-[#D4DDE5] shadow-xs hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Top Image Section - Uncropped with ambient background fill */}
                  <Link
                    href={`/packages/${pkg.id}`}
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

                    {/* Badge (Top-Left) */}
                    {pkg.badge && (
                      <div className="absolute top-3 left-3 z-20 pointer-events-none">
                        <span className="bg-[#FF6500] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                          {pkg.badge.text}
                        </span>
                      </div>
                    )}

                    {/* Duration Badge (Top-Right) */}
                    {pkg.days && (
                      <div className="absolute top-3 right-3 z-20 pointer-events-none">
                        <span className="bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 shadow-md flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-300" />
                          <span>{pkg.days}</span>
                        </span>
                      </div>
                    )}

                    {/* Category overlay label (Bottom-Left on image) */}
                    {pkg.categoryLabel && (
                      <div className="absolute bottom-3 left-3 z-20 pointer-events-none">
                        <span className="text-[10px] font-extrabold text-amber-300 uppercase tracking-wider drop-shadow-md bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">
                          {pkg.categoryLabel}
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* Card Body - Vertical content */}
                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="space-y-3">
                      {/* Title */}
                      <Link href={`/packages/${pkg.id}`} className="block group/title">
                        <h3 className="text-lg sm:text-xl font-bold text-[#1A1A2E] group-hover/title:text-[#1A7A6E] transition-colors leading-snug line-clamp-2">
                          {pkg.title}
                        </h3>
                      </Link>

                      {/* Route preview if available */}
                      {pkg.route && (
                        <div className="flex items-start gap-2 bg-[#F7F4EE] rounded-xl p-2.5 border border-[#EAE4D8] text-xs">
                          <MapPin className="w-3.5 h-3.5 text-[#FF6500] shrink-0 mt-0.5" />
                          <span className="text-[#5C6B7A] font-medium line-clamp-2">
                            <strong className="text-[#1A1A2E]">Route: </strong>
                            {pkg.route}
                          </span>
                        </div>
                      )}

                      {/* Overview / Description snippet */}
                      {pkg.overview ? (
                        <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-2">
                          {pkg.overview}
                        </p>
                      ) : pkg.description ? (
                        <p className="text-xs sm:text-[13px] text-[#5C6B7A] leading-relaxed line-clamp-2">
                          {pkg.description}
                        </p>
                      ) : null}

                      {/* Quick Specs (Pax, Vehicle) */}
                      {(pkg.pax || pkg.vehicleType) && (
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C6B7A] py-1.5 border-y border-[#F0ECE3]">
                          {pkg.pax && (
                            <div className="flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="font-semibold text-[#1A1A2E] truncate max-w-[140px]">{pkg.pax}</span>
                            </div>
                          )}
                          {pkg.vehicleType && (
                            <div className="flex items-center gap-1.5">
                              <Car className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                              <span className="truncate max-w-[150px]">{pkg.vehicleType}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Key Inclusions (up to 3 items) */}
                      {pkg.inclusions && pkg.inclusions.length > 0 && (
                        <div className="space-y-1.5 pt-0.5">
                          {pkg.inclusions.slice(0, 3).map((inc, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                              <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                              <span className="truncate">{inc}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Footer: Private Circuit Note & Actions */}
                    <div className="pt-4 border-t border-[#EAE4D8] space-y-3 mt-auto">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center text-[#1A7A6E] shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <span className="text-[11px] font-bold text-[#1A1A2E] block leading-tight">
                              100% Private Circuit
                            </span>
                            <span className="text-[10px] text-[#5C6B7A] block leading-tight">
                              Chauffeur guide &amp; vehicle
                            </span>
                          </div>
                        </div>

                        {pkg.price ? (
                          <div className="text-right">
                            <span className="text-sm sm:text-base font-black text-[#FF6500]">{pkg.price}</span>
                            {pkg.pricePer && (
                              <span className="text-[10px] text-[#5C6B7A] block leading-tight">/ {pkg.pricePer}</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[11px] font-bold text-[#1A7A6E] bg-[#1A7A6E]/10 px-2 py-0.5 rounded-full">
                            Custom Quote
                          </span>
                        )}
                      </div>

                      {/* Two Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <Link
                          href={`/packages/${pkg.id}`}
                          className="w-full py-2.5 px-3 rounded-full bg-[#1A7A6E] hover:bg-[#156359] active:scale-95 text-white text-xs font-bold transition-all shadow-sm shadow-[#1A7A6E]/20 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                          style={{ borderRadius: "9999px" }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-3 rounded-full bg-[#FF6500] hover:bg-[#e05800] active:scale-95 text-white text-xs font-bold shadow-sm shadow-[#FF6500]/25 transition-all whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer"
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
