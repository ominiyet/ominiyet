"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Calendar as CalendarIcon,
  MapPin,
  Sparkles,
  ArrowLeft,
  ChevronRight,
  ShieldAlert,
  Play,
  HeartHandshake,
  CheckCircle2,
  Clock,
  Car,
  Compass,
} from "lucide-react";
import {
  fetchEventBySlug,
  fetchActiveEvents,
  EventItem,
  getYouTubeEmbedUrl,
} from "@/lib/eventData";

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [event, setEvent] = useState<EventItem | null>(null);
  const [allEvents, setAllEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [foundEvent, list] = await Promise.all([
          fetchEventBySlug(slug),
          fetchActiveEvents(),
        ]);
        setEvent(foundEvent);
        setAllEvents(list);
      } catch (err) {
        console.error("Error loading event detail:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0E131F] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#FF6500] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold tracking-wide text-white/80">
            Loading Sri Lanka Island Event...
          </p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-[#0E131F] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl mb-4">
          🏮
        </div>
        <h1 className="text-2xl font-bold mb-2">Event Not Found</h1>
        <p className="text-sm text-white/60 max-w-md mb-6">
          The requested island event or festival could not be located in our 2026 calendar.
        </p>
        <Link
          href="/events"
          className="px-6 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05900] text-white text-xs font-bold transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Events Calendar</span>
        </Link>
      </div>
    );
  }

  const youtubeEmbedUrl = getYouTubeEmbedUrl(event.youtubeVideoUrl);
  const isPoya = event.category === "POYA" || event.title.toLowerCase().includes("poya");

  const whatsappMessage = `Hi Ominiyet Villa Concierge, I would like to inquire about attending the event: "${event.title}" (${event.date} at ${event.location}). Could you assist with private chauffeur transfers and local arrangements?`;
  const whatsappUrl = `https://wa.me/94706459413?text=${encodeURIComponent(whatsappMessage)}`;

  // Filter other events for recommendations
  const otherEvents = allEvents.filter((e) => e.slug !== event.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0E131F] text-white font-sans selection:bg-[#FF6500] selection:text-white pb-24">
      {/* ── Breadcrumb Bar ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-4">
        <nav className="flex items-center gap-2 text-xs text-white/60">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/40" />
          <Link href="/events" className="hover:text-white transition-colors">
            Events & Festivals
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/40" />
          <span className="text-[#FF6500] font-semibold truncate max-w-[200px] sm:max-w-none">
            {event.title}
          </span>
        </nav>
      </div>

      {/* ── Header Title & Meta ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-2xl">{event.icon}</span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {event.badge || event.category || "Cultural Event"}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white/90">
                2026 Calendar
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              {event.title}
            </h1>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-white/70 flex-wrap">
              <span className="flex items-center gap-1.5 text-[#FF6500] font-semibold">
                <CalendarIcon className="w-4 h-4" />
                <span>{event.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-white/90">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{event.location}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-900/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Inquire With Concierge</span>
            </a>
            <Link
              href="/events"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Full Calendar
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main Media Display (YouTube Video or Image) ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl aspect-video max-h-[560px] w-full">
          {youtubeEmbedUrl ? (
            <iframe
              src={youtubeEmbedUrl}
              title={event.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : event.imageUrl ? (
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-[#1A1A2E] to-[#2D1B36] text-7xl p-8">
              <span>{event.icon}</span>
              <p className="text-sm font-medium text-white/60 mt-4">
                Sri Lanka Island Event 2026
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Content Grid: Details & Floating Concierge Card ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Event Overview & Foreigner Tourist Guide */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF6500]" />
                <span>About This Celebration</span>
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
                {event.description}
              </p>
            </div>

            {/* Foreigner Visitor Etiquette & Practical Guidance */}
            <div className="bg-linear-to-br from-amber-500/10 via-white/5 to-transparent border border-amber-500/20 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-xs sm:text-sm">
                  Visitor Etiquette & Cultural Guidance
                </h3>
              </div>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed whitespace-pre-line">
                {event.details ||
                  (isPoya
                    ? "Full moon Poya holidays are sacred throughout Sri Lanka. Devotees visit Buddhist temples dressed in modest white attire covering shoulders and knees. Footwear and hats must be removed before entering temple courtyards. In observance of religious sanctity, meat butchering and alcoholic beverage sales are closed across the island by law on all Poya days."
                    : "Plan your visit in advance as local celebrations draw joyful crowds. Dress respectfully in light, breathable clothing, and observe sacred sanctuary rules when visiting temple courtyards or historical ruins.")}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs text-white/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>White/modest light attire recommended</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Remove footwear at sacred grounds</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ask permission before flash photography</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Chauffeur pick-up and drop-off available</span>
                </div>
              </div>
            </div>

            {/* Experience Highlights with Villa Assistance */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#FF6500]" />
                <span>How Ominiyet Villa Prepares Your Visit</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Car className="w-4 h-4 text-[#FF6500]" />
                    <span>Private Chauffeur Transfer</span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Door-to-door air-conditioned transport directly from our villa in Habaraduwa to the event grounds.
                  </p>
                </div>

                <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-sm">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Auspicious Timings & Seating</span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Our concierge advises optimal arrival windows and reserves prime grandstand or temple courtyard viewing spots.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Concierge Inquiry Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#1A1A2E] border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6">
              <div>
                <span className="text-xs font-bold text-[#FF6500] uppercase tracking-wider block mb-1">
                  Private Concierge Service
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  Experience This Celebration
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Enjoy tailored local access, private vehicle transfers, and guided cultural accompaniment.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex items-center justify-between text-white/80 py-1 border-b border-white/5">
                  <span className="text-white/60">Date:</span>
                  <span className="font-semibold text-white">{event.date}</span>
                </div>
                <div className="flex items-center justify-between text-white/80 py-1 border-b border-white/5">
                  <span className="text-white/60">Location:</span>
                  <span className="font-semibold text-white text-right truncate max-w-[180px]">
                    {event.location}
                  </span>
                </div>
                <div className="flex items-center justify-between text-white/80 py-1 border-b border-white/5">
                  <span className="text-white/60">Category:</span>
                  <span className="font-semibold text-[#FF6500]">
                    {event.category || "Special Event"}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm text-center shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Reserve Chauffeur & Assistance</span>
                </a>

                <Link
                  href="/events"
                  className="w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-semibold text-xs text-center block transition-colors border border-white/10"
                >
                  Browse 2026 Calendar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recommendations: More Celebrations ── */}
      {otherEvents.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-white/10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs font-bold text-[#FF6500] uppercase tracking-wider mb-1">
                Explore The Island
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Other Unmissable Celebrations
              </h3>
            </div>
            <Link
              href="/events"
              className="text-xs sm:text-sm font-semibold text-[#FF6500] hover:underline"
            >
              View Full 2026 Calendar
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherEvents.map((oe) => (
              <Link
                key={oe.slug}
                href={`/events/${oe.slug}`}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-[#FF6500]/50 hover:bg-white/[0.07] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl group-hover:scale-110 transition-transform">
                      {oe.icon}
                    </span>
                    <span className="text-xs font-semibold text-[#FF6500]">
                      {oe.date}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-[#FF6500] transition-colors mb-2">
                    {oe.title}
                  </h4>
                  <p className="text-xs text-white/60 line-clamp-2">
                    {oe.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-white/60">
                  <span className="flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{oe.location}</span>
                  </span>
                  <span className="text-[#FF6500] font-semibold">View →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
