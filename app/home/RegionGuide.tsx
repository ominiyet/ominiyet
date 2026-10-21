"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Landmark,
  Trees,
  Palmtree,
  Compass,
  Waves,
  Castle,
  Building2,
  Clock,
  Ticket,
  Sun,
  Navigation,
  ExternalLink,
  X,
  MapPin,
  ChevronRight,
  Info,
  Sparkles,
} from "lucide-react";
import { sriLankaDistricts, sriLankaViewBox } from "./sriLankaDistricts";

// Types
export interface DestinationItem {
  name: string;
  category: string;
  image: string;
  hours: string;
  fee: string;
  duration: string;
  bestTime: string;
  dressCode?: string;
  description: string;
  highlights: string[];
  lat: number;
  lng: number;
}

export interface RegionInfo {
  id: string;
  name: string;
  province: string;
  subtitle: string;
  days: string;
  icon: typeof Landmark;
  associatedDistrictIds: string[];
  pinPoint: { x: number; y: number; label: string };
  overview: string;
  tags: string[];
  destinations: DestinationItem[];
}

const regionsData: RegionInfo[] = [];

const ICON_MAP: Record<string, React.ElementType> = {
  Building2: Building2,
  Landmark: Landmark,
  Trees: Trees,
  Palmtree: Palmtree,
  Compass: Compass,
  Waves: Waves,
  Castle: Castle,
  MapPin: MapPin,
};

