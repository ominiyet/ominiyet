"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Compass,
  Clock,
  Users,
  ShieldCheck,
  Star,
  Check,
  ArrowRight,
  Flame,
  ChevronLeft,
  ChevronRight,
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

const ACTIVITIES: Activity[] = [];

export default function ActivitiesPage() {
  const [activitiesList, setActivitiesList] = useState<Activity[]>(ACTIVITIES);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollTabs = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    async function load() {
      const data = await fetchActiveExperiences();
      if (data && data.length > 0) {
        const mapped: Activity[] = data.map((exp) => {
          const existing = ACTIVITIES.find(
            (a) => a.id === exp.id || a.id === exp.slug || a.category === exp.slug
          );
          let category: Activity["category"] = "wildlife";
          if (
            ["wildlife", "train", "whales", "culture", "surfing", "trekking", "wellness"].includes(
              exp.slug
            )
          ) {
            category = exp.slug as Activity["category"];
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
      } else {
        setActivitiesList([]);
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
    return selectedCategory === "all" || act.category === selectedCategory;
  });

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A2E] font-sans pb-24 pt-24 sm:pt-28">
      {/* ── Category Pill Filter Navigation ── */}
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="relative flex items-center">
          {/* Left Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            aria-label="Slide categories left"
            className="absolute left-1 sm:left-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable Tabs */}
          <div
            ref={scrollContainerRef}
            className="w-full bg-white rounded-2xl md:rounded-full p-1.5 sm:p-2 shadow-sm border border-gray-200/80 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth px-11 sm:px-12"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#1A7A6E] text-white shadow-md shadow-[#1A7A6E]/20"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/70"
                }`}
                style={{ borderRadius: "9999px" }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Right Slide Arrow */}
          <button
            type="button"
            onClick={() => scrollTabs("right")}
            aria-label="Slide categories right"
            className="absolute right-1 sm:right-2 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white shadow-md border border-gray-200/90 flex items-center justify-center text-gray-700 hover:text-[#1A7A6E] hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Activities Grid ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#D4DDE5] p-8 max-w-xl mx-auto shadow-sm">
            <Compass className="w-12 h-12 text-[#FF6500] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#1A1A2E] mb-2">No activities available</h3>
            <p className="text-sm text-[#5C6B7A] mb-6">There are currently no experiences listed under this category.</p>
            <button
              onClick={() => setSelectedCategory("all")}
              className="px-6 py-2.5 rounded-full bg-[#1A7A6E] text-white text-xs sm:text-sm font-semibold cursor-pointer hover:bg-[#156359] transition-colors"
              style={{ borderRadius: "9999px" }}
            >
              Reset to All Activities
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredActivities.map((act, idx) => (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: (idx % 6) * 0.08 }}
                whileHover={{ y: -6 }}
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

                  {/* Location & Title overlay on image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/80 text-[11px] font-medium">{act.location}</p>
                    <h3 className="text-lg font-bold text-white leading-tight mt-0.5 line-clamp-1">
                      {act.title}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta stats */}
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#5C6B7A] pb-4 mb-4 border-b border-[#D4DDE5]">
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
                  <div className="pt-4 border-t border-[#D4DDE5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <span className="text-[11px] text-[#5C6B7A] font-medium">
                      Best: {act.bestSeason}
                    </span>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      href={`https://wa.me/94706459413?text=${encodeURIComponent(
                        `Hi Ominiyet Villa! I'd like to book the "${act.title}" activity (${act.price}). Please let me know availability.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-md shadow-[#FF6500]/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap text-center"
                      style={{ borderRadius: "9999px" }}
                    >
                      <span>Book on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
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
                Instant WhatsApp support directly from our Unawatuna team at +94 70 645 9413 before and during your trip.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
