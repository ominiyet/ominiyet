"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  Users,
  Briefcase,
  Wifi,
  Check,
  Video,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  VehicleItem,
  DEFAULT_VEHICLES,
  fetchActiveVehicles,
} from "@/lib/vehicleData";
import { motion } from "framer-motion";

export default function ChauffeurVehicles() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>(DEFAULT_VEHICLES);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchActiveVehicles();
        if (data && data.length > 0) {
          setVehicles(data);
        }
      } catch (err) {
        console.warn("Failed to load dynamic vehicles from API, using defaults:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const displayedVehicles = vehicles.slice(0, visibleCount);

  if (!vehicles || vehicles.length === 0) {
    return (
      <section className="w-full bg-white py-14 sm:py-20 font-sans border-t border-stone-200/70">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No vehicles available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-white py-14 sm:py-20 font-sans border-t border-stone-200/70">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              OUR FLEET
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#1A1A2E] tracking-tight">
              Chauffeur Vehicles for Every Journey
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl">
              All vehicles are fully air-conditioned, GPS-tracked, comprehensively insured, and driven by experienced English-speaking chauffeurs.
            </p>
          </div>

          <Link
            href="/vehicles"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1A7A6E] hover:text-[#FF6500] transition-colors shrink-0 group self-start md:self-end"
          >
            <span>Full Fleet</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Vehicle Cards Grid - matching /vehicles page cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedVehicles.map((v, idx) => {
            const detailSlug = v.slug || v.id;
            const hasVideo = Boolean(v.videoUrl && v.videoUrl.trim().length > 0);
            const waMessage = `Hi Ominiyet Villa! I'm interested in booking the ${v.name} ($${v.ratePerDay}/day) with a private chauffeur. Please let me know availability.`;

            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group text-left"
              >
                {/* Image Header with Info Overlay */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-stone-900">
                  <img
                    src={v.image || v.imageUrl}
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                    {v.badge && (
                      <div className="bg-[#FF6500] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                        {v.badge}
                      </div>
                    )}
                    {hasVideo && (
                      <div className="bg-red-600/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1.5 rounded-full shadow flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" />
                        <span>Video Tour</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Info on Image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white z-10">
                    <div className="pr-2">
                      <span className="text-xs text-amber-300 font-semibold block">{v.category}</span>
                      <h3 className="text-xl sm:text-2xl font-black mt-0.5 leading-tight">{v.name}</h3>
                      <p className="text-xs text-white/80 mt-0.5">{v.model}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] text-white/70 block uppercase tracking-wider">Daily Rate</span>
                      <span className="text-2xl sm:text-3xl font-black text-amber-300">${v.ratePerDay}</span>
                      <span className="text-[11px] text-white/80 block">/ day</span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Passenger & Luggage Specs */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#1A1A2E] pb-4 mb-4 border-b border-[#D4DDE5]">
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Users className="w-4 h-4 text-[#FF6500]" />
                        <span>{v.passengers}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Briefcase className="w-4 h-4 text-[#1A7A6E]" />
                        <span>{v.luggage}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Wifi className="w-4 h-4 text-[#FF6500]" />
                        <span>4G Wi-Fi</span>
                      </div>
                    </div>

                    {/* Overview */}
                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4 line-clamp-2">
                      {v.description}
                    </p>

                    {/* Features Checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                      {(v.features || []).slice(0, 4).map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                          <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                          <span className="truncate">{f}</span>
                        </div>
                      ))}
                    </div>

                    {v.recommendedFor && (
                      <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#D4DDE5]/80 text-xs text-[#5C6B7A] mb-5">
                        <strong className="text-[#1A1A2E]">Recommended For: </strong>
                        {v.recommendedFor}
                      </div>
                    )}
                  </div>

                  {/* Actions: "More Details" and "Inquire Now" */}
                  <div className="pt-4 border-t border-[#D4DDE5] flex items-center gap-3">
                    <Link
                      href={`/vehicles/${detailSlug}`}
                      className="flex-1 py-2.5 sm:py-3 rounded-full border-2 border-[#1A1A2E]/20 hover:border-[#1A1A2E] text-[#1A1A2E] font-bold text-xs sm:text-sm text-center transition-all cursor-pointer hover:bg-stone-50"
                      style={{ borderRadius: "9999px" }}
                    >
                      More Details
                    </Link>

                    <a
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(waMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 sm:py-3 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-[#FF6500]/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      style={{ borderRadius: "9999px" }}
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Show Less Toggle if more than 3 vehicles */}
        {vehicles.length > 3 && (
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3">
            {visibleCount < vehicles.length ? (
              <button
                type="button"
                onClick={() => setVisibleCount(vehicles.length)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 text-[#1A1A2E] hover:border-[#FF6500] hover:text-[#FF6500] text-xs sm:text-sm font-semibold shadow-sm hover:shadow transition-all cursor-pointer group"
                style={{ borderRadius: "9999px" }}
              >
                <span>View More Vehicles ({vehicles.length - visibleCount} more)</span>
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

        {/* Feature Guarantee Callout Banner */}
        <div className="mt-12 bg-[#EAF3F1] border border-[#CDE3DF] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-white shadow-sm border border-[#B8D8D2] flex items-center justify-center shrink-0 text-[#1A7A6E]">
              <Info className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-[13px] text-gray-700 leading-relaxed text-left">
              All vehicles come with a{" "}
              <strong className="text-[#1A1A2E] font-bold">
                professional English-speaking chauffeur
              </strong>
              , onboard WiFi SIM, 1GB data per passenger, comprehensive insurance, and 24/7 roadside assistance. Airport pickups and drop-offs included.
            </p>
          </div>

          <a
            href="https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20a%20custom%20quote%20for%20a%20private%20chauffeur%20vehicle."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto text-center shrink-0 bg-[#1A7A6E] hover:bg-[#14645A] text-white text-xs sm:text-[13px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-teal-900/15 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <span>Get a Custom Quote on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
