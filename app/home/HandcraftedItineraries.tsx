"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  X,
  CheckCircle2,
  Clock,
  DollarSign,
  ShieldCheck,
  Calendar,
  Sparkles,
} from "lucide-react";
import {
  PackageItem,
  FilterCategory,
  DEFAULT_PACKAGES,
  fetchActivePackages,
  getYouTubeVideoId,
} from "@/lib/packageData";

const filterTabs: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cultural", label: "Cultural" },
  { id: "beach", label: "Beach" },
  { id: "wildlife", label: "Wildlife" },
  { id: "honeymoon", label: "Honeymoon" },
  { id: "adventure", label: "Adventure" },
];

export default function HandcraftedItineraries() {
  const [packagesList, setPackagesList] = useState<PackageItem[]>(DEFAULT_PACKAGES);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchActivePackages();
      if (data && data.length > 0) {
        setPackagesList(data);
      }
    }
    load();
  }, []);

  const filtered = packagesList.filter((pkg) => {
    if (activeCategory === "all") return true;
    return pkg.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const videoId = selectedPackage
    ? getYouTubeVideoId(selectedPackage.youtubeVideoUrl)
    : null;

  return (
    <section className="w-full bg-[#FCFBF8] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Category Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Tour Packages
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              Handcrafted Itineraries
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Every package is private, flexible, and accompanied by our verified chauffeur-guides.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === tab.id
                    ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Tour Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filtered.map((pkg) => {
            const hasVideo = !!getYouTubeVideoId(pkg.youtubeVideoUrl);
            return (
              <div
                key={pkg.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image & Badges */}
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-900">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${pkg.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                  {/* Top-Left Category Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="bg-[#FF6500] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      {pkg.badge.text}
                    </span>
                  </div>

                  {/* Top-Right Video Badge */}
                  {hasVideo && (
                    <div className="absolute top-3.5 right-3.5 z-10">
                      <span className="inline-flex items-center gap-1 bg-black/60 text-white font-semibold text-[10px] px-2 py-0.5 rounded-full shadow-md backdrop-blur-xs">
                        <Play className="w-2.5 h-2.5 fill-white" />
                        <span>Video Tour</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta Info */}
                    <p className="text-[11px] font-semibold text-gray-500 mb-2">
                      {pkg.meta}
                    </p>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E] leading-snug mb-3 group-hover:text-[#1A7A6E] transition-colors">
                      {pkg.title}
                    </h3>

                    {/* Inclusion Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pkg.inclusions.map((inc) => (
                        <span
                          key={inc}
                          className="bg-[#FAF9F5] text-gray-700 border border-gray-200 text-[10px] font-medium px-2 py-0.5 rounded-md"
                        >
                          {inc}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 mb-4">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Price & CTA Button */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-wider block font-semibold">
                        From
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-extrabold text-[#1A7A6E]">
                          {pkg.price}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                          {pkg.pricePer}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedPackage(pkg)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold transition-all shadow-sm group-hover:shadow-md cursor-pointer"
                    >
                      <span>View & Book</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Itinerary Detail & Video Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            {/* Modal Image / YouTube Header */}
            <div className="relative h-64 sm:h-80 w-full bg-black shrink-0">
              {videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={selectedPackage.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src={selectedPackage.image}
                  alt={selectedPackage.title}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FF6500] text-white">
                      {selectedPackage.badge.text}
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">
                      {selectedPackage.meta}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E] mt-1">
                    {selectedPackage.title}
                  </h3>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-xs text-gray-400 block">Total Investment</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-[#1A7A6E]">
                      {selectedPackage.price}
                    </span>
                    <span className="text-xs text-gray-500">
                      {selectedPackage.pricePer}
                    </span>
                  </div>
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Package Inclusions
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedPackage.inclusions.map((inc) => (
                    <span
                      key={inc}
                      className="px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-medium rounded-lg border border-emerald-200 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {inc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Route Highlights
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed font-normal">
                  {selectedPackage.description}
                </p>
              </div>

              {/* Day-by-Day Breakdown */}
              {selectedPackage.itineraryDetails && (
                <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-gray-200/80 space-y-3">
                  <h4 className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#1A7A6E]" />
                    Complete Daily Itinerary & Foreign Tourist Notes
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line font-mono">
                    {selectedPackage.itineraryDetails}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-3">
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Close
                </button>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/contact?package=${encodeURIComponent(selectedPackage.title)}`}
                    className="px-6 py-2.5 rounded-xl bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
