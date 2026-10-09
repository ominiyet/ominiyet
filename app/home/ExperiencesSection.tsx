"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
  Sparkles,
  Compass,
  CheckCircle2,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import {
  ExperienceItem,
  DEFAULT_EXPERIENCES,
  fetchActiveExperiences,
  getYouTubeVideoId,
} from "@/lib/experienceData";

export default function ExperiencesSection() {
  const [items, setItems] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    async function load() {
      const data = await fetchActiveExperiences();
      if (data && data.length > 0) {
        setItems(data);
      }
    }
    load();
  }, []);

  const videoId = selectedExperience
    ? getYouTubeVideoId(selectedExperience.youtubeVideoUrl)
    : null;

  return (
    <section className="w-full bg-[#FAF9F5] py-12 sm:py-16 lg:py-20 font-sans border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Experiences
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight mb-2">
              What Will You Do in Sri Lanka?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
              Ancient ruins, jungle safaris, surf breaks, whale watching — every traveller
              finds their perfect Sri Lanka.
            </p>
          </div>

          <Link
            href="/activities"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:text-[#146358] transition-colors whitespace-nowrap group self-start md:self-end"
          >
            <span>All Activities</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 8 Experiences Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => {
            const hasVideo = !!getYouTubeVideoId(item.youtubeVideoUrl);
            return (
              <div
                key={item.id}
                onClick={() => setSelectedExperience(item)}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group block cursor-pointer text-left"
              >
                {/* Card Image */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

                  {/* Video Badge */}
                  {hasVideo && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center gap-1 bg-black/60 hover:bg-red-600 text-white font-semibold text-[10px] px-2 py-0.5 rounded-full shadow-md backdrop-blur-xs transition-colors">
                        <Play className="w-2.5 h-2.5 fill-white" />
                        <span>Tour Video</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Floating Circular Icon Badge */}
                <div className="relative px-5">
                  <div className="w-10 h-10 rounded-full bg-[#1A7A6E] text-white flex items-center justify-center border-2 border-white shadow-md -mt-5 mb-3 group-hover:scale-110 transition-transform">
                    <span className="text-lg leading-none">{item.icon}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="px-5 pb-5 pt-0 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#1A1A2E] leading-snug mb-1.5 group-hover:text-[#FF6500] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2 mb-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Tag */}
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold text-[#1A7A6E]">
                    <span className="truncate">{item.badge}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Foreign Tourist Detail & Video Modal */}
      {selectedExperience && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Image / YouTube Header */}
            <div className="relative h-64 sm:h-72 w-full bg-black">
              {videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={selectedExperience.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src={selectedExperience.image}
                  alt={selectedExperience.title}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedExperience(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedExperience.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1A7A6E]/10 text-[#1A7A6E]">
                      {selectedExperience.badge}
                    </span>
                    <span className="text-xs text-gray-400">Curated by Ominiyet</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E] mt-0.5">
                    {selectedExperience.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed font-normal">
                {selectedExperience.description}
              </p>

              {/* Tourist Guidance Box */}
              {selectedExperience.details && (
                <div className="bg-[#FAF9F5] p-4 sm:p-5 rounded-2xl border border-gray-200/80 space-y-2">
                  <h4 className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1A7A6E]" />
                    Tourist Guide & Essential Tips
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                    {selectedExperience.details}
                  </p>
                </div>
              )}

              {/* Highlights Pill */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Private AC Chauffeur
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-blue-50 text-blue-800 px-3 py-1 rounded-full border border-blue-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  English-Speaking Naturalist
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-amber-50 text-amber-800 px-3 py-1 rounded-full border border-amber-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  All Permits & Tickets Included
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 gap-3">
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Close
                </button>
                <Link
                  href={selectedExperience.link || "/activities"}
                  className="px-6 py-2.5 rounded-xl bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                >
                  <span>Explore Packages</span>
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
