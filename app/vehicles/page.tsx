"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Car,
  Users,
  Briefcase,
  Wifi,
  Wind,
  ShieldCheck,
  Check,
  ArrowRight,
  Sparkles,
  Plane,
  PhoneCall,
  Clock,
  Fuel,
  MapPin,
  Star,
  Info,
} from "lucide-react";

interface Vehicle {
  id: string;
  category: string;
  name: string;
  model: string;
  image: string;
  passengers: string;
  luggage: string;
  ratePerDay: number;
  badge?: string;
  description: string;
  features: string[];
  recommendedFor: string;
}

const VEHICLES: Vehicle[] = [
  {
    id: "sedan",
    category: "Sedan · Economy & Hybrid",
    name: "Toyota Prius / Honda Grace",
    model: "Late-model Hybrid Sedan",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&q=80",
    passengers: "1 – 3 Passengers",
    luggage: "2 Large + 2 Small Bags",
    ratePerDay: 40,
    badge: "Most Popular for Couples",
    description:
      "Ultra-quiet, fuel-efficient hybrid sedan providing a silky-smooth ride along coastlines and highways. Features dual-zone climate control and onboard 4G Wi-Fi.",
    features: [
      "Dedicated Tourist Chauffeur",
      "Full Climate Control A/C",
      "Onboard High-Speed 4G Wi-Fi",
      "Comprehensive Passenger Insurance",
      "Highway Tolls & Fuel Included",
      "Bottled Mineral Water",
    ],
    recommendedFor: "Solo travelers, couples, or small families exploring the south coast and cultural triangle.",
  },
  {
    id: "suv",
    category: "SUV · Premium Crossover",
    name: "Honda Vezel / Toyota Corolla Cross",
    model: "High-Clearance Premium SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80",
    passengers: "1 – 4 Passengers",
    luggage: "3 Large + 3 Small Bags",
    ratePerDay: 60,
    badge: "Ideal for Hill Country",
    description:
      "High road clearance and elevated seating for superior mountain panoramic visibility. Perfect for winding roads between Kandy, Nuwara Eliya, and Ella.",
    features: [
      "High Ground Clearance for Hills",
      "Elevated Panoramic Windows",
      "Powerful Hill-Assist Transmission",
      "Dedicated Licensed Chauffeur",
      "USB Quick-Charging Ports",
      "Fuel & All Highway Tolls Included",
    ],
    recommendedFor: "Couples & small groups taking mountain routes and scenic highland passes.",
  },
  {
    id: "van",
    category: "Van · Family & Group Travel",
    name: "Toyota HiAce / KDH High Roof",
    model: "Luxury High-Roof Passenger Van",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&q=80",
    passengers: "5 – 9 Passengers",
    luggage: "8 Large Bags + Handbags",
    ratePerDay: 80,
    badge: "Family Favorite",
    description:
      "Generous headroom and legroom with individual reclining bucket seats. High-capacity luggage compartment and dual roof-mounted air conditioning vents for maximum comfort.",
    features: [
      "Individual Reclining Bucket Seats",
      "Dual Front & Rear Roof A/C",
      "Spacious Luggage Boot",
      "Microphone for Guided Commentary",
      "Driver Accommodation Covered",
      "Complimentary Chilled Waters",
    ],
    recommendedFor: "Extended families, groups of friends, or travelers carrying surfboards and camping gear.",
  },
  {
    id: "executive",
    category: "Executive · VIP Luxury",
    name: "Mercedes-Benz E-Class / BMW 5-Series",
    model: "German Luxury Executive Sedan",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=900&q=80",
    passengers: "1 – 3 VIP Passengers",
    luggage: "2 Large Hardcases",
    ratePerDay: 135,
    badge: "VIP Luxury",
    description:
      "Prestige travel for executive business, diplomats, and luxury wedding couples. Premium leather appointments, whisper-quiet cabin acoustics, and our senior-most chauffeurs.",
    features: [
      "Senior VIP Uniformed Chauffeur",
      "Hand-Stitched Leather Upholstery",
      "Premium Sound & Noise Cancellation",
      "Cold Towels & Refreshments",
      "Expressway Fast-Track Access",
      "Airport VIP Concierge Hand-off",
    ],
    recommendedFor: "Business executives, VIP guests, honeymooners seeking ultimate distinction.",
  },
];

