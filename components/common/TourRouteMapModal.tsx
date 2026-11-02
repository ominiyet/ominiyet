"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  X,
  MapPin,
  Clock,
  Compass,
  Navigation,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Maximize2,
  Minimize2,
} from "lucide-react";
import type { Map as LeafletMap } from "leaflet";
import { PackageItem } from "@/lib/packageData";

interface TourRouteMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: PackageItem | null;
}

export interface RouteStop {
  order: number;
  key: string;
  name: string;
  lat: number;
  lng: number;
  notes?: string;
}

// Comprehensive coordinate database for Sri Lankan tourist circuits & cities
const SRI_LANKA_DESTINATIONS: Record<string, { lat: number; lng: number; label: string }> = {
  airport: { lat: 7.1808, lng: 79.8841, label: "Bandaranaike Int. Airport (CMB)" },
  cmb: { lat: 7.1808, lng: 79.8841, label: "Bandaranaike Int. Airport (CMB)" },
  katunayake: { lat: 7.1808, lng: 79.8841, label: "Katunayake Airport Area" },
  colombo: { lat: 6.9271, lng: 79.8612, label: "Colombo Commercial Capital" },
  negombo: { lat: 7.2008, lng: 79.8736, label: "Negombo Coastal Town" },
  sigiriya: { lat: 7.957, lng: 80.7603, label: "Sigiriya Lion Rock Fortress" },
  dambulla: { lat: 7.8731, lng: 80.6517, label: "Dambulla Royal Cave Temple" },
  polonnaruwa: { lat: 7.9403, lng: 81.0188, label: "Polonnaruwa Ancient Kingdom" },
  anuradhapura: { lat: 8.3114, lng: 80.4037, label: "Anuradhapura Sacred Heritage" },
  kandy: { lat: 7.2906, lng: 80.6337, label: "Kandy Temple of the Tooth Relic" },
  nuwaraeliya: { lat: 6.9497, lng: 80.7891, label: "Nuwara Eliya (Little England)" },
  nanuoya: { lat: 6.9388, lng: 80.7388, label: "Nanu Oya Scenic Tea Railway" },
  ella: { lat: 6.8667, lng: 81.0466, label: "Ella & Nine Arches Bridge" },
  yala: { lat: 6.3703, lng: 81.5176, label: "Yala National Park Leopard Safari" },
  udawalawe: { lat: 6.4746, lng: 80.8987, label: "Udawalawe Elephant Sanctuary" },
  mirissa: { lat: 5.9496, lng: 80.455, label: "Mirissa Bay & Whale Watching" },
  weligama: { lat: 5.9733, lng: 80.4287, label: "Weligama Surf Bay" },
  unawatuna: { lat: 6.0118, lng: 80.2494, label: "Unawatuna Bay & Ominiyet Villa" },
  galle: { lat: 6.0535, lng: 80.221, label: "Galle Dutch Fort UNESCO Site" },
  bentota: { lat: 6.4256, lng: 79.9997, label: "Bentota Golden Beach & Water Sports" },
  trincomalee: { lat: 8.5874, lng: 81.2152, label: "Trincomalee & Pigeon Island" },
  belihuloya: { lat: 6.7088, lng: 80.7725, label: "Belihuloya Mountain Wilderness" },
  hikkaduwa: { lat: 6.1395, lng: 80.1063, label: "Hikkaduwa Coral Reef & Turtles" },
  tangalle: { lat: 6.0244, lng: 80.7941, label: "Tangalle Southern Coast" },
  matara: { lat: 5.9549, lng: 80.555, label: "Matara Coastal City" },
  minneriya: { lat: 8.0326, lng: 80.9022, label: "Minneriya Elephant Gathering" },
  wilpattu: { lat: 8.4485, lng: 80.0163, label: "Wilpattu Safari National Park" },
  jaffna: { lat: 9.6615, lng: 80.0255, label: "Jaffna Northern Peninsula" },
  pasikuda: { lat: 7.9238, lng: 81.5628, label: "Pasikuda Calm Turquoise Bay" },
  arugambay: { lat: 6.8416, lng: 81.8344, label: "Arugam Bay World Surfing Point" },
  sinharaja: { lat: 6.4167, lng: 80.4167, label: "Sinharaja Rainforest Reserve" },
  kitulgala: { lat: 6.9897, lng: 80.4168, label: "Kitulgala White Water Rafting" },
  pinnawala: { lat: 7.3014, lng: 80.3869, label: "Pinnawala Elephant Sanctuary" },
};

