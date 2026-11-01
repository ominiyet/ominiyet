"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  VehicleItem,
  fetchActiveVehicles,
} from "@/lib/vehicleData";
import { motion } from "framer-motion";

export default function ChauffeurVehicles() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchActiveVehicles();
        setVehicles(data || []);
      } catch (err) {
        console.warn("Failed to load dynamic vehicles from API:", err);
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

            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group text-left"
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* Bottom Info on Image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white z-10">
                    <div className="pr-2">
                      <span className="text-xs text-amber-300 font-semibold block">{v.category}</span>
                      <h3 className="text-xl sm:text-2xl font-black mt-0.5 leading-tight group-hover:text-[#FF6500] transition-colors">{v.name}</h3>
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