const AIRPORT_TRANSFERS = [
  { destination: "Colombo City Center", time: "45 mins", sedan: 30, van: 45 },
  { destination: "Negombo Beach / Hotel", time: "25 mins", sedan: 20, van: 30 },
  { destination: "Galle Fort / Unawatuna (Ominiyet Villa)", time: "1 hr 45 mins", sedan: 70, van: 95 },
  { destination: "Bentota / Beruwala", time: "1 hr 15 mins", sedan: 55, van: 75 },
  { destination: "Mirissa / Weligama", time: "2 hrs 15 mins", sedan: 85, van: 110 },
  { destination: "Kandy (Hill Capital)", time: "2 hrs 45 mins", sedan: 65, van: 90 },
  { destination: "Sigiriya / Dambulla", time: "3 hrs 30 mins", sedan: 85, van: 115 },
  { destination: "Ella / Nuwara Eliya", time: "4 hrs 30 mins", sedan: 115, van: 150 },
];

export default function VehiclesPage() {
  const [activeTab, setActiveTab] = useState<"fleet" | "transfers">("fleet");
  const [vehicles, setVehicles] = useState<Vehicle[]>(VEHICLES);
  const [transfers, setTransfers] = useState<typeof AIRPORT_TRANSFERS>(AIRPORT_TRANSFERS);

  useEffect(() => {
    async function loadData() {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8082";
      try {
        const resV = await fetch(`${apiBase}/api/v1/public/vehicles`, { cache: "no-store" });
        if (resV.ok) {
          const jsonV = await resV.json();
          if (jsonV.success && Array.isArray(jsonV.data) && jsonV.data.length > 0) {
            const mappedV: Vehicle[] = jsonV.data.map((item: any) => ({
              id: item.slug || item.id,
              category: item.category,
              name: item.name,
              model: item.model || "",
              image: item.imageUrl,
              passengers: item.passengers,
              luggage: item.luggage || "Standard Luggage",
              ratePerDay: item.ratePerDay,
              badge: item.badge,
              description: item.description || "",
              features:
                item.featureList && item.featureList.length > 0
                  ? item.featureList
                  : item.features
                  ? item.features.split(",").map((s: string) => s.trim()).filter(Boolean)
                  : [],
              recommendedFor: item.recommendedFor || "Scenic island routes.",
            }));
            setVehicles(mappedV);
          }
        }
      } catch (err) {
        console.warn("Using fallback fleet data:", err);
      }

      try {
        const resT = await fetch(`${apiBase}/api/v1/public/airport-transfers`, { cache: "no-store" });
        if (resT.ok) {
          const jsonT = await resT.json();
          if (jsonT.success && Array.isArray(jsonT.data) && jsonT.data.length > 0) {
            const mappedT = jsonT.data.map((t: any) => ({
              destination: t.destination,
              time: t.approxTime,
              sedan: t.sedanRate,
              van: t.vanRate,
            }));
            setTransfers(mappedT);
          }
        }
      } catch (err) {
        console.warn("Using fallback transfer data:", err);
      }
    }

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3ED] text-[#1A1A2E] font-sans pb-24">
      {/* ── Hero Banner ── */}
      <section className="relative w-full pt-32 pb-20 bg-gradient-to-b from-[#131324] via-[#1A1A2E] to-[#20203a] text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#FF6500]/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-[1300px] mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6500]/20 border border-[#FF6500]/40 text-[#FF6500] text-xs sm:text-sm font-semibold mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>Sri Lanka Tourist Board Registered Chauffeur Fleet</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Private <span className="text-[#FF6500]">Chauffeur Vehicles</span> & Airport Transfers
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-white/80 max-w-2xl mx-auto font-light leading-relaxed mb-8">
            Travel across Sri Lanka in total comfort with your own dedicated, English-speaking local driver. Transparent day rates with all fuel, highway tolls, and driver allowances included.
          </p>

          {/* Toggle Tab Switcher */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
            <button
              onClick={() => setActiveTab("fleet")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "fleet"
                  ? "bg-[#FF6500] text-white shadow-lg shadow-[#FF6500]/30"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Daily Chauffeur Fleet
            </button>
            <button
              onClick={() => setActiveTab("transfers")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "transfers"
                  ? "bg-[#FF6500] text-white shadow-lg shadow-[#FF6500]/30"
                  : "text-white/80 hover:text-white"
              }`}
            >
              Airport Transfer Matrix
            </button>
          </div>
        </div>
      </section>

      {/* ── All Inclusions Promise Banner ── */}
      <section className="bg-white border-b border-[#D4DDE5] py-6 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <Fuel className="w-5 h-5 text-[#FF6500] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E]">All Fuel & Mileage Covered</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#1A7A6E] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E]">Expressway Tolls Included</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-[#FF6500] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E]">Driver Meals & Stay Covered</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#1A7A6E] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#1A1A2E]">100% Comprehensive Insurance</span>
          </div>
        </div>
      </section>

      {/* ── Tab 1: Daily Chauffeur Fleet ── */}
      {activeTab === "fleet" && (
        <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mb-2">
              Select Your Chauffeur Class
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6B7A]">
              Daily hire rates apply for all multi-day island journeys. Driver acts as your local friend, guide, and personal navigator.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-3xl border border-[#D4DDE5] shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group"
              >
                {/* Image Header */}
                <div className="relative h-64 w-full overflow-hidden bg-stone-900">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {v.badge && (
                    <div className="absolute top-4 left-4 bg-[#FF6500] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                      {v.badge}
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <span className="text-xs text-amber-300 font-semibold block">{v.category}</span>
                      <h3 className="text-xl sm:text-2xl font-black mt-0.5">{v.name}</h3>
                      <p className="text-xs text-white/80">{v.model}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-xs text-white/70 block">Daily Rate</span>
                      <span className="text-2xl sm:text-3xl font-black text-amber-300">${v.ratePerDay}</span>
                      <span className="text-[11px] text-white/80 block">/ day</span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Passenger & Luggage Specs */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1A1A2E] pb-4 mb-4 border-b border-[#D4DDE5]">
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Users className="w-4 h-4 text-[#FF6500]" />
                        <span>{v.passengers}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Briefcase className="w-4 h-4 text-[#1A7A6E]" />
                        <span>{v.luggage}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-[#F7F3ED] px-3 py-1.5 rounded-lg border border-[#D4DDE5]">
                        <Wifi className="w-4 h-4 text-[#FF6500]" />
                        <span>Free 4G Wi-Fi</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#5C6B7A] leading-relaxed mb-4">
                      {v.description}
                    </p>

                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {v.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-[#1A1A2E]">
                          <Check className="w-3.5 h-3.5 text-[#1A7A6E] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-[#FAF8F5] p-3 rounded-xl border border-[#D4DDE5]/80 text-xs text-[#5C6B7A] mb-6">
                      <strong className="text-[#1A1A2E]">Recommended For: </strong>
                      {v.recommendedFor}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-[#D4DDE5] flex items-center justify-between gap-4">
                    <a
                      href={`https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'd%20like%20to%20hire%20the%20${encodeURIComponent(
                        v.name
                      )}%20for%20my%20upcoming%20trip.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1A7A6E] hover:text-[#135f55] flex items-center gap-1 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Instant Driver Inquiry</span>
                    </a>

                    <Link
                      href={`/book?vehicle=${v.id}`}
                      className="px-5 py-2.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white text-xs sm:text-sm font-bold shadow-md shadow-[#FF6500]/25 transition-all flex items-center gap-1.5"
                    >
                      <span>Reserve Vehicle</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Tab 2: Airport Transfer Matrix ── */}
      {activeTab === "transfers" && (
        <section className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#1A7A6E] text-xs font-bold mb-3 border border-teal-200">
              <Plane className="w-3.5 h-3.5" />
              <span>Bandaranaike International Airport (CMB) Pickups</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] mb-2">
              Flat-Rate Airport Transfers
            </h2>
            <p className="text-xs sm:text-sm text-[#5C6B7A]">
              Flight delayed? We track your flight live. Your chauffeur will be waiting at CMB arrivals hall holding your name sign with cold bottled water ready.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-[#D4DDE5] shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1A1A2E] text-white text-xs sm:text-sm font-bold">
                    <th className="py-4 px-6">Destination</th>
                    <th className="py-4 px-6">Approx. Driving Time</th>
                    <th className="py-4 px-6">Sedan / SUV (1–3 Pax)</th>
                    <th className="py-4 px-6">VIP Van (4–9 Pax)</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D4DDE5] text-xs sm:text-sm">
                  {transfers.map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-[#FAF8F5] transition-colors"
                    >
                      <td className="py-4 px-6 font-bold text-[#1A1A2E] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#FF6500] shrink-0" />
                        <span>{row.destination}</span>
                      </td>
                      <td className="py-4 px-6 text-[#5C6B7A] font-medium">
                        {row.time}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-black text-base text-[#1A1A2E]">${row.sedan}</span>
                        <span className="text-[11px] text-[#5C6B7A] block">All tolls included</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-black text-base text-[#1A7A6E]">${row.van}</span>
                        <span className="text-[11px] text-[#5C6B7A] block">All tolls included</span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          href={`/book?transfer=${encodeURIComponent(row.destination)}`}
                          className="px-4 py-2 rounded-lg bg-[#FF6500] hover:bg-[#e05800] text-white text-xs font-bold shadow-xs transition-colors inline-flex items-center gap-1"
                        >
                          <span>Book</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#F7F3ED] p-4 sm:p-6 border-t border-[#D4DDE5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5C6B7A]">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#FF6500] shrink-0" />
                <span>
                  All airport rates include 90 minutes complimentary waiting time after flight touchdown.
                </span>
              </div>

              <a
                href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20I'd%20like%20to%20book%20an%20airport%20transfer."
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1A1A2E] hover:text-[#FF6500] underline"
              >
                Need transfer right now? WhatsApp +94 71 491 1257
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ── Chauffeur Guarantee Banner ── */}
      <section className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="bg-gradient-to-r from-[#1A1A2E] to-[#252542] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl relative z-10">
            <span className="text-[#FF6500] text-xs sm:text-sm font-bold uppercase tracking-widest block mb-2">
              Why Our Chauffeurs Are Special
            </span>
            <h3 className="text-2xl sm:text-4xl font-black mb-4 leading-tight">
              More than drivers — they are your local ambassadors
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 font-light">
              Every Ominiyet chauffeur has at least 8+ years island navigating experience, speaks fluent English, and possesses deep relationships with tea estates, safari trackers, and local family restaurants.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="px-6 py-3.5 rounded-xl bg-[#FF6500] hover:bg-[#e05800] text-white font-bold text-sm shadow-lg shadow-[#FF6500]/30 transition-all flex items-center gap-2"
              >
                <span>Reserve a Chauffeur Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/94714911257?text=Hi%20Ominiyet!%20Can%20I%20speak%20with%20you%20about%20vehicle%20hire%20availability%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-sm backdrop-blur-sm transition-all flex items-center gap-2"
              >
                <span>Direct WhatsApp: +94 71 491 1257</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
