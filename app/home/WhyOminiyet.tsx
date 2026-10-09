"use client";

import { useState, useEffect } from "react";
import {
  Compass,
  ShieldCheck,
  Target,
  PhoneCall,
  CircleDollarSign,
  Award,
  Heart,
  Sparkles,
  MapPin,
  Clock,
  Users,
  Plane,
  Star,
} from "lucide-react";

interface FeatureItem {
  id?: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
}

interface SectionData {
  tagline: string;
  heading: string;
  subheading: string;
  badgeYears: string;
  badgeTitle: string;
  badgeSubtitle: string;
  backImageUrl: string;
  frontImageUrl: string;
}

const DEFAULT_SECTION: SectionData = {
  tagline: "WHY OMINIYET",
  heading: "We Don't Just Book Trips. We Craft Memories.",
  subheading:
    "Trusted by travellers from 40+ countries, our team lives and breathes Sri Lanka — and it shows in every itinerary we create.",
  badgeYears: "10+",
  badgeTitle: "Years of",
  badgeSubtitle: "Island Expertise",
  backImageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
  frontImageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
};

const DEFAULT_FEATURES: FeatureItem[] = [
  {
    icon: "Compass",
    iconBg: "bg-teal-50",
    iconColor: "text-[#1A7A6E]",
    title: "Deep Local Knowledge",
    description:
      "Our guides know the hidden waterfall behind the tourist trail, the family-run restaurant locals actually eat at, and the best angle for sunrise at Sigiriya.",
  },
  {
    icon: "ShieldCheck",
    iconBg: "bg-amber-50",
    iconColor: "text-[#FF6500]",
    title: "Safety First, Always",
    description:
      "All drivers are licensed, background-checked, and first-aid trained. Every vehicle is comprehensively insured. We've completed 2,400+ trips without incident.",
  },
  {
    icon: "Target",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
    title: "Completely Personalised",
    description:
      "No cookie-cutter tours here. Every itinerary is designed from scratch for you — your dates, your budget, your style of travel.",
  },
  {
    icon: "PhoneCall",
    iconBg: "bg-stone-100",
    iconColor: "text-stone-700",
    title: "24/7 On-Trip Support",
    description:
      "Our team is reachable by WhatsApp throughout your journey. Any issue, any hour — we're there.",
  },
  {
    icon: "CircleDollarSign",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-700",
    title: "Transparent Pricing",
    description:
      "We quote everything in USD upfront. No hidden fees, no last-minute surprises. What we quote is what you pay.",
  },
];

const ICON_MAP: Record<string, typeof Compass> = {
  compass: Compass,
  shieldcheck: ShieldCheck,
  target: Target,
  phonecall: PhoneCall,
  circledollarsign: CircleDollarSign,
  award: Award,
  heart: Heart,
  sparkles: Sparkles,
  mappin: MapPin,
  clock: Clock,
  users: Users,
  plane: Plane,
  star: Star,
};

function getIconComponent(iconName: string) {
  const normalized = (iconName || "").toLowerCase().replace(/[^a-z]/g, "");
  return ICON_MAP[normalized] || Compass;
}

export default function WhyOminiyet() {
  const [section, setSection] = useState<SectionData>(DEFAULT_SECTION);
  const [features, setFeatures] = useState<FeatureItem[]>(DEFAULT_FEATURES);

  useEffect(() => {
    const fetchWhyOminiyet = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
        const res = await fetch(`${apiBase}/api/v1/public/why-ominiyet`, {
          next: { revalidate: 60 },
        });

        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            if (json.data.section) {
              setSection({
                tagline: json.data.section.tagline || DEFAULT_SECTION.tagline,
                heading: json.data.section.heading || DEFAULT_SECTION.heading,
                subheading: json.data.section.subheading || DEFAULT_SECTION.subheading,
                badgeYears: json.data.section.badgeYears || DEFAULT_SECTION.badgeYears,
                badgeTitle: json.data.section.badgeTitle || DEFAULT_SECTION.badgeTitle,
                badgeSubtitle: json.data.section.badgeSubtitle || DEFAULT_SECTION.badgeSubtitle,
                backImageUrl: json.data.section.backImageUrl || DEFAULT_SECTION.backImageUrl,
                frontImageUrl: json.data.section.frontImageUrl || DEFAULT_SECTION.frontImageUrl,
              });
            }

            if (Array.isArray(json.data.features) && json.data.features.length > 0) {
              setFeatures(
                json.data.features.map((f: any) => ({
                  id: f.id,
                  icon: f.icon || "Compass",
                  iconBg: f.iconBg || "bg-teal-50",
                  iconColor: f.iconColor || "text-[#1A7A6E]",
                  title: f.title,
                  description: f.description,
                }))
              );
            }
          }
        }
      } catch (err) {
        console.warn("Could not load dynamic Why Ominiyet content, using static fallback:", err);
      }
    };

    fetchWhyOminiyet();
  }, []);

  return (
    <section className="w-full bg-[#FAF8F5] py-16 sm:py-24 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Staggered Image Showcase with Floating Badge */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full max-w-[460px] mx-auto h-[440px] sm:h-[500px]">
              {/* Back Image (Tea Plantation Nuwara Eliya / Cultural) */}
              <div className="absolute top-0 left-0 w-[78%] h-[280px] sm:h-[320px] rounded-3xl overflow-hidden shadow-xl border-4 border-white z-0 group">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${section.backImageUrl || DEFAULT_SECTION.backImageUrl}')`,
                  }}
                />
              </div>

              {/* Front Overlapping Image (Scenic Mountain & Coastal Landscape) */}
              <div className="absolute bottom-0 right-0 w-[76%] h-[270px] sm:h-[310px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 group">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${section.frontImageUrl || DEFAULT_SECTION.frontImageUrl}')`,
                  }}
                />
              </div>

              {/* Floating 10+ Years Experience Badge */}
              <div className="absolute top-6 left-2 sm:-left-4 z-20 bg-[#FF6500] text-white p-4 sm:p-5 rounded-2xl shadow-xl shadow-orange-500/30 flex flex-col items-center justify-center text-center select-none hover:scale-105 transition-transform">
                <span className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                  {section.badgeYears}
                </span>
                <span className="text-[11px] sm:text-xs font-bold leading-tight mt-1 text-white/95">
                  {section.badgeTitle}
                </span>
                <span className="text-[11px] sm:text-xs font-bold leading-tight text-white/95">
                  {section.badgeSubtitle}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Feature Items */}
          <div className="lg:col-span-7">
            {/* Header */}
            <div className="mb-8 sm:mb-10">
              <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2.5">
                {section.tagline}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-[#1A1A2E] tracking-tight leading-[1.15]">
                {section.heading}
              </h2>
              {section.subheading && (
                <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed max-w-2xl">
                  {section.subheading}
                </p>
              )}
            </div>

            {/* Features List */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {(features || []).map((item, idx) => {
                const IconComponent = getIconComponent(item.icon);
                return (
                  <div
                    key={item.id || idx}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex items-start gap-4 sm:gap-4.5 group"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        item.iconBg || "bg-teal-50"
                      } ${item.iconColor || "text-[#1A7A6E]"} transition-transform group-hover:scale-110`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E] leading-snug mb-1 group-hover:text-[#FF6500] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
