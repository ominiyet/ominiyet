"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, ChevronDown, ChevronUp } from "lucide-react";
import {
  DestinationItem,
  DEFAULT_DESTINATIONS,
  fetchActiveDestinations,
  getYouTubeVideoId,
} from "@/lib/destinationData";
import { motion } from "framer-motion";

export default function DestinationsSection() {
  const [items, setItems] = useState<DestinationItem[]>(DEFAULT_DESTINATIONS);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveDestinations();
        if (data && data.length > 0) {
          setItems(data);
        }
      } catch (err) {
        console.error("Error loading destinations from API:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const displayedItems = items.slice(0, visibleCount);

  if (!items || items.length === 0) {
    return (
      <section className="w-full bg-[#FCFBF8] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No destinations available</p>
        </div>
      </section>
    );
  }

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

        {/* 3-Column Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedItems.map((item, idx) => {
            const hasVideo = !!getYouTubeVideoId(item.youtubeVideoUrl);
            const destinationHref = `/destinations/${item.slug || item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={destinationHref}
                  className="group relative rounded-2xl overflow-hidden block shadow-sm hover:shadow-xl transition-all duration-300 h-[280px] sm:h-[310px] bg-stone-900"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${item.imageUrl})` }}
                  />

                  {/* Gradient Overlay for Text Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity group-hover:from-black/95" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
                    {hasVideo && (
                      <span className="inline-flex items-center gap-1 bg-black/60 hover:bg-red-600 text-white font-semibold text-[10px] px-2.5 py-1 rounded-full shadow-md backdrop-blur-xs transition-colors">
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
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10">
                    <span className="block text-[10px] sm:text-[11px] font-bold text-[#FF6500] uppercase tracking-wider mb-1">
                      {item.tag || item.regionLabel}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight mb-1.5 group-hover:text-[#FF6500] transition-colors flex items-center justify-between">
                      <span>{item.name}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-[#FF6500]" />
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                      {item.sub || item.overview}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Show Less Button */}
        {items.length > 3 && (
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
            {visibleCount < items.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount(items.length)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer group"
                style={{ borderRadius: "9999px" }}
              >
                <span>View More Destinations ({items.length - visibleCount} more)</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer group"
                style={{ borderRadius: "9999px" }}
              >
                <span>Show Less</span>
                <ChevronUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
