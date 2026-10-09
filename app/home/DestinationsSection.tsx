"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import {
  DestinationItem,
  DEFAULT_DESTINATIONS,
  fetchActiveDestinations,
  getYouTubeVideoId,
} from "@/lib/destinationData";

export default function DestinationsSection() {
  const [items, setItems] = useState<DestinationItem[]>(DEFAULT_DESTINATIONS);

  useEffect(() => {
    async function load() {
      const data = await fetchActiveDestinations();
      if (data && data.length > 0) {
        setItems(data);
      }
    }
    load();
  }, []);

  return (
    <section className="w-full bg-[#FCFBF8] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Beautiful Destinations 2026
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              The Island&apos;s Finest Places
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              From Travel + Leisure&apos;s top-ranked locations to hidden gems — discover why
              Sri Lanka is the world&apos;s most talked-about destination this year.
            </p>
          </div>

          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group self-start md:self-end"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((item) => {
            const hasVideo = !!getYouTubeVideoId(item.youtubeVideoUrl);
            return (
              <Link
                key={item.id}
                href={`/destinations/${item.slug}`}
                className={`group relative rounded-2xl overflow-hidden block shadow-sm hover:shadow-xl transition-all duration-300 ${
                  item.isLarge
                    ? "lg:row-span-2 min-h-[360px] sm:min-h-[420px] lg:min-h-full"
                    : "min-h-[220px] sm:min-h-[240px]"
                }`}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.imageUrl})` }}
                />

                {/* Gradient Overlay for Text Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity group-hover:from-black/90" />

                {/* Top Badges */}
                <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
                  {hasVideo && (
                    <span className="inline-flex items-center gap-1 bg-black/60 hover:bg-red-600 text-white font-semibold text-[10px] px-2 py-0.5 rounded-full shadow-md backdrop-blur-xs transition-colors">
                      <Play className="w-2.5 h-2.5 fill-white" />
                      <span>Video Tour</span>
                    </span>
                  )}

                  {item.badge && (
                    <span className="inline-flex items-center gap-1 bg-[#FF6500] text-white font-bold text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full shadow-md backdrop-blur-sm">
                      <span>{item.badge.icon}</span>
                      <span>{item.badge.text}</span>
                    </span>
                  )}
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10">
                  <span className="block text-[10px] sm:text-[11px] font-bold text-[#FF6500] uppercase tracking-wider mb-1">
                    {item.tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight mb-1 group-hover:text-[#FF6500] transition-colors flex items-center justify-between">
                    <span>{item.name}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#FF6500]" />
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
