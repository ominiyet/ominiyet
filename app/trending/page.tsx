"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Flame,
  Camera,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Star,
  CheckCircle2,
  TrendingUp,
  Share2,
  Eye,
  Compass,
} from "lucide-react";
import { fetchActiveUnmissableSpots } from "@/lib/unmissableSpotData";

interface TrendingSpot {
  id: string;
  rank: string;
  title: string;
  location: string;
  category: "Photography" | "Iconic" | "Nature" | "Adventure" | "Coastal";
  tagline: string;
  image: string;
  bestTime: string;
  crowdLevel: "Moderate" | "High" | "Low";
  highlights: string[];
  photoTip: string;
  viewsThisMonth: string;
  badge: string;
}

const TRENDING_SPOTS: TrendingSpot[] = [
  {
    id: "nine-arch",
    rank: "#01",
    title: "Demodara Nine Arch Bridge",
    location: "Ella, Badulla District",
    category: "Iconic",
    tagline: "Highland tea train crossing a 100-year-old stone viaduct encircled by emerald jungle.",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1000&q=80",
    bestTime: "06:30 AM & 09:15 AM (Morning trains)",
    crowdLevel: "High",
    highlights: ["British colonial stone masonry with zero steel", "Jungle café viewing decks", "Walking along active rail tracks"],
    photoTip: "Position yourself at the northern tea trail slope 15 mins prior to the blue train arrival for the classic curved angle.",
    viewsThisMonth: "28.4k",
    badge: "Viral Phenomenon",
  },
  {
    id: "sigiriya-sunrise",
    rank: "#02",
    title: "Sigiriya Lion Rock from Pidurangala",
    location: "Dambulla, Matale District",
    category: "Adventure",
    tagline: "Watch dawn break over the prehistoric forest canopy with the royal monolith silhouetted against gold skies.",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
    bestTime: "05:15 AM (Hike starts in dark)",
    crowdLevel: "High",
    highlights: ["360° panoramic sunrise view", "Ancient reclining Buddha cave", "Unmatched scale of Sigiriya fortress"],
    photoTip: "Bring a headlamp and wide-angle lens. Sit on the massive flat boulder facing south as the sun crests the eastern horizon.",
    viewsThisMonth: "34.1k",
    badge: "Must-Do 2026",
  },
  {
    id: "coconut-tree-hill",
    rank: "#03",
    title: "Coconut Tree Hill",
    location: "Mirissa, Southern Coast",
    category: "Coastal",
    tagline: "A dramatic reddish-terracotta headland crowned with towering curved palms meeting crashing turquoise waves.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
    bestTime: "05:45 PM (Sunset)",
    crowdLevel: "Moderate",
    highlights: ["Dramatic Indian Ocean backdrop", "Gentle ocean breeze", "Short 10-minute walk from Mirissa Beach"],
    photoTip: "Shoot facing south-west during golden hour; silhouette palm trunks against the orange-pink sunset reflections.",
    viewsThisMonth: "21.9k",
    badge: "Top Instagram Spot",
  },
  {
    id: "galle-ramparts",
    rank: "#04",
    title: "Galle Fort Lighthouse & Ramparts",
    location: "Galle, Southern Province",
    category: "Photography",
    tagline: "17th-century European ramparts guarding the sea, where crashing monsoon breakers meet white colonial lighthouses.",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1000&q=80",
    bestTime: "05:00 PM – 06:30 PM",
    crowdLevel: "Moderate",
    highlights: ["UNESCO protected living fort", "Flag Rock cliff jumpers", "Chic gelato shops and cobbled Dutch alleys"],
    photoTip: "Frame the white lighthouse with the leaning coconut trees and ancient coral stone rampart walls at sunset.",
    viewsThisMonth: "19.5k",
    badge: "UNESCO Heritage",
  },
  {
    id: "ambuluwawa",
    rank: "#05",
    title: "Ambuluwawa Biodiversity Tower",
    location: "Gampola, Central Province",
    category: "Adventure",
    tagline: "Spiral stairway in the clouds reaching into thin air, offering dizzying 360-degree mountain peak vistas.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1000&q=80",
    bestTime: "08:30 AM (Clear morning skies)",
    crowdLevel: "Moderate",
    highlights: ["Multi-religious sanctuary", "Spiral climb for adrenaline seekers", "Surreal sci-fi tower aesthetics"],
    photoTip: "Have a travel partner take an upward-angled shot as you climb the narrowing spiral staircase near the summit.",
    viewsThisMonth: "23.7k",
    badge: "Adrenaline Favorite",
  },
  {
    id: "yala-leopard",
    rank: "#06",
    title: "Yala National Park Block 1",
    location: "Ruhuna, Hambantota",
    category: "Nature",
    tagline: "The highest leopard density on planet Earth — wild Sri Lankan leopards relaxing atop sun-baked granitic rocks.",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1000&q=80",
    bestTime: "06:00 AM Dawn & 03:30 PM Dusk",
    crowdLevel: "Moderate",
    highlights: ["Sri Lankan Leopard (Panthera pardus kotiya)", "Sloth bears & Asian elephants", "Untamed coastal wilderness"],
    photoTip: "Pack a 300mm+ telephoto zoom. Request an open-top modified 4x4 safari jeep with our experienced wildlife trackers.",
    viewsThisMonth: "16.8k",
    badge: "Wild Safari",
  },
];

