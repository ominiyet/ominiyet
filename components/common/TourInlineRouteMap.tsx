"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Compass,
  Navigation,
  ExternalLink,
  ChevronRight,
  Maximize2,
  Clock,
} from "lucide-react";
import type { Map as LeafletMap } from "leaflet";
import { PackageItem } from "@/lib/packageData";
import {
  parseTourRouteWaypoints,
  RouteStop,
} from "@/components/common/TourRouteMapModal";

interface TourInlineRouteMapProps {
  pkg: PackageItem | null;
  onOpenModal?: () => void;
}

export default function TourInlineRouteMap({ pkg, onOpenModal }: TourInlineRouteMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const [selectedStopIndex, setSelectedStopIndex] = useState<number>(0);

  const waypoints: RouteStop[] = useMemo(() => parseTourRouteWaypoints(pkg), [pkg]);

  // Initialize interactive Leaflet map
  useEffect(() => {
    if (!mapContainerRef.current || !pkg) return;

    let isCancelled = false;

    async function initMap() {
      try {
        const L = (await import("leaflet")).default;

        if (isCancelled || !mapContainerRef.current) return;

        // Cleanup any previous Leaflet instance
        if (mapInstanceRef.current) {
          mapInstanceRef.current.remove();
          mapInstanceRef.current = null;
        }
        if (
          mapContainerRef.current &&
          (mapContainerRef.current as HTMLElement & { _leaflet_id?: number | null })._leaflet_id
        ) {
          (mapContainerRef.current as HTMLElement & { _leaflet_id?: number | null })._leaflet_id = null;
        }

        // Center on stops or Sri Lanka center
        const initialCenter: [number, number] =
          waypoints.length > 0 ? [waypoints[0].lat, waypoints[0].lng] : [7.8731, 80.7718];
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
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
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

          // Add Custom Markers for each stop (matching TourRouteMapModal)
          waypoints.forEach((stop, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === waypoints.length - 1;

            const markerHtml = `
              <div class="relative flex items-center justify-center cursor-pointer group">
                <div class="w-7 h-7 rounded-full ${
                  isFirst
                    ? "bg-[#1A7A6E] text-white ring-3 ring-[#1A7A6E]/30"
                    : isLast
                    ? "bg-[#FF6500] text-white ring-3 ring-[#FF6500]/30"
                    : "bg-[#1A1A2E] text-white ring-2 ring-white shadow-md"
                } flex items-center justify-center font-black text-xs transition-transform duration-200 group-hover:scale-125">
                  ${stop.order}
                </div>
                ${
                  isFirst
                    ? `<span class="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>`
                    : ""
                }
              </div>
            `;

            const customIcon = L.divIcon({
              className: "custom-tour-route-marker",
              html: markerHtml,
              iconSize: [28, 28],
              iconAnchor: [14, 14],
              popupAnchor: [0, -16],
            });

            const marker = L.marker([stop.lat, stop.lng], { icon: customIcon }).addTo(map);

            const popupContent = `
              <div class="p-2 min-w-[170px] font-sans">
                <div class="flex items-center gap-1.5 mb-1">
                  <span class="w-4 h-4 rounded-full bg-[#1A7A6E] text-white flex items-center justify-center text-[9px] font-bold">
                    ${stop.order}
                  </span>
                  <span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                    ${isFirst ? "Starting Point" : isLast ? "Final Stop" : `Circuit Stop ${stop.order}`}
                  </span>
                </div>
                <h4 class="font-extrabold text-xs text-[#1A1A2E] leading-tight mb-0.5">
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
            padding: [35, 35],
            maxZoom: 13,
          });
        }

        // Force Leaflet to recalculate size after mount
        setTimeout(() => {
          if (!isCancelled && mapInstanceRef.current) {
            mapInstanceRef.current.invalidateSize();
          }
        }, 300);
      } catch (err) {
        console.error("Leaflet map initialization error:", err);
      }
    }

    initMap();

    const handleResize = () => {
      mapInstanceRef.current?.invalidateSize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      isCancelled = true;
      window.removeEventListener("resize", handleResize);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [pkg, waypoints]);

  const handleSelectStop = (index: number) => {
    setSelectedStopIndex(index);
    const stop = waypoints[index];
    if (stop && mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([stop.lat, stop.lng], 12, {
        duration: 1.2,
      });
    }
  };

  // Build external Google Maps navigation link
  const googleMapsUrl = useMemo(() => {
    if (!pkg) return "#";
    if (waypoints.length === 0) {
      if (pkg.latitude && pkg.longitude) {
        return `https://www.google.com/maps/search/?api=1&query=${pkg.latitude},${pkg.longitude}`;
      }
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        pkg.locationName || pkg.title || "Sri Lanka"
      )}`;
    }
    if (waypoints.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${waypoints[0].lat},${waypoints[0].lng}`;
    }
    const origin = `${waypoints[0].lat},${waypoints[0].lng}`;
    const destination = `${waypoints[waypoints.length - 1].lat},${waypoints[waypoints.length - 1].lng}`;
    const middleStops = waypoints.slice(1, -1);
    const waypointsParam = middleStops.map((s) => `${s.lat},${s.lng}`).join("|");
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
      waypointsParam ? `&waypoints=${encodeURIComponent(waypointsParam)}` : ""
    }&travelmode=driving`;
  }, [waypoints, pkg]);

  if (!pkg) return null;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-[#E2DDD5] shadow-lg space-y-3 sm:space-y-3.5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-50 text-[#1A7A6E] border border-teal-200/60 flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#1A7A6E]" />
              Interactive Route Map
            </span>
            {pkg.days && (
              <span className="text-[10px] font-semibold text-gray-500 flex items-center gap-1">
                <Clock className="w-3 h-3 text-amber-500" />
                <span>{pkg.days}</span>
              </span>
            )}
          </div>
          <h3 className="text-sm sm:text-base font-extrabold text-[#1A1A2E] leading-snug truncate">
            {pkg.title}
          </h3>
        </div>

        {onOpenModal && (
          <button
            type="button"
            onClick={onOpenModal}
            title="Expand interactive route map"
            className="p-2 text-gray-500 hover:text-[#FF6500] hover:bg-orange-50/70 rounded-full transition-colors cursor-pointer shrink-0 border border-gray-100"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Circuit Waypoints Summary Bar */}
      {waypoints.length > 0 && (
        <div className="bg-[#FAF8F5] border border-[#EFECE6] rounded-xl px-3 py-2 overflow-x-auto scrollbar-hide flex items-center gap-1.5 text-xs">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Navigation className="w-3 h-3 text-[#FF6500]" />
            Circuit:
          </span>

          <div className="flex items-center gap-1 whitespace-nowrap">
            {waypoints.map((stop, idx) => (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  onClick={() => handleSelectStop(idx)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                    selectedStopIndex === idx
                      ? "bg-[#1A7A6E] text-white shadow-2xs"
                      : "bg-white text-[#2D3748] hover:bg-[#EAE4D8] border border-gray-200/60"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      selectedStopIndex === idx ? "bg-white text-[#1A7A6E]" : "bg-gray-100 text-gray-700"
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
      )}

      {/* Real Interactive Leaflet OpenStreetMap Container */}
      <div className="relative w-full h-64 sm:h-72 md:h-80 rounded-xl sm:rounded-2xl overflow-hidden border border-[#E2DDD5] bg-[#E5E3DF]">
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Floating Map Legend (Bottom-Left) */}
        <div className="absolute bottom-2.5 left-2.5 z-20 bg-white/95 backdrop-blur-md rounded-xl p-2.5 shadow-md border border-gray-100 text-[10px] space-y-1 hidden sm:block pointer-events-none select-none max-w-[210px]">
          <div className="font-bold text-[#1A1A2E] flex items-center gap-1 pb-0.5 border-b border-gray-100">
            <Compass className="w-3 h-3 text-[#1A7A6E]" />
            <span>Tour Circuit Overview</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A7A6E] shrink-0" />
            <span>Starting Pick-up Location</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6500] shrink-0" />
            <span>Destination Stops & Circuit Path</span>
          </div>
          <div className="text-[9px] text-gray-400 pt-0.5">
            Powered by OpenStreetMap &bull; 100% Free Live Map API
          </div>
        </div>

        {/* Floating Maximize Button in top-right of map */}
        {onOpenModal && (
          <button
            type="button"
            onClick={onOpenModal}
            title="Open full-screen route map"
            className="absolute top-2.5 right-2.5 z-20 bg-white/90 hover:bg-white text-gray-700 hover:text-[#FF6500] p-1.5 rounded-lg shadow-md border border-gray-200 transition-all cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Open in Google Maps */}
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        className="w-full py-2 px-3 sm:py-2.5 sm:px-4 rounded-xl border border-[#E2DDD5] hover:bg-gray-50 text-xs font-semibold text-[#1A1A2E] flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <span>Open Route in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5 text-[#5C6B7A]" />
      </a>
    </div>
  );
}