function normalizePlace(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Parses route text string (e.g. "Airport → Sigiriya → Polonnaruwa → Kandy → Colombo / Airport")
 * into geolocated waypoints with exact latitude and longitude.
 */
export function parseTourRouteWaypoints(pkg?: PackageItem | null): RouteStop[] {
  if (!pkg) return [];

  const rawRoute = (pkg.route || pkg.locationName || "").trim();
  if (!rawRoute) {
    // Check if title matches any known Sri Lanka destination
    const normTitle = normalizePlace(pkg.title || "");
    for (const key of Object.keys(SRI_LANKA_DESTINATIONS)) {
      if (normTitle.includes(key)) {
        const dest = SRI_LANKA_DESTINATIONS[key];
        return [
          {
            order: 1,
            key: "pickup",
            name: "Ominiyet Villa Unawatuna / Airport",
            lat: 6.0118,
            lng: 80.2494,
            notes: "Chauffeur Pick-up Point",
          },
          {
            order: 2,
            key: key,
            name: dest.label,
            lat: dest.lat,
            lng: dest.lng,
            notes: pkg.title,
          },
          {
            order: 3,
            key: "dropoff",
            name: "Return Drop-off (Ominiyet Villa / Hotel)",
            lat: 6.0118,
            lng: 80.2494,
            notes: "Comfortable Return Journey",
          },
        ];
      }
    }

    // Fallback: If package only has latitude/longitude
    if (pkg.latitude && pkg.longitude) {
      return [
        {
          order: 1,
          key: "origin",
          name: "Ominiyet Villa Unawatuna / Airport",
          lat: 6.0118,
          lng: 80.2494,
          notes: "Chauffeur Pick-up Point",
        },
        {
          order: 2,
          key: "destination",
          name: pkg.title,
          lat: pkg.latitude,
          lng: pkg.longitude,
          notes: "Primary Tour Destination",
        },
      ];
    }
    return [];
  }

  // Split by arrows, bullets, slashes, or dashes
  const rawSegments = rawRoute
    .split(/[→➔•\-,/]|(?:-->)|(?:\s+to\s+)/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 1 && !/^(hotel pickup|hotel|private)$/i.test(s));

  const stops: RouteStop[] = [];
  const seenCoords = new Set<string>();

  rawSegments.forEach((segment) => {
    const cleanSegment = segment
      .replace(/\(.*?\)/g, "")
      .replace(/safari|fortress|temple|beach|rock|national park|ocean adventure/gi, "")
      .trim();

    const norm = normalizePlace(cleanSegment);

    // Find best match in destination table
    let matchedKey: string | null = null;
    for (const key of Object.keys(SRI_LANKA_DESTINATIONS)) {
      if (norm.includes(key) || key.includes(norm)) {
        matchedKey = key;
        break;
      }
    }

    if (matchedKey) {
      const dest = SRI_LANKA_DESTINATIONS[matchedKey];
      const coordKey = `${dest.lat.toFixed(3)},${dest.lng.toFixed(3)}`;
      // Avoid duplicate consecutive identical waypoints
      if (!seenCoords.has(coordKey) || stops.length === 0 || stops[stops.length - 1].name !== dest.label) {
        seenCoords.add(coordKey);
        stops.push({
          order: stops.length + 1,
          key: matchedKey,
          name: dest.label,
          lat: dest.lat,
          lng: dest.lng,
          notes: segment,
        });
      }
    }
  });

  // If no stops matched from route text, attempt fallback to title
  if (stops.length === 0) {
    const normTitle = normalizePlace(pkg.title || "");
    for (const key of Object.keys(SRI_LANKA_DESTINATIONS)) {
      if (normTitle.includes(key)) {
        const dest = SRI_LANKA_DESTINATIONS[key];
        return [
          {
            order: 1,
            key: "pickup",
            name: "Ominiyet Villa Unawatuna / Airport",
            lat: 6.0118,
            lng: 80.2494,
            notes: "Chauffeur Pick-up Point",
          },
          {
            order: 2,
            key: key,
            name: dest.label,
            lat: dest.lat,
            lng: dest.lng,
            notes: pkg.title,
          },
          {
            order: 3,
            key: "dropoff",
            name: "Return Drop-off (Ominiyet Villa / Hotel)",
            lat: 6.0118,
            lng: 80.2494,
            notes: "Comfortable Return Journey",
          },
        ];
      }
    }
  }

  // If single destination (e.g. Mirissa), connect from Pickup to Mirissa and return
  if (stops.length === 1) {
    const mainStop = stops[0];
    return [
      {
        order: 1,
        key: "pickup",
        name: "Ominiyet Villa / Hotel Pickup (Galle - Unawatuna)",
        lat: 6.0118,
        lng: 80.2494,
        notes: "Chauffeur Pick-up & Scenic Coastal Drive",
      },
      {
        order: 2,
        key: mainStop.key,
        name: mainStop.name,
        lat: mainStop.lat,
        lng: mainStop.lng,
        notes: "Excursion & Experience Highlights",
      },
      {
        order: 3,
        key: "dropoff",
        name: "Return Drop-off (Ominiyet Villa / Hotel)",
        lat: 6.0118,
        lng: 80.2494,
        notes: "Comfortable Return Journey",
      },
    ];
  }

  // If multiple stops, ensure numbering is sequential 1..N
  return stops.map((s, idx) => ({ ...s, order: idx + 1 }));
}

export default function TourRouteMapModal({ isOpen, onClose, pkg }: TourRouteMapModalProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const [selectedStopIndex, setSelectedStopIndex] = useState<number>(0);
  const [isMaximized, setIsMaximized] = useState(false);

  const waypoints = useMemo(() => parseTourRouteWaypoints(pkg), [pkg]);

  // Handle ESC key to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Initialize interactive Leaflet map when modal opens
  useEffect(() => {
    if (!isOpen || !mapContainerRef.current) return;

    let isCancelled = false;

    async function initMap() {
      try {
        const L = (await import("leaflet")).default;

        if (isCancelled || !mapContainerRef.current) return;

        // Cleanup any previous instance
        if (mapInstanceRef.current) {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        }
        if (mapContainerRef.current && (mapContainerRef.current as HTMLElement & { _leaflet_id?: number | null })._leaflet_id) {
          (mapContainerRef.current as HTMLElement & { _leaflet_id?: number | null })._leaflet_id = null;
        }

        // Default Sri Lanka Center
        const initialCenter: [number, number] = waypoints.length > 0 ? [waypoints[0].lat, waypoints[0].lng] : [7.8731, 80.7718];
        const initialZoom = waypoints.length > 1 ? 8 : 10;

        const map = L.map(mapContainerRef.current, {
          center: initialCenter,
          zoom: initialZoom,
          zoomControl: false,
          attributionControl: false,
        });

        mapInstanceRef.current = map;

        // Add Zoom Control to bottom-right
        L.control
          .zoom({
            position: "bottomright",
          })
          .addTo(map);

        // Add OpenStreetMap Free Tile Layer
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        if (waypoints.length > 0) {
          const latLngs: [number, number][] = waypoints.map((w) => [w.lat, w.lng]);

          // Draw Glowing Ambient Background Polyline
          L.polyline(latLngs, {
            color: "#FF6500",
            weight: 7,
            opacity: 0.35,
            lineCap: "round",
            lineJoin: "round",
          }).addTo(map);

          // Draw Primary Crisp Circuit Polyline
          L.polyline(latLngs, {
            color: "#FF6500",
            weight: 3.5,
            opacity: 0.95,
            dashArray: "8, 6",
            lineCap: "round",
            lineJoin: "round",
          }).addTo(map);

          // Add Custom Markers for each stop
          waypoints.forEach((stop, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === waypoints.length - 1;

            const markerHtml = `
              <div class="relative flex items-center justify-center cursor-pointer group">
                <div class="w-8 h-8 rounded-full ${
                  isFirst
                    ? "bg-[#1A7A6E] text-white ring-4 ring-[#1A7A6E]/30"
                    : isLast
                    ? "bg-[#FF6500] text-white ring-4 ring-[#FF6500]/30"
                    : "bg-[#1A1A2E] text-white ring-2 ring-white shadow-md"
                } flex items-center justify-center font-black text-xs transition-transform duration-200 group-hover:scale-125">
                  ${stop.order}
                </div>
                ${
                  isFirst
                    ? `<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>`
                    : ""
                }
              </div>
            `;

            const customIcon = L.divIcon({
              className: "custom-tour-route-marker",
              html: markerHtml,
              iconSize: [32, 32],
              iconAnchor: [16, 16],
              popupAnchor: [0, -18],
            });

            const marker = L.marker([stop.lat, stop.lng], { icon: customIcon }).addTo(map);

            const popupContent = `
              <div class="p-2 min-w-[180px] font-sans">
                <div class="flex items-center gap-1.5 mb-1">
                  <span class="w-5 h-5 rounded-full bg-[#1A7A6E] text-white flex items-center justify-center text-[10px] font-bold">
                    ${stop.order}
                  </span>
                  <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    ${isFirst ? "Starting Point" : isLast ? "Final Stop" : `Circuit Stop ${stop.order}`}
                  </span>
                </div>
                <h4 class="font-extrabold text-xs text-[#1A1A2E] leading-tight mb-1">
                  ${stop.name}
                </h4>
                ${
                  stop.notes && stop.notes !== stop.name
                    ? `<p class="text-[11px] text-gray-500">${stop.notes}</p>`
                    : ""
                }
              </div>
            `;

            marker.bindPopup(popupContent, { closeButton: false });
          });

          // Automatically fit the entire circuit inside the viewport
          const bounds = L.latLngBounds(latLngs);
          map.fitBounds(bounds, {
            padding: [45, 45],
            maxZoom: 13,
          });
        }

        // Force Leaflet to recalculate size after CSS animation settles
        setTimeout(() => {
          if (!isCancelled && mapInstanceRef.current) {
            mapInstanceRef.current.invalidateSize();
          }
        }, 350);
      } catch (err) {
        console.error("Leaflet map initialization error:", err);
      }
    }

    initMap();

    return () => {
      isCancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isOpen, waypoints]);

  // Pan to stop when clicked in the stop chips
  const handleSelectStop = (index: number) => {
    setSelectedStopIndex(index);
    const stop = waypoints[index];
    if (stop && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([stop.lat, stop.lng], 12, {
        duration: 1.2,
      });
    }
  };

  if (!isOpen || !pkg) return null;

  const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(
    `Hi Ominiyet Tours, I am interested in booking "${pkg.title}" with circuit: ${pkg.route || pkg.locationName || ""}.`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-stone-200 transition-all duration-300 w-full ${
          isMaximized
            ? "fixed inset-2 sm:inset-4 md:inset-6 max-w-none max-h-none h-[calc(100vh-2rem)]"
            : "max-w-4xl max-h-[92vh] h-[780px]"
        }`}
      >
        {/* ── Modal Header ── */}
        <div className="px-5 py-4 bg-[#FAF8F5] border-b border-[#EFECE6] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0 pr-4">
            <div className="w-10 h-10 rounded-2xl bg-[#1A7A6E]/10 border border-[#1A7A6E]/20 flex items-center justify-center text-[#1A7A6E] shrink-0">
              <Compass className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-[#1A7A6E] border border-teal-200/60">
                  Interactive Route Map
                </span>
                {pkg.days && (
                  <span className="text-[10px] font-semibold text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-500" />
                    <span>{pkg.days}</span>
                  </span>
                )}
              </div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#1A1A2E] truncate">
                {pkg.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsMaximized(!isMaximized);
                setTimeout(() => mapInstanceRef.current?.invalidateSize(), 200);
              }}
              title={isMaximized ? "Restore view" : "Maximize view"}
              className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors cursor-pointer hidden sm:flex"
            >
              {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close route map"
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-200/70 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── Route Waypoints Summary Bar ── */}
        <div className="bg-white border-b border-gray-100 px-4 py-2.5 overflow-x-auto scrollbar-hide shrink-0 flex items-center gap-2 text-xs">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Navigation className="w-3 h-3 text-[#FF6500]" />
            Circuit:
          </span>

          <div className="flex items-center gap-1.5 whitespace-nowrap">
            {waypoints.map((stop, idx) => (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  onClick={() => handleSelectStop(idx)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedStopIndex === idx
                      ? "bg-[#1A7A6E] text-white shadow-xs"
                      : "bg-[#F4F1EA] text-[#2D3748] hover:bg-[#EAE4D8]"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      selectedStopIndex === idx ? "bg-white text-[#1A7A6E]" : "bg-white/80 text-gray-700"
                    }`}
                  >
                    {stop.order}
                  </span>
                  <span>{stop.name.split(" ")[0]}</span>
                </button>
                {idx < waypoints.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-gray-300 shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── Real Map Leaflet Container ── */}
        <div className="relative flex-1 w-full h-full bg-[#E5E3DF] overflow-hidden">
          <div ref={mapContainerRef} className="w-full h-full z-0" />

          {/* Floating Map Legend (Bottom-Left) */}
          <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-gray-100 text-[11px] space-y-1.5 hidden sm:block pointer-events-none select-none max-w-xs">
            <div className="font-bold text-[#1A1A2E] text-xs flex items-center gap-1.5 pb-1 border-b border-gray-100">
              <Compass className="w-3.5 h-3.5 text-[#1A7A6E]" />
              <span>Tour Circuit Overview</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <span className="w-3 h-3 rounded-full bg-[#1A7A6E] shrink-0" />
              <span>Starting Pick-up Location</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <span className="w-3 h-3 rounded-full bg-[#FF6500] shrink-0" />
              <span>Destination Stops & Circuit Path</span>
            </div>
            <div className="text-[10px] text-gray-400 pt-0.5">
              Powered by OpenStreetMap &bull; 100% Free Live Map API
            </div>
          </div>
        </div>

        {/* ── Modal Footer: Action Bar ── */}
        <div className="px-5 py-3.5 bg-[#FAF8F5] border-t border-[#EFECE6] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <ShieldCheck className="w-4 h-4 text-[#1A7A6E] shrink-0" />
            <span className="font-medium">
              Private chauffeur guide with VIP air-conditioned vehicle covers every stop.
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <a
              href={`/packages/${pkg.slug || pkg.id}`}
              className="px-4 py-2.5 rounded-full border border-stone-300 hover:bg-stone-100 text-[#1A1A2E] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#1A7A6E]" />
              <span>View Full Details</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF6500] to-[#E05300] hover:from-[#E05300] hover:to-[#C44600] active:scale-95 text-white text-xs font-bold shadow-md shadow-[#FF6500]/25 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
