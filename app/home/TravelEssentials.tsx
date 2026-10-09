"use client";

import {
  Plane,
  FileText,
  Coins,
  Stethoscope,
  ThermometerSun,
  PhoneCall,
  Check,
} from "lucide-react";

interface EssentialCard {
  icon: typeof Plane;
  iconBg: string;
  iconColor: string;
  title: string;
  points: string[];
}

const essentials: EssentialCard[] = [
  {
    icon: Plane,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
    title: "Getting to Sri Lanka",
    points: [
      "Bandaranaike International Airport (CMB), Colombo",
      "Direct flights from Dubai, Singapore, Doha, London",
      "Flight time: ~4h from Dubai, ~5.5h from Singapore",
      "We arrange all airport transfers",
    ],
  },
  {
    icon: FileText,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    title: "Visa & Entry",
    points: [
      "Electronic Travel Authorisation (ETA) required",
      "Apply online at eta.gov.lk — USD $35 for most nationalities",
      "30-day tourist visa, extendable",
      "We assist with ETA application process",
    ],
  },
  {
    icon: Coins,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    title: "Currency & Payments",
    points: [
      "Sri Lankan Rupee (LKR) — local currency",
      "USD, EUR, GBP widely accepted at hotels",
      "ATMs available island-wide",
      "We quote all packages in USD for transparency",
    ],
  },
  {
    icon: Stethoscope,
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
    title: "Health & Safety",
    points: [
      "No mandatory vaccinations required",
      "Safe drinking water from hotels and lodges",
      "Travel insurance strongly recommended",
      "Our guides are first-aid trained",
    ],
  },
  {
    icon: ThermometerSun,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
    title: "Climate & Clothing",
    points: [
      "Tropical — hot and humid coast (28–32°C)",
      "Hill country is cooler (15–22°C at night)",
      "Light layers recommended for Nuwara Eliya",
      "Modest dress required at temples",
    ],
  },
  {
    icon: PhoneCall,
    iconBg: "bg-stone-100",
    iconColor: "text-stone-700",
    title: "Local SIM & Connectivity",
    points: [
      "Affordable SIM cards at the airport (Dialog, Mobitel)",
      "All our vehicles include onboard WiFi SIM",
      "4G coverage across main tourist routes",
      "WhatsApp works throughout the island",
    ],
  },
];

export default function TravelEssentials() {
  return (
    <section className="w-full bg-[#FAF8F5] py-16 sm:py-24 font-sans border-t border-stone-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2.5">
            TRAVEL ESSENTIALS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold text-[#1A1A2E] tracking-tight">
            Everything You Need to Know
          </h2>
        </div>

        {/* 6 Essential Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {essentials.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Icon Container */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mb-5 ${item.iconBg} ${item.iconColor} transition-transform group-hover:scale-110`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Card Title */}
                <h3 className="text-base sm:text-lg font-bold text-[#1A1A2E] mb-4 group-hover:text-[#FF6500] transition-colors">
                  {item.title}
                </h3>

                {/* Bullets List */}
                <ul className="space-y-2.5 flex-1">
                  {item.points.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="text-xs sm:text-[13px] text-gray-600 leading-relaxed flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-[#1A7A6E] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
