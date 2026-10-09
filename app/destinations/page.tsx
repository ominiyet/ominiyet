"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Compass,
  ArrowRight,
  Sparkles,
  Search,
  Play,
  Clock,
  Car,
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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function load() {
      const data = await fetchActiveDestinations();
      if (data && data.length > 0) {
        setDestinations(data);
      }
    }
    load();
  }, []);

  const filtered = destinations.filter((d) => {
    const matchesRegion =
      selectedRegion === "all" ||
      d.region.toLowerCase().includes(selectedRegion.toLowerCase());
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      d.name.toLowerCase().includes(query) ||
      (d.sub && d.sub.toLowerCase().includes(query)) ||
      (d.tag && d.tag.toLowerCase().includes(query)) ||
      (d.highlights && d.highlights.toLowerCase().includes(query));
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans">
      {/* ── Page Hero Header ── */}
      <section className="relative pt-32 pb-20 px-6 sm:px-10 lg:px-16 bg-[#1A1A2E] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1600&q=80"
            alt="Sri Lanka Destinations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/80 to-transparent" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#FF6500]/20 text-[#FF6500] border border-[#FF6500]/30 tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Island Guide 2026</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Explore Sri Lanka&apos;s Iconic Destinations
          </h1>

          <p className="text-white/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            From mist-crowned royal fortresses and emerald tea hills to sun-soaked coral beaches and untamed leopard safaris — explore the finest wonder spots of the teardrop isle.
          </p>

          {/* Search bar inside hero */}
          <div className="pt-4 max-w-md mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50" />
              <input
                type="text"
                placeholder="Search Sigiriya, Ella, Galle, Yala..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 focus:bg-white/20 text-white placeholder-white/50 text-xs sm:text-sm border border-white/20 focus:border-[#FF6500] focus:outline-none transition-all backdrop-blur-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Region Filter Tabs ── */}
      <section className="sticky top-[72px] sm:top-[80px] z-20 bg-white/95 backdrop-blur-md border-b border-[#D4DDE5] shadow-xs px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1.5 shrink-0">
            {(
              [
                { id: "all", label: "All Destinations" },
                { id: "cultural", label: "Cultural Triangle" },
                { id: "hills", label: "Hill Country" },
                { id: "south", label: "Southern Coast" },
                { id: "wildlife", label: "Wildlife & Safaris" },
                { id: "east", label: "Eastern Coast" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedRegion(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedRegion === tab.id
                    ? "bg-[#FF6500] text-white shadow-sm"
                    : "text-[#5C6B7A] hover:text-[#1A1A2E] hover:bg-[#F7F3ED]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#5C6B7A] hidden md:inline shrink-0 font-medium">
            Showing {filtered.length} locations
          </span>
        </div>
      </section>

      {/* ── Destinations Cards Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Compass className="w-10 h-10 text-[#5C6B7A] mx-auto opacity-50" />
            <h3 className="text-base font-semibold text-[#1A1A2E]">
              No destinations match your search
            </h3>
            <p className="text-xs text-[#5C6B7A]">
              Try searching for &quot;Sigiriya&quot;, &quot;Ella&quot;, or select another region filter.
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
                    href={`/destinations/${dest.slug}`}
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

                      <Link href={`/destinations/${dest.slug}`}>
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
                        href={`/destinations/${dest.slug}`}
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
              Chat on WhatsApp (+94 0714911257)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
