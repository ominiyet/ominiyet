"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  MapPin,
  Users,
  Loader2,
  Heart,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import { fetchActiveKidActivities, KidActivityItem } from "@/lib/kidActivityData";

export default function ForKidsClient() {
  const [activities, setActivities] = useState<KidActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveKidActivities();
        setActivities(data);
      } catch (err) {
        console.error("Failed to load kids activities:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-gray-900 font-sans pt-24 pb-20">
      {/* ── Hero Eyebrow ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center"
      >
        <span className="text-[11px] font-bold text-[#FF6500] uppercase tracking-[0.2em] inline-block mb-2">
          Family &amp; Child Adventures
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A2E] tracking-tight mb-4">
          Unforgettable Island Memories for Kids
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
          Safe, joyful, and educational experiences designed specifically for young explorers and families. Child seats, private chauffeurs, and family-tailored pacing.
        </p>
      </motion.div>

      {/* ── Activities Grid ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-24 text-center">
            <Loader2 className="w-8 h-8 text-[#FF6500] animate-spin mx-auto mb-3" />
            <p className="text-xs text-gray-500 font-medium">Loading family &amp; kids experiences...</p>
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 max-w-md mx-auto">
            <Sparkles className="w-8 h-8 text-[#FF6500] mx-auto mb-2" />
            <h3 className="text-base font-bold text-gray-800">No activities listed</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Please contact our host directly on WhatsApp for custom family itineraries.
            </p>
            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours,%20I%20would%20like%20to%20inquire%20about%20kids%20and%20family%20activities."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((act, idx) => (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl border border-gray-200/90 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col justify-between"
              >
                {/* Image & Badges */}
                <div className="relative h-60 sm:h-72 overflow-hidden bg-stone-900">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url(${act.primaryImage || act.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Highlight Badge */}
                  {act.badge && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF6500] text-white shadow-md">
                        {act.badge}
                      </span>
                    </div>
                  )}

                  {/* Category Pill */}
                  {act.category && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1A1A2E]/80 backdrop-blur-sm text-white border border-white/10">
                        {act.category}
                      </span>
                    </div>
                  )}

                  {/* Bottom Meta */}
                  <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                    <div>
                      {act.location && (
                        <div className="flex items-center gap-1.5 text-xs text-white/90 font-medium mb-1">
                          <MapPin className="w-3.5 h-3.5 text-[#FF6500]" />
                          <span>{act.location}</span>
                        </div>
                      )}
                      <span className="text-xs font-bold text-white bg-black/50 backdrop-blur-xs px-2.5 py-0.5 rounded-md inline-block">
                        Suitable for: {act.ageGroup || "All Ages"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-7 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg sm:xl font-bold text-[#1A1A2E] mb-2 group-hover:text-[#FF6500] transition-colors">
                      {act.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                      {act.subTitle || act.overview}
                    </p>

                    {/* Features Snippet */}
                    <ul className="space-y-2 mb-6">
                      {act.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-700">
                          <Sparkles className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Action Footer: More Details + Inquire Buttons */}
                  <div className="pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                    <Link
                      href={`/for-kids/${act.slug || act.id}`}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-gray-300 hover:border-[#1A7A6E] hover:bg-gray-50 text-gray-700 hover:text-[#1A7A6E] text-xs sm:text-sm font-bold transition-all whitespace-nowrap active:scale-[0.98] text-center"
                    >
                      More Details
                    </Link>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(
                        `Hi Ominiyet Tours! I'm interested in the kids experience: "${act.title}". Could you please provide details and availability?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-[#FF6500]/25 hover:shadow-lg active:scale-[0.98] text-center"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Family & Child Safety Guarantee Banner ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1A1A2E] rounded-3xl p-6 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <span className="text-[#FF6500] text-xs font-bold uppercase tracking-widest block mb-1">
              Family-First Promise
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              100% Child Safety &amp; Private Chauffeur Transfers
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-xl">
              All child activities include certified life vests, sanitizing amenities, child booster seats upon request, and dedicated private tour chauffeurs.
            </p>
          </div>
          <a
            href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Tours,%20I%20would%20like%20to%20plan%20a%20family%20vacation%20with%20kids%20activities."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-bold shadow-md transition-all whitespace-nowrap flex items-center justify-center gap-2 text-center"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Chat with Family Concierge</span>
          </a>
        </motion.div>
      </section>
    </div>
  );
}
