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
  ShieldCheck,
  Play,
  Image as ImageIcon,
  Clock,
  HeartHandshake,
  CheckCircle2,
  Loader2,
  DollarSign,
  Fuel,
  Navigation,
  MapPin,
  Award,
} from "lucide-react";
import {
  fetchVehicleBySlug,
  fetchActiveVehicles,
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

export default function VehicleDetailPage({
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
  const [selectedImage, setSelectedImage] = useState<string>("");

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
          setSelectedImage(foundVehicle.image || foundVehicle.imageUrl || "");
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
  const galleryList = [
    vehicle.image || vehicle.imageUrl,
    ...(vehicle.galleryImages
      ? vehicle.galleryImages.split("\n").map((s) => s.trim()).filter(Boolean)
      : []),
  ].filter((url, idx, self) => url && self.indexOf(url) === idx) as string[];

  const youtubeEmbedUrl = getYouTubeEmbedUrl(vehicle.videoUrl);
  const isDirectVideo = vehicle.videoUrl && !youtubeEmbedUrl;

  const whatsappMessage = `Hi Ominiyet Villa! I would like to inquire about booking the ${vehicle.name} ($${vehicle.ratePerDay}/day) with a private chauffeur. Please let me know availability for my dates.`;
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

          {/* Pricing Highlight Pill */}
          <div className="shrink-0 flex items-center lg:flex-col lg:items-end justify-between bg-[#F7F3ED] px-6 py-4 rounded-2xl border border-stone-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 block">
                Daily All-Inclusive
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-black text-[#FF6500]">
                  ${vehicle.ratePerDay}
                </span>
                <span className="text-xs text-gray-600 font-bold">/ day</span>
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
              {/* Main Photo Display */}
              <div className="relative aspect-16/9 sm:aspect-21/9 w-full rounded-2xl overflow-hidden bg-stone-900 shadow-inner">
                <img
                  src={selectedImage || galleryList[0]}
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>

              {/* Thumbnails Row */}
              {galleryList.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin">
                  {galleryList.map((imgUrl, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`relative w-24 h-16 sm:w-28 sm:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedImage === imgUrl
                          ? "border-[#FF6500] scale-105 shadow-md"
                          : "border-transparent opacity-70 hover:opacity-100"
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
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Private Hire Rate
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-black text-[#FF6500]">
                    ${vehicle.ratePerDay}
                  </span>
                  <span className="text-sm font-bold text-gray-600">/ day</span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Includes licensed chauffeur, vehicle fuel, highway tolls, and passenger insurance.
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
                      <span className="text-sm font-black text-[#FF6500]">
                        ${otherV.ratePerDay} / day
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
