"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Car,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { fetchActiveVehicles, VehicleItem } from "../../lib/vehicleData";

export default function VehiclesClient() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchActiveVehicles();
        setVehicles(data || []);
      } catch (err) {
        console.warn("Failed to load dynamic vehicles:", err);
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
              Please contact our tour concierge directly to arrange private chauffeur sedans, SUVs, and luxury passenger vans for your custom itinerary.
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

              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                >
                  <Link
                    href={`/vehicles/${detailSlug}`}
                    className="block relative h-72 sm:h-80 w-full overflow-hidden bg-stone-900 group"
                    title={`View details for ${v.name}`}
                  >
                    <img
                      src={v.image || v.imageUrl}
                      alt={v.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                    {/* Bottom Info on Image */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white z-10">
                      <div className="pr-2">
                        <span className="text-xs text-amber-300 font-semibold block">{v.category}</span>
                        <h3 className="text-lg sm:text-2xl font-black mt-0.5 leading-tight group-hover:text-[#FF6500] transition-colors">{v.name}</h3>
                        <p className="text-xs text-white/80 mt-0.5">{v.model}</p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center group-hover:bg-[#FF6500] group-hover:border-[#FF6500] transition-all shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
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
