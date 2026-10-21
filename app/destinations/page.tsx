"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Calendar,
  Compass,
  ArrowRight,
  Sparkles,
  Play,
  Clock,
  Car,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  DestinationItem,
  DEFAULT_DESTINATIONS,
  fetchActiveDestinations,
  getYouTubeVideoId,
} from "@/lib/destinationData";

type RegionFilter = "all" | "cultural" | "hills" | "south" | "wildlife" | "east";

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<DestinationItem[]>(DEFAULT_DESTINATIONS);
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    async function load() {
      const data = await fetchActiveDestinations();
      setDestinations(data || []);
    }
    load();
  }, []);

  const categories: { id: RegionFilter; label: string }[] = [
    { id: "all", label: "All Destinations" },
    { id: "cultural", label: "Cultural Triangle" },
    { id: "hills", label: "Hill Country" },
    { id: "south", label: "Southern Coast" },
    { id: "wildlife", label: "Wildlife & Safaris" },
    { id: "east", label: "Eastern Coast" },
  ];

  const filtered = destinations.filter((d) => {
    return (
      selectedRegion === "all" ||
      d.region.toLowerCase().includes(selectedRegion.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-24 pt-24 sm:pt-28">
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
            className="w-full bg-white rounded-2xl md:rounded-full p-1.5 sm:p-2 shadow-sm border border-gray-200/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth px-11 sm:px-12"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedRegion(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedRegion === cat.id
                    ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                {cat.label}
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

      {/* ── Destinations Cards Grid ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
        {filtered.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Compass className="w-10 h-10 text-[#5C6B7A] mx-auto opacity-50" />
            <h3 className="text-base font-semibold text-[#1A1A2E]">
              No data available
            </h3>
            <p className="text-xs text-[#5C6B7A]">
              Select another region filter above to explore Sri Lanka&apos;s iconic wonder spots.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((dest) => {
              const hasVideo = !!getYouTubeVideoId(dest.youtubeVideoUrl);
              const highlightList = dest.highlights
                ? dest.highlights.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3)
                : [];

              return (
                <div
                  key={dest.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#D4DDE5] hover:border-[#FF6500]/60 hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Image Container with Badges */}
                  <Link
                    href={`/destinations/${dest.id}`}
                    className="relative h-60 overflow-hidden block"
                  >
                    <img
                      src={dest.imageUrl}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {dest.badge?.text ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-md bg-[#FF6500]">
                          <Sparkles className="w-3 h-3" />
                          {dest.badge.text}
                        </span>
                      ) : (
                        <div />
                      )}

                      {/* YouTube Video Badge */}
                      {hasVideo && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-red-600/90 backdrop-blur-xs shadow-md">
                          <Play className="w-2.5 h-2.5 fill-white" />
                          <span>4K Tour</span>
                        </span>
                      )}
                    </div>

                    {/* Best Months Pill */}
                    {dest.bestMonths && (
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] text-white font-medium bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md">
                        <Calendar className="w-3.5 h-3.5 text-[#FF6500]" />
                        <span>Best: {dest.bestMonths}</span>
                      </div>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold text-[#1A7A6E] tracking-wider uppercase block">
                          {dest.tag || dest.regionLabel}
                        </span>
                        {dest.recommendedDuration && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
                            <Clock className="w-3 h-3 text-gray-400" />
                            {dest.recommendedDuration}
                          </span>
                        )}
                      </div>

                      <Link href={`/destinations/${dest.id}`}>
                        <h3 className="text-xl font-bold text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors leading-snug">
                          {dest.name}
                        </h3>
                      </Link>

                      <p className="text-xs text-[#5C6B7A] mt-2 leading-relaxed line-clamp-2">
                        {dest.sub || dest.overview}
                      </p>
                    </div>

                    {/* Highlights tags */}
                    {highlightList.length > 0 && (
                      <div className="pt-2 border-t border-[#F7F3ED] space-y-1.5">
                        <div className="flex flex-wrap gap-1.5">
                          {highlightList.map((h, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded bg-[#F7F3ED] text-[#1A1A2E] text-[11px] font-medium"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Distance from Villa + Detail Action */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      {dest.distanceFromVilla ? (
                        <div className="flex items-center gap-1 text-[11px] text-gray-500">
                          <Car className="w-3.5 h-3.5 text-[#1A7A6E]" />
                          <span className="truncate max-w-[150px]">{dest.distanceFromVilla}</span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-gray-400">Ominiyet Excursion</span>
                      )}

                      <Link
                        href={`/destinations/${dest.id}`}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1A1A2E] hover:bg-[#FF6500] text-white text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <span>Full Guide</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Custom Destination Inquiries Banner ── */}
      <section className="bg-[#1A1A2E] text-white py-16 px-6 sm:px-12 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF6500]/20 text-[#FF6500] border border-[#FF6500]/30 uppercase tracking-widest inline-block">
            Tailor-Made Island Tours
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Have a custom bucket list in Sri Lanka?
          </h2>
          <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
            Our local travel experts craft customized private tours with luxury chauffeur transport, verified stays, and 24/7 host concierge assistance.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/destinations"
              className="px-6 py-3 rounded-lg bg-[#FF6500] hover:bg-[#C84B31] text-white text-xs font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <span>Explore All Locations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/94706459413?text=Hello%20Ominiyet,%20I%20would%20like%20to%20plan%20a%20Sri%20Lanka%20trip"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold backdrop-blur-xs transition-all"
            >
              Chat on WhatsApp (+94 70 645 9413)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
