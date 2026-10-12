"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Users,
  Car,
  Check,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  Star,
  Hotel,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Flame,
  PhoneCall,
  Search,
} from "lucide-react";
import { fetchActivePackages } from "@/lib/packageData";

type PackageCategory = "all" | "cultural" | "beach" | "wildlife" | "honeymoon" | "adventure";

interface ItineraryDay {
  day: number;
  title: string;
  desc: string;
}

interface TourPackage {
  id: string;
  category: PackageCategory;
  categoryLabel: string;
  title: string;
  badge: { text: string; color: "amber" | "teal" | "purple" };
  days: string;
  pax: string;
  vehicleType: string;
  price: number;
  pricePer: string;
  image: string;
  route: string;
  overview: string;
  inclusions: string[];
  itinerary: ItineraryDay[];
  hotels: string;
}

const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "cultural-triangle",
    category: "cultural",
    categoryLabel: "Cultural & Heritage",
    title: "Cultural Triangle & Hill Country Explorer",
    badge: { text: "★ Bestseller", color: "amber" },
    days: "7 Days / 6 Nights",
    pax: "2 – 12 Pax (Private)",
    vehicleType: "Private A/C Sedan or VIP Van",
    price: 680,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
    route: "Airport → Sigiriya → Polonnaruwa → Kandy → Ella → Colombo",
    overview:
      "The quintessential Sri Lanka journey: ascend King Kashyapa's sky fortress, explore sacred Buddhist cave temples in Dambulla, take the world's most scenic tea train, and stroll across Ella's Nine Arch Bridge.",
    inclusions: [
      "Dedicated English-speaking Chauffeur Guide",
      "6 Nights in Handpicked 4-Star Boutique Hotels",
      "Daily Breakfast Buffets included",
      "All Fuel, Highway Tolls & Vehicle Insurance",
      "Reserved 1st Class Kandy–Ella Train Tickets",
      "Airport Pickup & Dropoff",
    ],
    hotels: "Heritance Kandalama / Amaya Hills / 98 Acres Ella",
    itinerary: [
      { day: 1, title: "Airport Arrival & Transfer to Sigiriya", desc: "Meet your private chauffeur at CMB Airport. Scenic drive to the cultural heartland with an evening herbal spice garden visit." },
      { day: 2, title: "Sigiriya Rock Fortress & Dambulla Caves", desc: "Early morning climb of Sigiriya Rock before the heat. Afternoon exploration of the 2,000-year-old Dambulla Golden Cave Temple." },
      { day: 3, title: "Ancient Kingdom of Polonnaruwa & Minneriya Safari", desc: "Cycle through the preserved ruins of Polonnaruwa followed by an afternoon jeep safari to witness the great elephant gathering." },
      { day: 4, title: "Kandy Royal Capital & Sacred Tooth Relic", desc: "Drive to Kandy, visit the Temple of the Sacred Tooth Relic, and stroll around the scenic Kandy Lake and Royal Botanical Gardens." },
      { day: 5, title: "Scenic Train to Ella & Tea Plantations", desc: "Board the legendary blue train through misty pine forests and tea cascades to Ella. Sunset at Demodara Nine Arches." },
      { day: 6, title: "Little Adam's Peak & Ravana Falls", desc: "Morning ridge hike up Little Adam's Peak, visit Ravana Waterfall, followed by artisanal Ceylon tea tasting at a historic tea factory." },
      { day: 7, title: "Galle Fort Coastal Drive & Airport Departure", desc: "Descend to the southern coast, explore the 17th-century Galle Dutch Fort, and return via the Southern Expressway to CMB Airport." },
    ],
  },
  {
    id: "southern-coast",
    category: "beach",
    categoryLabel: "Beach & Coastal",
    title: "Southern Coast, Galle & Whale Safari",
    badge: { text: "Popular", color: "teal" },
    days: "5 Days / 4 Nights",
    pax: "2 – 8 Pax",
    vehicleType: "Private A/C Sedan / SUV",
    price: 495,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80",
    route: "Airport → Bentota → Galle & Unawatuna → Mirissa → Airport",
    overview:
      "Golden sand beaches, blue ocean whales, sunset cocktails on 400-year-old Dutch ramparts, and stay at our serene Ominiyet Villa in Unawatuna.",
    inclusions: [
      "Private Air-Conditioned Vehicle throughout",
      "4 Nights Coastal Luxury / Ominiyet Villa Stay",
      "Morning Blue Whale Watching Cruise in Mirissa",
      "Guided Walking Tour of Galle UNESCO Fort",
      "Madu River Mangrove Boat Safari",
      "Turtle Conservation Hatchery Visit",
    ],
    hotels: "Ominiyet Villa Unawatuna / Jetwing Lighthouse",
    itinerary: [
      { day: 1, title: "Arrival & Coastal Drive to Bentota", desc: "Airport greeting, express highway drive to Bentota beach. Relax with fresh king coconuts and ocean sunset." },
      { day: 2, title: "Madu River Safari & Galle Dutch Fort", desc: "Boat safari through mangrove tunnels and cinnamon islands. Afternoon guided walk along Galle Fort's historic ramparts." },
      { day: 3, title: "Mirissa Blue Whale Watching & Coconut Hill", desc: "Sunrise cruise into the Indian Ocean to spot blue whales and dolphins. Sunset photoshoot at iconic Coconut Tree Hill." },
      { day: 4, title: "Unawatuna Coral Reefs & Jungle Beach", desc: "Snorkel in turquoise waters, visit the Japanese Peace Pagoda, and indulge in a fresh seafood beach dinner under the stars." },
      { day: 5, title: "Colombo City Shopping & Airport Drop", desc: "Scenic highway transfer to Colombo for handicraft shopping at Barefoot & Odel before timely departure transfer." },
    ],
  },
  {
    id: "wild-leopard",
    category: "wildlife",
    categoryLabel: "Wildlife Safari",
    title: "Wild Sri Lanka: Leopards, Elephants & Cloud Forests",
    badge: { text: "Wildlife Special", color: "amber" },
    days: "8 Days / 7 Nights",
    pax: "2 – 6 Pax",
    vehicleType: "Private 4x4 & A/C Tour Vehicle",
    price: 890,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1000&q=80",
    route: "Colombo → Wilpattu → Sigiriya → Udawalawe → Yala → Colombo",
    overview:
      "An unmissable odyssey across Sri Lanka's top three national parks. Maximum wildlife sightings with dedicated naturalist guides and luxury safari tented lodges.",
    inclusions: [
      "3 Private 4x4 Safari Jeeps (Wilpattu, Udawalawe, Yala)",
      "All National Park Entry Permits and Wildlife Tracker Fees",
      "7 Nights in Jungle Eco-Lodges & Safari Camps",
      "All Meals in Safari Camps included",
      "Night safari nocturnal trail walk",
    ],
    hotels: "Cinnamon Wild Yala / Grand Udawalawe / Leopard Trails",
    itinerary: [
      { day: 1, title: "Arrival & Wilpattu Wilderness", desc: "Arrive and transfer to Wilpattu, Sri Lanka's largest and oldest national park known for its natural rainwater lakes (Villus)." },
      { day: 2, title: "Full Day Wilpattu Safari", desc: "Dawn-to-dusk safari tracking the elusive Sri Lankan leopard, sloth bears, and barking deer in peaceful seclusion." },
      { day: 3, title: "Transfer to Cultural Triangle & Minneriya", desc: "Drive to Habarana. Late afternoon jeep safari to witness the world-famous gathering of wild elephant herds." },
      { day: 4, title: "Sigiriya Morning Climb & Tea Country", desc: "Early morning hike up Sigiriya Lion Rock, followed by a scenic mountain drive into Nuwara Eliya cloud forest." },
      { day: 5, title: "Horton Plains World's End & Udawalawe", desc: "Hike to the 1,000m sheer precipice of World's End cliff. Afternoon descent to Udawalawe National Park." },
      { day: 6, title: "Udawalawe Elephant Sanctuary Safari", desc: "Open jeep safari with guaranteed encounters with hundreds of wild elephants. Visit the Elephant Transit Home." },
      { day: 7, title: "Yala National Park Block 1 Dawn Safari", desc: "Early morning game drive in Yala's premier leopard territory, followed by an evening riverbank relaxation camp." },
      { day: 8, title: "Scenic Highway Return to Airport", desc: "Breakfast with bird watching, expressway drive back to Colombo for your evening international flight." },
    ],
  },
  {
    id: "island-honeymoon",
    category: "honeymoon",
    categoryLabel: "Honeymoon & Romance",
    title: "Romantic Ceylon: Luxury Villa & Tea Castle Escape",
    badge: { text: "Romantic Escape", color: "purple" },
    days: "9 Days / 8 Nights",
    pax: "Couples Only",
    vehicleType: "Luxury Mercedes / Premium SUV",
    price: 1150,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000&q=80",
    route: "Airport → Tea Trails Hatton → Ella → Tangalle & Unawatuna → Airport",
    overview:
      "Designed exclusively for honeymooners seeking privacy, candlelit beach dinners, colonial tea planters' bungalows, private infinity pools, and couples' Ayurvedic spa retreats.",
    inclusions: [
      "Private Luxury Chauffeur in Premium Vehicle",
      "Romantic Candlelight Beach Dinner with Wine",
      "Couples 2-Hour Ayurvedic Rejuvenation Spa",
      "Private Tea Master Masterclass & Tasting",
      "Complimentary Champagne & Tropical Fruit Baskets",
    ],
    hotels: "Ceylon Tea Trails / Anantara Tangalle / Ominiyet Villa",
    itinerary: [
      { day: 1, title: "VIP Airport Meet & Transfer to Hatton Tea Trails", desc: "Warm floral greeting, private transfer into the emerald mountain valleys of Hatton. Stay in a restored colonial planter bungalow." },
      { day: 2, title: "Lake Castlereagh Kayak & Private Tea Tasting", desc: "Private kayak over mist-covered lake waters followed by high tea served on rolling manicured lawns." },
      { day: 3, title: "Scenic Observation Carriage to Ella", desc: "Private reserved rail journey to Ella. Check in to a cliffside luxury chalet with private plunge pool overlooking Ella Gap." },
      { day: 4, title: "Nine Arch Bridge Sunrise & Ravana Couples Spa", desc: "Private sunrise walking tour of Demodara Nine Arches, followed by couples herbal massage session." },
      { day: 5, title: "Descent to Tangalle's Secluded Bay", desc: "Drive to the southern coastline. Settle into a beachside luxury villa nestled between coconut palms." },
      { day: 6, title: "Private Catamaran Cruise & Dolphin Spotting", desc: "Chartered morning cruise with secluded swimming stops and champagne brunch on deck." },
      { day: 7, title: "Unawatuna & Ominiyet Villa Hospitality", desc: "Transfer to Unawatuna. Experience bespoke villa hospitality, private chef seafood barbecue dinner." },
      { day: 8, title: "Galle Fort Sunset Stroll & Antique Shopping", desc: "Evening guided discovery of Galle Fort's historic gems, jewelry boutiques, and artisan dining." },
      { day: 9, title: "Express Departure Transfer", desc: "Relaxed breakfast, private expressway transfer directly to CMB Airport departures." },
    ],
  },
  {
    id: "grand-odyssey",
    category: "adventure",
    categoryLabel: "Grand Island Odyssey",
    title: "The Grand 12-Day All-Island Expedition",
    badge: { text: "Comprehensive", color: "teal" },
    days: "12 Days / 11 Nights",
    pax: "2 – 14 Pax",
    vehicleType: "Private Tour Vehicle / VIP Coach",
    price: 1280,
    pricePer: "per person",
    image: "https://images.unsplash.com/photo-1546853020-ca4909aef454?w=1000&q=80",
    route: "Airport → Negombo → Sigiriya → Kandy → Nuwara Eliya → Ella → Yala → Mirissa → Galle → Colombo",
    overview:
      "The ultimate grand tour of Sri Lanka covering all major landmarks, ancient ruins, wildlife reserves, colonial cities, train journeys, and tropical coastlines.",
    inclusions: [
      "12 Days Dedicated Chauffeur Guide & Private Vehicle",
      "11 Nights 4-Star & 5-Star Accommodations",
      "All Breakfasts & 4 Special Curated Dinners",
      "All Monument & Safari Entry Tickets included",
      "Reserved Scenic Train Seats & Whale Watching Cruise",
    ],
    hotels: "Jetwing Vil Uyana / Grand Hotel Nuwara Eliya / Cinnamon Wild",
    itinerary: [
      { day: 1, title: "Arrival in Negombo Fishing Village", desc: "Arrive at CMB, seaside seafood dinner and beach relaxation." },
      { day: 2, title: "Dambulla Cave Temple & Sigiriya", desc: "Drive to cultural triangle, explore ancient monastery caves." },
      { day: 3, title: "Sigiriya Lion Rock & Polonnaruwa", desc: "Morning climb of rock fortress, afternoon royal palace ruins." },
      { day: 4, title: "Spice Gardens & Kandy Royal City", desc: "Visit Matale spice garden, Kandy Temple of the Tooth Relic." },
      { day: 5, title: "Royal Botanical Gardens & Tea Country", desc: "Explore Peradeniya botanical gardens, drive to Little England (Nuwara Eliya)." },
      { day: 6, title: "Scenic Train to Ella & Nine Arch Bridge", desc: "Iconic blue train journey, afternoon walk to Nine Arch Viaduct." },
      { day: 7, title: "Ella Rock & Little Adam's Peak", desc: "Panoramic mountain hiking with views across southern plains." },
      { day: 8, title: "Yala National Park Afternoon Safari", desc: "Game drive tracking leopards, sloth bears, and crocodiles." },
      { day: 9, title: "Mirissa Beach & Coconut Tree Hill", desc: "Coastal drive to Mirissa, sunset at palm tree headland." },
      { day: 10, title: "Blue Whale Ocean Cruise & Weligama", desc: "Morning whale watching expedition, evening surf lesson." },
      { day: 11, title: "Galle Fort Heritage Walk & Beach Dinner", desc: "Cobbled streets of Galle Fort, seaside lobster dinner." },
      { day: 12, title: "Colombo City Highlights & CMB Departure", desc: "Historic Colombo walking tour, transfer to airport for flight." },
    ],
  },
];

