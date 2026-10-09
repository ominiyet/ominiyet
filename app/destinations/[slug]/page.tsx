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
  DEFAULT_DESTINATIONS,
  fetchDestinationBySlug,
  fetchActiveDestinations,
  getYouTubeVideoId,
} from "@/lib/destinationData";
import {
  sriLankaDistricts,
  sriLankaViewBox,
} from "../../home/sriLankaDistricts";

interface PageProps {
  params: Promise<{ slug: string }>;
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
  const { slug } = use(params);
  const [destination, setDestination] = useState<DestinationItem | null>(null);
  const [allDestinations, setAllDestinations] = useState<DestinationItem[]>(DEFAULT_DESTINATIONS);
  const [loading, setLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [dest, all] = await Promise.all([
        fetchDestinationBySlug(slug),
        fetchActiveDestinations(),
      ]);
      setDestination(dest);
      setAllDestinations(all);
      setLoading(false);
    }
    loadData();
  }, [slug]);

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

            {destination.badge && (
              <span className="px-3 py-1 rounded-full bg-[#FF6500] text-white font-bold text-xs shadow-md flex items-center gap-1">
                <span>{destination.badge.icon}</span>
                <span>{destination.badge.text}</span>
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

            <Link
              href={`/book?destination=${encodeURIComponent(destination.name)}`}
              className="px-6 py-3 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-102"
            >
              <span>Book Excursion</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Key Facts Bar (Quick Tourist Essentials) ── */}
      <section className="bg-white border-b border-gray-200 py-6 px-4 sm:px-8 shadow-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#E8F0FE] text-[#1A73E8] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Location
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E] leading-snug">
                {destination.locationName || destination.regionLabel}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#FFF0E6] text-[#FF6500] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Best Season
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E] leading-snug">
                {destination.bestMonths || "Year-Round"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#E6F4EA] text-[#137333] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Duration
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E] leading-snug">
                {destination.recommendedDuration || "Full Day"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#F3E8FD] text-[#9333EA] shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                From Villa
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E] leading-snug">
                {destination.distanceFromVilla || "Scenic Chauffeured Trip"}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 col-span-2 sm:col-span-1">
            <div className="p-2.5 rounded-xl bg-[#FEF7E0] text-[#B06000] shrink-0">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Foreign Entry
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E] leading-snug line-clamp-2">
                {destination.ticketInfo ? destination.ticketInfo.split(".")[0] : "Standard Tickets"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-12">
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

            <div className="prose prose-sm sm:prose text-gray-700 leading-relaxed space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-gray-700">
                {destination.overview || destination.sub}
              </p>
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

        {/* ROW 2: Foreign Tourist Practical Handbook (4-Box Grid) */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block mb-1">
              Essential Tourist Knowledge
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
              Foreign Traveler Practical Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Box 1: Dress Code */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8F0FE] text-[#1A73E8] flex items-center justify-center font-bold">
                👗
              </div>
              <h4 className="text-sm font-bold text-[#1A1A2E]">
                Dress Code & Etiquette
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {destination.dressCode ||
                  "Dress respectfully when visiting sacred temples. Cover shoulders and knees. Remove shoes and hats at the outer courtyard entrance."}
              </p>
            </div>

            {/* Box 2: Entry Tickets & Permits */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF7E0] text-[#B06000] flex items-center justify-center font-bold">
                🎟️
              </div>
              <h4 className="text-sm font-bold text-[#1A1A2E]">
                Tickets & Entry Fees
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {destination.ticketInfo ||
                  "Foreign tourists require standard entry tickets. International credit cards are accepted at major state heritage sites."}
              </p>
            </div>

            {/* Box 3: What to Pack */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#E6F4EA] text-[#137333] flex items-center justify-center font-bold">
                🎒
              </div>
              <h4 className="text-sm font-bold text-[#1A1A2E]">
                What to Pack & Bring
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {destination.packingTips ||
                  "Sunscreen, wide-brim sunhat, walking shoes with traction, sunglasses, refillable water bottle, and camera with neck strap."}
              </p>
            </div>

            {/* Box 4: Climate & Seasons */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] text-[#FF6500] flex items-center justify-center font-bold">
                🌤️
              </div>
              <h4 className="text-sm font-bold text-[#1A1A2E]">
                Climate & Best Hours
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                {destination.bestMonths
                  ? `Best season: ${destination.bestMonths}. Early morning departures (before 7:00 AM) enjoy cooler temperatures and golden lighting.`
                  : "Enjoy pleasant tropical weather year-round. Morning excursions are ideal."}
              </p>
            </div>
          </div>
        </div>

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
                <span>Book via WhatsApp (+94 0714911257)</span>
              </a>

              <Link
                href={`/book?destination=${encodeURIComponent(destination.name)}`}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-bold flex items-center gap-2 backdrop-blur-xs transition-colors"
              >
                <span>Customize Tour Package</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* ROW 5: Other Finest Places in Sri Lanka */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#1A7A6E] uppercase tracking-wider block mb-1">
                More Destinations
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#1A1A2E]">
                Explore Other Island Highlights
              </h3>
            </div>
            <Link
              href="/destinations"
              className="text-xs sm:text-sm font-semibold text-[#1A7A6E] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allDestinations
              .filter((d) => d.slug !== destination.slug)
              .slice(0, 4)
              .map((other) => (
                <Link
                  key={other.id}
                  href={`/destinations/${other.slug}`}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#FF6500] hover:shadow-lg transition-all group flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={other.imageUrl}
                      alt={other.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {other.badge && (
                      <span className="absolute top-2.5 right-2.5 bg-[#FF6500] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                        {other.badge.text}
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="text-[10px] font-bold text-[#1A7A6E] uppercase tracking-wider block">
                        {other.tag}
                      </span>
                      <h4 className="text-base font-bold text-[#1A1A2E] group-hover:text-[#FF6500] transition-colors">
                        {other.name}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {other.sub}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#FF6500] flex items-center gap-1 pt-1">
                      <span>View Full Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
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
