"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Car,
  Users,
  Briefcase,
  Wifi,
  Wind,
  Check,
  Ban,
  ArrowLeft,
  PhoneCall,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Camera,
  ShieldCheck,
  Play,
  Image as ImageIcon,
  Clock,
  HeartHandshake,
  CheckCircle2,
  Loader2,
  Fuel,
  Navigation,
  MapPin,
  Award,
} from "lucide-react";
import {
  fetchVehicleBySlug,
  fetchActiveVehicles,
  parseGalleryImages,
  VehicleItem,
} from "@/lib/vehicleData";

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`;
  }
  return null;
}

export default function VehicleDetailClient({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [vehicle, setVehicle] = useState<VehicleItem | null>(null);
  const [allVehicles, setAllVehicles] = useState<VehicleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMediaTab, setActiveMediaTab] = useState<"photos" | "video">("photos");
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [foundVehicle, vehiclesList] = await Promise.all([
          fetchVehicleBySlug(slug),
          fetchActiveVehicles(),
        ]);
        if (foundVehicle) {
          setVehicle(foundVehicle);
          setCurrentSlideIndex(0);
        }
        setAllVehicles(vehiclesList || []);
      } catch (err) {
        console.error("Error loading vehicle details:", err);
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
        <p className="text-sm font-semibold text-gray-600">Loading vehicle details...</p>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
          <Car className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Vehicle Not Found</h2>
          <p className="text-xs text-gray-500 mb-6">
            We couldn&apos;t find the vehicle you were looking for. Please browse our private chauffeur fleet.
          </p>
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A2E] text-white text-xs font-bold hover:bg-black transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Vehicles</span>
          </Link>
        </div>
      </div>
    );
  }

  // Combine primary image and gallery images into a list
  const galleryList = parseGalleryImages(vehicle.galleryImages, vehicle.image || vehicle.imageUrl);
  const safeSlideIndex =
    galleryList.length > 0
      ? Math.min(Math.max(0, currentSlideIndex), galleryList.length - 1)
      : 0;

  const handlePrevSlide = () => {
    if (galleryList.length <= 1) return;
    setCurrentSlideIndex((prev) => (prev <= 0 ? galleryList.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    if (galleryList.length <= 1) return;
    setCurrentSlideIndex((prev) => (prev >= galleryList.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      handleNextSlide();
    } else if (distance < -minSwipeDistance) {
      handlePrevSlide();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeMediaTab !== "photos") return;
      if (e.key === "ArrowLeft") {
        handlePrevSlide();
      } else if (e.key === "ArrowRight") {
        handleNextSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMediaTab, galleryList.length]);

  const youtubeEmbedUrl = getYouTubeEmbedUrl(vehicle.videoUrl);
  const isDirectVideo = vehicle.videoUrl && !youtubeEmbedUrl;

  const whatsappMessage = `Hi Ominiyet Tours! I would like to inquire about booking the ${vehicle.name} with a private chauffeur. Please let me know rates and availability for my dates.`;
  const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(whatsappMessage)}`;

  // Filter other vehicles for recommendation
  const otherVehicles = allVehicles
    .filter((v) => (v.slug || v.id) !== (vehicle.slug || vehicle.id))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#1A1A2E] font-sans pt-24 sm:pt-28 pb-20">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* ── Breadcrumb & Back Button ── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500 overflow-x-auto whitespace-nowrap py-1">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <Link href="/vehicles" className="hover:text-gray-900 transition-colors">
              Fleet
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="text-[#FF6500] font-bold truncate max-w-[200px] sm:max-w-none">
              {vehicle.name}
            </span>
          </div>

          <Link
            href="/vehicles"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-2xs hover:bg-gray-50"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Vehicles</span>
          </Link>
        </div>

        {/* ── Title & Highlights Bar ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#E8F0FE] text-[#1A73E8]">
                {vehicle.category}
              </span>
              {vehicle.badge && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FF6500] text-white">
                  {vehicle.badge}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1A2E] tracking-tight">
              {vehicle.name}
            </h1>
            <p className="text-sm text-gray-600 max-w-2xl">
              {vehicle.model || "Late model air-conditioned vehicle with dedicated licensed chauffeur."}
            </p>
          </div>

          {/* Service Highlight Pill (No Price Mentioned) */}
          <div className="shrink-0 flex items-center lg:flex-col lg:items-end justify-between bg-[#F7F3ED] px-6 py-4 rounded-2xl border border-stone-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">
                Private Chauffeur Service
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black text-[#1A7A6E]">
                  Custom Quote on Request
                </span>
              </div>
            </div>
            <span className="text-[11px] text-[#1A7A6E] font-bold mt-1">
              ✓ Driver, Fuel & Tolls Included
            </span>
          </div>
        </div>

        {/* ── Media Section: Photos & Video Tabs ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
          {/* Media Tab Buttons */}
          <div className="flex items-center gap-3 border-b border-stone-200 pb-4">
            <button
              onClick={() => setActiveMediaTab("photos")}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMediaTab === "photos"
                  ? "bg-[#1A1A2E] text-white shadow-sm"
                  : "bg-stone-100 text-gray-600 hover:bg-stone-200"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Photo Gallery ({galleryList.length})</span>
            </button>

            {vehicle.videoUrl && (
              <button
                onClick={() => setActiveMediaTab("video")}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeMediaTab === "video"
                    ? "bg-red-600 text-white shadow-sm"
                    : "bg-stone-100 text-gray-600 hover:bg-stone-200"
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Video Walkthrough</span>
              </button>
            )}
          </div>

          {/* Tab 1: Photos */}
          {activeMediaTab === "photos" && (
            <div className="space-y-4">
              {/* Main Photo Slider (Shows Image Fully, 100% Mobile Responsive with Touch Swipe) */}
              <div
                className="relative w-full h-[280px] sm:h-[400px] md:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden bg-stone-950 flex items-center justify-center select-none shadow-inner"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {/* Ambient Blurred Background (Prevents harsh letterboxing and enhances color) */}
                {galleryList[safeSlideIndex] && (
                  <img
                    src={galleryList[safeSlideIndex]}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-110 pointer-events-none"
                  />
                )}

                {/* Main Vehicle Image: object-contain guarantees the image is fully visible without clipping */}
                {galleryList[safeSlideIndex] ? (
                  <img
                    key={safeSlideIndex}
                    src={galleryList[safeSlideIndex]}
                    alt={`${vehicle.name} - Photo ${safeSlideIndex + 1}`}
                    className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain transition-all duration-300 pointer-events-none"
                  />
                ) : (
                  <div className="relative z-10 flex flex-col items-center justify-center text-stone-400 gap-2">
                    <ImageIcon className="w-10 h-10" />
                    <span className="text-xs">No image available</span>
                  </div>
                )}

                {/* Navigation Arrows for Slider */}
                {galleryList.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevSlide();
                      }}
                      className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md flex items-center justify-center transition-all shadow-lg hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextSlide();
                      }}
                      className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md flex items-center justify-center transition-all shadow-lg hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </>
                )}

                {/* Photo Counter Badge */}
                {galleryList.length > 1 && (
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 shadow-md">
                    <Camera className="w-3.5 h-3.5 text-[#FF6500]" />
                    <span>
                      {safeSlideIndex + 1} / {galleryList.length}
                    </span>
                  </div>
                )}

                {/* Dot Indicators */}
                {galleryList.length > 1 && (
                  <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
                    {galleryList.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => setCurrentSlideIndex(dotIdx)}
                        aria-label={`Go to slide ${dotIdx + 1}`}
                        className={`transition-all rounded-full cursor-pointer ${
                          safeSlideIndex === dotIdx
                            ? "w-6 h-2 bg-[#FF6500]"
                            : "w-2 h-2 bg-white/60 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnails Row */}
              {galleryList.length > 1 && (
                <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin">
                  {galleryList.map((imgUrl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlideIndex(i)}
                      className={`relative w-20 h-14 sm:w-24 sm:h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-stone-900 ${
                        safeSlideIndex === i
                          ? "border-[#FF6500] ring-2 ring-[#FF6500]/30 scale-105 shadow-md opacity-100"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumbnail ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Video Walkthrough */}
          {activeMediaTab === "video" && vehicle.videoUrl && (
            <div className="aspect-16/9 w-full rounded-2xl overflow-hidden bg-black shadow-lg">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title="Vehicle Video Walkthrough"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : isDirectVideo ? (
                <video
                  src={vehicle.videoUrl}
                  controls
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-white text-xs">
                  Video preview unavailable.
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Key Vehicle Specs Bar ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Users className="w-5 h-5 text-[#FF6500] mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Capacity</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">{vehicle.passengers}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Briefcase className="w-5 h-5 text-[#1A7A6E] mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Luggage</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">{vehicle.luggage}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Wind className="w-5 h-5 text-blue-600 mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Climate</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">Dual Zone A/C</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Wifi className="w-5 h-5 text-purple-600 mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Connectivity</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">Free 4G Wi-Fi</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Fuel className="w-5 h-5 text-amber-600 mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Fuel & Tolls</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">100% Included</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs flex flex-col items-center text-center">
            <Award className="w-5 h-5 text-emerald-600 mb-1" />
            <span className="text-[11px] text-gray-500 font-semibold">Chauffeur</span>
            <span className="text-xs font-bold text-gray-900 mt-0.5">English Speaking</span>
          </div>
        </div>

        {/* ── Main Two-Column Content Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (2 cols): Details, Features, Rules */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF6500]" />
                <span>Vehicle Overview & Passenger Experience</span>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed font-light">
                {vehicle.description ||
                  "Experience seamless island journeying in pure comfort. Our vehicles are meticulously maintained, sanitized before every journey, and operated by licensed, veteran tourist chauffeurs who know every mountain pass, scenic route, and local gem."}
              </p>

              {vehicle.recommendedFor && (
                <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-stone-200 text-xs text-gray-700 flex items-start gap-2.5">
                  <HeartHandshake className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block mb-0.5">Recommended Journey Types:</strong>
                    <span>{vehicle.recommendedFor}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Booking.com-Style Features & Inclusions */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-5">
              <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1A7A6E]" />
                <span>Features & Included Amenities</span>
              </h2>
              <p className="text-xs text-gray-500">
                Everything you need for a comfortable, stress-free road trip across Sri Lanka:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {vehicle.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs font-semibold text-gray-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1A7A6E] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules & "Not Allowed Things" / Safety Restrictions */}
            {vehicle.notAllowedThings && vehicle.notAllowedThings.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-red-100 shadow-xs space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                    <Ban className="w-5 h-5 text-red-600" />
                    <span>Passenger Guidelines & Restrictions</span>
                  </h2>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                    Important Rules
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  To ensure comfort, road safety, and island hygiene standards, all guests are requested to adhere to the following vehicle rules:
                </p>

                <div className="space-y-3">
                  {vehicle.notAllowedThings.map((rule, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50/50 border border-red-100 text-xs text-gray-800"
                    >
                      <Ban className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (1 col): Sticky Booking Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-lg sticky top-28 space-y-6">
              {/* Header inside widget */}
              <div className="border-b border-stone-100 pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF6500] block mb-1">
                  Chauffeur & Vehicle Hire
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                    Custom Quote on Request
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">
                  Personalized rates tailored to your island route, journey days, and itinerary. Includes dedicated licensed chauffeur, fuel, tolls, and insurance.
                </p>
              </div>

              {/* Quick specs list */}
              <div className="space-y-2.5 text-xs text-gray-700">
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-gray-500">Vehicle Type</span>
                  <span className="font-bold">{vehicle.category}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-gray-500">Passenger Seating</span>
                  <span className="font-bold">{vehicle.passengers}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-gray-500">Luggage Boot</span>
                  <span className="font-bold">{vehicle.luggage}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-gray-500">Chauffeur</span>
                  <span className="font-bold text-[#1A7A6E]">Included (English Guide)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-stone-100">
                  <span className="text-gray-500">Air Conditioning</span>
                  <span className="font-bold text-blue-600">Full Climate Control</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm shadow-lg shadow-[#FF6500]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  style={{ borderRadius: "9999px" }}
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Reserve on WhatsApp</span>
                </a>

                <a
                  href="tel:+94706459413"
                  className="w-full py-3 rounded-full border-2 border-stone-200 hover:border-gray-900 text-gray-800 font-bold text-xs text-center transition-all flex items-center justify-center gap-2 cursor-pointer hover:bg-stone-50"
                  style={{ borderRadius: "9999px" }}
                >
                  <span>Direct Hotline: +94 70 645 9413</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-stone-100 space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-gray-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free cancellation up to 48 hours prior</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No credit card required to check availability</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-gray-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Custom multi-day island tour routing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Other Recommended Vehicles ── */}
        {otherVehicles.length > 0 && (
          <div className="pt-12 border-t border-stone-200 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF6500] block mb-1">
                  Fleet Alternatives
                </span>
                <h3 className="text-2xl font-black text-[#1A1A2E]">
                  Other Available Vehicles
                </h3>
              </div>
              <Link
                href="/vehicles"
                className="text-xs font-bold text-[#FF6500] hover:text-[#e05800] flex items-center gap-1"
              >
                <span>View Full Fleet</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherVehicles.map((otherV) => (
                <Link
                  key={otherV.id}
                  href={`/vehicles/${otherV.slug || otherV.id}`}
                  className="bg-white rounded-3xl p-5 border border-stone-200 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 group"
                >
                  <div className="relative w-full sm:w-48 h-36 rounded-2xl overflow-hidden shrink-0 bg-stone-900">
                    <img
                      src={otherV.image || otherV.imageUrl}
                      alt={otherV.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {otherV.badge && (
                      <span className="absolute top-2 left-2 bg-[#FF6500] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {otherV.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] text-gray-400 font-semibold block">
                        {otherV.category}
                      </span>
                      <h4 className="text-base font-bold text-gray-900 group-hover:text-[#FF6500] transition-colors mt-0.5">
                        {otherV.name}
                      </h4>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                        {otherV.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-stone-100 mt-2">
                      <span className="text-xs text-gray-600 font-medium">
                        {otherV.passengers}
                      </span>
                      <span className="text-xs font-bold text-[#FF6500] group-hover:underline flex items-center gap-1">
                        View Details &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
