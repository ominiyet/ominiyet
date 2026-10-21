"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Sparkles,
  ArrowLeft,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  Play,
  Image as ImageIcon,
  Clock,
  HeartHandshake,
  CheckCircle2,
  Loader2,
  MapPin,
  Users,
  Check,
  Ban,
  AlertTriangle,
  Smile,
} from "lucide-react";
import {
  fetchKidActivityBySlug,
  fetchActiveKidActivities,
  KidActivityItem,
} from "@/lib/kidActivityData";

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`;
  }
  return null;
}

export default function KidActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [activity, setActivity] = useState<KidActivityItem | null>(null);
  const [allActivities, setAllActivities] = useState<KidActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMediaTab, setActiveMediaTab] = useState<"photos" | "video">("photos");
  const [selectedImage, setSelectedImage] = useState<string>("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [foundActivity, list] = await Promise.all([
          fetchKidActivityBySlug(slug),
          fetchActiveKidActivities(),
        ]);
        if (foundActivity) {
          setActivity(foundActivity);
          setSelectedImage(foundActivity.primaryImage || foundActivity.image);
        }
        setAllActivities(list || []);
      } catch (err) {
        console.error("Error loading kids activity details:", err);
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
        <p className="text-sm font-semibold text-gray-600">Loading experience details...</p>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="min-h-screen bg-[#FCFBF8] pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
          <Smile className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Experience Not Found</h2>
          <p className="text-xs text-gray-500 mb-6">
            We couldn&apos;t find the activity you were looking for. Please browse our family collection.
          </p>
          <Link
            href="/for-kids"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A2E] text-white text-xs font-bold hover:bg-black transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Family Activities</span>
          </Link>
        </div>
      </div>
    );
  }

  // Combine primary image and gallery images into a list
  const galleryList = [
    activity.primaryImage || activity.image,
    ...(activity.galleryImages
      ? activity.galleryImages
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      : []),
  ].filter((url, idx, self) => url && self.indexOf(url) === idx);

  const youtubeEmbedUrl = getYouTubeEmbedUrl(activity.videoUrl);
  const isDirectVideo = activity.videoUrl && !youtubeEmbedUrl;

  const whatsappMessage = `Hi Ominiyet Villa, I would like to inquire about booking the kids experience: "${activity.title}". Please check availability for my family.`;
  const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(whatsappMessage)}`;

  // Filter other activities for recommendation
  const otherActivities = allActivities.filter((a) => a.slug !== activity.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-gray-900 font-sans pt-24 sm:pt-28 pb-20">
      {/* ── Breadcrumbs ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href="/for-kids" className="hover:text-gray-900 transition-colors">
            Kids &amp; Family
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#1A1A2E] font-bold truncate max-w-xs sm:max-w-md">
            {activity.title}
          </span>
        </nav>
      </div>

      {/* ── Experience Title & Quick Highlights Header ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {activity.badge && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FF6500] text-white shadow-xs">
                  {activity.badge}
                </span>
              )}
              {activity.category && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#1A73E8]/10 text-[#1A73E8] border border-[#1A73E8]/20">
                  {activity.category}
                </span>
              )}
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% Child Safety Approved
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight">
              {activity.title}
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl leading-relaxed">
              {activity.subTitle || activity.overview}
            </p>
          </div>

          {/* Concierge Highlight */}
          <div className="lg:text-right shrink-0">
            <span className="text-xs text-gray-500 uppercase tracking-wider block font-semibold">
              Family Experience
            </span>
            <span className="text-sm font-bold text-[#FF6500] block mt-0.5">
              Curated by Ominiyet Concierge
            </span>
            <span className="text-[11px] text-emerald-700 font-medium block mt-0.5">
              Guide, Private Transfer &amp; Refreshments Included
            </span>
          </div>
        </div>
      </div>

      {/* ── Main Media Section (Photos Gallery & Video Walkthrough) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        {/* Media Selector Tabs (Photos / Video) */}
        {activity.videoUrl && (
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
              <span>Video Experience Walkthrough</span>
            </button>
          </div>
        )}

        {/* Media Display Container */}
        {activeMediaTab === "photos" ? (
          <div className="space-y-4">
            {/* Primary Featured Photo */}
            <div className="relative h-[320px] sm:h-[480px] lg:h-[540px] w-full rounded-3xl overflow-hidden shadow-md bg-stone-900 group">
              <img
                src={selectedImage || activity.image}
                alt={activity.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between text-white text-xs gap-2">
                <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full font-semibold border border-white/20">
                  {activity.location} · Suitable for {activity.ageGroup}
                </span>
                <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white/90">
                  Photo {galleryList.indexOf(selectedImage) + 1 || 1} of {galleryList.length}
                </span>
              </div>
            </div>

            {/* Thumbnails Strip */}
            {galleryList.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
                {galleryList.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-20 sm:w-28 h-16 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      selectedImage === img
                        ? "border-[#FF6500] scale-98 shadow-md"
                        : "border-transparent opacity-75 hover:opacity-100 hover:border-gray-300"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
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
                title={`${activity.title} Video Walkthrough`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : isDirectVideo ? (
              <video
                src={activity.videoUrl}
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

      {/* ── 2-Column Content Layout (Booking.com style) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column (8 cols): Specs, Overview, Features, Safety Guidelines */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quick Specs Badges Box */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-xs">
              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                Experience Highlights &amp; Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Age Group
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <Users className="w-4 h-4 text-[#FF6500] shrink-0" />
                    <span>{activity.ageGroup || "All Ages"}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Duration
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E]">
                    <Clock className="w-4 h-4 text-[#1A73E8] shrink-0" />
                    <span>{activity.duration || "2 - 4 Hours"}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 sm:col-span-2">
                  <span className="text-[11px] font-semibold text-gray-500 block mb-0.5">
                    Location &amp; Distance
                  </span>
                  <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#1A1A2E] truncate">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">{activity.location || "Southern Sri Lanka"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Overview / Long Story */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-[#1A1A2E]">
                About {activity.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {activity.overview || activity.subTitle}
              </p>
            </div>

            {/* Booking.com-Style Features & Inclusions Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h2 className="text-base sm:text-lg font-bold text-[#1A1A2E] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FF6500]" />
                  <span>What&apos;s Included for Children &amp; Parents</span>
                </h2>
                <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {activity.features.length} Included Inclusions
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activity.features.map((feat, i) => (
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

            {/* Child Safety Guidelines & House Rules ("not allowed things" / restrictions) */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <h2 className="text-base sm:text-lg font-bold text-[#1A1A2E] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-amber-600" />
                  <span>Child Safety Guidelines &amp; Not Allowed</span>
                </h2>
                <span className="text-xs text-amber-700 font-semibold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  Parent Guidelines
                </span>
              </div>

              <div className="space-y-3">
                {activity.safetyRules && activity.safetyRules.length > 0 ? (
                  activity.safetyRules.map((rule, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 bg-amber-50/60 rounded-xl border border-amber-100 text-xs sm:text-sm text-amber-900"
                    >
                      <div className="w-5 h-5 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Ban className="w-3 h-3" />
                      </div>
                      <span className="leading-snug">{rule}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-gray-500">
                    Standard child safety rules apply: Adult supervision required at all times; certified life vests provided.
                  </div>
                )}
              </div>

              {/* Safety Assurance Note */}
              <div className="pt-3 border-t border-gray-100 text-xs text-gray-600 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  All family expeditions are conducted by experienced, background-checked chauffeurs and guides.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Floating Booking / Inquiry Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-lg space-y-6">
              {/* Experience Header */}
              <div>
                <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                  Private Family Experience
                </span>
                <h3 className="text-xl font-extrabold text-[#1A1A2E]">
                  Inquire &amp; Reserve
                </h3>
                <div className="mt-2 text-xs text-emerald-700 flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Private Chauffeur &amp; Child Safety Equipment Included</span>
                </div>
              </div>

              {/* Inclusions summary */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2 text-xs text-gray-700">
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Private Door-to-Door Villa Chauffeur</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Child Booster Seats Available</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>All Entrance Passes &amp; Permits Included</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Fresh Coconuts &amp; Kid Refreshments</span>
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
                  <span>Plan on WhatsApp</span>
                </a>

                <a
                  href="tel:+94706459413"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-gray-300 hover:bg-gray-50 active:scale-98 text-gray-800 font-semibold text-xs transition-all text-center"
                >
                  <span>Call Family Host: +94 70 645 9413</span>
                </a>
              </div>

              {/* Concierge Guarantee */}
              <div className="pt-4 border-t border-gray-100 flex items-start gap-2.5 text-[11px] text-gray-500">
                <HeartHandshake className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                <span>
                  Our family concierge will customize schedules, nap breaks, and meal stops tailored to your children&apos;s routine.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Recommended Family Activities Section ── */}
      {otherActivities.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                More Family Fun
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">
                Other Unmissable Activities for Kids
              </h2>
            </div>
            <Link
              href="/for-kids"
              className="text-xs font-bold text-[#1A73E8] hover:underline flex items-center gap-1"
            >
              <span>View All Activities</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherActivities.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="relative h-56 bg-stone-900 group overflow-hidden">
                  <img
                    src={a.primaryImage || a.image}
                    alt={a.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-semibold bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {a.location} · {a.ageGroup}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1A2E] mb-1">{a.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                      {a.subTitle || a.overview}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link
                      href={`/for-kids/${a.slug || a.id}`}
                      className="px-4 py-2 rounded-full border border-gray-300 hover:border-[#1A7A6E] text-xs font-bold text-gray-700 hover:text-[#1A7A6E] transition-all"
                    >
                      View Details
                    </Link>

                    <a
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(
                        `Hi Ominiyet Villa! I'm interested in the kids experience: "${a.title}". Can you help us arrange this?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-xs transition-all"
                    >
                      Plan on WhatsApp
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
