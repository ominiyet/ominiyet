"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Info, Users, Wind, Wifi, Shield, Briefcase } from "lucide-react";

interface VehicleItem {
  id: string;
  category: string;
  title: string;
  image: string;
  specs: string[];
  price: string;
  badge?: string;
  link: string;
}

const initialVehicles: VehicleItem[] = [
  {
    id: "sedan",
    category: "Sedan · Economy",
    title: "Toyota Prius / Honda Grace",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80",
    badge: "Most Popular",
    specs: ["1–3 Pax", "A/C", "WiFi", "Insured"],
    price: "$35",
    link: "/book?vehicle=sedan",
  },
  {
    id: "suv",
    category: "SUV · Premium",
    title: "Honda Vezel / Toyota Corolla Cross",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    badge: "Ideal for Hill Country",
    specs: ["1–4 Pax", "A/C", "WiFi", "Large Boot"],
    price: "$55",
    link: "/book?vehicle=suv",
  },
  {
    id: "van",
    category: "Van · Family & Groups",
    title: "Toyota HiAce / KDH",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80",
    badge: "Family Favorite",
    specs: ["5–9 Pax", "A/C", "WiFi", "Full Cover"],
    price: "$75",
    link: "/book?vehicle=van",
  },
  {
    id: "executive",
    category: "Executive · Luxury",
    title: "Mercedes / BMW Executive",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
    badge: "VIP Luxury",
    specs: ["1–4 Pax", "A/C", "Chauffeur", "Premium"],
    price: "$120",
    link: "/book?vehicle=executive",
  },
];

export default function ChauffeurVehicles() {
  const [vehicles, setVehicles] = useState<VehicleItem[]>(initialVehicles);

  useEffect(() => {
    async function loadDynamicVehicles() {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
        const res = await fetch(`${apiBase}/api/v1/public/vehicles`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: VehicleItem[] = json.data.map((item: any) => {
            const specList =
              item.specList && item.specList.length > 0
                ? item.specList
                : item.specs
                ? item.specs.split(",").map((s: string) => s.trim()).filter(Boolean)
                : ["1–3 Pax", "A/C", "WiFi", "Insured"];

            return {
              id: item.slug || item.id,
              category: item.category,
              title: item.name,
              image: item.imageUrl,
              specs: specList,
              price: `$${item.ratePerDay}`,
              badge: item.badge,
              link: `/book?vehicle=${encodeURIComponent(item.slug || item.id)}`,
            };
          });
          setVehicles(mapped);
        }
      } catch (err) {
        console.warn("Failed to load dynamic vehicles from API, using fallback:", err);
      }
    }

    loadDynamicVehicles();
  }, []);

  return (
    <section className="w-full bg-white py-14 sm:py-20 font-sans border-t border-stone-200/70">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[#1A7A6E] font-bold text-xs sm:text-[13px] uppercase tracking-wider mb-2">
              OUR FLEET
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-[#1A1A2E] tracking-tight">
              Chauffeur Vehicles for Every Journey
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-2xl">
              All vehicles are fully air-conditioned, GPS-tracked, comprehensively insured, and driven by experienced English-speaking chauffeurs.
            </p>
          </div>

          <Link
            href="/vehicles"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1A7A6E] hover:text-[#FF6500] transition-colors shrink-0 group"
          >
            <span>Full Fleet</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 4 Vehicle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1"
            >
              {/* Vehicle Photo Container */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url(${v.image})` }}
                />
                {v.badge && (
                  <span className="absolute top-3 right-3 bg-[#1A7A6E] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                    {v.badge}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="block text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                    {v.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#1A1A2E] leading-snug mt-1 group-hover:text-[#FF6500] transition-colors">
                    {v.title}
                  </h3>

                  {/* Specs Row */}
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1 my-3.5 text-xs text-gray-500 font-medium">
                    {v.specs.map((spec, i) => (
                      <span key={i} className="flex items-center gap-1">
                        {i === 0 && <Users className="w-3.5 h-3.5 text-[#1A7A6E]" />}
                        {i === 1 && <Wind className="w-3.5 h-3.5 text-sky-500" />}
                        {i === 2 && <Wifi className="w-3.5 h-3.5 text-[#FF6500]" />}
                        {i >= 3 && spec.toLowerCase().includes("boot") && (
                          <Briefcase className="w-3.5 h-3.5 text-teal-600" />
                        )}
                        {i >= 3 && !spec.toLowerCase().includes("boot") && (
                          <Shield className="w-3.5 h-3.5 text-emerald-600" />
                        )}
                        <span>{spec}</span>
                        {i < v.specs.length - 1 && (
                          <span className="text-gray-300 ml-1">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Price & Action */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 mt-auto">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold text-[#1A7A6E]">
                      {v.price}
                    </span>
                    <span className="text-xs text-gray-400 font-normal">/ day</span>
                  </div>

                  <Link
                    href={v.link}
                    className="inline-flex items-center text-xs font-bold text-stone-700 hover:text-white bg-stone-100 hover:bg-[#FF6500] px-3.5 py-1.5 rounded-lg border border-stone-200/80 hover:border-[#FF6500] transition-all shadow-sm active:scale-95"
                  >
                    <span>Book Now</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Guarantee Callout Banner */}
        <div className="mt-8 sm:mt-10 bg-[#EAF3F1] border border-[#CDE3DF] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-white shadow-sm border border-[#B8D8D2] flex items-center justify-center shrink-0 text-[#1A7A6E]">
              <Info className="w-5 h-5" />
            </div>
            <p className="text-xs sm:text-[13px] text-gray-700 leading-relaxed">
              All vehicles come with a{" "}
              <strong className="text-[#1A1A2E] font-bold">
                professional English-speaking chauffeur
              </strong>
              , onboard WiFi SIM, 1GB data per passenger, comprehensive insurance, and 24/7 roadside assistance. Airport pickups and drop-offs included.
            </p>
          </div>

          <Link
            href="/book?service=vehicle"
            className="shrink-0 bg-[#1A7A6E] hover:bg-[#14645A] text-white text-xs sm:text-[13px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-teal-900/15 active:scale-95"
          >
            <span>Get a Custom Quote</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
