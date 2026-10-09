"use client";

import React, { useState, useEffect } from "react";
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
  galleryImages?: string;
  bestTimeToVisit?: string;
  displayOrder?: number;
}

const DEFAULT_REASONS: WhyReasonItem[] = [
  {
    id: "default-1",
    icon: "🏆",
    title: "Travel + Leisure Top 50 – 2026",
    badge: "Global Recognition",
    shortDescription:
      "Sri Lanka earned a coveted spot in Travel + Leisure's 50 Best Places 2026, celebrated for heritage, wildlife, and warm hospitality.",
    fullDescription:
      "Global tastemakers, world explorers, and luxury travel publications have recognized Sri Lanka as one of the planet's must-visit destinations for 2026. The teardrop island packs a dramatic variety of experiences within gentle driving distances—from misty high-altitude tea plantations and centuries-old colonial fortresses to UNESCO biosphere reserves and pristine golden ocean shores.",
    propertyDetails:
      "At Ominiyet Villa, we curate private door-to-door island discovery experiences with executive chauffeur-driven vehicles, customized tea factory tastings, and bespoke concierge itineraries tailored to your pace.",
    locationName: "Central Highlands & Cultural Triangle",
    latitude: 7.2906,
    longitude: 80.6337,
    imageUrl:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80,https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    bestTimeToVisit: "Year-Round",
  },
  {
    id: "default-2",
    icon: "🐋",
    title: "Blue Whale Season: Nov – Apr",
    badge: "Ocean Marvel",
    shortDescription:
      "Mirissa is home to the world's largest congregation of blue whales. Book early — a once-in-a-lifetime ocean encounter.",
    fullDescription:
      "Just a few nautical miles off the southern coastline of Mirissa lies the Dondra Submarine Trench—a nutrient-rich continental shelf drop where majestic Blue Whales, Sperm Whales, Bryde's Whales, and acrobatic spinner dolphins migrate in spectacular numbers between November and April.",
    propertyDetails:
      "Ominiyet Villa arranges private yacht charters and intimate eco-conscious catamaran expeditions guided by marine naturalists. Sunrise departures include private transfer and gourmet chef-prepared breakfast boxes.",
    locationName: "Mirissa Coastline, Southern Province",
    latitude: 5.9496,
    longitude: 80.455,
    imageUrl:
      "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1200&q=80,https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    bestTimeToVisit: "November – April",
  },
  {
    id: "default-3",
    icon: "🎪",
    title: "Kandy Esala Perahera Festival",
    badge: "Cultural Grandeur",
    shortDescription:
      "Every July–August, Kandy hosts one of Asia's grandest festivals — decorated elephants, fire-dancers, and sacred relics.",
    fullDescription:
      "For ten consecutive nights every summer, the sacred hill capital of Kandy comes alive with Asia's oldest and most dazzling religious pageant. Honoring the Sacred Tooth Relic of the Buddha, the parade features hundreds of traditional Kandyan drummers, fire-spinners, whip-crackers, and grand caparisoned tuskers marching under glowing torchlight.",
    propertyDetails:
      "Guests of Ominiyet Villa enjoy reserved VIP balcony seating along the procession route, accompanied by licensed cultural historians and roundtrip luxury private transfer.",
    locationName: "Temple of the Sacred Tooth Relic, Kandy",
    latitude: 7.2936,
    longitude: 80.6413,
    imageUrl:
      "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1200&q=80,https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/4bf6462eb7c4ce946b194a1bb4339daa8fa16888d6a9bd6bfdf643249199373b.jpg",
    bestTimeToVisit: "July – August",
  },
  {
    id: "default-4",
    icon: "🌿",
    title: "8 UNESCO Heritage Sites",
    badge: "Ancient Wonders",
    shortDescription:
      "No island on earth packs in 8 UNESCO World Heritage Sites — from Sigiriya to Sinharaja Rainforest — all in one journey.",
    fullDescription:
      "Few places on Earth offer such density of human achievement and natural wonder. Sri Lanka is home to 8 official UNESCO World Heritage treasures: the 5th-century Sigiriya Citadel, Sacred Anuradhapura, medieval Polonnaruwa, the Cave Temples of Dambulla, Old Dutch Fort of Galle, Kandy City, the ancient Sinharaja Rain Forest, and the Central Highlands.",
    propertyDetails:
      "We provide VIP fast-track tickets, dedicated private archaeologist guides, and luxury air-conditioned fleet transfers so you explore these timeless wonders in utmost comfort.",
    locationName: "Cultural Triangle & Sinharaja",
    latitude: 7.957,
    longitude: 80.7603,
    imageUrl:
      "https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp",
    galleryImages:
      "https://srilankatravellife.com/wp-content/uploads/2025/11/Sigiriya_Rock_fortress.webp,https://images.unsplash.com/photo-1546708973-b339540b5162?w=1200&q=80",
    bestTimeToVisit: "Year-Round",
  },
  {
    id: "default-5",
    icon: "🦁",
    title: "World's Highest Leopard Density",
    badge: "Wild Safari",
    shortDescription:
      "Yala National Park holds the planet's densest population of wild leopards, plus elephants, crocs, and 200 bird species.",
    fullDescription:
      "Yala's Block 1 is the undisputed kingdom of the Sri Lankan Leopard (Panthera pardus kotiya). Thanks to its apex predator status on the island, leopards here are bold and frequently seen lounging atop giant granite boulders. The reserve also teems with sloth bears, herds of wild elephants, mugger crocodiles, and colorful hornbills.",
    propertyDetails:
      "Ominiyet Villa arranges customized open-air 4x4 safari jeeps with veteran wildlife trackers, high-powered optics, chilled refreshments, and dawn/dusk game drive schedules.",
    locationName: "Yala National Park (Block 1), Ruhuna",
    latitude: 6.3703,
    longitude: 81.5176,
    imageUrl:
      "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=1200&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?w=1200&q=80,https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&q=80",
    bestTimeToVisit: "February – October",
  },
  {
    id: "default-6",
    icon: "✈️",
    title: "Easy to Reach from Everywhere",
    badge: "Island Connectivity",
    shortDescription:
      "Direct flights from Dubai (4h), Singapore (5.5h), London (10.5h). Colombo's Bandaranaike Airport is a well-connected hub.",
    fullDescription:
      "Strategically positioned at the crossroads of maritime and air routes, Sri Lanka connects seamlessly to the entire globe. Colombo's Bandaranaike International Airport (CMB) welcomes non-stop flights from Europe, the Middle East, Southeast Asia, Australia, and India, with swift express highway transit across the island.",
    propertyDetails:
      "Our concierge provides VIP tarmac greeting, expedited customs & baggage assistance, and immediate executive chauffeur transfer directly to Ominiyet Villa.",
    locationName: "Bandaranaike International Airport (CMB) / Colombo",
    latitude: 7.1808,
    longitude: 79.8841,
    imageUrl:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80",
    galleryImages:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80,https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=1200&q=80",
    bestTimeToVisit: "All Year Round",
  },
];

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

  // Fetch dynamic items from backend API
  useEffect(() => {
    async function loadWhyReasons() {
      try {
        const res = await fetch("http://localhost:8082/api/v1/public/why-sri-lanka", {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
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
            galleryImages: d.galleryImages,
            bestTimeToVisit: d.bestTimeToVisit,
            displayOrder: d.displayOrder,
          }));
          setItems(mapped);
        }
      } catch {
        // Graceful fallback to default curated reasons
      }
    }
    loadWhyReasons();
  }, []);

  const openModal = (item: WhyReasonItem) => {
    setSelectedItem(item);
    setActiveImageIndex(0);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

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
            and exclusive Ominiyet Villa experiences.
          </p>
        </div>

        {/* 6 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              onClick={() => openModal(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  openModal(item);
                }
              }}
              className="bg-[#F6F3EC] border border-[#E9E3D5] rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-[#1A7A6E]/50 group cursor-pointer text-left select-none relative overflow-hidden"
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
            </div>
          ))}
        </div>
      </div>

      {/* ── RICH POPUP MODAL WITH SRI LANKA MAP, GALLERY & PROPERTY DETAILS ── */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl border border-gray-100 my-auto animate-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Hero Banner */}
            <div className="relative h-64 sm:h-72 w-full bg-[#1A1A2E] shrink-0 overflow-hidden">
              {galleryList.length > 0 ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={galleryList[activeImageIndex] || galleryList[0]}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#1A7A6E] to-[#1A1A2E]" />
              )}

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer hover:rotate-90 duration-200"
                aria-label="Close modal"
              >
                ✕
              </button>

              {/* Floating Content Over Hero */}
              <div className="absolute bottom-4 left-4 sm:left-8 right-4 sm:right-8 text-white">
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
            </div>

            {/* Thumbnail Row if Multiple Images */}
            {galleryList.length > 1 && (
              <div className="px-4 sm:px-8 py-2.5 bg-[#FAF8F5] border-b border-gray-200 flex items-center gap-2 overflow-x-auto shrink-0">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">
                  Photos:
                </span>
                {galleryList.map((img, idx) => (
                  <button
                    key={img + idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? "border-[#FF6500] scale-105 shadow-md"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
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

                  {/* Ominiyet Villa Connection / Property Highlights */}
                  {selectedItem.propertyDetails && (
                    <div className="bg-gradient-to-br from-[#FAF8F5] to-[#F3EDE2] border border-[#E2D8C3] rounded-2xl p-5 relative overflow-hidden shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">🏡</span>
                        <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#FF6500]">
                          The Ominiyet Villa Touch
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
                    `Hello Ominiyet Villa, I would like to inquire about visiting ${selectedItem.title} (${selectedItem.locationName || "Sri Lanka"}) during my stay.`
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
          </div>
        </div>
      )}
    </section>
  );
}
