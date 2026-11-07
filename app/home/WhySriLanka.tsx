"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  sriLankaDistricts,
  sriLankaViewBox,
} from "./sriLankaDistricts";

export interface WhyReasonItem {
  id?: string;
  icon: string;
  title: string;
  badge?: string;
  shortDescription: string;
  fullDescription?: string;
  propertyDetails?: string;
  locationName?: string;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
  videoUrl?: string;
  galleryImages?: string;
  bestTimeToVisit?: string;
  displayOrder?: number;
}

const DEFAULT_REASONS: WhyReasonItem[] = [];

/**
 * Mathematically projects Sri Lanka (latitude, longitude) coordinates to
 * the SVG viewBox coordinates (0 0 450 793).
 */
function coordsToSvgPoint(lat?: number, lng?: number): { x: number; y: number } {
  if (lat == null || lng == null) {
    return { x: 215, y: 450 };
  }
  // Sri Lanka geographic boundaries:
  // Lat: 5.90° N (South) to 9.85° N (North) -> SVG y: 730 (South) to 90 (North)
  // Lng: 79.50° E (West) to 81.90° E (East) -> SVG x: 60 (West) to 380 (East)
  const clampedLat = Math.max(5.8, Math.min(9.9, lat));
  const clampedLng = Math.max(79.4, Math.min(82.0, lng));

  const y = 90 + ((9.85 - clampedLat) / (9.85 - 5.9)) * 640;
  const x = 60 + ((clampedLng - 79.5) / (81.9 - 79.5)) * 320;

  return {
    x: Math.round(Math.max(45, Math.min(405, x))),
    y: Math.round(Math.max(60, Math.min(745, y))),
  };
}