const REASONS_2026 = [
  {
    stat: "#1",
    title: "Best Country in the World for 2026",
    desc: "Recognized internationally by leading travel publications for safety, affordability, raw biodiversity, and warmth of hospitality.",
  },
  {
    stat: "100%",
    title: "Direct Host Support & Private Chauffeur",
    desc: "Travel stress-free with verified local English-speaking drivers, air-conditioned hybrid/SUV fleets, and zero hidden costs.",
  },
  {
    stat: "8 UNESCO",
    title: "Ancient Wonders in One Island",
    desc: "From 2,500-year-old Buddhist capitals to primeval rainforest reserves within easy driving distance.",
  },
];

export default function TrendingPage() {
  const [spotsList, setSpotsList] = useState<TrendingSpot[]>(TRENDING_SPOTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    async function load() {
      const data = await fetchActiveUnmissableSpots();
      if (data && data.length > 0) {
        const mapped: TrendingSpot[] = data.map((spot, idx) => {
          const existing = TRENDING_SPOTS.find(
            (s) => s.id === spot.id || s.id === spot.destinationSlug
          );
          return {
            id: spot.destinationSlug || spot.id,
            rank: `#0${idx + 1}`,
            title: spot.title,
            location: existing?.location || "Sri Lanka",
            category: (existing?.category || "Iconic") as any,
            tagline: spot.sub || existing?.tagline || "",
            image:
              spot.image ||
              existing?.image ||
              "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1000&q=80",
            bestTime: existing?.bestTime || "Sunrise & Early Morning",
            crowdLevel: existing?.crowdLevel || "Moderate",
            highlights: existing?.highlights || [
              spot.tag,
              "Spectacular photography viewpoint",
              "Private chauffeur dropoff available",
            ],
            photoTip:
              existing?.photoTip ||
              "Arrive 20 minutes before sunrise for golden atmospheric light.",
            viewsThisMonth: existing?.viewsThisMonth || "25k+",
            badge: spot.badge?.text || existing?.badge || "Trending",
          };
        });
        setSpotsList(mapped);
      }
    }
    load();
  }, []);

  const categories = ["All", "Iconic", "Adventure", "Coastal", "Photography", "Nature"];

  const filteredSpots =
    selectedCategory === "All"
      ? spotsList
      : spotsList.filter((s) => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-20 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#252542] text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF6500]/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 text-[#FF6500] text-xs sm:text-sm font-semibold mb-6 animate-pulse">
            <Flame className="w-4 h-4" />
            <span>Sri Lanka 2026 Viral Travel Collection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            The Most <span className="text-[#FF6500]">Trending & Viral</span> Spots in Sri Lanka
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Curated by Ominiyet&apos;s resident island travel experts. The iconic viewpoints, sunrise peaks, and coastal horizons capturing the world&apos;s imagination right now.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/packages"
              className="px-6 py-3.5 rounded-lg bg-[#FF6500] hover:bg-[#e05800] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#FF6500]/30 transition-all flex items-center gap-2"
            >
              <span>Explore Tour Packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/book"
              className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-sm sm:text-base backdrop-blur-sm transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#FF6500]" />
              <span>Customise My Route</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Key Highlights 2026 Ticker ── */}
      <section className="border-b border-[#D4DDE5] bg-white py-8 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {REASONS_2026.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#F7F3ED]/60 border border-[#D4DDE5]/60">
              <span className="text-2xl sm:text-3xl font-black text-[#FF6500] shrink-0">
                {item.stat}
              </span>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[#1A1A2E] mb-1">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Main Content / Cards ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-[#D4DDE5]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] flex items-center gap-2">
              <TrendingUp className="w-7 h-7 text-[#FF6500]" />
              <span>Ranked Viral Spots</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6B7A] mt-1">
              Real-time popular attractions based on traveller inquiries & bookings
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-[#1A1A2E] text-white shadow-md"
                    : "bg-white border border-[#D4DDE5] text-[#5C6B7A] hover:border-[#1A1A2E] hover:text-[#1A1A2E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Spots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSpots.map((spot) => (
            <div
              key={spot.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image banner */}
              <div className="relative h-64 w-full overflow-hidden bg-stone-900">
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Rank Badge */}
                <div className="absolute top-4 left-4 bg-[#FF6500] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  {spot.rank} · {spot.badge}
                </div>

                {/* View count */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/20">
                  <Eye className="w-3.5 h-3.5 text-[#FF6500]" />
                  <span>{spot.viewsThisMonth} views</span>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{spot.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {spot.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4">
                    {spot.tagline}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-5">
                    {spot.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#1A1A2E]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Best time & photography tip box */}
                  <div className="bg-[#F7F3ED] rounded-xl p-3.5 border border-[#D4DDE5]/80 space-y-2 mb-5">
                    <div className="flex items-center gap-2 text-xs text-[#1A1A2E] font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#FF6500] shrink-0" />
                      <span><strong>Optimal Hour:</strong> {spot.bestTime}</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-[#5C6B7A]">
                      <Camera className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0 mt-0.5" />
                      <span><strong>Pro Photo Tip:</strong> {spot.photoTip}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#D4DDE5] flex items-center justify-between gap-3">
                  <Link
                    href={`/destinations?spot=${spot.id}`}
                    className="text-xs font-semibold text-[#1A7A6E] hover:text-[#135f55] flex items-center gap-1 transition-colors"
                  >
                    <span>View Destination</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/book?spot=${spot.id}`}
                    className="px-4 py-2 rounded-lg bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-semibold shadow-sm transition-colors"
                  >
                    Include in Trip
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Personalized Trip Advice CTA Box ── */}
        <div className="mt-16 bg-gradient-to-r from-[#1A1A2E] to-[#252542] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('https://images.unsplash.com/photo-1546853020-ca4909aef454?w=800&q=80')] bg-cover bg-center opacity-15 pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
              Tailored Route Planning
            </span>
            <h3 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
              Want to hit all these trending spots in a single seamless route?
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 font-light">
              Our travel specialists will map out a customized sequence with a dedicated chauffeur, timed perfectly for golden hour light and minimal crowds.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="px-6 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm shadow-lg shadow-[#FF6500]/30 transition-all"
              >
                Build My Itinerary Now
              </Link>
              <a
                href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'd%20love%20to%20plan%20a%20trip%20covering%20the%20trending%202026%20spots."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-lg shadow-[#25D366]/20 transition-all flex items-center gap-2"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
