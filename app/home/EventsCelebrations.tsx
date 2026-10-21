"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Play,
  X,
  Calendar,
  Sparkles,
  ShieldAlert,
} from "lucide-react";
import {
  EventItem,
  DEFAULT_EVENTS,
  fetchActiveEvents,
  getYouTubeVideoId,
} from "@/lib/eventData";

export default function EventsCelebrations() {
  const [items, setItems] = useState<EventItem[]>(DEFAULT_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchActiveEvents();
      if (data && data.length > 0) {
        setItems(data);
      }
    }
    load();
  }, []);

  const videoId = selectedEvent
    ? getYouTubeVideoId(selectedEvent.youtubeVideoUrl)
    : null;

  if (!items || items.length === 0) {
    return (
      <section className="w-full bg-[#1A1A2E] text-white py-14 sm:py-20 lg:py-24 font-sans border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-white/60">No data available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#1A1A2E] text-white py-14 sm:py-20 lg:py-24 font-sans border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[#FF6500] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Events & Festivals 2026
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight mb-2">
              Plan Around Sri Lanka&apos;s Celebrations
            </h2>
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl leading-relaxed">
              Time your visit to witness centuries-old traditions and vibrant celebrations.
            </p>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF6500] hover:text-[#FF771A] transition-colors whitespace-nowrap group self-start md:self-end"
          >
            <span>Full Calendar</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 6 Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {items.slice(0, 6).map((event) => {
            const hasVideo = !!getYouTubeVideoId(event.youtubeVideoUrl);
            return (
              <div
                key={event.title}
                onClick={() => setSelectedEvent(event)}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-sm hover:border-[#FF6500]/50 hover:bg-white/[0.07] transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Top Row: Date/Badge & Icon */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {event.badge && (
                        <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                          {event.badge}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#FF6500]">
                        {event.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {hasVideo && (
                        <span className="p-1 rounded-full bg-red-600/80 text-white" title="Watch Festival Video">
                          <Play className="w-3 h-3 fill-white ml-0.5" />
                        </span>
                      )}
                      <span className="text-2xl shrink-0 group-hover:scale-110 transition-transform">
                        {event.icon}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#FF6500] transition-colors">
                    {event.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-white/75 leading-relaxed line-clamp-3 mb-4">
                    {event.description}
                  </p>
                </div>

                {/* Bottom Location */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <span className="text-[#FF6500] font-semibold group-hover:translate-x-0.5 transition-transform">
                    View Guide &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Foreign Tourist Detail & Video Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1F1F35] text-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 border border-white/10 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Image / YouTube Header */}
            <div className="relative h-64 sm:h-72 w-full bg-black">
              {videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={selectedEvent.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : selectedEvent.imageUrl ? (
                <img
                  src={selectedEvent.imageUrl}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-[#1A1A2E] to-[#2D1B36] text-6xl">
                  {selectedEvent.icon}
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedEvent.icon}</span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FF6500]/20 text-[#FF6500] border border-[#FF6500]/30">
                      {selectedEvent.date}
                    </span>
                    <span className="text-xs text-white/50 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF6500]" />
                      {selectedEvent.location}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {selectedEvent.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-white/80 leading-relaxed font-normal">
                {selectedEvent.description}
              </p>

              {/* Foreigner Etiquette & Cultural Tips */}
              {selectedEvent.details && (
                <div className="bg-white/5 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-[#FF6500] uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-[#FF6500]" />
                    Visitor Etiquette & Seating Guidance
                  </h4>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed whitespace-pre-line">
                    {selectedEvent.details}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white/70 hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
                <Link
                  href="/events"
                  className="px-6 py-2.5 rounded-xl bg-[#FF6500] hover:bg-[#e05900] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>See Full Event Calendar</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