export default function WhySriLanka() {
  const [items, setItems] = useState<WhyReasonItem[]>(DEFAULT_REASONS);
  const [selectedItem, setSelectedItem] = useState<WhyReasonItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeMediaType, setActiveMediaType] = useState<"video" | "image">("image");

  // Fetch dynamic items from backend API
  useEffect(() => {
    async function loadWhyReasons() {
      try {
        const res = await fetch("http://localhost:8082/api/v1/public/why-sri-lanka", {
          cache: "no-store",
        });
        if (!res.ok) {
          setItems([]);
          return;
        }
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          const mapped: WhyReasonItem[] = json.data.map((d: any) => ({
            id: d.id,
            icon: d.icon || "🏆",
            title: d.title,
            badge: d.badge,
            shortDescription: d.shortDescription,
            fullDescription: d.fullDescription,
            propertyDetails: d.propertyDetails,
            locationName: d.locationName,
            latitude: d.latitude,
            longitude: d.longitude,
            imageUrl: d.imageUrl,
            videoUrl: d.videoUrl,
            galleryImages: d.galleryImages,
            bestTimeToVisit: d.bestTimeToVisit,
            displayOrder: d.displayOrder,
          }));
          setItems(mapped);
        } else {
          setItems([]);
        }
      } catch {
        setItems([]);
      }
    }
    loadWhyReasons();
  }, []);

  const openModal = (item: WhyReasonItem) => {
    setSelectedItem(item);
    setActiveImageIndex(0);
    // If destination has a video, start on video view by default
    setActiveMediaType(item.videoUrl ? "video" : "image");
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  if (!items || items.length === 0) {
    return (
      <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-gray-500">No data available</p>
        </div>
      </section>
    );
  }

  // Parse gallery images for the selected item
  const galleryList: string[] = selectedItem
    ? [
        ...(selectedItem.imageUrl ? [selectedItem.imageUrl] : []),
        ...(selectedItem.galleryImages
          ? selectedItem.galleryImages
              .split(",")
              .map((s) => s.trim())
              .filter((s) => s && s !== selectedItem.imageUrl)
          : []),
      ]
    : [];

  const mapPoint = selectedItem
    ? coordsToSvgPoint(selectedItem.latitude, selectedItem.longitude)
    : { x: 215, y: 450 };

  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              Why Sri Lanka in 2026
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1A1A2E] tracking-tight">
              6 Reasons the World is Watching
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md">
            Click on any card to explore interactive island map locations, destination stories,
            and exclusive Ominiyet Tours experiences.
          </p>
        </div>

        {/* 6 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              onClick={() => openModal(item)}
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  openModal(item);
                }
              }}
              className="bg-[#F6F3EC] border border-[#E9E3D5] rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl hover:border-[#1A7A6E]/50 group cursor-pointer text-left select-none relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <span className="text-2xl sm:text-3xl shrink-0 leading-none mt-0.5 group-hover:scale-125 transition-transform duration-300">
                  {item.icon}
                </span>

                {/* Text content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E] leading-snug group-hover:text-[#1A7A6E] transition-colors">
                      {item.title}
                    </h3>
                    {item.videoUrl && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8F0FE] text-[#1A73E8] border border-[#D2E3FC]">
                        <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span>Video</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed line-clamp-3">
                    {item.shortDescription}
                  </p>
                </div>
              </div>

              {/* Bottom interactive hint & location badge */}
              <div className="mt-4 pt-3 border-t border-[#E9E3D5]/80 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                <span className="flex items-center gap-1 text-[#1A7A6E] font-semibold group-hover:underline">
                  <span>Explore details & map</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
                {item.locationName && (
                  <span className="truncate max-w-[130px] text-gray-500 bg-white/70 px-2 py-0.5 rounded-full border border-[#E9E3D5]">
                    {item.locationName.split(",")[0]}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── RICH POPUP MODAL WITH SRI LANKA MAP, GALLERY & PROPERTY DETAILS ── */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl border border-gray-100 my-auto flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Hero Banner */}
            <div className="relative h-64 sm:h-80 w-full bg-[#1A1A2E] shrink-0 overflow-hidden">
              {activeMediaType === "video" && selectedItem.videoUrl ? (
                <video
                  key={selectedItem.videoUrl}
                  src={selectedItem.videoUrl}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : galleryList.length > 0 ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={galleryList[activeImageIndex] || galleryList[0]}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#1A7A6E] to-[#1A1A2E]" />
              )}

              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer hover:rotate-90 duration-200 shadow-md"
                aria-label="Close modal"
              >
                ✕
              </button>

              {/* Gradient Overlays (when image mode) */}
              {activeMediaType === "image" && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>
              )}

              {/* Floating Content Over Hero (when image mode) */}
              {activeMediaType === "image" && (
                <div className="absolute bottom-4 left-4 sm:left-8 right-4 sm:right-8 text-white pointer-events-none">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl">{selectedItem.icon}</span>
                    {selectedItem.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#FF6500] text-white shadow-md">
                        {selectedItem.badge}
                      </span>
                    )}
                    {selectedItem.bestTimeToVisit && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/20 backdrop-blur-md text-white border border-white/30">
                        Season: {selectedItem.bestTimeToVisit}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight">
                    {selectedItem.title}
                  </h2>
                </div>
              )}
            </div>

            {/* Media Row (Video & Multi-Image Gallery Thumbnails) */}
            {(selectedItem.videoUrl || galleryList.length > 1) && (
              <div className="px-4 sm:px-8 py-2.5 bg-[#FAF8F5] border-b border-gray-200 flex items-center gap-2 overflow-x-auto shrink-0">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                  Media:
                </span>

                {/* Video Option */}
                {selectedItem.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setActiveMediaType("video")}
                    className={`relative h-10 px-3.5 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer flex items-center gap-1.5 font-bold text-xs ${
                      activeMediaType === "video"
                        ? "border-[#FF6500] bg-[#FF6500] text-white shadow-md scale-105"
                        : "border-gray-200 bg-white text-[#202124] hover:border-gray-400"
                    }`}
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    <span>Highlight Video</span>
                  </button>
                )}

                {/* Photo Thumbnails */}
                {galleryList.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => {
                      setActiveMediaType("image");
                      setActiveImageIndex(idx);
                    }}
                    className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeMediaType === "image" && activeImageIndex === idx
                        ? "border-[#FF6500] scale-105 shadow-md"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`${selectedItem?.title || "Sri Lanka attraction"} photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Modal Scrollable Body */}
            <div className="p-4 sm:p-8 overflow-y-auto space-y-6">
              {/* Location Bar with Coordinates & Google Maps Direct Link */}
              <div className="bg-[#F6F3EC] border border-[#E9E3D5] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#1A7A6E]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Island Location</p>
                    <p className="text-sm font-bold text-[#1A1A2E]">
                      {selectedItem.locationName || "Sri Lanka"}
                    </p>
                  </div>
                </div>

                {selectedItem.latitude != null && selectedItem.longitude != null && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="px-3 py-1.5 rounded-xl bg-white border border-[#E9E3D5] font-mono text-xs text-[#1A7A6E] font-semibold">
                      {selectedItem.latitude.toFixed(4)}° N, {selectedItem.longitude.toFixed(4)}° E
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selectedItem.latitude},${selectedItem.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-[#1A7A6E] text-white hover:bg-[#145E55] transition-colors text-xs font-semibold flex items-center gap-1 shadow-sm"
                    >
                      <span>Google Maps</span>
                      <span>↗</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Grid: Story + Sri Lanka Map Display */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left: Rich Story & Property Details (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Story overview */}
                  <div>
                    <h3 className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider mb-2">
                      About this Destination & Experience
                    </h3>
                    <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed">
                      {selectedItem.fullDescription || selectedItem.shortDescription}
                    </p>
                  </div>

                  {/* Ominiyet Tours Connection / Highlights */}
                  {selectedItem.propertyDetails && (
                    <div className="bg-gradient-to-br from-[#FAF8F5] to-[#F3EDE2] border border-[#E2D8C3] rounded-2xl p-5 relative overflow-hidden shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🌴</span>
                        <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#FF6500]">
                          The Ominiyet Tours Touch
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {selectedItem.propertyDetails}
                      </p>

                      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#1A7A6E]">
                        <span>✓ Private Chauffeur</span>
                        <span>•</span>
                        <span>✓ Bespoke Excursions</span>
                        <span>•</span>
                        <span>✓ Curated Itineraries</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Sri Lanka Island Map with Pinpoint (5 cols) */}
                <div className="lg:col-span-5 bg-[#F6F3EC] border border-[#E9E3D5] rounded-2xl p-4 flex flex-col items-center">
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-600">
                      Sri Lanka Map Pinpoint
                    </span>
                    <span className="text-[11px] font-mono text-[#1A7A6E] font-semibold">
                      {selectedItem.latitude != null && selectedItem.longitude != null
                        ? `${selectedItem.latitude.toFixed(2)}°N, ${selectedItem.longitude.toFixed(2)}°E`
                        : "Sri Lanka"}
                    </span>
                  </div>

                  {/* Sri Lanka SVG Map Canvas */}
                  <div className="relative w-full max-w-[280px] h-[340px] flex items-center justify-center">
                    <svg
                      viewBox={sriLankaViewBox}
                      className="w-full h-full drop-shadow-md select-none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Base Sri Lanka Districts outline */}
                      <g fill="#E4DCD0" stroke="#FFFFFF" strokeWidth="1">
                        {sriLankaDistricts.map((district) => (
                          <path
                            key={district.id}
                            d={district.path}
                            className="transition-colors duration-200"
                          >
                            <title>{`${district.name} District`}</title>
                          </path>
                        ))}
                      </g>

                      {/* Dynamic Pulsing Pinpoint for this specific Location */}
                      <g
                        transform={`translate(${mapPoint.x}, ${mapPoint.y})`}
                        className="transition-transform duration-500"
                      >
                        {/* Radar Pulse Rings */}
                        <circle r="22" fill="#FF6500" opacity="0.2" className="animate-ping" />
                        <circle r="12" fill="#FF6500" opacity="0.35" />

                        {/* Solid Pin Core */}
                        <circle
                          r="6.5"
                          fill="#FF6500"
                          stroke="#FFFFFF"
                          strokeWidth="2.5"
                          className="drop-shadow"
                        />

                        {/* Location Label Tooltip on Map */}
                        <g transform="translate(0, -18)">
                          <rect
                            x={-(
                              ((selectedItem.locationName?.split(",")[0] || "Destination").length *
                                7) /
                                2 +
                              10
                            )}
                            y="-14"
                            width={
                              (selectedItem.locationName?.split(",")[0] || "Destination").length *
                                7 +
                              20
                            }
                            height="18"
                            rx="5"
                            fill="#1A1A2E"
                            opacity="0.92"
                          />
                          <text
                            x="0"
                            y="-2"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="9"
                            fontWeight="bold"
                            fontFamily="sans-serif"
                          >
                            {selectedItem.locationName?.split(",")[0] || "Destination"}
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>

                  <p className="text-[11px] text-gray-500 text-center mt-2">
                    Exact location dynamically rendered based on coordinates ({selectedItem.latitude ?? "N/A"}, {selectedItem.longitude ?? "N/A"})
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Bottom CTA Bar */}
            <div className="px-6 py-4 bg-[#FAF8F5] border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="text-xs text-gray-600">
                Staying with us? We arrange complete private excursions for this experience.
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`https://wa.me/94706459413?text=${encodeURIComponent(
                    `Hello Ominiyet Tours, I would like to inquire about visiting ${selectedItem.title} (${selectedItem.locationName || "Sri Lanka"}) with a private chauffeur.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-5 py-2.5 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>💬 Chat on WhatsApp</span>
                </a>

                <button
                  onClick={closeModal}
                  className="px-4 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </section>
  );
}
