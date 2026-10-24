"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Clock,
  Car,
  Ticket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Play,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Compass,
  ChevronRight,
  X,
  Share2,
} from "lucide-react";
import {
  DestinationItem,
  fetchDestinationById,
  fetchActiveDestinations,
  getYouTubeVideoId,
} from "@/lib/destinationData";
import {
  sriLankaDistricts,
  sriLankaViewBox,
} from "../../home/sriLankaDistricts";

interface PageProps {
  params: Promise<{ id?: string; slug?: string }>;
}

function coordsToSvgPoint(lat: number, lng: number): { x: number; y: number } {
  const minLat = 5.85;
  const maxLat = 9.88;
  const minLng = 79.6;
  const maxLng = 81.95;

  const xPercent = (lng - minLng) / (maxLng - minLng);
  const yPercent = 1 - (lat - minLat) / (maxLat - minLat);

  const svgWidth = 450;
  const svgHeight = 793;

  return {
    x: Math.round(Math.max(15, Math.min(svgWidth - 15, xPercent * svgWidth))),
    y: Math.round(Math.max(15, Math.min(svgHeight - 15, yPercent * svgHeight))),
  };
}

export default function DestinationDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const destinationId = resolvedParams.id || resolvedParams.slug || "";
  const [destination, setDestination] = useState<DestinationItem | null>(null);
  const [allDestinations, setAllDestinations] = useState<DestinationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!destinationId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const [dest, all] = await Promise.all([
        fetchDestinationById(destinationId),
        fetchActiveDestinations(),
      ]);
      setDestination(dest);
      setAllDestinations(all);
      setLoading(false);

      // If accessed via slug or name, replace browser URL with the canonical property ID
      if (dest && dest.id && destinationId !== dest.id && typeof window !== "undefined") {
        window.history.replaceState(null, "", `/destinations/${dest.id}`);
      }
    }
    loadData();
  }, [destinationId]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] flex flex-col items-center justify-center py-24 space-y-4">
        <div className="w-10 h-10 border-3 border-[#1A7A6E] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium text-gray-600">
          Loading Island Destination Guide...
        </p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] flex flex-col items-center justify-center py-24 px-4 text-center space-y-4">
        <Compass className="w-12 h-12 text-[#1A7A6E] opacity-60" />
        <h1 className="text-2xl font-bold text-[#1A1A2E]">Destination Not Found</h1>
        <p className="text-sm text-gray-600 max-w-md">
          The requested destination could not be located. Explore our other finest places in Sri Lanka.
        </p>
        <Link
          href="/destinations"
          className="px-5 py-2.5 rounded-full bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-semibold transition-colors"
        >
          View All Destinations
        </Link>
      </div>
    );
  }

  const videoId = getYouTubeVideoId(destination.youtubeVideoUrl);

  const galleryList: string[] = [
    ...(destination.imageUrl ? [destination.imageUrl] : []),
    ...(destination.galleryImages
      ? destination.galleryImages
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s && s !== destination.imageUrl)
      : []),
  ];

  const highlightsList: string[] = destination.highlights
    ? destination.highlights
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [
        "Panoramic viewpoints & photo stops",
        "Historical & archaeological wonders",
        "Authentic Ceylon tea & local refreshments",
        "Expert English-speaking chauffeur guide",
      ];

  const pinCoords =
    destination.latitude && destination.longitude
      ? coordsToSvgPoint(destination.latitude, destination.longitude)
      : coordsToSvgPoint(7.957, 80.7603);

  const whatsappMessage = encodeURIComponent(
    `Hello Ominiyet Villa! I am interested in planning a private day excursion to ${destination.name}. Could you please share tour options, availability, and vehicle details?`
  );

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#1A1A2E] font-sans pb-20">
      {/* ── Breadcrumb Bar ── */}
      <div className="bg-white border-b border-gray-100 py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-[#1A7A6E] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link href="/destinations" className="hover:text-[#1A7A6E] transition-colors">
              Destinations
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#1A1A2E] font-semibold">{destination.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[#1A1A2E] text-[11px] font-semibold transition-colors cursor-pointer"
            >
              <Share2 className="w-3 h-3" />
              <span>{copiedLink ? "Link Copied!" : "Share Guide"}</span>
            </button>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 text-[11px] text-[#1A7A6E] hover:underline"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>All Places</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section className="relative w-full min-h-[480px] sm:min-h-[560px] flex items-end overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-100"
          style={{ backgroundImage: `url(${destination.imageUrl})` }}
        />

        {/* Ambient Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-[#1A1A2E]/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 py-10 sm:py-16 text-white space-y-4">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-[#1A7A6E] text-white font-bold text-xs uppercase tracking-wider shadow-md">
              {destination.tag}
            </span>

            {destination.regionLabel && (
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white font-semibold text-xs border border-white/20 flex items-center gap-1 shadow-sm">
                <Compass className="w-3.5 h-3.5 text-white" />
                <span>{destination.regionLabel}</span>
              </span>
            )}

            {destination.badge && (
              <span className="px-3 py-1 rounded-full bg-[#FF6500] text-white font-bold text-xs shadow-md flex items-center gap-1">
                <span>{destination.badge.icon}</span>
                <span>{destination.badge.text}</span>
              </span>
            )}

            {destination.locationName && (
              <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-xs text-white text-xs font-medium border border-white/15 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#FF6500]" />
                <span>{destination.locationName}</span>
              </span>
            )}

            {videoId && (
              <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-xs font-semibold flex items-center gap-1.5 border border-white/20">
                <Play className="w-3 h-3 fill-white text-white" />
                <span>4K Video Tour Below</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight">
            {destination.name}
          </h1>

          <p className="text-sm sm:text-lg text-white/90 max-w-2xl leading-relaxed">
            {destination.sub}
          </p>

          {/* Quick CTA Actions */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/94706459413?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-102"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire with Villa Concierge</span>
            </a>

            <a
              href={`https://wa.me/94706459413?text=${encodeURIComponent(
                `Hi Ominiyet Villa! I would like to book a private excursion to ${destination.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-102 cursor-pointer"
            >
              <span>Book Excursion</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Quick Facts Strip ── */}
      {(destination.bestMonths ||
        destination.recommendedDuration ||
        destination.distanceFromVilla ||
        destination.ticketInfo) && (
        <div className="border-b border-gray-200/80 bg-white/95 backdrop-blur-md sticky top-0 z-20 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-5 sm:gap-8 shrink-0">
              {destination.bestMonths && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#137333] flex items-center justify-center shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider leading-none">
                      Best Season
                    </span>
                    <span className="text-xs font-bold text-[#1A1A2E] leading-tight">
                      {destination.bestMonths}
                    </span>
                  </div>
                </div>
              )}

              {destination.recommendedDuration && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-[#FF6500] flex items-center justify-center shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider leading-none">
                      Duration
                    </span>
                    <span className="text-xs font-bold text-[#1A1A2E] leading-tight">
                      {destination.recommendedDuration}
                    </span>
                  </div>
                </div>
              )}

              {destination.distanceFromVilla && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#1A73E8] flex items-center justify-center shrink-0">
                    <Car className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider leading-none">
                      From Villa
                    </span>
                    <span className="text-xs font-bold text-[#1A1A2E] leading-tight">
                      {destination.distanceFromVilla}
                    </span>
                  </div>
                </div>
              )}

              {destination.ticketInfo && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-purple-50 text-[#9333EA] flex items-center justify-center shrink-0">
                    <Ticket className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider leading-none">
                      Admission
                    </span>
                    <span className="text-xs font-bold text-[#1A1A2E] leading-tight max-w-[200px] truncate block">
                      {destination.ticketInfo}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <a
              href={`https://wa.me/94706459413?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#1A7A6E] hover:bg-[#146358] text-white text-xs font-bold shrink-0 transition-colors shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Inquire Tour</span>
            </a>
          </div>
        </div>
      )}

      {/* ── Main Content Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-14">
        {/* ROW 1: YouTube 4K Showcase + Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Overview (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block mb-1">
                The Story & Heritage
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
                Discover {destination.name}
              </h2>
            </div>

            <div className="text-gray-700 leading-relaxed space-y-4">
              {destination.overview ? (
                <>
                  {destination.sub && (
                    <p className="text-base sm:text-lg font-medium text-gray-800 leading-relaxed border-l-3 border-[#1A7A6E] pl-4 italic bg-emerald-50/40 py-2 rounded-r-xl">
                      {destination.sub}
                    </p>
                  )}
                  <p className="text-sm sm:text-base leading-relaxed text-gray-700 whitespace-pre-line">
                    {destination.overview}
                  </p>
                </>
              ) : (
                <p className="text-sm sm:text-base leading-relaxed text-gray-700">
                  {destination.sub}
                </p>
              )}
            </div>

            {/* Bucket List Highlights */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-[#1A1A2E] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF6500]" />
                <span>Bucket-List Highlights for Foreign Tourists</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlightsList.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#E6F4EA] text-[#137333] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-xs sm:text-sm text-gray-700 font-medium">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* YouTube Video Tour (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded bg-red-600 text-white">
                    <Play className="w-3.5 h-3.5 fill-white" />
                  </span>
                  <span className="font-bold text-xs text-[#1A1A2E]">
                    YouTube 4K Video Tour
                  </span>
                </div>
                <span className="text-[11px] text-gray-500 font-medium">
                  Cinematic Preview
                </span>
              </div>

              {videoId ? (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-inner">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0`}
                    title={`${destination.name} Video Tour`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-900 flex items-center justify-center text-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={destination.imageUrl}
                    alt={destination.name}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <span className="absolute text-xs font-semibold">Video preview ready soon</span>
                </div>
              )}

              <p className="text-[11px] text-gray-500 leading-normal">
                Watch high-resolution drone footage and tourist walking perspectives before your journey.
              </p>
            </div>

            {/* Quick Map Preview Widget */}
            <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[#1A1A2E] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1A7A6E]" />
                  <span>Interactive Map Pin</span>
                </span>
                {destination.latitude && destination.longitude && (
                  <span className="text-[11px] font-mono text-gray-500">
                    {destination.latitude.toFixed(4)}°N, {destination.longitude.toFixed(4)}°E
                  </span>
                )}
              </div>

              {/* Sri Lanka SVG Map Pinpoint */}
              <div className="relative w-full h-48 bg-slate-50 rounded-xl overflow-hidden border border-gray-100 flex items-center justify-center">
                <svg
                  viewBox={sriLankaViewBox}
                  className="h-full w-auto max-w-full drop-shadow-xs"
                >
                  {sriLankaDistricts.map((d) => (
                    <path
                      key={d.id}
                      d={d.path}
                      fill="#E2E8F0"
                      stroke="#CBD5E1"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Radar Pulse Pin */}
                  <circle
                    cx={pinCoords.x}
                    cy={pinCoords.y}
                    r="20"
                    fill="#FF6500"
                    opacity="0.3"
                    className="animate-ping"
                  />
                  <circle
                    cx={pinCoords.x}
                    cy={pinCoords.y}
                    r="8"
                    fill="#FF6500"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Villa Reference Pin at Galle/Unawatuna */}
                <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-semibold text-gray-700 border border-gray-200 flex items-center gap-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#1A7A6E]" />
                  <span>Ominiyet Villa (Unawatuna)</span>
                </div>
              </div>

              {destination.latitude && destination.longitude && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${destination.latitude},${destination.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ── ROW 2: Practical Foreign Visitor Guide & Logistics ── */}
        {(destination.bestMonths ||
          destination.recommendedDuration ||
          destination.distanceFromVilla ||
          destination.ticketInfo ||
          destination.dressCode ||
          destination.packingTips) && (
          <div className="space-y-6 pt-2">
            <div className="border-b border-gray-200/80 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1A7A6E] uppercase tracking-wider mb-1">
                <Compass className="w-4 h-4 text-[#1A7A6E]" />
                <span>Foreign Traveler Information & Practical Guide</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
                Visiting {destination.name}: Practical Essentials
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
                Everything international visitors need to know for a smooth, comfortable, and memorable trip from Ominiyet Villa.
              </p>
            </div>

            {/* 4 Essential Logistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {/* Best Season */}
              {destination.bestMonths && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:border-[#1A7A6E]/50 hover:shadow-md transition-all space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#137333] flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      Best Visiting Season
                    </span>
                    <p className="text-base font-extrabold text-[#1A1A2E] mt-0.5 leading-snug">
                      {destination.bestMonths}
                    </p>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-normal pt-1 border-t border-gray-100">
                    Prime weather window and optimal visibility for day tours.
                  </p>
                </div>
              )}

              {/* Recommended Duration */}
              {destination.recommendedDuration && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:border-[#FF6500]/50 hover:shadow-md transition-all space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#FF6500] flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      Recommended Duration
                    </span>
                    <p className="text-base font-extrabold text-[#1A1A2E] mt-0.5 leading-snug">
                      {destination.recommendedDuration}
                    </p>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-normal pt-1 border-t border-gray-100">
                    Suggested excursion length to comfortably explore key sights.
                  </p>
                </div>
              )}

              {/* Distance from Villa */}
              {destination.distanceFromVilla && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:border-[#1A73E8]/50 hover:shadow-md transition-all space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1A73E8] flex items-center justify-center">
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      From Ominiyet Villa
                    </span>
                    <p className="text-base font-extrabold text-[#1A1A2E] mt-0.5 leading-snug">
                      {destination.distanceFromVilla}
                    </p>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-normal pt-1 border-t border-gray-100">
                    Chauffeured, climate-controlled door-to-door transfer.
                  </p>
                </div>
              )}

              {/* Entrance Tickets */}
              {destination.ticketInfo && (
                <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs hover:border-[#9333EA]/50 hover:shadow-md transition-all space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#9333EA] flex items-center justify-center">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                      Tariffs & Admission
                    </span>
                    <p className="text-sm font-bold text-[#1A1A2E] mt-0.5 leading-snug">
                      {destination.ticketInfo}
                    </p>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-normal pt-1 border-t border-gray-100">
                    Concierge can pre-book tickets and arrange local currency.
                  </p>
                </div>
              )}
            </div>

            {/* 2 Detailed Advisory Panels: Dress Code & Packing Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3">
              {/* Dress Code & Cultural Etiquette */}
              {destination.dressCode && (
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-emerald-100/80 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                        Cultural & Practical Guidelines
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E]">
                        Dress Code & Etiquette
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {destination.dressCode}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] text-emerald-800 bg-emerald-50/80 px-3.5 py-2.5 rounded-xl border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Adhering to local guidance ensures a safe and welcoming experience.</span>
                  </div>
                </div>
              )}

              {/* What to Pack & Bring Checklist */}
              {destination.packingTips && (
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-amber-100/80 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#FF6500] flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#FF6500] uppercase tracking-wider block">
                        Foreigner Gear Checklist
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E]">
                        What to Pack & Bring
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {destination.packingTips}
                  </p>

                  {/* Parse into chips if comma-separated */}
                  {destination.packingTips.includes(",") && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {destination.packingTips
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean)
                        .map((item, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-amber-50/80 text-amber-900 text-[11px] font-medium border border-amber-200/60 inline-flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6500]" />
                            {item}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}



        {/* ROW 3: Photo Gallery */}
        {galleryList.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block mb-1">
                  High-Resolution Gallery
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E]">
                  Photos of {destination.name}
                </h3>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {galleryList.length} Photographs
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {galleryList.map((imgUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => setActivePhoto(imgUrl)}
                  className="relative rounded-xl overflow-hidden aspect-4/3 bg-gray-100 group cursor-pointer border border-gray-200 shadow-xs"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`${destination.name} photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                    <span>Click to Expand</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ROW 4: The Ominiyet Villa Experience (Luxury Connection) */}
        <div className="rounded-3xl bg-[#1A1A2E] text-white p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none bg-radial from-white to-transparent" />
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FF6500] text-white uppercase tracking-wider">
                Ominiyet Concierge Excursion
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Experience {destination.name} with Ominiyet Villa
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {destination.villaExperience ||
                "At Ominiyet Villa in Unawatuna, we turn island travel into an effortless luxury. Travel in executive air-conditioned comfort with an experienced English-speaking chauffeur-guide, enjoy customized breakfast hampers packed fresh by our villa chef, and return home to sunset cocktails beside our private pool."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Private AC Chauffeur</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Villa Chef Breakfast Hamper</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Fast-Track Ticket Booking</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/94706459413?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-102"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book via WhatsApp (+94 70 645 9413)</span>
              </a>

              <a
                href={`https://wa.me/94706459413?text=${encodeURIComponent(
                  `Hi Ominiyet Villa! I would like to customize a tour package including ${destination.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-bold flex items-center gap-2 backdrop-blur-xs transition-colors cursor-pointer"
              >
                <span>Customize Tour Package</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>


      </div>

      {/* ── Photo Lightbox Modal ── */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setActivePhoto(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activePhoto}
            alt="Expanded gallery photo"
            className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
