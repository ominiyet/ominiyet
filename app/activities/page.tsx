"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Compass,
  Clock,
  Users,
  ShieldCheck,
  Star,
  Check,
  ArrowRight,
  Sparkles,
  Flame,
  Search,
  Filter,
  CheckCircle2,
  DollarSign,
  HeartHandshake,
} from "lucide-react";
import { fetchActiveExperiences } from "@/lib/experienceData";

interface Activity {
  id: string;
  category: "wildlife" | "train" | "whales" | "culture" | "surfing" | "trekking" | "wellness";
  categoryLabel: string;
  title: string;
  location: string;
  duration: string;
  groupSize: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  price: number;
  pricePer: string;
  image: string;
  description: string;
  inclusions: string[];
  bestSeason: string;
  rating: number;
  reviewCount: number;
  popular?: boolean;
}

const ACTIVITIES: Activity[] = [
  {
    id: "yala-safari",
    category: "wildlife",
    categoryLabel: "Wildlife Safari",
    title: "Yala National Park Leopard & Elephant Safari",
    location: "Yala, Southern / Uva Province",
    duration: "4 – 5 Hours (Morning or Afternoon)",
    groupSize: "1 – 6 Guests per Jeep",
    difficulty: "Easy",
    price: 65,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=900&q=80",
    description:
      "Journey deep into the jungle in a customized open-roof 4x4 safari cruiser with an experienced wildlife tracker to spot leopards, elephants, sloth bears, and crocodiles.",
    inclusions: ["Private 4x4 Safari Jeep", "Expert Wildlife Tracker", "Park Entry Tickets & Taxes", "Cold Water & Tropical Fruits", "Hotel Pickup in Tissa/Yala"],
    bestSeason: "Feb – Jul (Peak leopard viewing)",
    rating: 4.9,
    reviewCount: 312,
    popular: true,
  },
  {
    id: "kandy-ella-train",
    category: "train",
    categoryLabel: "Scenic Trains",
    title: "Kandy to Ella Highland Train Journey",
    location: "Central Highlands (Kandy / Nanu Oya / Ella)",
    duration: "6 – 7 Hours (or 3.5h scenic section)",
    groupSize: "Flexible (Reserved Seats)",
    difficulty: "Easy",
    price: 35,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=900&q=80",
    description:
      "Cross emerald tea estates, mist-shrouded mountain passes, and cascading waterfalls on what is globally acclaimed as the most scenic train journey on earth.",
    inclusions: ["Pre-Reserved 1st / 2nd Class Observation Tickets", "Luggage Transfer by Private Chauffeur", "Driver Station Meet & Greet", "Tea Tasting Voucher"],
    bestSeason: "Year-Round (Best views: Dec – May)",
    rating: 5.0,
    reviewCount: 489,
    popular: true,
  },
  {
    id: "mirissa-whale-watch",
    category: "whales",
    categoryLabel: "Whale Watching",
    title: "Mirissa Blue Whale & Dolphin Ocean Safari",
    location: "Mirissa Harbour, Southern Coast",
    duration: "3 – 5 Hours (Starts 06:30 AM)",
    groupSize: "Small Group or Private Yacht",
    difficulty: "Easy",
    price: 55,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=900&q=80",
    description:
      "Venture into the warm Indian Ocean to witness the Earth's largest creatures — Blue Whales, Bryde's Whales, and acrobatic Spinner Dolphins in their natural migration route.",
    inclusions: ["Coast-Guard Registered Boat", "Life Jackets & Marine Safety Gear", "Light Breakfast & Fresh King Coconut", "Certified Marine Naturalist Guide"],
    bestSeason: "Nov – Apr (Calm waters & peak sightings)",
    rating: 4.8,
    reviewCount: 275,
    popular: true,
  },
  {
    id: "sigiriya-pidurangala",
    category: "culture",
    categoryLabel: "Cultural & Heritage",
    title: "Sigiriya Lion Rock & Pidurangala Sunrise Expedition",
    location: "Sigiriya, Cultural Triangle",
    duration: "Full Day (or Half Day Sunrise)",
    groupSize: "Private Tour",
    difficulty: "Moderate",
    price: 50,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=900&q=80",
    description:
      "Ascend King Kashyapa's 5th-century citadel in the sky, explore ancient water gardens and ceiling frescoes, followed by sunset views from nearby Pidurangala monastery.",
    inclusions: ["Government Licensed Archaeological Guide", "Bottled Mineral Water", "Air-Conditioned Transfer", "Sigiriya Museum Visit"],
    bestSeason: "Year-Round (Dry: Jan – Sep)",
    rating: 4.9,
    reviewCount: 420,
    popular: true,
  },
  {
    id: "weligama-surfing",
    category: "surfing",
    categoryLabel: "Water Sports & Surfing",
    title: "Weligama Bay Surf Lesson & Board Hire",
    location: "Weligama Beach, South Coast",
    duration: "2 Hours (Beginner to Intermediate)",
    groupSize: "1-on-1 or Small Duo",
    difficulty: "Easy",
    price: 30,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=900&q=80",
    description:
      "Learn to ride gentle rolling waves on Weligama's safe, soft sandy bottom. Taught by certified ISA surf instructors with personalized photo review.",
    inclusions: ["Certified Surf Coach", "Quality Soft-Top Surfboard & Rashguard", "Beach Safety & Paddle Briefing", "Fresh Coconut Water After Session"],
    bestSeason: "Oct – Apr (Ideal swell conditions)",
    rating: 4.9,
    reviewCount: 198,
  },
  {
    id: "ella-rock-trek",
    category: "trekking",
    categoryLabel: "Hill Country Treks",
    title: "Ella Rock & Little Adam's Peak Ridge Trek",
    location: "Ella, Badulla District",
    duration: "4 – 5 Hours (Morning Trek)",
    groupSize: "Private Guide",
    difficulty: "Moderate",
    price: 30,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=900&q=80",
    description:
      "Trek through rubber forests, tea plantations, and ridge lines culminating in breathtaking views across Ella Gap towards the southern plains and Indian Ocean.",
    inclusions: ["Local Village Hiking Guide", "Fresh Fruit & Energy Snacks", "Trek Along Active Tea Rail Line", "Waterfall Dip at Ravana"],
    bestSeason: "Year-Round (Best: Jan – May)",
    rating: 4.8,
    reviewCount: 164,
  },
  {
    id: "galle-cinnamon-wellness",
    category: "wellness",
    categoryLabel: "Ayurvedic Wellness",
    title: "Authentic Ayurvedic Rejuvenation & Herbal Bath",
    location: "Unawatuna & Galle Coast",
    duration: "2.5 Hours",
    groupSize: "Private / Couples",
    difficulty: "Easy",
    price: 45,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80",
    description:
      "Harmonize body and mind with authentic Ceylon herbal oils, full-body abhyanga massage, herbal steam bath, and traditional herbal tea consultation.",
    inclusions: ["Full Body Herbal Oil Massage", "Warm Shirodhara Oil Flow", "Herbal Steam Bath", "Fresh Herbal Infusion Drink"],
    bestSeason: "Year-Round",
    rating: 5.0,
    reviewCount: 142,
  },
  {
    id: "udawalawe-elephants",
    category: "wildlife",
    categoryLabel: "Wildlife Safari",
    title: "Udawalawe Elephant Transit Home & Safari",
    location: "Udawalawe National Park",
    duration: "4 Hours",
    groupSize: "1 – 6 Guests per Jeep",
    difficulty: "Easy",
    price: 60,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1551817958-c5b51e7b1a13?w=900&q=80",
    description:
      "Observe 500+ wild Asian elephants roaming open grasslands, plus a visit to the Elephant Transit Home to watch rehabilitated orphaned calves feeding.",
    inclusions: ["4x4 Safari Jeep & Park Ranger", "All Entry Permits & Transit Home Ticket", "High-Powered Wildlife Binoculars", "Refreshments & Water"],
    bestSeason: "Year-Round (Guaranteed sightings)",
    rating: 4.9,
    reviewCount: 220,
  },
];