export default function PackagesPage() {
  const [packagesList, setPackagesList] = useState<TourPackage[]>(TOUR_PACKAGES);
  const [selectedCategory, setSelectedCategory] = useState<PackageCategory>("all");
  const [expandedPackage, setExpandedPackage] = useState<string | null>("cultural-triangle");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    async function load() {
      const data = await fetchActivePackages();
      if (data && data.length > 0) {
        const mapped: TourPackage[] = data.map((p) => {
          const existing = TOUR_PACKAGES.find(
            (tp) => tp.id === p.id || tp.id === p.slug
          );
          const parsedPrice =
            parseInt(p.price?.replace(/[^0-9]/g, "") || "680", 10) || 680;
          return {
            id: p.slug || p.id,
            category: (p.category || "cultural") as PackageCategory,
            categoryLabel:
              existing?.categoryLabel ||
              (p.category ? p.category.toUpperCase() : "Cultural & Heritage"),
            title: p.title,
            badge: {
              text: p.badge?.text || "Recommended",
              color:
                p.badge?.color === "amber" ||
                p.badge?.color === "teal" ||
                p.badge?.color === "blue" ||
                p.badge?.color === "orange"
                  ? (p.badge.color as any)
                  : "amber",
            },
            days: existing?.days || p.meta || "7 Days / 6 Nights",
            pax: existing?.pax || "2 – 8 Pax (Private)",
            vehicleType: existing?.vehicleType || "Private A/C Sedan or VIP Van",
            price: parsedPrice,
            pricePer: p.pricePer || "per person",
            image:
              p.image ||
              existing?.image ||
              "https://images.unsplash.com/photo-1588592886965-11f85ca4cc05?w=1000&q=80",
            route:
              existing?.route ||
              "Airport → Cultural Triangle → Hill Country → Galle",
            overview: p.description || existing?.overview || "",
            inclusions:
              p.inclusions?.length > 0
                ? p.inclusions
                : existing?.inclusions || [
                    "Dedicated English-speaking Chauffeur Guide",
                    "Boutique Accommodations with Breakfast",
                    "All Fuel, Highway Tolls & Vehicle Insurance",
                  ],
            itinerary: existing?.itinerary || [
              {
                day: 1,
                title: "Arrival & Cultural Warmth",
                desc: "VIP airport reception and scenic private transfer to your boutique lodge.",
              },
              {
                day: 2,
                title: "Heritage Landmarks & Nature",
                desc: "Guided monument exploration with dedicated local insights.",
              },
              {
                day: 3,
                title: "Scenic Highlands & Leisure",
                desc: "Panoramic mountain viewpoints and tea estate visits.",
              },
            ],
            hotels:
              existing?.hotels || "Handpicked 4-Star & 5-Star Boutique Accommodations",
          };
        });
        setPackagesList(mapped);
      }
    }
    load();
  }, []);

  const tabs: { id: PackageCategory; label: string }[] = [
    { id: "all", label: "All Packages" },
    { id: "cultural", label: "Cultural Triangle" },
    { id: "beach", label: "Beach & Coast" },
    { id: "wildlife", label: "Wildlife Safaris" },
    { id: "honeymoon", label: "Honeymoon & Luxury" },
    { id: "adventure", label: "Grand Odyssey" },
  ];

  const filteredPackages = packagesList.filter((pkg) => {
    const matchesCategory = selectedCategory === "all" || pkg.category === selectedCategory;
    const matchesSearch =
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.overview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-20 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#20203a] text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[350px] bg-[#FF6500]/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 text-[#FF6500] text-xs sm:text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>100% Tailored Private Itineraries</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Handcrafted <span className="text-[#FF6500]">Tour Packages</span> for Sri Lanka
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Every itinerary includes a dedicated private chauffeur, handpicked hotels, flexible schedules, and 24/7 host support. No rushed bus tours — travel at your own pace.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20 shadow-xl flex items-center gap-3">
            <Search className="w-5 h-5 text-white/60 ml-3 shrink-0" />
            <input
              type="text"
              placeholder="Search by destination or style (e.g. Sigiriya, Honeymoon, Whale)..."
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

      {/* ── Category Tabs ── */}
      <section className="sticky top-[100px] z-30 bg-white/95 backdrop-blur-md border-b border-[#D4DDE5] py-4 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1300px] mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === tab.id
                    ? "bg-[#1A1A2E] text-white shadow"
                    : "bg-[#F7F3ED] text-[#5C6B7A] hover:bg-stone-200 hover:text-[#1A1A2E]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#5C6B7A] font-medium hidden md:inline shrink-0">
            Showing {filteredPackages.length} packages
          </span>
        </div>
      </section>

      {/* ── Package List ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {filteredPackages.map((pkg) => {
          const isExpanded = expandedPackage === pkg.id;

          return (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Header / Summary Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
                {/* Image Section (5 cols) */}
                <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[280px] rounded-2xl overflow-hidden shadow-inner bg-stone-900 group">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-[#FF6500] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    {pkg.badge.text}
                  </div>

                  {/* Days badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                    {pkg.days}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs text-amber-300 font-semibold uppercase tracking-wider block">
                      {pkg.categoryLabel}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold leading-tight mt-1">
                      {pkg.title}
                    </h3>
                  </div>
                </div>

                {/* Content Section (7 cols) */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    {/* Meta bar */}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C6B7A] pb-4 mb-4 border-b border-[#D4DDE5]">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#1A7A6E]" />
                        <span className="font-semibold text-[#1A1A2E]">{pkg.pax}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Car className="w-4 h-4 text-[#FF6500]" />
                        <span>{pkg.vehicleType}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Hotel className="w-4 h-4 text-[#1A7A6E]" />
                        <span className="truncate max-w-[200px]">{pkg.hotels}</span>
                      </div>
                    </div>

                    {/* Route */}
                    <div className="mb-4 bg-[#F7F3ED] rounded-xl p-3 border border-[#D4DDE5]/80 flex items-start gap-2 text-xs">
                      <MapPin className="w-4 h-4 text-[#FF6500] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#1A1A2E]">Route: </strong>
                        <span className="text-[#5C6B7A] font-medium">{pkg.route}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-5">
                      {pkg.overview}
                    </p>

                    {/* Inclusions grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {pkg.inclusions.slice(0, 4).map((inc, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                          <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action Row */}
                  <div className="pt-4 border-t border-[#D4DDE5] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#5C6B7A] block">Starting from</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
                          ${pkg.price}
                        </span>
                        <span className="text-xs text-[#5C6B7A]">{pkg.pricePer}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setExpandedPackage(isExpanded ? null : pkg.id)}
                        className="px-4 py-2.5 rounded-xl border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                      >
                        <span>{isExpanded ? "Hide Day Plan" : "View Day-by-Day Plan"}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <Link
                        href={`/book?package=${pkg.id}`}
                        className="px-5 py-2.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#FF6500]/25 transition-all flex items-center gap-1.5"
                      >
                        <span>Book Package</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Day-by-Day Accordion Plan */}
              {isExpanded && (
                <div className="bg-[#FAF8F5] border-t border-[#D4DDE5] p-6 sm:p-8">
                  <div className="max-w-4xl mx-auto">
                    <h4 className="text-base sm:text-lg font-bold text-[#1A1A2E] mb-6 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#FF6500]" />
                      <span>Day-by-Day Itinerary Plan ({pkg.days})</span>
                    </h4>

                    <div className="space-y-4 relative before:absolute before:top-3 before:bottom-3 before:left-3.5 before:w-0.5 before:bg-[#D4DDE5]">
                      {pkg.itinerary.map((item) => (
                        <div key={item.day} className="relative pl-10">
                          {/* Dot marker */}
                          <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#1A7A6E] border-2 border-white shadow-sm flex items-center justify-center text-[8px] font-bold text-white">
                            {item.day}
                          </div>

                          <div className="bg-white p-4 rounded-xl border border-[#D4DDE5] shadow-xs">
                            <h5 className="font-bold text-sm text-[#1A1A2E] mb-1">
                              Day {item.day}: {item.title}
                            </h5>
                            <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* WhatsApp Inquiry for this Package */}
                    <div className="mt-8 pt-6 border-t border-[#D4DDE5] flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#D4DDE5]">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#FF6500]" />
                        <span className="text-xs sm:text-sm text-[#1A1A2E] font-medium">
                          Need adjustments? All days and stops can be customized to your exact flight times.
                        </span>
                      </div>

                      <a
                        href={`https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'm%20interested%20in%20customising%20the%20${encodeURIComponent(
                          pkg.title
                        )}%20package.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold shadow transition-colors flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Chat with Host on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* ── Custom Package Planning Banner ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-gradient-to-r from-[#1A1A2E] to-[#252542] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl relative z-10">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
              Free Itinerary Consultation
            </span>
            <h3 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
              Have specific dates or travel requirements in mind?
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 font-light">
              Send us your flight arrival time and what you love most (wildlife, beaches, mountains, or food). Our Unawatuna team will craft a day-by-day plan with transparent itemized quotes within 2 hours.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="px-6 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm shadow-lg shadow-[#FF6500]/30 transition-all flex items-center gap-2"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'd%20like%20a%20custom%20tour%20itinerary%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-sm backdrop-blur-sm transition-all flex items-center gap-2"
              >
                <span>WhatsApp: +94 71 491 1257</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
