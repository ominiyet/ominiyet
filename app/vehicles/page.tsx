"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Car,
  Users,
  Briefcase,
  Wifi,
  Check,
  ArrowRight,
  PhoneCall,
  Video,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { fetchActiveVehicles, VehicleItem, DEFAULT_VEHICLES } from "../../lib/vehicleData";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>(DEFAULT_VEHICLES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchActiveVehicles();
        if (data && data.length > 0) {
          setVehicles(data);
        }
      } catch (err) {
        console.warn("Failed to load dynamic vehicles, using defaults:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-24 pt-24 sm:pt-28">
      {/* ── Daily Chauffeur Fleet Header ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
            Luxury Transport & Island Transfers
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A2E] mb-3 tracking-tight">
            Private Chauffeur Fleet
          </h1>
          <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
            Daily hire rates include our licensed, English-speaking driver-guide, fuel, full climate control A/C, passenger insurance, and all expressway tolls.
          </p>
        </motion.div>

        {vehicles.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#D4DDE5] p-12 text-center max-w-xl mx-auto shadow-sm">
            <Car className="w-12 h-12 text-[#FF6500] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">No Vehicles Currently Listed</h3>
            <p className="text-xs sm:text-sm text-[#5C6B7A] mb-6">
              Please contact our villa concierge directly to arrange private chauffeur sedans, SUVs, and luxury passenger vans for your custom itinerary.
            </p>
            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20to%20inquire%20about%20chauffeur%20vehicle%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A7A6E] text-white font-bold text-xs sm:text-sm hover:bg-[#156359] transition-colors cursor-pointer"
              style={{ borderRadius: "9999px" }}
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact Concierge on WhatsApp</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vehicles.map((v, idx) => {
              const detailSlug = v.slug || v.id;
              const hasVideo = Boolean(v.videoUrl && v.videoUrl.trim().length > 0);
              const waMessage = `Hi Ominiyet Villa! I'm interested in booking the ${v.name} ($${v.ratePerDay}/day) with a private chauffeur. Please let me know availability.`;

              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
                >
                  {/* Image Header with Click to Detail */}
                  <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-stone-900">
                    <img
                      src={v.image || v.imageUrl}
                      alt={v.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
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
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div className="pr-2">
                        <span className="text-xs text-amber-300 font-semibold block">{v.category}</span>
                        <h3 className="text-lg sm:text-2xl font-black mt-0.5 leading-tight">{v.name}</h3>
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
                  <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Passenger & Luggage Specs */}
                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-semibold text-[#1A1A2E] pb-4 mb-4 border-b border-[#D4DDE5]">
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
                          <span>Free 4G Wi-Fi</span>
                        </div>
                      </div>

                      {/* Overview */}
                      <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4 line-clamp-2">
                        {v.description}
                      </p>

                      {/* Features Checklist */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                        {v.features.slice(0, 4).map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                            <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                            <span className="truncate">{f}</span>
                          </div>
                        ))}
                      </div>

                      {v.recommendedFor && (
                        <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#D4DDE5]/80 text-xs text-[#5C6B7A] mb-6">
                          <strong className="text-[#1A1A2E]">Recommended For: </strong>
                          {v.recommendedFor}
                        </div>
                      )}
                    </div>

                    {/* Actions: "More Details" and "Inquire Now" */}
                    <div className="pt-4 border-t border-[#D4DDE5] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                      <Link
                        href={`/vehicles/${detailSlug}`}
                        className="w-full sm:flex-1 py-2.5 sm:py-3 rounded-full border-2 border-[#1A1A2E]/20 hover:border-[#1A1A2E] text-[#1A1A2E] font-bold text-xs sm:text-sm text-center transition-all cursor-pointer hover:bg-stone-50 active:scale-[0.98]"
                        style={{ borderRadius: "9999px" }}
                      >
                        More Details
                      </Link>

                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        href={`https://wa.me/94706459413?text=${encodeURIComponent(waMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:flex-1 py-2.5 sm:py-3 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-xs sm:text-sm text-center shadow-md shadow-[#FF6500]/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-[0.98]"
                        style={{ borderRadius: "9999px" }}
                      >
                        <span>Inquire Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Chauffeur Guarantee Banner ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#1A1A2E] to-[#252542] rounded-3xl p-6 sm:p-12 text-white relative overflow-hidden shadow-2xl"
        >
          <div className="max-w-2xl relative z-10">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
              Why Our Chauffeurs Are Special
            </span>
            <h3 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
              More than drivers — they are your local ambassadors
            </h3>
            <p className="text-white/80 text-xs sm:text-base leading-relaxed mb-8 font-light">
              Every Ominiyet chauffeur has at least 8+ years island navigating experience, speaks fluent English, and possesses deep relationships with tea estates, safari trackers, and local family restaurants.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20to%20reserve%20a%20private%20chauffeur%20for%20our%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#FF6500]/30 transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
                style={{ borderRadius: "9999px" }}
              >
                <span>Reserve a Chauffeur Now</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <a
                href="https://wa.me/94706459413?text=Hi%20Ominiyet!%20Can%20I%20speak%20with%20you%20about%20vehicle%20hire%20availability%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs sm:text-sm backdrop-blur-sm transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
                style={{ borderRadius: "9999px" }}
              >
                <span>Direct WhatsApp: +94 70 645 9413</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