export default function ActivitiesPage() {
  const [activitiesList, setActivitiesList] = useState<Activity[]>(ACTIVITIES);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    async function load() {
      const data = await fetchActiveExperiences();
      if (data && data.length > 0) {
        const mapped: Activity[] = data.map((exp) => {
          const existing = ACTIVITIES.find(
            (a) => a.id === exp.id || a.id === exp.slug || a.category === exp.slug
          );
          let category: any = "wildlife";
          if (
            ["wildlife", "train", "whales", "culture", "surfing", "trekking", "wellness"].includes(
              exp.slug
            )
          ) {
            category = exp.slug;
          } else if (existing) {
            category = existing.category;
          }

          return {
            id: exp.slug || exp.id,
            category,
            categoryLabel: existing?.categoryLabel || exp.title,
            title: existing?.title || exp.title,
            location: existing?.location || "Sri Lanka Island-Wide",
            duration: existing?.duration || "Half Day / Flexible",
            groupSize: existing?.groupSize || "Private / Small Group",
            difficulty: existing?.difficulty || "Easy",
            price: existing?.price || 45,
            pricePer: existing?.pricePer || "per person",
            image:
              exp.image ||
              existing?.image ||
              "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=900&q=80",
            description: exp.description || existing?.description || "",
            inclusions:
              existing?.inclusions || [
                "Dedicated Local Guide",
                "Park / Sanctuary Entry",
                "Chilled Tropical Water",
              ],
            bestSeason: existing?.bestSeason || "Year-Round",
            rating: existing?.rating || 4.9,
            reviewCount: existing?.reviewCount || 180,
            popular: true,
          };
        });
        setActivitiesList(mapped);
      }
    }
    load();
  }, []);

  const categories = [
    { id: "all", label: "All Activities" },
    { id: "wildlife", label: "Wildlife Safari" },
    { id: "train", label: "Scenic Trains" },
    { id: "whales", label: "Whale Watching" },
    { id: "culture", label: "Culture & Heritage" },
    { id: "surfing", label: "Surfing & Ocean" },
    { id: "trekking", label: "Trekking & Hiking" },
    { id: "wellness", label: "Ayurveda & Spa" },
  ];

  const filteredActivities = activitiesList.filter((act) => {
    const matchesCategory = selectedCategory === "all" || act.category === selectedCategory;
    const matchesQuery =
      act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-20 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#20203a] text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[360px] bg-[#1A7A6E]/20 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A7A6E]/30 border border-[#1A7A6E]/50 text-emerald-300 text-xs sm:text-sm font-semibold mb-6">
            <Compass className="w-4 h-4 text-[#FF6500]" />
            <span>Handcrafted Day Tours & Island Encounters</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Extraordinary <span className="text-[#FF6500]">Activities</span> Across Sri Lanka
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            From sunrise leopard safaris to vintage highland train rides and private ocean whale watching — book verified local experiences with transparent upfront rates.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20 shadow-xl flex items-center gap-3">
            <Search className="w-5 h-5 text-white/60 ml-3 shrink-0" />
            <input
              type="text"
              placeholder="Search experiences (e.g. safari, train, whales, surfing)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-white placeholder-white/50 text-sm focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-white/60 hover:text-white text-xs px-2"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Filter Tabs ── */}
      <section className="sticky top-[100px] z-30 bg-white/95 backdrop-blur-md border-b border-[#D4DDE5] py-4 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1300px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#1A1A2E] text-white shadow"
                    : "bg-[#F7F3ED] text-[#5C6B7A] hover:bg-stone-200 hover:text-[#1A1A2E]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#5C6B7A] font-medium hidden md:inline shrink-0">
            Showing {filteredActivities.length} experiences
          </span>
        </div>
      </section>

      {/* ── Activities Grid ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#D4DDE5] p-8">
            <Compass className="w-12 h-12 text-[#FF6500] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">No matching activities found</h3>
            <p className="text-sm text-[#5C6B7A] mb-6">Try searching for something else or reset your filters.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-lg bg-[#1A1A2E] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredActivities.map((act) => (
              <div
                key={act.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#D4DDE5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-60 w-full overflow-hidden bg-stone-900">
                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1A1A2E] text-xs font-bold px-3 py-1 rounded-full shadow">
                    {act.categoryLabel}
                  </div>

                  {act.popular && (
                    <div className="absolute top-4 right-4 bg-[#FF6500] text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <Flame className="w-3 h-3" />
                      <span>Popular</span>
                    </div>
                  )}

                  {/* Price overlay on image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-white/80 text-[11px] font-medium">{act.location}</p>
                      <h3 className="text-lg font-bold text-white leading-tight mt-0.5 line-clamp-1">
                        {act.title}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs text-white/80 block">{act.pricePer}</span>
                      <span className="text-2xl font-black text-amber-300">${act.price}</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta stats */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C6B7A] pb-4 mb-4 border-b border-[#D4DDE5]">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF6500]" />
                        <span>{act.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#1A7A6E]" />
                        <span>{act.groupSize}</span>
                      </div>
                      <div className="flex items-center gap-1 ml-auto">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-[#1A1A2E]">{act.rating}</span>
                        <span className="text-stone-400">({act.reviewCount})</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-5">
                      {act.description}
                    </p>

                    {/* What's included checklist */}
                    <div className="bg-[#F7F3ED] rounded-xl p-3.5 mb-5 border border-[#D4DDE5]/80">
                      <span className="text-[11px] font-bold text-[#1A1A2E] uppercase tracking-wider block mb-2">
                        Included in this package:
                      </span>
                      <div className="space-y-1.5">
                        {act.inclusions.slice(0, 3).map((inc, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                            <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-[#D4DDE5] flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#5C6B7A] font-medium">
                      Best: {act.bestSeason}
                    </span>

                    <Link
                      href={`/book?activity=${act.id}`}
                      className="px-4 py-2.5 rounded-lg bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow transition-colors flex items-center gap-1.5"
                    >
                      <span>Book Activity</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Assurance Strip ── */}
        <div className="mt-16 bg-white rounded-2xl border border-[#D4DDE5] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-teal-50 text-[#1A7A6E] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#1A1A2E] mb-1">100% Certified Guides & Jeeps</h4>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                All activities are conducted with licensed local guides and safety-inspected equipment.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-50 text-[#FF6500] shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#1A1A2E] mb-1">Transparent Upfront Pricing</h4>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Park entrance permits and taxes are included where stated. Zero unexpected surcharges.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#1A1A2E] mb-1">Direct Host Coordination</h4>
              <p className="text-xs text-[#5C6B7A] leading-relaxed">
                Instant WhatsApp support directly from our Unawatuna team at +94 71 491 1257 before and during your trip.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
