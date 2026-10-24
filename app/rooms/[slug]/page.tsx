"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Wifi,
  Wind,
  Coffee,
  Check,
  Ban,
  Calendar,
  Users,
  Maximize2,
  BedDouble,
  ArrowLeft,
  PhoneCall,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Play,
  Image as ImageIcon,
  Clock,
  HeartHandshake,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { fetchRoomBySlug, fetchActiveRooms, parseGalleryImages, RoomItem } from "@/lib/roomData";

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`;
  }
  return null;
}

export default function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [room, setRoom] = useState<RoomItem | null>(null);
  const [allRooms, setAllRooms] = useState<RoomItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMediaTab, setActiveMediaTab] = useState<"photos" | "video">("photos");
  const [selectedImage, setSelectedImage] = useState<string>("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [foundRoom, roomsList] = await Promise.all([
          fetchRoomBySlug(slug),
          fetchActiveRooms(),
        ]);
        if (foundRoom) {
          setRoom(foundRoom);
          const parsed = parseGalleryImages(
            foundRoom.galleryImages,
            foundRoom.primaryImage || foundRoom.image
          );
          setSelectedImage(parsed[0] || foundRoom.primaryImage || foundRoom.image);
        }
        setAllRooms(roomsList || []);
      } catch (err) {
        console.error("Error loading room details:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] flex flex-col items-center justify-center pt-28 pb-20">
        <Loader2 className="w-9 h-9 text-[#FF6500] animate-spin mb-3" />
        <p className="text-sm font-semibold text-gray-600">Loading room details...</p>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
          <BedDouble className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Room Not Found</h2>
          <p className="text-xs text-gray-500 mb-6">
            We couldn&apos;t find the room you were looking for. Please browse our luxury collection.
          </p>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A2E] text-white text-xs font-bold hover:bg-black transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Rooms</span>
          </Link>
        </div>
      </div>
    );
  }

  // Combine primary image and gallery images cleanly
  const galleryList = parseGalleryImages(
    room.galleryImages,
    room.primaryImage || room.image
  );

  const currentImage =
    selectedImage && galleryList.includes(selectedImage)
      ? selectedImage
      : galleryList[0] || room.primaryImage || room.image;
  const currentIndex = Math.max(0, galleryList.indexOf(currentImage));

  const handlePrevImage = () => {
    if (galleryList.length <= 1) return;
    const prevIdx = (currentIndex - 1 + galleryList.length) % galleryList.length;
    setSelectedImage(galleryList[prevIdx]);
  };

  const handleNextImage = () => {
    if (galleryList.length <= 1) return;
    const nextIdx = (currentIndex + 1) % galleryList.length;
    setSelectedImage(galleryList[nextIdx]);
  };

  const youtubeEmbedUrl = getYouTubeEmbedUrl(room.videoUrl);
  const isDirectVideo = room.videoUrl && !youtubeEmbedUrl;

  const whatsappMessage = `Hi Ominiyet Villa, I would like to inquire about booking the "${room.title}" (${room.price}/${room.period}). Please check availability for my dates.`;
  const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(whatsappMessage)}`;

  // Filter other rooms for recommendation
  const otherRooms = allRooms.filter((r) => r.slug !== room.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-gray-900 font-sans pt-24 sm:pt-28 pb-20">
      {/* ── Main Media Section (Photos Gallery & Video Walkthrough) on Top ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        {/* Media Selector Tabs (Photos / Video) */}
        {room.videoUrl && (
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setActiveMediaTab("photos")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMediaTab === "photos"
                  ? "bg-[#1A1A2E] text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Photo Gallery ({galleryList.length})</span>
            </button>
            <button
              onClick={() => setActiveMediaTab("video")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMediaTab === "video"
                  ? "bg-[#FF6500] text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Video Walkthrough</span>
            </button>
          </div>
        )}

        {/* Media Display Container */}
        {activeMediaTab === "photos" ? (
          <div className="space-y-4">
            {/* Primary Featured Photo */}
            <div className="relative h-[320px] sm:h-[480px] lg:h-[540px] w-full rounded-3xl overflow-hidden shadow-md bg-stone-900 group select-none">
              <img
                src={currentImage}
                alt={room.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Prev / Next Arrows */}
              {galleryList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 cursor-pointer shadow-lg border border-white/20 z-10"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next photo"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-md text-white flex items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 cursor-pointer shadow-lg border border-white/20 z-10"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </>
              )}

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between text-white text-xs gap-2 pointer-events-none">
                <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full font-semibold border border-white/20">
                  {room.size} · {room.guests}
                </span>
                <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white/90">
                  Photo {currentIndex + 1} of {galleryList.length}
                </span>
              </div>
            </div>

            {/* Thumbnails Strip ("so many photos can upload") */}
            {galleryList.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
                {galleryList.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative w-20 sm:w-28 h-16 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      currentImage === img
                        ? "border-[#FF6500] ring-2 ring-[#FF6500]/30 scale-98 shadow-md"
                        : "border-transparent opacity-75 hover:opacity-100 hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=70";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Video Walkthrough Player */
          <div className="relative h-[320px] sm:h-[480px] lg:h-[540px] w-full rounded-3xl overflow-hidden shadow-md bg-black">
            {youtubeEmbedUrl ? (
              <iframe
                src={youtubeEmbedUrl}
                title={`${room.title} Video Walkthrough`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : isDirectVideo ? (
              <video
                src={room.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-white/70">
                <Play className="w-12 h-12 mb-2 text-[#FF6500]" />
                <p className="text-sm">Video walkthrough currently unavailable.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ── Breadcrumbs (Positioned Under Media) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href="/rooms" className="hover:text-gray-900 transition-colors">
            Rooms &amp; Suites
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#1A1A2E] font-bold truncate max-w-xs sm:max-w-md">
            {room.title}
          </span>
        </nav>
      </div>

      {/* ── Room Title & Quick Highlights Header (Positioned Under Media) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {room.roomType && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#1A73E8]/10 text-[#1A73E8] border border-[#1A73E8]/20">
                  {room.roomType}
                </span>
              )}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Instant Host Confirmation
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight">
              {room.title}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl leading-relaxed">
              {room.subTitle || room.sub}
            </p>
          </div>

          {/* Pricing Highlight */}
          <div className="lg:text-right shrink-0">
            <span className="text-xs text-gray-500 uppercase tracking-wider block font-semibold">
              From
            </span>
            <div className="flex items-baseline lg:justify-end gap-1.5">
              <span className="text-3xl sm:text-4xl font-black text-[#FF6500]">
                {room.price}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-gray-600">
                / {room.period || "night"}
              </span>
            </div>
            <span className="text-[11px] text-emerald-700 font-medium block mt-0.5">
              Breakfast, Fiber WiFi &amp; All Taxes Included
            </span>
          </div>
        </div>
      </div>

      {/* ── 2-Column Content Layout (Booking.com style) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column (8 cols): Specs, Overview, Features, Not Allowed */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quick Specs Badges Box */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                Room Highlights &amp; Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Room Size
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <Maximize2 className="w-4 h-4 text-[#FF6500] shrink-0" />
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Occupancy
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <Users className="w-4 h-4 text-[#1A73E8] shrink-0" />
                    <span>{room.guests}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 sm:col-span-2">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Bedding Arrangement
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E] truncate">
                    <BedDouble className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">{room.bedConfiguration || "1 King Teak Bed"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Room Overview / Long Story */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-[#1A1A2E]">
                About {room.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {room.overview || room.subTitle || room.sub}
              </p>
            </div>

            {/* Booking.com-Style Features & Amenities Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h2 className="text-base sm:text-lg font-bold text-[#1A1A2E] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FF6500]" />
                  <span>Room Features &amp; Amenities</span>
                </h2>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {room.features.length} Included Amenities
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-800 bg-gray-50/80 p-3 rounded-xl border border-gray-100"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules & Policies ("Not Allowed Things") */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h2 className="text-base sm:text-lg font-bold text-[#1A1A2E] flex items-center gap-2">
                  <Ban className="w-5 h-5 text-red-600" />
                  <span>House Rules &amp; What Is Not Allowed</span>
                </h2>
                <span className="text-xs text-red-700 font-semibold bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                  Guest Policies
                </span>
              </div>

              <div className="space-y-3">
                {room.notAllowedThings && room.notAllowedThings.length > 0 ? (
                  room.notAllowedThings.map((rule, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 bg-red-50/60 rounded-xl border border-red-100 text-xs sm:text-sm text-red-900"
                    >
                      <div className="w-5 h-5 rounded-full bg-red-200 text-red-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Ban className="w-3 h-3" />
                      </div>
                      <span className="leading-snug">{rule}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-gray-500">
                    Standard villa guest policies apply: No smoking indoors, quiet hours from 10 PM.
                  </div>
                )}
              </div>

              {/* Standard Check-in Check-out Timings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-100 text-xs">
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Clock className="w-4 h-4 text-[#FF6500] shrink-0" />
                  <div>
                    <span className="font-bold block">Check-in</span>
                    <span className="text-gray-500">From 02:00 PM (Early arrival on request)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-gray-700">
                  <Clock className="w-4 h-4 text-[#FF6500] shrink-0" />
                  <div>
                    <span className="font-bold block">Check-out</span>
                    <span className="text-gray-500">Until 11:00 AM (Late checkout on request)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Floating Booking / Inquiry Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-lg space-y-6">
              {/* Header Price */}
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Direct Reservation Rate
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-black text-[#FF6500]">{room.price}</span>
                  <span className="text-xs text-gray-500 font-medium">/ {room.period || "night"}</span>
                </div>
                <div className="mt-2 text-xs text-emerald-700 flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Best Rate Guaranteed · Zero Booking Fees</span>
                </div>
              </div>

              {/* Inclusions summary */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2 text-xs text-gray-700">
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Full International / Ceylon Breakfast</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>High-Speed Fiber WiFi Across Villa</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Fresh King Coconut Welcome Refreshment</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Complimentary Unawatuna Beach Concierge</span>
                </div>
              </div>

              {/* Booking Actions */}
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-98 text-white font-bold text-sm shadow-md shadow-[#25D366]/25 transition-all text-center"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Book / Inquire on WhatsApp</span>
                </a>

                <a
                  href="tel:+94706459413"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gray-300 hover:bg-gray-50 active:scale-98 text-gray-800 font-semibold text-xs transition-all text-center"
                >
                  <span>Call Concierge: +94 70 645 9413</span>
                </a>
              </div>

              {/* Direct Booking Guarantee */}
              <div className="pt-4 border-t border-gray-100 flex items-start gap-2.5 text-[11px] text-gray-500">
                <HeartHandshake className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                <span>
                  All inquiries receive personal host responses with customized airport transfers within 30 minutes.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Luxury Rooms Recommendation Section ── */}
      {otherRooms.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                Explore More
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">
                Other Luxury Rooms &amp; Suites
              </h2>
            </div>
            <Link
              href="/rooms"
              className="text-xs font-bold text-[#1A73E8] hover:underline flex items-center gap-1"
            >
              <span>View All Rooms</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherRooms.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="relative h-56 bg-stone-900 group overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {r.size} · {r.guests}
                    </span>
                    <span className="text-lg font-black text-[#FF6500]">{r.price}</span>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-1">{r.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                      {r.subTitle || r.sub}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link
                      href={`/rooms/${r.slug}`}
                      className="px-4 py-2 rounded-full border border-gray-300 hover:border-[#1A7A6E] text-xs font-bold text-gray-700 hover:text-[#1A7A6E] transition-all"
                    >
                      View Details
                    </Link>

                    <a
                      href={`https://wa.me/94706459413?text=Hi%20Ominiyet%20Villa,%20I%20would%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(
                        r.title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-xs transition-all"
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