export default function RegionGuide() {
  const [regions, setRegions] = useState<RegionInfo[]>(regionsData);
  const [selectedId, setSelectedId] = useState<string>("colombo");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeModalRegion, setActiveModalRegion] = useState<RegionInfo | null>(
    null
  );
  const [activeDestIndex, setActiveDestIndex] = useState<number>(0);
  const [showDirectionMap, setShowDirectionMap] = useState<boolean>(false);

  // Fetch dynamic region guides from Spring Boot API
  useEffect(() => {
    async function loadDynamicRegions() {
      try {
        const apiBase =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
        const res = await fetch(`${apiBase}/api/v1/public/region-guides`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: RegionInfo[] = json.data.map((item: any) => {
            const iconName = item.icon || "Landmark";
            const CardIcon = ICON_MAP[iconName] || Landmark;
            const dists =
              item.associatedDistrictList &&
              item.associatedDistrictList.length > 0
                ? item.associatedDistrictList
                : (item.associatedDistrictIds || "")
                    .split(",")
                    .map((s: string) => s.trim())
                    .filter(Boolean);
            const tagList =
              item.tagsList && item.tagsList.length > 0
                ? item.tagsList
                : (item.tags || "")
                    .split(",")
                    .map((s: string) => s.trim())
                    .filter(Boolean);

            let dests: DestinationItem[] = [];
            if (
              Array.isArray(item.destinations) &&
              item.destinations.length > 0
            ) {
              dests = item.destinations;
            } else if (item.destinationsJson) {
              try {
                dests = JSON.parse(item.destinationsJson);
              } catch {
                dests = [];
              }
            }

            return {
              id: item.slug || item.id,
              name: item.name,
              province: item.province,
              subtitle: item.subtitle,
              days: item.days,
              icon: CardIcon,
              associatedDistrictIds: dists,
              pinPoint: {
                x: item.pinX ?? 100,
                y: item.pinY ?? 400,
                label: item.pinLabel || item.name,
              },
              overview: item.overview || "",
              tags: tagList,
              destinations: dests,
            };
          });

          setRegions(mapped);
          if (mapped.length > 0) {
            setSelectedId(mapped[0].id);
          }
        }
      } catch (err) {
        console.warn(
          "Could not load dynamic region guides from API, using default fallback.",
          err
        );
      }
    }
    loadDynamicRegions();
  }, []);

  // Close modal
  const closeModal = () => {
    setActiveModalRegion(null);
    setShowDirectionMap(false);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!regions || regions.length === 0) {
    return (
      <section className="w-full bg-[#FAF8F5] py-14 sm:py-20 font-sans border-t border-stone-200/60">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
          <p className="text-sm font-medium text-[#5C6B7A]">No data available</p>
        </div>
      </section>
    );
  }

  // Active region is either hovered or selected
  const activeRegionId = hoveredId || selectedId;
  const currentRegion =
    regions.find((r) => r.id === activeRegionId) || regions[0];

  // Helper to find which region a district belongs to
  const getRegionForDistrict = (districtId: string): RegionInfo | undefined => {
    return regions.find((r) => r.associatedDistrictIds.includes(districtId));
  };

  // Open modal
  const openRegionModal = (region: RegionInfo) => {
    setSelectedId(region.id);
    setActiveModalRegion(region);
    setActiveDestIndex(0);
    setShowDirectionMap(false);
  };

  const currentDest =
    activeModalRegion?.destinations[activeDestIndex] ||
    activeModalRegion?.destinations[0];

  return (
    <section className="w-full bg-[#FAF8F5] py-14 sm:py-20 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
            REGION GUIDE &amp; INTERACTIVE MAP
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#1A1A2E] tracking-tight">
            Where to Go &amp; How Long
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-3xl">
            Sri Lanka is compact but incredibly diverse. Hover over any region on the left to highlight its area on the map, or click to explore top attractions and live Google Maps directions!
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Region Selector List with Hover Sync */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {regions.map((region) => {
              const isSelected = region.id === selectedId;
              const isHovered = region.id === hoveredId;
              const CardIcon = region.icon;

              return (
                <div
                  key={region.id}
                  onMouseEnter={() => setHoveredId(region.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => openRegionModal(region)}
                  className={`group rounded-xl p-3.5 sm:p-4 flex items-center justify-between transition-all duration-300 cursor-pointer select-none ${
                    isHovered || isSelected
                      ? "bg-white border-2 border-[#FF6500] shadow-lg ring-2 ring-[#FF6500]/20 translate-x-1.5"
                      : "bg-white border border-stone-200/80 hover:border-[#FF6500]/60 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isHovered || isSelected
                          ? "bg-[#FF6500] text-white shadow-md shadow-orange-500/30"
                          : "bg-stone-100 text-stone-600 group-hover:bg-[#FF6500]/15 group-hover:text-[#FF6500]"
                      }`}
                    >
                      <CardIcon className="w-5 h-5" />
                    </div>

                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <h3
                          className={`text-sm sm:text-[15px] font-bold leading-tight truncate transition-colors ${
                            isHovered || isSelected
                              ? "text-[#FF6500]"
                              : "text-[#1A1A2E] group-hover:text-[#FF6500]"
                          }`}
                        >
                          {region.name}
                        </h3>
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5 truncate">
                        {region.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Action & Days Badge */}
                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-md transition-colors ${
                        isHovered || isSelected
                          ? "text-[#FF6500] bg-orange-50 font-bold border border-[#FF6500]/20"
                          : "text-stone-500 bg-stone-50"
                      }`}
                    >
                      {region.days}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        isHovered || isSelected
                          ? "bg-[#FF6500] text-white"
                          : "bg-stone-100 group-hover:bg-[#FF6500] group-hover:text-white text-stone-500"
                      }`}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Real Sri Lanka SVG Map with Live Highlighting */}
          <div className="lg:col-span-7 bg-[#1A1A2E] rounded-2xl sm:rounded-3xl p-5 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[560px] sm:min-h-[640px] border border-[#2b2b48] shadow-2xl">
            {/* Map Top Bar Instruction */}
            <div className="flex items-center justify-between z-10 mb-4 bg-[#111122]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 text-xs text-white/80">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500] animate-pulse" />
                <span>
                  <strong>Interactive Sri Lanka Map</strong> — Hover a region on left to highlight area
                </span>
              </span>
              <button
                type="button"
                onClick={() => openRegionModal(currentRegion)}
                className="font-bold text-[#FF6500] hover:underline flex items-center gap-1 shrink-0"
              >
                <span>View {currentRegion.name.split(" ")[0]} Places</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            {/* REAL SRI LANKA MAP (Accurate 25 Administrative Districts) */}
            <div className="relative flex-1 w-full flex items-center justify-center min-h-[380px] sm:min-h-[440px] py-2">
              {/* Compass Rose */}
              <div className="absolute top-2 right-4 text-center select-none pointer-events-none opacity-40">
                <span className="text-[11px] font-bold text-white tracking-widest block">▲ N</span>
                <span className="text-[9px] text-white/70">SRI LANKA</span>
              </div>

              {/* Watermark Ocean Name */}
              <div className="absolute bottom-4 left-4 select-none pointer-events-none opacity-25">
                <span className="text-xs font-semibold text-white tracking-widest uppercase">
                  Indian Ocean
                </span>
              </div>

              {/* SVG Map of Sri Lanka */}
              <svg
                viewBox={sriLankaViewBox}
                className="w-full max-w-[340px] sm:max-w-[400px] h-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.5)] select-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Subtle Ocean contour glow */}
                  <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="6"
                      floodColor="#FF6500"
                      floodOpacity="0.6"
                    />
                  </filter>
                  <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow
                      dx="0"
                      dy="0"
                      stdDeviation="8"
                      floodColor="#FF6500"
                      floodOpacity="0.8"
                    />
                  </filter>
                </defs>

                {/* Render All 25 Districts */}
                {sriLankaDistricts.map((district) => {
                  const regionForThisDistrict = getRegionForDistrict(district.id);
                  const isHighlighted =
                    regionForThisDistrict &&
                    regionForThisDistrict.id === activeRegionId;

                  return (
                    <path
                      key={district.id}
                      d={district.path}
                      id={district.id}
                      className="transition-all duration-300 cursor-pointer"
                      style={{
                        fill: isHighlighted
                          ? "#FF6500"
                          : "#23263E",
                        stroke: isHighlighted
                          ? "#FFFFFF"
                          : "#3D4366",
                        strokeWidth: isHighlighted ? 2 : 1,
                        filter: isHighlighted ? "url(#glowEffect)" : "none",
                        opacity: isHighlighted ? 1 : 0.82,
                      }}
                      onMouseEnter={() => {
                        if (regionForThisDistrict) {
                          setHoveredId(regionForThisDistrict.id);
                        }
                      }}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        if (regionForThisDistrict) {
                          openRegionModal(regionForThisDistrict);
                        }
                      }}
                    >
                      <title>{`${district.name} District - Click to view attractions`}</title>
                    </path>
                  );
                })}

                {/* Interactive Pulse Pin for Currently Active / Hovered Region */}
                {currentRegion && (
                  <g
                    transform={`translate(${currentRegion.pinPoint.x}, ${currentRegion.pinPoint.y})`}
                    className="pointer-events-none transition-transform duration-500"
                  >
                    {/* Animated Pulse Ring */}
                    <circle
                      r="14"
                      fill="#FF6500"
                      opacity="0.35"
                      className="animate-ping"
                    />
                    {/* Inner glowing circle */}
                    <circle
                      r="7"
                      fill="#FF6500"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    {/* Label Pill */}
                    <rect
                      x="12"
                      y="-12"
                      width={currentRegion.pinPoint.label.length * 7.5 + 16}
                      height="24"
                      rx="12"
                      fill="#111122"
                      stroke="#FF6500"
                      strokeWidth="1.2"
                      filter="drop-shadow(0 2px 6px rgba(0,0,0,0.5))"
                    />
                    <text
                      x="20"
                      y="4"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {currentRegion.pinPoint.label}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Bottom Quick Card Overview */}
            <div className="mt-4 bg-[#111122]/90 backdrop-blur-md rounded-xl p-4 sm:p-5 border border-white/10 shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-[#FF6500]" />
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {currentRegion.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-white/50 bg-white/10 px-2 py-0.5 rounded">
                      {currentRegion.province}
                    </span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed line-clamp-2 mt-1">
                    {currentRegion.overview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openRegionModal(currentRegion)}
                  className="shrink-0 bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-all shadow-md shadow-orange-500/25 active:scale-95 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore Places</span>
                </button>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/10">
                {currentRegion.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] sm:text-[11px] font-bold bg-[#FF6500]/15 text-[#FF6500] border border-[#FF6500]/30 px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP MODAL WITH DESTINATION TABS & DIRECTIONS WITH FRAMER MOTION */}
      <AnimatePresence>
        {activeModalRegion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-stone-200 max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="bg-[#1A1A2E] text-white p-5 sm:p-6 flex items-start justify-between border-b border-white/10 shrink-0">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider">
                      {activeModalRegion.province}
                    </span>
                    <span className="text-white/40 text-xs">·</span>
                    <span className="text-xs text-white/70">
                      Recommended: {activeModalRegion.days}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {activeModalRegion.name}
                  </h3>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors active:scale-95 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Destination Tabs Bar */}
              <div className="bg-stone-100 border-b border-stone-200 px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-thin">
                {activeModalRegion.destinations.map((dest, idx) => {
                  const isActive = idx === activeDestIndex;
                  return (
                    <button
                      key={dest.name}
                      type="button"
                      onClick={() => {
                        setActiveDestIndex(idx);
                        setShowDirectionMap(false);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-2 shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-[#FF6500] text-white shadow-md shadow-orange-500/25"
                          : "bg-white text-stone-700 hover:bg-white/90 border border-stone-200/80"
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 ${
                          isActive ? "text-white" : "text-[#1A7A6E]"
                        }`}
                      />
                      <span>{dest.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Modal Body: Active Destination Details */}
              {currentDest && (
                <div className="p-5 sm:p-7 overflow-y-auto flex-1">
                  {/* Image Banner & Category */}
                  <div className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden bg-slate-900 mb-6 shadow-md">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                      style={{ backgroundImage: `url(${currentDest.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="inline-block text-[11px] font-bold bg-[#1A7A6E] text-white px-2.5 py-0.5 rounded-md mb-1.5 shadow">
                        {currentDest.category}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {currentDest.name}
                      </h4>
                    </div>
                  </div>

                  {/* 4 Tourist Quick Facts */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {/* Hours */}
                    <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                      <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Opening Hours
                      </span>
                      <span className="text-xs font-semibold text-stone-800 mt-1">
                        {currentDest.hours}
                      </span>
                    </div>

                    {/* Fee */}
                    <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                      <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                        <Ticket className="w-3.5 h-3.5" /> Entrance Fee
                      </span>
                      <span className="text-xs font-semibold text-stone-800 mt-1">
                        {currentDest.fee}
                      </span>
                    </div>

                    {/* Duration */}
                    <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                      <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Ideal Duration
                      </span>
                      <span className="text-xs font-semibold text-stone-800 mt-1">
                        {currentDest.duration}
                      </span>
                    </div>

                    {/* Best Time */}
                    <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3 flex flex-col justify-between">
                      <span className="text-[11px] font-bold text-[#1A7A6E] flex items-center gap-1">
                        <Sun className="w-3.5 h-3.5" /> Best Time
                      </span>
                      <span className="text-xs font-semibold text-stone-800 mt-1">
                        {currentDest.bestTime}
                      </span>
                    </div>
                  </div>

                  {/* Description & Dress Code */}
                  <div className="mb-6">
                    <h5 className="text-sm font-bold text-[#1A1A2E] mb-2">
                      About this Attraction
                    </h5>
                    <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                      {currentDest.description}
                    </p>

                    {currentDest.dressCode && (
                      <div className="mt-3 bg-amber-50 border border-amber-200/80 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-900">
                        <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>Dress Code / Visitor Advice:</strong>{" "}
                          {currentDest.dressCode}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Highlights List */}
                  <div className="mb-6">
                    <h5 className="text-sm font-bold text-[#1A1A2E] mb-2.5">
                      Key Highlights You Shouldn&apos;t Miss
                    </h5>
                    <ul className="space-y-2">
                      {currentDest.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-[13px] text-stone-700 flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6500] shrink-0 mt-2" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* DIRECTIONS & GOOGLE MAP SECTION */}
                  <div className="pt-5 border-t border-stone-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h5 className="text-sm sm:text-base font-bold text-[#1A1A2E] flex items-center gap-2">
                          <Navigation className="w-4 h-4 text-[#FF6500]" />
                          <span>Location &amp; Directions</span>
                        </h5>
                        <p className="text-xs text-stone-500 mt-0.5">
                          Coordinates: {currentDest.lat.toFixed(4)}° N, {currentDest.lng.toFixed(4)}° E
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
                        {/* Toggle Embedded Map */}
                        <button
                          type="button"
                          onClick={() => setShowDirectionMap(!showDirectionMap)}
                          className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold border border-stone-300 hover:border-stone-400 text-stone-700 bg-white transition-colors text-center cursor-pointer"
                        >
                          {showDirectionMap ? "Hide Preview Map" : "Preview Map View"}
                        </button>

                        {/* Direct Google Maps Navigation Button */}
                        <motion.a
                          whileTap={{ scale: 0.97 }}
                          whileHover={{ scale: 1.02 }}
                          href={`https://www.google.com/maps/dir/?api=1&destination=${currentDest.lat},${currentDest.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#FF6500] hover:bg-[#E05500] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-orange-500/25 active:scale-95 text-center cursor-pointer"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </motion.a>
                      </div>
                    </div>

                    {/* Embedded Google Maps View (Free Embed, no API key needed) */}
                    {showDirectionMap && (
                      <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-stone-200 shadow-inner mt-3 animate-fadeIn">
                        <iframe
                          title={currentDest.name}
                          width="100%"
                          height="100%"
                          frameBorder="0"
                          scrolling="no"
                          marginHeight={0}
                          marginWidth={0}
                          src={`https://maps.google.com/maps?q=${currentDest.lat},${currentDest.lng}&z=15&output=embed`}
                          className="w-full h-full"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
