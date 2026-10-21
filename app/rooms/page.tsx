"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wifi,
  Wind,
  ArrowRight,
  Sparkles,
  Coffee,
  Check,
  PhoneCall,
  Loader2,
  Maximize2,
  Users,
} from "lucide-react";
import { fetchActiveRooms, RoomItem } from "@/lib/roomData";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<RoomItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchActiveRooms();
        setRooms(data);
      } catch (err) {
        console.error("Failed to load rooms:", err);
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
          Sanctuary by the Sea
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A2E] tracking-tight mb-4">
          Luxury Rooms & Ocean Suites
        </h1>
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
          Wake to the whisper of palm fronds and crashing waves. Handcrafted teak furnishings, plush linen, and authentic southern Sri Lankan hospitality in Unawatuna.
        </p>
      </motion.div>

      {/* ── Room Cards Grid ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {loading ? (
          <div className="py-24 text-center">
            <Loader2 className="w-8 h-8 text-[#FF6500] animate-spin mx-auto mb-3" />
            <p className="text-xs text-gray-500 font-medium">Loading luxury rooms...</p>
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 max-w-md mx-auto">
            <Sparkles className="w-8 h-8 text-[#FF6500] mx-auto mb-2" />
            <h3 className="text-base font-bold text-gray-800">No rooms available</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Please contact our host directly on WhatsApp for room availability.
            </p>
            <a
              href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20inquire%20about%20room%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs font-bold"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        ) : (
          rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`bg-white rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              {/* Image */}
              <div className="lg:w-1/2 relative min-h-[260px] sm:min-h-[340px] overflow-hidden group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${room.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#1A1A2E]/80 backdrop-blur-sm">
                    {room.size} · {room.guests}
                  </span>
                  {room.roomType && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FF6500] text-white">
                      {room.roomType}
                    </span>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="lg:w-1/2 p-5 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">
                      {room.title}
                    </h3>
                    <div className="text-left sm:text-right">
                      <span className="text-2xl font-black text-[#FF6500]">{room.price}</span>
                      <span className="text-xs text-gray-400 block sm:inline sm:ml-1">{room.period}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
                    {room.subTitle || room.sub}
                  </p>

                  {/* Features Pill List */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                    {room.features.slice(0, 6).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-700">
                        <Sparkles className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer: 100% Mobile Responsive */}
                <div className="pt-5 border-t border-gray-100 flex flex-col gap-3.5">
                  {/* Amenity Badges Row */}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Wifi className="w-3.5 h-3.5 text-[#FF6500] shrink-0" /> High-speed WiFi
                    </span>
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Wind className="w-3.5 h-3.5 text-[#FF6500] shrink-0" /> AC
                    </span>
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Coffee className="w-3.5 h-3.5 text-[#FF6500] shrink-0" /> Breakfast incl.
                    </span>
                  </div>

                  {/* 2 Buttons: More Details & Inquire Now - full-width on mobile */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5 sm:gap-3 w-full pt-1">
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="w-full sm:w-auto px-5 sm:px-6 py-2.5 rounded-full border border-gray-300 hover:border-[#1A7A6E] hover:bg-gray-50 text-gray-700 hover:text-[#1A7A6E] text-xs sm:text-sm font-bold transition-all whitespace-nowrap active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      style={{ borderRadius: "9999px" }}
                    >
                      <span>More Details</span>
                    </Link>

                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ scale: 1.02 }}
                      href={`https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(
                        room.title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 sm:px-6 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-bold transition-all whitespace-nowrap shadow-md shadow-[#FF6500]/25 hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-1.5 cursor-pointer text-center"
                      style={{ borderRadius: "9999px" }}
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* ── Hospitality Guarantee Banner ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-[#1A1A2E] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-[#FF6500] text-xs font-bold uppercase tracking-widest block mb-1">
              Direct Booking Benefit
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              Best Rate Guaranteed &amp; Free Airport Pickup
            </h3>
            <p className="text-white/70 text-xs sm:text-sm mt-1 max-w-lg">
              Book directly with us for stays of 5 nights or more and enjoy complimentary private airport chauffeur transfer.
            </p>
          </div>
          <a
            href="https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20inquire%20about%20villa%20booking%20and%20direct%20offers."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-bold shadow-md transition-all whitespace-nowrap flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
